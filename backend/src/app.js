import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { config } from './config.js'
import { HttpError } from './errors.js'
import { contentRouter } from './routes/content.js'
import { cekBeritaRouter } from './routes/cekBerita.js'
import { simulationsRouter } from './routes/simulations.js'
import { statsRouter } from './routes/stats.js'

export function createApp(store) {
  const app = express()
  app.disable('x-powered-by')
  app.use(helmet())
  app.use(cors({ origin: config.corsOrigins }))
  app.use(express.json({ limit: '100kb' }))
  app.use('/api', rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }))

  app.get('/api/health', async (_req, res) => {
    try {
      await store.health()
      res.json({ status: 'ok', storage: store.kind })
    } catch {
      res.status(503).json({ status: 'degraded', storage: store.kind })
    }
  })

  app.use('/api', contentRouter(store))
  app.use('/api/cek-berita', cekBeritaRouter(store))
  app.use('/api/simulations', simulationsRouter(store))
  app.use('/api/stats', statsRouter(store))

  app.use('/api', (_req, _res, next) => next(new HttpError(404, 'Endpoint tidak ditemukan')))

  // Produksi: sajikan hasil build frontend (../dist) dari server yang sama.
  const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist')
  if (fs.existsSync(path.join(dist, 'index.html'))) {
    app.use(express.static(dist))
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
  }

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.name === 'ZodError') {
      return res.status(400).json({
        error: 'Input tidak valid',
        details: err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      })
    }
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON tidak valid' })
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Payload terlalu besar' })
    const status = err.status || 500
    if (status >= 500) console.error(err)
    res.status(status).json({ error: status >= 500 ? 'Terjadi kesalahan pada server' : err.message })
  })

  return app
}
