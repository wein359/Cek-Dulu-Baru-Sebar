import 'dotenv/config'

export const config = {
  port: Number(process.env.PORT) || 4000,
  // Kosong = penyimpanan memori. Isi dengan connection string Supabase/PostgreSQL untuk data permanen.
  databaseUrl: process.env.DATABASE_URL?.trim() || '',
  // Supabase mewajibkan SSL; otomatis aktif untuk host *.supabase.co / *.supabase.com.
  databaseSsl:
    process.env.DATABASE_SSL === 'true' ||
    (process.env.DATABASE_SSL !== 'false' && /supabase\.(co|com)/.test(process.env.DATABASE_URL || '')),
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
}
