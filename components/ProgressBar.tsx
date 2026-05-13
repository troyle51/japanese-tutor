interface ProgressBarProps { current: number; total: number; color?: 'sakura' | 'gold' | 'green' }
export default function ProgressBar({ current, total, color = 'sakura' }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100)
  const colorMap = { sakura: 'bg-[#ffb7c5]', gold: 'bg-[#ffd700]', green: 'bg-[#00ff88]' }
  const bgMap = { sakura: 'bg-[#ffb7c5]/20 text-[#ffb7c5]', gold: 'bg-[#ffd700]/20 text-[#ffd700]', green: 'bg-[#00ff88]/20 text-[#00ff88]' }
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-[#94a3b8]">
        <span>{current} / {total} words</span>
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${bgMap[color]}`}>{pct}%</span>
      </div>
      <div className="h-2 bg-[#1a1a28] rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-500 ${colorMap[color]}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
