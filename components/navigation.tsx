'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: '毎日の単語', labelEn: 'Daily Vocab', emoji: '📚' },
  { href: '/tiny-lesson', label: '場面別', labelEn: 'Tiny Lesson', emoji: '💬' },
  { href: '/slang-hang', label: '生の会話', labelEn: 'Slang Hang', emoji: '🎭' },
  { href: '/vocab-story', label: '単語物語', labelEn: 'Vocab Story', emoji: '📖' },
]

export default function Navigation() {
  const pathname = usePathname()
  return (
    <nav className="sticky top-0 z-50 border-b border-[#1a1a28] bg-[#0a0a0f]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <div>
              <div className="text-[#ffb7c5] font-bold text-sm leading-tight japanese">日本語 Tutor</div>
              <div className="text-[#6b7280] text-xs">Japanese in 30 Days</div>
            </div>
          </Link>
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive ? 'bg-[#ffb7c5]/10 text-[#ffb7c5] border border-[#ffb7c5]/30'
                    : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1a1a28]'
                  }`}>
                  <span>{item.emoji}</span><span>{item.labelEn}</span>
                </Link>
              )
            })}
          </div>
        </div>
        <div className="sm:hidden flex gap-1 pb-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}
                className={`flex-1 flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive ? 'bg-[#ffb7c5]/10 text-[#ffb7c5]' : 'text-[#6b7280] hover:text-[#e2e8f0]'
                }`}>
                <span className="text-base">{item.emoji}</span>
                <span>{item.labelEn}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
