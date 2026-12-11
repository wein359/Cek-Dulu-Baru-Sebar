import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createMemoryStore } from '../src/store/memory.js'
import { createPostgresStore } from '../src/store/postgres.js'
import { createApp } from '../src/app.js'
import { createPool } from '../src/db/pool.js'
import { analyze } from '../src/services/analyzer.js'
import { CEK_BERITA, SCENARIOS } from '../src/data/content.js'

// Set TEST_DATABASE_URL untuk ikut menguji PostgreSQL/Supabase (ISI-nya direset!).
const PG_URL = process.env.TEST_DATABASE_URL
let base

const call = async (path, opts = {}) => {
  const res = await fetch(base + path, {
    ...opts,
    headers: { 'content-type': 'application/json', ...opts.headers },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  })
  return { status: res.status, body: await res.json() }
}

test('analyzer: kasus 1 hoaks, kasus 2 terverifikasi', () => {
  const [c1, c2] = CEK_BERITA.cases
  const a = analyze(c1.userText, [c1.attachment.url])
  assert.equal(a.verdict, 'hoaks')
  assert.ok(a.riskScore >= 70)
  const b = analyze(c2.userText, [c2.attachment.url])
  assert.equal(b.verdict, 'verified')
  assert.equal(b.signals.length, 0)
})

test('analyzer: domain tiruan go.id tidak lolos', () => {
  assert.equal(analyze('Info resmi di https://kemnaker.go.id.evil.com/x').verdict, 'hoaks')
  assert.equal(analyze('Info resmi di https://evilgo.id/x').verdict, 'hoaks')
})

test('analyzer: kata "resmi" saja tanpa bukti tidak cukup bila ada desakan/data pribadi', () => {
  assert.equal(analyze('Pengumuman resmi! Kirim KTP Anda SEGERA').verdict, 'hoaks')
})

test('analyzer: skenario cepat semuanya terdeteksi hoaks', () => {
  for (const s of SCENARIOS) assert.equal(analyze(s.message).verdict, 'hoaks', s.id)
})


function suite(name, makeStore) {
  describe(name, () => {
    let store, server
    before(async () => {
      store = await makeStore()
      server = createApp(store).listen(0)
      base = `http://localhost:${server.address().port}`
    })
    after(async () => {
      server.close()
      await store.close()
    })

  test('health', async () => {
    const r = await call('/api/health')
    assert.equal(r.status, 200)
    assert.equal(r.body.status, 'ok')
  })

  test('skenario tersedia', async () => {
    const r = await call('/api/scenarios')
    assert.equal(r.body.scenarios.length, 3)
    assert.equal(r.body.scenarios.filter((s) => s.isDefault).length, 1)
    assert.equal((await call('/api/scenarios/bansos')).status, 200)
    assert.equal((await call('/api/scenarios/nope')).status, 404)
  })

  test('konten statis', async () => {
    assert.equal((await call('/api/content/about')).body.literacySteps.length, 3)
    assert.equal((await call('/api/content/simulation')).body.impacts.sebar.self.length, 3)
    assert.equal((await call('/api/content/cek-berita')).body.cases.length, 2)
  })

  test('POST /cek-berita/check + riwayat', async () => {
    const c1 = CEK_BERITA.cases[0]
    const r = await call('/api/cek-berita/check', {
      method: 'POST', headers: { 'x-session-id': 's1' },
      body: { text: c1.userText, attachment: c1.attachment },
    })
    assert.equal(r.status, 201)
    assert.equal(r.body.verdict, 'hoaks')
    assert.equal(r.body.reply.steps.length, 4)

    const h = await call('/api/cek-berita/history?sessionId=s1')
    assert.equal(h.body.items.length, 1)
    assert.equal((await call(`/api/cek-berita/history/${r.body.id}`)).status, 200)
    assert.equal((await call('/api/cek-berita/history/bukan-uuid')).status, 404)
    assert.equal((await call('/api/cek-berita/history')).status, 400)
  })

  test('validasi input', async () => {
    const r = await call('/api/cek-berita/check', { method: 'POST', body: { text: '   ' } })
    assert.equal(r.status, 400)
    const s = await call('/api/simulations', { method: 'POST', body: { message: 'x', choice: 'lain' } })
    assert.equal(s.status, 400)
  })

  test('alur simulasi: pilih → refleksi → stats', async () => {
    const sc = SCENARIOS[0]
    const r = await call('/api/simulations', {
      method: 'POST', body: { message: sc.message, scenarioId: sc.id, choice: 'cek', sessionId: 's2' },
    })
    assert.equal(r.status, 201)
    assert.equal(r.body.banner.variant, 'success')
    assert.equal(r.body.impacts.others.length, 3)
    assert.equal(r.body.analysis.verdict, 'hoaks')

    const p = await call(`/api/simulations/${r.body.id}/reflection`, {
      method: 'PATCH', body: { reflection: 'Saya akan cek ke situs resmi.' },
    })
    assert.equal(p.body.reflection, 'Saya akan cek ke situs resmi.')

    await call('/api/simulations', { method: 'POST', body: { message: 'halo', choice: 'sebar', sessionId: 's2' } })
    const list = await call('/api/simulations?sessionId=s2')
    assert.equal(list.body.items.length, 2)

    const bad = await call('/api/simulations', { method: 'POST', body: { message: 'x', choice: 'cek', scenarioId: 'zzz' } })
    assert.equal(bad.status, 400)

    const st = await call('/api/stats')
    assert.deepEqual([st.body.simulations.sebar, st.body.simulations.cek], [1, 1])
    assert.equal(st.body.simulations.cekPercent, 50)
  })

  test('404 API & JSON rusak', async () => {
    assert.equal((await call('/api/tidak-ada')).status, 404)
    const res = await fetch(`${base}/api/simulations`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{bad' })
    assert.equal(res.status, 400)
  })
  })
}

suite('penyimpanan memori', async () => createMemoryStore())
if (PG_URL) {
  suite('penyimpanan PostgreSQL', async () => {
    const pool = createPool(PG_URL)
    await pool.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public;')
    await pool.end()
    return createPostgresStore(PG_URL)
  })
}
