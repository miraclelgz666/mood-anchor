export interface User {
  id: string
  type: 'anonymous' | 'authenticated'
  phone?: string
  email?: string
  createdAt: number
}

export interface MoodEntry {
  id: string
  userId: string
  timestamp: number
  location: string
  activity: string
  people: string
  bodySensation: string
  emotionType: string
  intensity: number
  note?: string
}

export interface MicroAction {
  id: string
  title: string
  description: string
  category: 'movement' | 'connection' | 'sensory' | 'task'
  durationMin: number
  forEmotions?: string[]
}

export interface CheckIn {
  date: number
  note?: string
}

export interface Responsibility {
  id: string
  userId: string
  title: string
  description: string
  category: 'plant' | 'pet' | 'daily_task' | 'weekly_task'
  createdAt: number
  checkIns: CheckIn[]
}

export interface PatternReport {
  weekStart: number
  weekEnd: number
  entryCount: number
  avgIntensity: number
  worstTimeSlot: string
  bestTimeSlot: string
  topTrigger: string
  topSoother: string
  emotionBreakdown: Record<string, number>
  locationAnalysis: { location: string; avgIntensity: number; count: number }[]
  activityAnalysis: { activity: string; avgIntensity: number; count: number }[]
  bodySensationRank: { sensation: string; count: number }[]
  streakDays: number
  trend: { weekLabel: string; avgIntensity: number }[]
}

export type EmotionType = '焦虑' | '低落' | '愤怒' | '疲惫' | '平静' | '愉悦' | '其他'
