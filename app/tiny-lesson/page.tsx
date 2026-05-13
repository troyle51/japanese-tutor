'use client'
import { useState } from 'react'
import { tinyLessons, TinyLesson } from '@/lib/tiny-lessons'

export default function TinyLessonPage() {
  const [selected, setSelected] = useState<TinyLesson | null>(null)
  const [showReading, setShowReading] = useState(true)
  const [showRomaji, setShowRomaji] = useState(false)
  const [showTranslation, setShowTranslation] = useState(true)

  if (selected) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelected(null)} className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#ffb7c5] hover:border-[#ffb7c5]/30 transition-all text-sm">← Back</button>
          <h1 className="text-xl font-bold text-[#ffb7c5] flex items-center gap-2"><span>{selected.emoji}</span>{selected.situation}</h1>
        </div>

        <div className="bg-[#ffb7c5]/5 border border-[#ffb7c5]/20 rounded-xl p-4">
          <div className="flex items-start gap-2"><span>💡</span><p className="text-[#94a3b8] text-sm">{selected.tip}</p></div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {([['読み', showReading, () => setShowReading(!showReading), 'ffb7c5'], ['Romaji', showRomaji, () => setShowRomaji(!showRomaji), '00d4ff'], ['English', showTranslation, () => setShowTranslation(!showTranslation), 'ffd700']] as [string, boolean, () => void, string][]).map(([label, active, toggle, color]) => (
            <button key={label} onClick={toggle}
              className={`px-4 py-2 rounded-lg text-sm border transition-all ${active ? `border-[#${color}]/40 bg-[#${color}]/10 text-[#${color}]` : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}>
              {label}
            </button>
          ))}
        </div>

        <div>
          <h2 className="text-[#ffd700] font-bold text-lg mb-4">📝 Vocabulary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {selected.vocabulary.map((word, i) => (
              <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 hover:border-[#ffb7c5]/30 transition-all">
                <div className="japanese text-2xl font-medium text-[#e2e8f0] mb-0.5">{word.japanese}</div>
                {showReading && <div className="japanese text-sm text-[#ffb7c5]">{word.reading}</div>}
                {showRomaji && <div className="text-[#94a3b8] text-xs italic">{word.romaji}</div>}
                {showTranslation && <div className="text-[#94a3b8] text-sm mt-1">{word.english}</div>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[#00ff88] font-bold text-lg mb-4">💬 Key Phrases</h2>
          <div className="space-y-3">
            {selected.phrases.map((phrase, i) => (
              <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 hover:border-[#00ff88]/20 transition-all">
                <div className="japanese text-lg font-medium text-[#e2e8f0]">{phrase.japanese}</div>
                {showReading && <div className="japanese text-sm text-[#ffb7c5] mt-0.5">{phrase.reading}</div>}
                {showRomaji && <div className="text-[#94a3b8] text-xs italic mt-0.5">{phrase.romaji}</div>}
                {showTranslation && <div className="text-[#94a3b8] text-sm mt-1">{phrase.english}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="text-3xl">💬</span>
        <div>
          <h1 className="text-2xl font-bold text-[#ffb7c5]">Tiny Lesson</h1>
          <p className="text-[#6b7280] text-sm">Situation-based vocab — learn what you need, when you need it</p>
        </div>
      </div>
      <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-xl p-4">
        <p className="text-[#94a3b8] text-sm">Choose a real-life situation. You get essential vocabulary, key phrases, and a cultural tip to sound natural in Japan.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tinyLessons.map((lesson) => (
          <button key={lesson.id} onClick={() => setSelected(lesson)}
            className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-5 text-left hover:border-[#ffb7c5]/40 hover:bg-[#ffb7c5]/5 transition-all group">
            <div className="flex items-start gap-3">
              <span className="text-3xl">{lesson.emoji}</span>
              <div>
                <div className="text-[#e2e8f0] font-semibold group-hover:text-[#ffb7c5] transition-colors">{lesson.situation}</div>
                <div className="text-[#6b7280] text-sm mt-1">{lesson.vocabulary.length} words · {lesson.phrases.length} phrases</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
