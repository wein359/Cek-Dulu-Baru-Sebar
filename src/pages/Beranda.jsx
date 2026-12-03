import { useState } from 'react'
import { CirclePlus, Megaphone, Shield, Sparkles } from 'lucide-react'
import DigitalLiteracyIllustration from '../components/DigitalLiteracyIllustration'
import { DEFAULT_MESSAGE, QUICK_SCENARIOS } from '../data/mockData'

const SCENARIO_ICONS = {
  Megaphone,
  Shield,
  CirclePlus,
}

export default function Beranda({ onStartSimulation }) {
  const [input, setInput] = useState('')

  const pickScenario = (scenario) => {
    setInput(scenario.message)
  }

  const startSimulation = () => {
    const message = input.trim() || DEFAULT_MESSAGE
    onStartSimulation(message)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:px-8">
      {/* Hero Section 2 kolom */}
      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Kiri */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B49DF]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#3B49DF] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Simulasi Etika Informasi
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#3B49DF] sm:text-5xl lg:text-6xl">
            Cek Dulu Baru Sebar
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Uji keputusanmu sebelum meneruskan sebuah informasi. Lihat dampaknya bagi diri
            sendiri dan orang lain, agar kita jadi pengguna informasi yang lebih bijak.
          </p>
        </div>

        {/* Kanan — ilustrasi vektor */}
        <div>
          <DigitalLiteracyIllustration />
        </div>
      </section>

      {/* Input Card — kotak aksi utama */}
      <section className="mt-10 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
        <label htmlFor="isu-input" className="mb-2 block text-sm font-bold text-slate-700">
          Masukkan isu atau pesan yang ingin kamu uji:
        </label>

        <textarea
          id="isu-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          placeholder="Ketik atau tempel isu di sini ..."
          className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B49DF] focus:bg-white focus:ring-4 focus:ring-[#3B49DF]/10"
        />

        {/* Pilihan skenario cepat */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Skenario cepat
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_SCENARIOS.map((scenario) => {
              const Icon = SCENARIO_ICONS[scenario.icon] || Megaphone
              const active = input === scenario.message
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => pickScenario(scenario)}
                  aria-pressed={active}
                  className={[
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition',
                    active
                      ? 'border-[#3B49DF] bg-[#EEF2FF] text-[#3B49DF]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[#3B49DF]/40 hover:bg-slate-50 hover:text-[#3B49DF]',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4" />
                  {scenario.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tombol utama */}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={startSimulation}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#3B49DF] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:shadow-lg hover:brightness-105 active:scale-[0.99] sm:w-auto"
          >
            ▶ Mulai Simulasi
          </button>
        </div>
      </section>
    </div>
  )
}
