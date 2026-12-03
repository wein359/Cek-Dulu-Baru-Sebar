import { MoreVertical, Users } from 'lucide-react'
import { renderMessage } from '../utils/linkify.jsx'
import { WA_GROUP } from '../data/mockData'

export default function WhatsAppMockup({ message }) {
  return (
    <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#E9EDEF] shadow-sm">
      {/* Header biru tua ala grup chat */}
      <div className="flex items-center gap-3 bg-[#1E3A8A] px-4 py-3 text-white">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Users className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{WA_GROUP.name}</p>
          <p className="text-xs text-blue-100">{WA_GROUP.members}</p>
        </div>
        <MoreVertical className="h-5 w-5 shrink-0 opacity-80" />
      </div>

      {/* Area chat */}
      <div className="flex-1 space-y-2 p-4">
        <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-100 bg-white px-3 py-2 shadow-sm">
          <p className="mb-1 text-xs font-bold text-[#3B49DF]">{WA_GROUP.sender}</p>
          <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-800">
            {renderMessage(message)}
          </p>
          <p className="mt-1.5 text-right text-[10px] font-medium text-slate-400">{WA_GROUP.time}</p>
        </div>
      </div>
    </div>
  )
}
