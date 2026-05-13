'use client'
import { useState } from 'react'
import { Word } from '@/lib/vocabulary'

interface WordCardProps { word: Word; index: number; isKnown?: boolean; onToggleKnown?: (k: boolean) => void }

export default function WordCard({ word, index, isKnown, onToggleKnown }: WordCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [showReading, setShowReading] = useState(true)
  const [showRomaji, setShowRomaji] = useState(false)

  return (
    <div className="flex flex-col gap-2">
      <div className={`flip-card h-44 ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        <div className="flip-card-inner w-full h-full">
          <div className={`flip-card-front w-full h-full rounded-xl border p-4 flex flex-col items-center justify-center gap-1 cursor-pointer select-none transition-all ${
            isKnown ? 'border-[#00ff88]/30 bg-[#00ff88]/5' : 'border-[#1a1a28] bg-[#12121a] hover:border-[#ffb7c5]/30 hover:bg-[#ffb7c5]/5'
          }`}>
            <div className="text-[#6b7280] text-xs mb-1">#{index + 1} · tap to reveal</div>
            <div className="japanese text-4xl font-medium text-[#e2e8f0]">{word.japanese}</div>
            {showReading && <div className="japanese text-sm text-[#ffb7c5]">{word.reading}</div>}
            {showRomaji && <div className="text-[#94a3b8] text-xs italic">{word.romaji}</div>}
          </div>
          <div className={`flip-card-back w-full h-full rounded-xl border p-4 flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
            isKnown ? 'border-[#00ff88]/40 bg-[#00ff88]/8' : 'border-[#ffd700]/30 bg-[#ffd700]/5'
          }`}>
            <div className="japanese text-2xl font-medium text-[#e2e8f0]">{word.japanese}</div>
            <div className="japanese text-sm text-[#ffb7c5]">{word.reading}</div>
            <div className="text-[#94a3b8] text-xs italic">{word.romaji}</div>
            <div className="text-[#ffd700] text-base font-semibold text-center mt-1">{word.english}</div>
          </div>
        </div>
      </div>
      <div className="flex gap-1.5">
        <button onClick={(e) => { e.stopPropagation(); setShowReading(!showReading) }}
          className={`flex-1 py-1.5 text-xs rounded-lg border transition-all ${showReading ? 'border-[#ffb7c5]/40 text-[#ffb7c5]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}>
          読み
        </button>
        <button onClick={(e) => { e.stopPropagation(); setShowRomaji(!showRomaji) }}
          className={`flex-1 py-1.5 text-xs rounded-lg border transition-all ${showRomaji ? 'border-[#00d4ff]/40 text-[#00d4ff]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}>
          Romaji
        </button>
        {onToggleKnown && (
          <button onClick={(e) => { e.stopPropagation(); onToggleKnown(!isKnown) }}
            className={`flex-1 py-1.5 text-xs rounded-lg border font-medium transition-all ${
              isKnown ? 'border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88]' : 'border-[#1a1a28] text-[#6b7280] hover:border-[#00ff88]/30 hover:text-[#00ff88]'
            }`}>
            {isKnown ? '✓ 知った' : '知った'}
          </button>
        )}
      </div>
    </div>
  )
}
