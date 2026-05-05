import type { MoodEntry, PatternReport } from '@/types'
import { startOfWeek, endOfWeek, format, getHours, subWeeks } from 'date-fns'
import { zhCN } from 'date-fns/locale'

function calcAvg(arr: number[]): number {
  if (arr.length === 0) return 0
  return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10
}

export function generateWeeklyReport(entries: MoodEntry[], refDate = Date.now()): PatternReport | null {
  const weekStart = startOfWeek(refDate, { weekStartsOn: 1 }).getTime()
  const weekEnd = endOfWeek(refDate, { weekStartsOn: 1 }).getTime()
  const weekEntries = entries.filter(e => e.timestamp >= weekStart && e.timestamp <= weekEnd)

  if (weekEntries.length === 0) return null

  const avgIntensity = calcAvg(weekEntries.map(e => e.intensity))

  const timeSlotMap: Record<string, number[]> = {}
  const triggerMap: Record<string, number[]> = {}
  const emotionMap: Record<string, number> = {}
  const locationMap: Record<string, number[]> = {}
  const activityMap: Record<string, number[]> = {}
  const bodyMap: Record<string, number> = {}

  for (const entry of weekEntries) {
    const hour = getHours(entry.timestamp)
    const slot = `${hour}:00-${hour + 1}:00`
    timeSlotMap[slot] = timeSlotMap[slot] || []
    timeSlotMap[slot].push(entry.intensity)

    const key = `${entry.activity}@${entry.location}`
    triggerMap[key] = triggerMap[key] || []
    triggerMap[key].push(entry.intensity)

    emotionMap[entry.emotionType] = (emotionMap[entry.emotionType] || 0) + 1

    locationMap[entry.location] = locationMap[entry.location] || []
    locationMap[entry.location].push(entry.intensity)

    activityMap[entry.activity] = activityMap[entry.activity] || []
    activityMap[entry.activity].push(entry.intensity)

    bodyMap[entry.bodySensation] = (bodyMap[entry.bodySensation] || 0) + 1
  }

  let worstSlot = ''
  let worstAvg = -1
  let bestSlot = ''
  let bestAvg = 11

  for (const [slot, vals] of Object.entries(timeSlotMap)) {
    const avg = calcAvg(vals)
    if (avg > worstAvg) { worstAvg = avg; worstSlot = slot }
    if (avg < bestAvg) { bestAvg = avg; bestSlot = slot }
  }

  let topTrigger = ''
  let topTriggerAvg = -1
  let topSoother = ''
  let topSootherAvg = 11

  for (const [key, vals] of Object.entries(triggerMap)) {
    if (vals.length < 2) continue
    const avg = calcAvg(vals)
    if (avg > topTriggerAvg) { topTriggerAvg = avg; topTrigger = key }
    if (avg < topSootherAvg) { topSootherAvg = avg; topSoother = key }
  }

  const locationAnalysis = Object.entries(locationMap)
    .map(([location, vals]) => ({ location, avgIntensity: calcAvg(vals), count: vals.length }))
    .sort((a, b) => b.avgIntensity - a.avgIntensity)

  const activityAnalysis = Object.entries(activityMap)
    .map(([activity, vals]) => ({ activity, avgIntensity: calcAvg(vals), count: vals.length }))
    .sort((a, b) => b.avgIntensity - a.avgIntensity)

  const bodySensationRank = Object.entries(bodyMap)
    .map(([sensation, count]) => ({ sensation, count }))
    .sort((a, b) => b.count - a.count)

  const streakDays = calculateStreak(entries)

  const trend: PatternReport['trend'] = []
  for (let i = 3; i >= 0; i--) {
    const w = subWeeks(refDate, i)
    const s = startOfWeek(w, { weekStartsOn: 1 }).getTime()
    const e = endOfWeek(w, { weekStartsOn: 1 }).getTime()
    const wEntries = entries.filter(x => x.timestamp >= s && x.timestamp <= e)
    trend.push({
      weekLabel: format(w, 'MM/dd', { locale: zhCN }),
      avgIntensity: wEntries.length > 0 ? calcAvg(wEntries.map(x => x.intensity)) : 0,
    })
  }

  return {
    weekStart,
    weekEnd,
    entryCount: weekEntries.length,
    avgIntensity,
    worstTimeSlot: worstSlot || '暂无数据',
    bestTimeSlot: bestSlot || '暂无数据',
    topTrigger: topTrigger || '暂无数据',
    topSoother: topSoother || '暂无数据',
    emotionBreakdown: emotionMap,
    locationAnalysis,
    activityAnalysis,
    bodySensationRank,
    streakDays,
    trend,
  }
}

export function getWeeklyEntries(entries: MoodEntry[], refDate = Date.now()): MoodEntry[] {
  const weekStart = startOfWeek(refDate, { weekStartsOn: 1 }).getTime()
  const weekEnd = endOfWeek(refDate, { weekStartsOn: 1 }).getTime()
  return entries.filter(e => e.timestamp >= weekStart && e.timestamp <= weekEnd)
}

export function calculateStreak(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dates = new Set(entries.map(e => {
    const d = new Date(e.timestamp)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }))
  let streak = 0
  let check = today.getTime()
  if (!dates.has(check)) {
    check -= 86400000
  }
  while (dates.has(check)) {
    streak++
    check -= 86400000
  }
  return streak
}
