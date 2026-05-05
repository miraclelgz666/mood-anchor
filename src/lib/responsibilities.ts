import type { Responsibility, CheckIn } from '@/types'

const CATEGORY_LABEL: Record<Responsibility['category'], string> = {
  plant: '植物',
  pet: '宠物',
  daily_task: '每日事务',
  weekly_task: '每周事务',
}

export function getCategoryLabel(category: Responsibility['category']): string {
  return CATEGORY_LABEL[category]
}

export function getStreak(checkIns: CheckIn[]): number {
  if (checkIns.length === 0) return 0
  const sorted = [...checkIns].sort((a, b) => b.date - a.date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  let streak = 0
  let check = today.getTime()
  const dates = new Set(sorted.map(c => {
    const d = new Date(c.date)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }))
  if (!dates.has(check)) {
    check -= 86400000
  }
  while (dates.has(check)) {
    streak++
    check -= 86400000
  }
  return streak
}

export function hasCheckedInToday(checkIns: CheckIn[]): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return checkIns.some(c => {
    const d = new Date(c.date)
    d.setHours(0, 0, 0, 0)
    return d.getTime() === today.getTime()
  })
}

export function getLastCheckIn(checkIns: CheckIn[]): CheckIn | undefined {
  return [...checkIns].sort((a, b) => b.date - a.date)[0]
}
