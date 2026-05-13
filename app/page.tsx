'use client'
import { useState, useEffect } from 'react'
import { vocabBlocks, VocabBlock } from '@/lib/vocabulary'
import WordCard from '@/components/WordCard'
import ProgressBar from '@/components/ProgressBar'

export default function DailyVocabPage() {
  const [currentBlock, setCurrentBlock] = useState(1)
  const [knownWords, setKnownWords] = useState<Set<number>>(new Set())
  const [selectedBlock, setSelectedBlock] = useState<VocabBlock | null>(null)
  const [showReading, setShowReading] = useState(true)
  const [showRomaji, setShowRomaji] = useState(false)

  useEffect(() => {
    const savedDay = localStorage.getItem('jp_currentDay')
    if (savedDay) setCurrentBlock(Math.min(parseInt(savedDay), 30))
  }, [])

  useEffect(() => {
    setSelectedBlock(vocabBlocks[currentBlock - 1])
    const savedKnown = localStorage.getItem(`jp_known_block_${currentBlock}`)
    setKnownWords(savedKnown ? new Set(JSON.parse(savedKnown)) : new Set())
  }, [currentBlock])

  const toggleKnown = (wordIndex: number, known: boolean) => {
    setKnownWords(prev => {
      const next = new Set(prev)
      if (known) next.add(wordIndex); else next.delete(wordIndex)
      localStorage.setItem(`jp_known_block_${currentBlock}`, JSON.stringify([...next]))
      return next
    })
  }

  const block = selectedBlock || vocabBlocks[0]

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="text-3xl">📚</span>
        <div>
          <h1 className="text-2xl font-bold text-[#ffb7c5]">Daily Vocabulary</h1>
          <p className="text-[#6b7280] text-sm">20 words per day · 30 days · 600 high-frequency words</p>
        </div>
      </div>

      <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[#ffd700] font-bold text-lg">Block {currentBlock} / 30</div>
            <div className="text-[#94a3b8] text-sm japanese">{block.theme}</div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setCurrentBlock(Math.max(1, currentBlock - 1))} disabled={currentBlock === 1}
              className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm">
              ← Prev
            </button>
            <button onClick={() => setCurrentBlock(Math.min(30, currentBlock + 1))} disabled={currentBlock === 30}
              className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm">
              Next →
            </button>
          </div>
        </div>
        <ProgressBar current={knownWords.size} total={20} color="green" />
        <div className="grid grid-cols-10 gap-1">
          {vocabBlocks.map((_, i) => {
            const num = i + 1
            const isActive = num === currentBlock
            const savedKnown = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem(`jp_known_block_${num}`) || '[]').length : 0
            const isComplete = savedKnown === 20
            return (
              <button key={num} onClick={() => setCurrentBlock(num)}
                className={`h-8 w-full rounded-md text-xs font-bold transition-all tabular-nums leading-none ${
                  isActive ? 'bg-[#ffb7c5] text-[#0a0a0f]'
                  : isComplete ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30'
                  : 'bg-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0] hover:bg-[#1f1f32]'
                }`}>{num}</button>
            )
          })}
        </div>
      </div>

      <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <div className="text-[#ffd700] font-semibold text-sm mb-1">Pareto Principle Applied</div>
            <p className="text-[#94a3b8] text-xs leading-relaxed">
              These 600 words are the top 20% of Japanese vocabulary covering ~80% of everyday conversation.
              Japanese has three scripts — each card shows kanji/kana (the real form), reading (hiragana/katakana), and romaji.
              Learn to recognize the Japanese form first, then the meaning.
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[#e2e8f0] font-semibold">
            Block {currentBlock}: <span className="text-[#ffb7c5] japanese">{block.theme}</span>
          </h2>
          <span className="text-[#6b7280] text-sm">{knownWords.size}/20 known</span>
        </div>
        {/* Page-level display toggles */}
        <div className="flex gap-2 mb-4">
          <button onClick={() => setShowReading(!showReading)}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
              showReading ? 'border-[#ffb7c5]/40 bg-[#ffb7c5]/10 text-[#ffb7c5]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'
            }`}>読み (Reading)</button>
          <button onClick={() => setShowRomaji(!showRomaji)}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
              showRomaji ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'
            }`}>Romaji</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {block.words.map((word, idx) => (
            <WordCard key={idx} word={word} index={idx} isKnown={knownWords.has(idx)} onToggleKnown={(k) => toggleKnown(idx, k)} showReading={showReading} showRomaji={showRomaji} />
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t border-[#1a1a28]">
        <button onClick={() => setCurrentBlock(Math.max(1, currentBlock - 1))} disabled={currentBlock === 1}
          className="px-6 py-2.5 rounded-xl border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          ← Previous Block
        </button>
        <button onClick={() => { const next = Math.min(30, currentBlock + 1); setCurrentBlock(next); localStorage.setItem('jp_currentDay', String(next)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          disabled={currentBlock === 30}
          className="px-6 py-2.5 rounded-xl bg-[#ffb7c5]/10 border border-[#ffb7c5]/30 text-[#ffb7c5] hover:bg-[#ffb7c5]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all font-medium">
          Next Block →
        </button>
      </div>
    </div>
  )
}
