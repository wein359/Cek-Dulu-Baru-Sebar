import {
  BookOpen,
  CircleCheck,
  Filter,
  GraduationCap,
  HeartHandshake,
  Info,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  ABOUT_PURPOSE,
  CEK_BERITA_GUIDE,
  PILLARS,
  SIMULASI_GUIDE,
} from '../data/mockData'

const PILLAR_ICONS = {
  Filter,
  HeartHandshake,
  ShieldCheck,
}

export default function Tentang({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Tentang */}
      <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B49DF]/20 bg-[#EEF2FF] px-3.5 py-1.5 text-xs font-bold text-[#3B49DF]">
          <Info className="h-3.5 w-3.5" />
          Tentang Platform
        </span>
        <div className="mt-4 flex items-start gap-4">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#3B49DF] shadow-sm sm:flex">
            <ShieldCheck className="h-7 w-7 text-white" />
          </span>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E3A8A] sm:text-4xl">
              Cek Dulu Baru Sebar
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#3B49DF]">
              Simulasi Etika Informasi & Literasi Digital
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600">{ABOUT_PURPOSE}</p>
      </section>

      {/* 3 Pilar Utama */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[#1E3A8A]">
          <Sparkles className="h-5 w-5 text-[#3B49DF]" />
          3 Pilar Utama
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || ShieldCheck
            return (
              <div
                key={pillar.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                  <Icon className="h-6 w-6 text-[#3B49DF]" />
                </span>
                <h3 className="mt-4 font-extrabold text-[#1E3A8A]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Panduan singkat */}
      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* Panduan Simulasi */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
              <GraduationCap className="h-5 w-5 text-[#3B49DF]" />
            </span>
            <h3 className="font-extrabold text-[#1E3A8A]">Cara Menggunakan Fitur Simulasi</h3>
          </div>
          <ol className="mt-4 space-y-3">
            {SIMULASI_GUIDE.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B49DF] text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => onNavigate?.('simulasi')}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#3B49DF] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          >
            <CircleCheck className="h-4 w-4" />
            Buka Simulasi
          </button>
        </div>

        {/* Panduan Asisten Cek Berita */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
              <BookOpen className="h-5 w-5 text-[#3B49DF]" />
            </span>
            <h3 className="font-extrabold text-[#1E3A8A]">Cara Menggunakan Asisten Cek Berita</h3>
          </div>
          <ol className="mt-4 space-y-3">
            {CEK_BERITA_GUIDE.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B49DF] text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => onNavigate?.('cek-berita')}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#3B49DF] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          >
            <ListChecks className="h-4 w-4" />
            Buka Cek Berita
          </button>
        </div>
      </section>
    </div>
  )
}
