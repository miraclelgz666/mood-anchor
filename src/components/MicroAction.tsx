import { useMemo, useState, useCallback } from 'react'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { MoodEntry } from '@/types'
import { getDailyAction } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Footprints, Ear, Handshake, ListTodo, Check } from 'lucide-react'

interface MicroActionProps {
  entries: MoodEntry[]
}

const CATEGORY_ICON = {
  movement: Footprints,
  sensory: Ear,
  connection: Handshake,
  task: ListTodo,
}

const CATEGORY_LABEL = {
  movement: '身体',
  sensory: '感官',
  connection: '连接',
  task: '事务',
}

const CATEGORY_BG = {
  movement: 'bg-sky-50 text-sky-600',
  sensory: 'bg-amber-50 text-amber-600',
  connection: 'bg-rose-50 text-rose-500',
  task: 'bg-sage-50 text-sage-600',
}

const DONE_KEY = 'mood-anchor-action-done'

function getDoneKey(): string {
  const today = format(Date.now(), 'yyyy-MM-dd')
  return `${DONE_KEY}-${today}`
}

export function MicroAction({ entries }: MicroActionProps) {
  const action = useMemo(() => getDailyAction(entries), [entries])
  const [done, setDone] = useState(() => {
    try {
      return localStorage.getItem(getDoneKey()) === '1'
    } catch {
      return false
    }
  })

  const handleDone = useCallback(() => {
    try {
      localStorage.setItem(getDoneKey(), '1')
    } catch {
      // ignore
    }
    setDone(true)
  }, [])

  const Icon = CATEGORY_ICON[action.category]

  return (
    <Card className={`border-0 overflow-hidden transition-colors duration-500 ${done ? 'bg-sage-50/60' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">今日微行动</CardTitle>
          <span className="text-xs text-warm-400">
            {format(Date.now(), 'MM月dd日 EEEE', { locale: zhCN })}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 p-2.5 rounded-xl ${CATEGORY_BG[action.category]}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className={`font-semibold ${done ? 'text-sage-700 line-through decoration-sage-300' : 'text-warm-900'}`}>{action.title}</h3>
              <Badge variant="outline" className="text-[10px] border-warm-200 text-warm-500">
                {CATEGORY_LABEL[action.category]}
              </Badge>
            </div>
            <p className={`text-sm leading-relaxed ${done ? 'text-sage-600/70' : 'text-warm-500'}`}>{action.description}</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-warm-400">
              <Clock className="w-3 h-3" />
              <span>约 {action.durationMin} 分钟</span>
            </div>
          </div>
        </div>

        {done ? (
          <div className="w-full rounded-xl h-10 flex items-center justify-center gap-1.5 text-sm text-sage-600 bg-sage-100/60">
            <Check className="w-4 h-4" />
            已完成
          </div>
        ) : (
          <Button onClick={handleDone} variant="outline" className="w-full rounded-xl border-warm-200 text-warm-700 hover:bg-warm-50 hover:border-warm-300">
            标记完成
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
