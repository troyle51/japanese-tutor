'use client'
import { useState } from 'react'
import { vocabStories } from '@/lib/vocab-stories'
import { vocabBlocks } from '@/lib/vocabulary'

export default function VocabStoryPage() {
  const [selectedBlock, setSelectedBlock] = useState<number | null>(null)
  const [showReading, setShowReading] = useState(false)
  const [showRomaji, setShowRomaji] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)

  type ToggleItem = [string, boolean, () => void, string]

  const story = selectedBlock ? vocabStories.find(s => s.block === selectedBlock) : null
  const block = selectedBlock ? vocabBlocks[selectedBlock - 1] : null

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="text-3xl">📖</span>
        <div>
          <h1 className="text-2xl font-bold text-[#ffb7c5]">Vocab Story</h1>
          <p className="text-[#6b7280] text-sm">Short stories using your daily vocabulary — context makes words stick</p>
        </div>
      </div>
      <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-3">
        <div className="text-[#94a3b8] text-sm">Select a vocab block to read its story:</div>
        <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
            <button key={num} onClick={() => setSelectedBlock(num)}
              className={`aspect-square rounded-lg text-sm font-bold transition-all ${
                selectedBlock === num ? 'bg-[#ffb7c5] text-[#0a0a0f]' : 'bg-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0] hover:bg-[#1f1f32]'
              }`}>{num}</button>
          ))}
        </div>
      </div>

      {story && block ? (
        <div className="space-y-6">
          <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[#6b7280] text-xs uppercase font-medium mb-1">Block {story.block} · {block.theme}</div>
                <h2 className="japanese text-2xl font-bold text-[#e2e8f0]">{story.title}</h2>
                <p className="text-[#6b7280] text-sm mt-0.5">{story.titleEnglish}</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                {([['Reading', showReading, () => setShowReading(!showReading), 'ffb7c5'], ['Romaji', showRomaji, () => setShowRomaji(!showRomaji), '00d4ff'], ['English', showTranslation, () => setShowTranslation(!showTranslation), 'ffd700']] as ToggleItem[]).map(([label, active, toggle, color]) => (
                  <button key={label} onClick={toggle}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${active ? `border-[#${color}]/40 bg-[#${color}]/10 text-[#${color}]` : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="japanese text-lg leading-relaxed text-[#e2e8f0] p-4 bg-[#1a1a28] rounded-lg">{story.text}</div>
              {showReading && <div className="japanese text-sm leading-relaxed text-[#ffb7c5] p-4 bg-[#ffb7c5]/5 rounded-lg border border-[#ffb7c5]/10">{story.reading}</div>}
              {showRomaji && <div className="text-[#94a3b8] text-sm leading-relaxed italic p-4 bg-[#00d4ff]/5 rounded-lg border border-[#00d4ff]/10">{story.romaji}</div>}
              {showTranslation && <div className="text-[#94a3b8] text-sm leading-relaxed italic p-4 bg-[#ffd700]/5 rounded-lg border border-[#ffd700]/10">{story.translation}</div>}
            </div>
          </div>
          <div>
            <h3 className="text-[#ffd700] font-semibold mb-3">📝 Block {block.block} Vocabulary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {block.words.map((word, i) => (
                <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-lg p-3 hover:border-[#ffb7c5]/20 transition-all">
                  <div className="japanese text-xl font-medium text-[#e2e8f0]">{word.japanese}</div>
                  <div className="japanese text-xs text-[#ffb7c5]">{word.reading}</div>
                  <div className="text-[#6b7280] text-xs mt-0.5">{word.english}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-between">
            <button onClick={() => setSelectedBlock(Math.max(1, (selectedBlock || 1) - 1))} disabled={(selectedBlock || 1) === 1}
              className="px-5 py-2 rounded-xl border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm">
              ← Previous Story
            </button>
            <button onClick={() => setSelectedBlock(Math.min(30, (selectedBlock || 1) + 1))} disabled={(selectedBlock || 1) === 30}
              className="px-5 py-2 rounded-xl bg-[#ffb7c5]/10 border border-[#ffb7c5]/30 text-[#ffb7c5] hover:bg-[#ffb7c5]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium">
              Next Story →
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-[#6b7280]">
          <div className="text-6xl mb-4">🌸</div>
          <p>Select a block above to read its story</p>
          <p className="text-sm mt-2">Each story uses vocabulary from that block in natural Japanese context</p>
        </div>
      )}
    </div>
  )
}
