'use client'
import { useState } from 'react'
import { slangConversations, SlangConversation } from '@/lib/slang-conversations'

export default function SlangHangPage() {
  const [selected, setSelected] = useState<SlangConversation | null>(null)
  const [revealed, setRevealed] = useState(0)
  const [showReading, setShowReading] = useState(false)
  const [showRomaji, setShowRomaji] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)
  const [expandedSlang, setExpandedSlang] = useState<string | null>(null)

  const selectConversation = (conv: SlangConversation) => {
    setSelected(conv); setRevealed(1); setShowReading(false); setShowRomaji(false); setShowTranslation(false)
  }

  if (selected) {
    const messages = selected.messages.slice(0, revealed)
    const isComplete = revealed >= selected.messages.length
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelected(null)} className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 transition-all text-sm">← Back</button>
          <h1 className="text-xl font-bold text-[#ffb7c5] flex items-center gap-2"><span>{selected.emoji}</span>{selected.title}</h1>
        </div>
        <div className="bg-[#1a1a28] border border-[#1a1a28] rounded-xl p-4">
          <div className="text-[#6b7280] text-xs uppercase font-medium mb-1">Scene</div>
          <p className="text-[#94a3b8] text-sm">{selected.setting}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {([['Reading', showReading, () => setShowReading(!showReading), 'ffb7c5'], ['Romaji', showRomaji, () => setShowRomaji(!showRomaji), '00d4ff'], ['Translation', showTranslation, () => setShowTranslation(!showTranslation), 'ffd700']] as [string, boolean, () => void, string][]).map(([label, active, toggle, color]) => (
            <button key={label} onClick={toggle}
              className={`px-4 py-2 rounded-lg text-sm border transition-all ${active ? `border-[#${color}]/40 bg-[#${color}]/10 text-[#${color}]` : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}>
              {label}
            </button>
          ))}
          <div className="ml-auto text-[#6b7280] text-sm self-center">{revealed} / {selected.messages.length}</div>
        </div>
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#ffb7c5]/20 flex items-center justify-center text-xs font-bold text-[#ffb7c5]">{msg.speaker.charAt(0)}</div>
                <div className="text-[#6b7280] text-xs font-medium">{msg.speaker}</div>
              </div>
              <div className="japanese text-xl font-medium text-[#e2e8f0] leading-relaxed">{msg.japanese}</div>
              {showReading && <div className="japanese text-sm text-[#ffb7c5]">{msg.reading}</div>}
              {showRomaji && <div className="text-[#94a3b8] text-xs italic">{msg.romaji}</div>}
              {showTranslation && <div className="text-[#94a3b8] text-sm italic">{msg.english}</div>}
              {msg.slangTerms && msg.slangTerms.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {msg.slangTerms.map((slang, j) => (
                    <button key={j} onClick={() => setExpandedSlang(expandedSlang === `${i}-${j}` ? null : `${i}-${j}`)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs hover:bg-[#ffd700]/20 transition-all">
                      <span className="japanese">{slang.term}</span><span>💬</span>
                    </button>
                  ))}
                  {msg.slangTerms.map((slang, j) => expandedSlang === `${i}-${j}` && (
                    <div key={`exp-${j}`} className="w-full bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-lg p-3 text-sm text-[#94a3b8]">
                      <span className="text-[#ffd700] japanese font-medium">{slang.term}</span> — {slang.explanation}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {!isComplete ? (
          <button onClick={() => setRevealed(prev => Math.min(prev + 1, selected.messages.length))}
            className="w-full py-3 rounded-xl bg-[#ffb7c5]/10 border border-[#ffb7c5]/30 text-[#ffb7c5] hover:bg-[#ffb7c5]/20 transition-all font-medium">
            Reveal Next Line →
          </button>
        ) : (
          <div className="bg-[#00ff88]/5 border border-[#00ff88]/20 rounded-xl p-4 text-center">
            <div className="text-[#00ff88] font-bold text-lg mb-1">🌸 Conversation Complete!</div>
            <p className="text-[#6b7280] text-sm">Review the highlighted slang terms to master natural Japanese speech</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🎭</span>
        <div>
          <h1 className="text-2xl font-bold text-[#ffb7c5]">Slang Hang</h1>
          <p className="text-[#6b7280] text-sm">Real native conversations — learn to sound less like a textbook</p>
        </div>
      </div>
      <div className="bg-[#00ff88]/5 border border-[#00ff88]/20 rounded-xl p-4">
        <p className="text-[#94a3b8] text-sm">Authentic Japanese conversations. Reveal one line at a time. Tap highlighted slang terms to understand what makes them natural.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {slangConversations.map((conv) => (
          <button key={conv.id} onClick={() => selectConversation(conv)}
            className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-5 text-left hover:border-[#00ff88]/30 hover:bg-[#00ff88]/5 transition-all group">
            <div className="flex items-start gap-3">
              <span className="text-3xl">{conv.emoji}</span>
              <div>
                <div className="text-[#e2e8f0] font-semibold group-hover:text-[#00ff88] transition-colors">{conv.title}</div>
                <div className="text-[#6b7280] text-sm mt-1 leading-relaxed">{conv.setting}</div>
                <div className="text-[#6b7280] text-xs mt-2">{conv.messages.length} lines</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
