'use client'
import { useState } from 'react'
import { Word } from '@/lib/vocabulary'

interface WordCardProps {
  word: Word
  index: number
  isKnown?: boolean
  onToggleKnown?: (k: boolean) => void
  showReading?: boolean
  showRomaji?: boolean
}

export default function WordCard({ word, index, isKnown, onToggleKnown, showReading = true, showRomaji = false }: WordCardProps) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex flex-col gap-2">
      {/* Card */}
      <div
        className="h-44 cursor-pointer select-none"
        onClick={() => setFlipped(!flipped)}
        style={{ perspective: '1000px' }}
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            position: 'relative',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Front */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}
            className={`rounded-xl border p-4 flex flex-col items-center justify-center gap-1 transition-all ${
              isKnown ? 'border-[#00ff88]/30 bg-[#00ff88]/5' : 'border-[#1a1a28] bg-[#12121a] hover:border-[#ffb7c5]/30'
            }`}
          >
            <div className="text-[#6b7280] text-xs mb-1">#{index + 1} · tap to reveal</div>
            <div className="japanese text-4xl font-medium text-[#e2e8f0]">{word.japanese}</div>
            {showReading && <div className="japanese text-sm text-[#ffb7c5] mt-1">{word.reading}</div>}
            {showRomaji && <div className="text-[#94a3b8] text-xs italic">{word.romaji}</div>}
          </div>

          {/* Back */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', position: 'absolute', inset: 0, transform: 'rotateY(180deg)' }}
            className={`rounded-xl border p-4 flex flex-col items-center justify-center gap-1 ${
              isKnown ? 'border-[#00ff88]/40 bg-[#00ff88]/5' : 'border-[#ffd700]/30 bg-[#ffd700]/5'
            }`}
          >
            <div className="japanese text-2xl font-medium text-[#e2e8f0]">{word.japanese}</div>
            <div className="japanese text-sm text-[#ffb7c5]">{word.reading}</div>
            <div className="text-[#94a3b8] text-xs italic">{word.romaji}</div>
            <div className="text-[#ffd700] text-base font-semibold text-center mt-1">{word.english}</div>
          </div>
        </div>
      </div>

      {/* Known toggle */}
      {onToggleKnown && (
        <button
          onClick={() => onToggleKnown(!isKnown)}
          className={`w-full py-1.5 text-xs rounded-lg border font-medium transition-all ${
            isKnown
              ? 'border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88]'
              : 'border-[#1a1a28] text-[#6b7280] hover:border-[#00ff88]/30 hover:text-[#00ff88]'
          }`}
        >
          {isKnown ? '✓ 知った' : '知った'}
        </button>
      )}
    </div>
  )
}
