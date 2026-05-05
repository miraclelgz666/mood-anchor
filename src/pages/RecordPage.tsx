import { useState, useEffect, useCallback } from 'react'
import type { MoodEntry } from '@/types'
import { RecordForm } from '@/components/RecordForm'
import { EntryList } from '@/components/EntryList'
import { Heart } from 'lucide-react'

interface RecordPageProps {
  entries: MoodEntry[]
  onSubmit: (entry: MoodEntry) => void
  onDelete: (id: string) => void
}

const COMFORT_MESSAGES: Record<string, string> = {
  '焦虑': '记录下来了。焦虑是一种信号，不是判决。',
  '低落': '我看见了。低落的时候，能写下来本身就是一种勇气。',
  '愤怒': '写下来是对的。愤怒值得被听见，而不是被堵住。',
  '疲惫': '辛苦了。疲惫不是你的错，是身体在请求休息。',
  '平静': '真好，这个平静的片刻被你留住了。',
  '愉悦': '太棒了，记下愉悦的时刻，以后可以回来看看。',
  '其他': '记录下来了。无论什么情绪，它都值得被看见。',
}

export function RecordPage({ entries, onSubmit, onDelete }: RecordPageProps) {
  const [toast, setToast] = useState<{ message: string; visible: boolean } | null>(null)

  const handleSubmit = useCallback(
    (entry: MoodEntry) => {
      onSubmit(entry)
      const message = COMFORT_MESSAGES[entry.emotionType] || COMFORT_MESSAGES['其他']
      setToast({ message, visible: true })
    },
    [onSubmit]
  )

  useEffect(() => {
    if (!toast?.visible) return
    const timer = setTimeout(() => {
      setToast((prev) => (prev ? { ...prev, visible: false } : null))
    }, 4000)
    const clearTimer = setTimeout(() => {
      setToast(null)
    }, 4800)
    return () => {
      clearTimeout(timer)
      clearTimeout(clearTimer)
    }
  }, [toast])

  return (
    <div className="space-y-5 pb-8">
      <div className="pt-2">
        <h1 className="text-xl font-bold text-warm-900">记录</h1>
        <p className="text-sm text-warm-400 mt-0.5">把当下的感受写下来</p>
      </div>

      {toast && (
        <div
          className={`rounded-2xl bg-sage-50 border border-sage-100 px-5 py-4 flex items-start gap-3 transition-all duration-700 ${
            toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <Heart className="w-4 h-4 text-sage-500 mt-0.5 shrink-0" />
          <p className="text-sm text-sage-700 leading-relaxed">{toast.message}</p>
        </div>
      )}

      <RecordForm onSubmit={handleSubmit} />

      <div>
        <h2 className="text-lg font-semibold text-warm-900 mb-3">历史记录</h2>
        <EntryList entries={entries} onDelete={onDelete} />
      </div>
    </div>
  )
}
