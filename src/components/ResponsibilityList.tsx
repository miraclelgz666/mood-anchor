import type { Responsibility } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getCategoryLabel, getStreak, hasCheckedInToday, getLastCheckIn } from '@/lib/responsibilities'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Check, Trash2, Sprout, Dog, ClipboardCheck, CalendarCheck } from 'lucide-react'

interface ResponsibilityListProps {
  items: Responsibility[]
  onCheckIn: (id: string, note?: string) => void
  onDelete: (id: string) => void
}

const CATEGORY_ICON = {
  plant: Sprout,
  pet: Dog,
  daily_task: ClipboardCheck,
  weekly_task: CalendarCheck,
}

const CATEGORY_BG = {
  plant: 'bg-sage-50 text-sage-600',
  pet: 'bg-amber-50 text-amber-600',
  daily_task: 'bg-sky-50 text-sky-600',
  weekly_task: 'bg-rose-50 text-rose-500',
}

export function ResponsibilityList({ items, onCheckIn, onDelete }: ResponsibilityListProps) {
  if (items.length === 0) {
    return (
      <Card className="border-0">
        <CardContent className="py-10">
          <p className="text-center text-warm-400 text-sm">还没有小照料。添加一个真实的小照料对象，比如养一盆植物。</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const streak = getStreak(item.checkIns)
        const checkedToday = hasCheckedInToday(item.checkIns)
        const last = getLastCheckIn(item.checkIns)
        const Icon = CATEGORY_ICON[item.category]

        return (
          <Card key={item.id} className="border-0 hover:shadow-soft transition-shadow duration-300">
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${CATEGORY_BG[item.category]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-warm-900">{item.title}</h3>
                    <Badge variant="outline" className="text-[10px] border-warm-200 text-warm-500">
                      {getCategoryLabel(item.category)}
                    </Badge>
                  </div>
                  <p className="text-sm text-warm-500 leading-relaxed">{item.description}</p>
                  <div className="flex items-center gap-3 text-xs text-warm-400">
                    <span>连续 {streak} 天</span>
                    {last && <span>上次打卡：{format(last.date, 'MM-dd', { locale: zhCN })}</span>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0 ml-2">
                  <Button
                    size="sm"
                    variant={checkedToday ? 'secondary' : 'default'}
                    onClick={() => onCheckIn(item.id)}
                    disabled={checkedToday}
                    className="rounded-lg"
                  >
                    <Check className="w-3.5 h-3.5 mr-1" />
                    {checkedToday ? '已打卡' : '打卡'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(item.id)} className="text-warm-300 hover:text-coral-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
