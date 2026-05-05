import type { MoodEntry, Responsibility } from '@/types'
import { MicroAction } from '@/components/MicroAction'
import { GroundingTool } from '@/components/GroundingTool'
import { EntryList } from '@/components/EntryList'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PenLine, BarChart3, Sprout, ChevronRight, Feather } from 'lucide-react'
import { getStreak } from '@/lib/responsibilities'

interface HomePageProps {
  entries: MoodEntry[]
  responsibilities: Responsibility[]
  onDelete: (id: string) => void
  onNavigate: (page: string) => void
}

export function HomePage({ entries, responsibilities, onDelete, onNavigate }: HomePageProps) {
  const recentEntries = entries.slice(0, 3)
  const totalRespStreak = responsibilities.reduce((sum, r) => sum + getStreak(r.checkIns), 0)

  return (
    <div className="space-y-5 pb-8">
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-warm-900 tracking-tight">MoodAnchor</h1>
        <p className="text-sm text-warm-500 mt-1">慢慢来，一切都还来得及。</p>
      </div>

      <MicroAction entries={entries} />

      <GroundingTool entries={entries} />

      <Card
        className="cursor-pointer hover:shadow-glow transition-all duration-300 border-0"
        onClick={() => onNavigate('release')}
      >
        <CardContent className="py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-orange-50">
                <Feather className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="font-semibold text-warm-900">释放室</h3>
                <p className="text-sm text-warm-500">
                  写下来，销毁它，让它过去
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-warm-400" />
          </div>
        </CardContent>
      </Card>

      <Card
        className="cursor-pointer hover:shadow-glow transition-all duration-300 border-0"
        onClick={() => onNavigate('responsibility')}
      >
        <CardContent className="py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sage-50">
                <Sprout className="w-5 h-5 text-sage-500" />
              </div>
              <div>
                <h3 className="font-semibold text-warm-900">小照料</h3>
                <p className="text-sm text-warm-500">
                  {responsibilities.length === 0
                    ? '添加一个小照料，重建连接'
                    : `${responsibilities.length} 个照料对象，累计 ${totalRespStreak} 天打卡`}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-warm-400" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Button onClick={() => onNavigate('record')} className="h-auto py-4 flex flex-col gap-2 rounded-2xl">
          <PenLine className="w-5 h-5" />
          <span>记录当下</span>
        </Button>
        <Button variant="secondary" onClick={() => onNavigate('report')} className="h-auto py-4 flex flex-col gap-2 rounded-2xl">
          <BarChart3 className="w-5 h-5" />
          <span>查看报告</span>
        </Button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-warm-900">最近记录</h2>
          {entries.length > 3 && (
            <Button variant="ghost" size="sm" onClick={() => onNavigate('report')}>
              查看全部
            </Button>
          )}
        </div>
        <EntryList entries={recentEntries} onDelete={onDelete} />
      </div>
    </div>
  )
}
