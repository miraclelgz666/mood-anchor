import type { MoodEntry } from '@/types'
import { WeeklyReport } from '@/components/WeeklyReport'
import { EntryList } from '@/components/EntryList'

interface ReportPageProps {
  entries: MoodEntry[]
  onDelete: (id: string) => void
}

export function ReportPage({ entries, onDelete }: ReportPageProps) {
  return (
    <div className="space-y-5 pb-8">
      <div className="pt-2">
        <h1 className="text-xl font-bold text-warm-900">报告</h1>
        <p className="text-sm text-warm-400 mt-0.5">看见自己的情绪模式</p>
      </div>
      <WeeklyReport entries={entries} />
      <div>
        <h2 className="text-lg font-semibold text-warm-900 mb-3">全部记录</h2>
        <EntryList entries={entries} onDelete={onDelete} />
      </div>
    </div>
  )
}
