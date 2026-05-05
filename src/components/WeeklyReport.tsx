import { useMemo } from 'react'
import { format, startOfWeek, endOfWeek } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { MoodEntry } from '@/types'
import { generateWeeklyReport } from '@/lib/patterns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts'
import { Flame } from 'lucide-react'

interface WeeklyReportProps {
  entries: MoodEntry[]
}

export function WeeklyReport({ entries }: WeeklyReportProps) {
  const report = useMemo(() => generateWeeklyReport(entries), [entries])

  const chartData = useMemo(() => {
    const map: Record<string, { day: string; avg: number; count: number }> = {}
    const weekStart = startOfWeek(Date.now(), { weekStartsOn: 1 })
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart)
      d.setDate(d.getDate() + i)
      const label = format(d, 'EEE', { locale: zhCN })
      map[label] = { day: label, avg: 0, count: 0 }
    }
    const weekEnd = endOfWeek(Date.now(), { weekStartsOn: 1 })
    entries
      .filter((e) => e.timestamp >= weekStart.getTime() && e.timestamp <= weekEnd.getTime())
      .forEach((e) => {
        const label = format(e.timestamp, 'EEE', { locale: zhCN })
        if (map[label]) {
          map[label].avg += e.intensity
          map[label].count += 1
        }
      })
    return Object.values(map).map((d) => ({
      ...d,
      avg: d.count > 0 ? Math.round((d.avg / d.count) * 10) / 10 : 0,
    }))
  }, [entries])

  if (!report) {
    return (
      <Card className="border-0">
        <CardHeader>
          <CardTitle>本周报告</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-warm-400 text-sm">本周还没有记录。添加几条记录后，这里会生成你的情绪模式分析。</p>
        </CardContent>
      </Card>
    )
  }

  const emotionEntries = Object.entries(report.emotionBreakdown).sort((a, b) => b[1] - a[1])

  return (
    <div className="space-y-4">
      <Card className="border-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">本周概览</CardTitle>
            <div className="flex items-center gap-1 text-sm text-warm-500">
              <Flame className="w-4 h-4 text-coral-400" />
              <span>连续 {report.streakDays} 天</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-xs text-warm-400">记录条数</p>
              <p className="text-2xl font-semibold text-warm-800">{report.entryCount}</p>
            </div>
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-xs text-warm-400">平均强度</p>
              <p className="text-2xl font-semibold text-warm-800">{report.avgIntensity}</p>
            </div>
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-xs text-warm-400">情绪高峰时段</p>
              <p className="text-lg font-medium text-coral-500">{report.worstTimeSlot}</p>
            </div>
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-xs text-warm-400">情绪平稳时段</p>
              <p className="text-lg font-medium text-sage-500">{report.bestTimeSlot}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-warm-400 mb-2">高频场景</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="destructive">高触发：{report.topTrigger}</Badge>
              <Badge variant="secondary">低触发：{report.topSoother}</Badge>
            </div>
          </div>

          <div>
            <p className="text-xs text-warm-400 mb-2">情绪分布</p>
            <div className="flex flex-wrap gap-2">
              {emotionEntries.map(([emotion, count]) => (
                <Badge key={emotion} variant="outline">
                  {emotion} ×{count}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">每日平均强度</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#9e8572', fontSize: 12 }} />
              <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#9e8572', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px -2px rgba(139,122,102,0.12)' }} />
              <Bar dataKey="avg" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.avg > 6 ? '#d4897a' : entry.avg > 3 ? '#e8c68a' : '#8fb8a8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">四周趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={report.trend}>
              <XAxis dataKey="weekLabel" tickLine={false} axisLine={false} tick={{ fill: '#9e8572', fontSize: 12 }} />
              <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#9e8572', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px -2px rgba(139,122,102,0.12)' }} />
              <Line type="monotone" dataKey="avgIntensity" stroke="#8b9a7d" strokeWidth={2.5} dot={{ r: 4, fill: '#8b9a7d' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

    </div>
  )
}
