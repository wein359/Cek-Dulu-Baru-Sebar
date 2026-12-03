import { useEffect, useRef, useState } from 'react'
import { Bot, Paperclip, Send } from 'lucide-react'
import { renderMessage } from '../utils/linkify.jsx'
import { generateBotReply, INITIAL_MESSAGES } from '../utils/chatbot'

let idCounter = 0
const nextId = (prefix) => `${prefix}-${Date.now()}-${idCounter++}`

export default function CekBerita() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  // Scroll ke pesan terakhir.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  const sendMessage = () => {
    const text = input.trim()
    if (!text) return

    const userMsg = { id: nextId('user'), role: 'user', text }
    const reply = generateBotReply(text)
    const botMsg = { id: nextId('bot'), role: 'bot', ...reply }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        {/* Kolom Kiri — Info Fitur */}
        <section className="flex flex-col justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#3B49DF] shadow-md shadow-indigo-500/25 ring-1 ring-[#3B49DF]/20">
            <Bot className="h-9 w-9 text-white" />
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-[#1E3A8A] sm:text-4xl">
            Asisten Cek Berita
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            Tanyakan kejanggalan sebuah pesan/berita dan dapatkan langkah verifikasi yang
            sederhana.
          </p>

          <ul className="mt-6 max-w-md space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B49DF]" />
              Langsung dijawab di perangkatmu — tanpa backend atau API eksternal.
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B49DF]" />
              Cukup ketik pertanyaan atau tempel tautan berita yang mencurigakan.
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B49DF]" />
              Hasil pengecekan tetap di layar ini (riwayat chat sementara).
            </li>
          </ul>
        </section>

        {/* Kolom Kanan — Antarmuka Chatbot Interaktif */}
        <section className="flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
          {/* Header chat */}
          <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF]">
              <Bot className="h-5 w-5 text-[#3B49DF]" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#1E3A8A]">Asisten Cek Berita</p>
              <p className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Online · respons lokal instan
              </p>
            </div>
          </div>

          {/* Jendela chat */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-[#F0F5FF]/60 to-white px-4 py-5">
            {messages.map((m) =>
              m.role === 'user' ? (
                // Bubble pengguna di kanan (biru muda)
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#DBEAFE] px-4 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm">
                    <p className="whitespace-pre-line break-words">{renderMessage(m.text)}</p>
                  </div>
                </div>
              ) : (
                // Bubble bot di kiri (putih)
                <div key={m.id} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B49DF]">
                    <Bot className="h-4 w-4 text-white" />
                  </span>
                  <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-100 bg-white px-4 py-3 shadow-sm">
                    <p className="mb-2 text-sm leading-relaxed text-slate-700">{m.intro}</p>
                    <ol className="space-y-2">
                      {m.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B49DF] text-[11px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span>
                            <span className="font-bold text-slate-800">{step.title}. </span>
                            {step.detail}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ),
            )}
            <div ref={endRef} />
          </div>

          {/* Input chat di bawah */}
          <div className="border-t border-slate-100 bg-white px-3 py-3">
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50/60 px-2 py-1.5 focus-within:border-[#3B49DF] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#3B49DF]/10">
              {/* Ikon klip kertas (lampiran) */}
              <button
                type="button"
                aria-label="Lampirkan"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <Paperclip className="h-5 w-5" />
              </button>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Tanyakan isu atau kirim link berita ..."
                className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-slate-400"
                aria-label="Tanyakan isu atau kirim link berita"
              />

              {/* Tombol kirim pesawat kertas biru */}
              <button
                type="button"
                onClick={sendMessage}
                disabled={!input.trim()}
                aria-label="Kirim pesan"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3B49DF] text-white shadow-sm transition hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
