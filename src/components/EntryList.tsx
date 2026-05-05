import { useState } from 'react'
import { format, isToday, isYesterday, isThisWeek, isSameWeek, subWeeks } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { MoodEntry } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2, ChevronDown } from 'lucide-react'

interface EntryListProps {
  entries: MoodEntry[]
  onDelete: (id: string) => void
}

const INTENSITY_COLOR: Record<number, string> = {
  1: 'bg-emerald-300',
  2: 'bg-emerald-300',
  3: 'bg-emerald-300',
  4: 'bg-amber-300',
  5: 'bg-amber-300',
  6: 'bg-amber-300',
  7: 'bg-coral-300',
  8: 'bg-coral-400',
  9: 'bg-coral-400',
  10: 'bg-coral-500',
}

function isLastWeekCustom(timestamp: number): boolean {
  return isSameWeek(new Date(timestamp), subWeeks(new Date(), 1), { weekStartsOn: 1 })
}

function getGroupLabel(timestamp: number): string {
  if (isToday(timestamp)) return '今天'
  if (isYesterday(timestamp)) return '昨天'
  if (isThisWeek(timestamp, { weekStartsOn: 1 })) return '本周'
  if (isLastWeekCustom(timestamp)) return '上周'
  return '更早'
}

function groupEntries(entries: MoodEntry[]): Record<string, MoodEntry[]> {
  const groups: Record<string, MoodEntry[]> = {}
  const order = ['今天', '昨天', '本周', '上周', '更早']

  for (const entry of entries) {
    const label = getGroupLabel(entry.timestamp)
    groups[label] = groups[label] || []
    groups[label].push(entry)
  }

  const sorted: Record<string, MoodEntry[]> = {}
  for (const label of order) {
    if (groups[label]) {
      sorted[label] = groups[label]
    }
  }
  return sorted
}

function getSummary(entry: MoodEntry): string | null {
  const parts: string[] = []
  if (entry.location !== '未填写') parts.push(entry.location)
  if (entry.activity !== '未填写') parts.push(entry.activity)
  if (entry.people !== '未填写') parts.push(entry.people)
  if (entry.bodySensation !== '未填写') parts.push(entry.bodySensation)
  if (entry.note) parts.push(entry.note)
  return parts.length > 0 ? parts.join(' · ') : null
}

export function EntryList({ entries, onDelete }: EntryListProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  if (entries.length === 0) {
    return (
      <Card className="border-0">
        <CardContent className="py-8">
          <p className="text-center text-warm-400 text-sm">还没有记录。点击「记录」开始第一条。</p>
        </CardContent>
      </Card>
    )
  }

  const groups = groupEntries(entries)

  return (
    <div className="space-y-5">
      {Object.entries(groups).map(([label, groupEntries]) => (
        <div key={label} className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-warm-600">{label}</h3>
            <div className="flex-1 h-px bg-warm-100" />
            <span className="text-xs text-warm-400">{groupEntries.length} 条</span>
          </div>
          <div className="space-y-3">
            {groupEntries.map((entry) => {
              const isExpanded = expandedIds.has(entry.id)
              const summary = getSummary(entry)
              const hasDetail =
                entry.location !== '未填写' ||
                entry.activity !== '未填写' ||
                entry.people !== '未填写' ||
                entry.bodySensation !== '未填写' ||
                !!entry.note

              return (
                <Card
                  key={entry.id}
                  className={`border-0 hover:shadow-soft transition-all duration-300 ${hasDetail ? 'cursor-pointer' : ''}`}
                  onClick={() => hasDetail && toggleExpand(entry.id)}
                >
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs text-warm-400">
                            {format(entry.timestamp, 'HH:mm', { locale: zhCN })}
                          </span>
                          <Badge variant="outline" className="text-[10px]">{entry.emotionType}</Badge>
                          <div className={`w-2.5 h-2.5 rounded-full ${INTENSITY_COLOR[entry.intensity] || 'bg-warm-300'}`} />
                          <span className="text-[10px] text-warm-400">{entry.intensity}</span>
                          {hasDetail && (
                            <ChevronDown
                              className={`w-4 h-4 text-warm-300 ml-auto transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            />
                          )}
                        </div>

                        {!isExpanded && summary && (
                          <p className="text-sm text-warm-600 mt-1 truncate">{summary}</p>
                        )}

                        {isExpanded && (
                          <div className="text-sm text-warm-700 leading-relaxed mt-2 space-y-1 break-words overflow-hidden">
                            {entry.location !== '未填写' && <p>{entry.location}</p>}
                            {entry.activity !== '未填写' && <p>{entry.activity}</p>}
                            {entry.people !== '未填写' && <p>{entry.people}</p>}
                            {entry.bodySensation !== '未填写' && <p>{entry.bodySensation}</p>}
                            {entry.note && <p className="text-warm-500 text-sm leading-relaxed whitespace-pre-wrap">{entry.note}</p>}
                          </div>
                        )}
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(entry.id)
                        }}
                        className="shrink-0 -mr-2 -mt-1"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-warm-300 hover:text-coral-400 transition-colors" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
