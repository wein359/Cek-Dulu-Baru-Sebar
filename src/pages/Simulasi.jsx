import { useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Lightbulb,
  Scale,
  Search,
  Send,
  User,
  Users,
} from 'lucide-react'
import WhatsAppMockup from '../components/WhatsAppMockup'
import { DEFAULT_MESSAGE, ETHICS_MESSAGE, IMPACTS, RESULT_BANNER } from '../data/mockData'

export default function Simulasi({ message }) {
  const currentMessage = message && message.trim() ? message : DEFAULT_MESSAGE

  const [stage, setStage] = useState(1)
  const [action, setAction] = useState(null) // 'sebar' | 'cek'
  const [reflection, setReflection] = useState('')

  const chooseAction = (id) => {
    setAction(id)
    setStage(2)
  }

  const resetStage = () => {
    setStage(1)
    setAction(null)
    setReflection('')
  }

  const impacts = action ? IMPACTS[action] : null
  const banner = action ? RESULT_BANNER[action] : null
  const ethics = action ? ETHICS_MESSAGE[action] : null

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {stage === 1 ? (
        /* ================= TAHAP 1: PENGAMBILAN KEPUTUSAN ================= */
        <section>
          <header className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#3B49DF]">Tahap 1</p>
            <h1 className="text-2xl font-extrabold text-[#1E3A8A] sm:text-3xl">Pengambilan Keputusan</h1>
            <p className="mt-1 text-sm text-slate-500">Baca pesan di grup, lalu pilih tindakanmu.</p>
          </header>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Kolom Kiri — mockup chat grup WhatsApp */}
            <WhatsAppMockup message={currentMessage} />

            {/* Kolom Kanan — panel pilihan tindakan */}
            <div className="flex flex-col justify-center rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                  <Scale className="h-6 w-6 text-[#3B49DF]" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-[#1E3A8A]">Apa yang akan kamu lakukan?</h2>
                  <p className="text-sm text-slate-500">Pilih salah satu tindakan untuk melihat dampaknya.</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {/* Kartu Pilihan 1 — Aksen Merah */}
                <button
                  type="button"
                  onClick={() => chooseAction('sebar')}
                  className="group flex w-full items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-left transition hover:border-red-300 hover:bg-red-100/70 hover:shadow-md active:scale-[0.99]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-red-100">
                    <Send className="h-6 w-6 text-[#EF4444]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-extrabold text-red-600">Sebar Sekarang</span>
                    <span className="mt-1 block text-sm text-slate-600">Langsung meneruskan ke grup lain</span>
                  </span>
                </button>

                {/* Kartu Pilihan 2 — Aksen Hijau */}
                <button
                  type="button"
                  onClick={() => chooseAction('cek')}
                  className="group flex w-full items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-left transition hover:border-emerald-300 hover:bg-emerald-100/70 hover:shadow-md active:scale-[0.99]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-emerald-100">
                    <Search className="h-6 w-6 text-[#10B981]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-extrabold text-emerald-600">Cek Fakta Dulu</span>
                    <span className="mt-1 block text-sm text-slate-600">Memeriksa kebenarannya terlebih dahulu</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ================= TAHAP 2: HASIL SIMULASI ================= */
        <section>
          {/* Header Hasil */}
          <header className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
              <BarChart3 className="h-6 w-6 text-[#3B49DF]" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#3B49DF]">Tahap 2</p>
              <h1 className="text-2xl font-extrabold text-[#1E3A8A] sm:text-3xl">Hasil Simulasi</h1>
            </div>
          </header>

          {/* Banner Status */}
          {banner.variant === 'warning' ? (
            <div className="flex items-start gap-4 rounded-3xl border border-red-200 bg-red-50 p-5 shadow-sm sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-red-100">
                <AlertTriangle className="h-6 w-6 text-[#EF4444]" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-red-600 sm:text-xl">{banner.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{banner.description}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-emerald-100">
                <CheckCircle2 className="h-6 w-6 text-[#10B981]" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-emerald-600 sm:text-xl">{banner.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{banner.description}</p>
              </div>
            </div>
          )}

          {/* Layout 2 kolom */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Kolom Kiri — Perbandingan Dampak */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Perbandingan Dampak</h3>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {/* POV Diri Sendiri */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF]">
                      <User className="h-5 w-5 text-[#3B49DF]" />
                    </span>
                    <h4 className="font-extrabold text-[#1E3A8A]">{impacts.selfTitle}</h4>
                  </div>
                  <ul className="space-y-2">
                    {impacts.self.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span
                          className={[
                            'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                            action === 'sebar' ? 'bg-[#EF4444]' : 'bg-[#10B981]',
                          ].join(' ')}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* POV Orang Lain */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100">
                      <Users className="h-5 w-5 text-violet-600" />
                    </span>
                    <h4 className="font-extrabold text-[#1E3A8A]">{impacts.otherTitle}</h4>
                  </div>
                  <ul className="space-y-2">
                    {impacts.others.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span
                          className={[
                            'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                            action === 'sebar' ? 'bg-[#EF4444]' : 'bg-[#10B981]',
                          ].join(' ')}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Kolom Kanan — Refleksi & Etika */}
            <div className="space-y-4">
              {/* Kotak Refleksi Singkat */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <label htmlFor="refleksi" className="mb-2 block text-sm font-extrabold text-[#1E3A8A]">
                  Kotak Refleksi Singkat
                </label>
                <textarea
                  id="refleksi"
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  rows={4}
                  placeholder="Apa pelajaran yang kamu dapat dari simulasi ini? ..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B49DF] focus:bg-white focus:ring-4 focus:ring-[#3B49DF]/10"
                />
              </div>

              {/* Kotak Pesan Etika — latar kuning lembut */}
              <div className="rounded-2xl border border-amber-200 bg-[#FEF9C3] p-5 shadow-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-amber-200">
                    <Lightbulb className="h-5 w-5 text-[#F59E0B]" />
                  </span>
                  <h4 className="font-extrabold text-amber-800">Pesan Etika</h4>
                </div>
                <p className="text-sm leading-relaxed text-amber-900/80">{ethics}</p>
              </div>

              {/* Tombol Aksi */}
              <button
                type="button"
                onClick={resetStage}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#3B49DF]/25 bg-white px-5 py-3 text-sm font-bold text-[#3B49DF] shadow-sm transition hover:bg-[#EEF2FF] hover:shadow active:scale-[0.99]"
              >
                ↻ Coba Pilihan Lain / Ulangi
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
