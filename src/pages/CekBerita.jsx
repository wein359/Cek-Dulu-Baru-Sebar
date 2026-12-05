import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  CircleCheck,
  CircleExclamationPoint,
  Link,
  Paperclip,
  Pencil,
  Send,
  X,
} from 'lucide-react'
import RobotIllustration from '../components/RobotIllustration'
import { renderMessage } from '../utils/linkify.jsx'
import { generateBotReply } from '../utils/chatbot'
import { CEK_BERITA_GUIDE, CEK_CASE_1, CEK_CASE_2 } from '../data/mockData'

let idCounter = 0
const nextId = (prefix) => `${prefix}-${Date.now()}-${idCounter++}`

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/i

function autoAttachmentFromText(text) {
  const m = text.match(URL_REGEX)
  if (!m) return null
  const url = m[0].replace(/[.,;:!?)\]}'"]+$/, '')
  return { type: 'link', name: url, url }
}

export default function CekBerita() {
  const [messages, setMessages] = useState([]) // { id, role, text, attachment, reply }
  const [input, setInput] = useState('')
  const [pendingAttachment, setPendingAttachment] = useState(null) // { name }
  const fileInputRef = useRef(null)
  const endRef = useRef(null)

  // Scroll ke pesan terakhir.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  const sendMessage = (rawText, attachment = null) => {
    const text = String(rawText || '').trim()
    if (!text && !attachment) return

    const mergedAttachment = attachment || pendingAttachment || autoAttachmentFromText(text)
    const attachmentUrls = mergedAttachment?.url ? [mergedAttachment.url] : []

    const userMsg = {
      id: nextId('user'),
      role: 'user',
      text,
      attachment: mergedAttachment || null,
    }
    const reply = generateBotReply(
      [text, mergedAttachment?.name, mergedAttachment?.url].filter(Boolean).join(' '),
      attachmentUrls,
    )
    const botMsg = { id: nextId('bot'), role: 'bot', reply }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
    setPendingAttachment(null)
  }

  const sendCurrent = () => {
    sendMessage(input)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendCurrent()
    }
  }

  const sendCase = (caseData) => {
    sendMessage(caseData.userText, caseData.attachment)
  }

  const removeAttachment = (messageId) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, attachment: null } : m)),
    )
  }

  const onPickFile = (e) => {
    const file = e.target.files?.[0]
    if (file) setPendingAttachment({ name: file.name, type: 'file' })
    e.target.value = ''
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        {/* ================= KOLOM KIRI (~35%) ================= */}
        <section className="flex flex-col justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B49DF] shadow-sm">
            <Bot className="h-8 w-8 text-white" />
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#1E3A8A] sm:text-4xl">
            Asisten Cek Berita
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">{CEK_BERITA_GUIDE}</p>

          <div className="mt-6">
            <RobotIllustration />
          </div>
        </section>

        {/* ================= KOLOM KANAN (~65%) — CHATBOX ================= */}
        <section className="flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          {/* Jendela chat putih */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-[#F0F5FF]/60 to-white px-4 py-5">
            {messages.map((m) =>
              m.role === 'user' ? (
                /* ---- Bubble pengguna (kanan, biru muda #DBEAFE) ---- */
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#DBEAFE] px-4 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm">
                    {/* kotak lampiran/tautan di bagian atas + tombol × */}
                    {m.attachment && (
                      <div className="mb-2 flex items-center gap-2 rounded-xl border border-[#3B49DF]/15 bg-white/70 px-2.5 py-1.5">
                        {m.attachment.type === 'link' ? (
                          <Link className="h-3.5 w-3.5 shrink-0 text-[#3B49DF]" />
                        ) : (
                          <Paperclip className="h-3.5 w-3.5 shrink-0 text-[#3B49DF]" />
                        )}
                        <span className="min-w-0 flex-1 truncate text-xs font-medium text-[#3B49DF]">
                          {m.attachment.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeAttachment(m.id)}
                          aria-label="Hapus lampiran"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white hover:text-slate-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                    {m.text && <p className="whitespace-pre-line break-words">{renderMessage(m.text)}</p>}
                  </div>
                </div>
              ) : (
                /* ---- Bubble balasan asisten (kiri, putih + avatar robot biru) ---- */
                <div key={m.id} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B49DF]">
                    <Bot className="h-4 w-4 text-white" />
                  </span>
                  <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-100 bg-white px-4 py-3 shadow-sm">
                    <BotReply reply={m.reply} />
                  </div>
                </div>
              ),
            )}
            <div ref={endRef} />
          </div>

          {/* ================= 2 TOMBOL CONTOH KASUS CEPAT ================= */}
          <div className="border-t border-slate-100 bg-white px-3 pt-3">
            <div className="flex flex-wrap gap-2">
              {/* Kasus 1 */}
              <button
                type="button"
                onClick={() => sendCase(CEK_CASE_1)}
                className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/25 bg-[#FEE2E2] px-3.5 py-2 text-xs font-bold text-[#B91C1C] transition hover:bg-[#FEE2E2]/70 hover:shadow-sm"
              >
                <Pencil className="h-3.5 w-3.5" />
                {CEK_CASE_1.pillLabel}
              </button>

              {/* Kasus 2 */}
              <button
                type="button"
                onClick={() => sendCase(CEK_CASE_2)}
                className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/25 bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#15803D] transition hover:bg-[#DCFCE7]/70 hover:shadow-sm"
              >
                <Link className="h-3.5 w-3.5" />
                {CEK_CASE_2.pillLabel}
              </button>
            </div>
          </div>

          {/* ================= INPUT BAR ================= */}
          <div className="bg-white px-3 py-3">
            {/* lampiran tertunda */}
            {pendingAttachment && (
              <div className="mb-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5">
                <Paperclip className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600">
                  {pendingAttachment.name}
                </span>
                <button
                  type="button"
                  onClick={() => setPendingAttachment(null)}
                  aria-label="Hapus lampiran"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50/60 px-2 py-1.5 focus-within:border-[#3B49DF] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#3B49DF]/10">
              {/* ikon klip kertas */}
              <button
                type="button"
                aria-label="Lampirkan"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <Paperclip className="h-5 w-5" />
              </button>
              <input ref={fileInputRef} type="file" className="hidden" onChange={onPickFile} />

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Tanyakan isu atau kirim link berita ..."
                className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-slate-400"
                aria-label="Tanyakan isu atau kirim link berita"
              />

              {/* tombol kotak ungu + pesawat kertas putih */}
              <button
                type="button"
                onClick={sendCurrent}
                disabled={!input.trim() && !pendingAttachment}
                aria-label="Kirim pesan"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#3B49DF] text-white shadow-sm transition hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-40"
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

/* ---------------- Balasan asisten: banner + daftar 4 poin bernomor ---------------- */
function BotReply({ reply }) {
  const verified = reply.verdict === 'verified'
  const numberColor = verified ? '#22C55E' : '#3B49DF'

  return (
    <div>
      {/* Banner status */}
      {verified ? (
        <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-[#22C55E]/20 bg-[#DCFCE7] px-3 py-2.5">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
          <div>
            <p className="text-sm font-extrabold text-[#15803D]">{reply.bannerTitle}</p>
            <p className="text-xs font-medium text-[#15803D]/80">{reply.bannerNote}</p>
          </div>
        </div>
      ) : (
        <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-[#EF4444]/20 bg-[#FEE2E2] px-3 py-2.5">
          <CircleExclamationPoint className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
          <div>
            <p className="text-sm font-extrabold text-[#B91C1C]">{reply.bannerTitle}</p>
            <p className="text-xs font-medium text-[#B91C1C]/80">{reply.bannerNote}</p>
          </div>
        </div>
      )}

      <p className="mb-2 text-sm leading-relaxed text-slate-700">{reply.intro}</p>

      {/* Daftar 4 poin bernomor */}
      <ol className="space-y-2">
        {reply.steps.map((step, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
            <span
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: numberColor }}
            >
              {i + 1}
            </span>
            <span className="break-words">{renderMessage(step)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
