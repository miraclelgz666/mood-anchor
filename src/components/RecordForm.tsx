import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { MoodEntry } from '@/types'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const EMOTION_OPTIONS = ['焦虑', '低落', '愤怒', '疲惫', '平静', '愉悦', '其他']

const EMOTION_BG: Record<string, string> = {
  '焦虑': 'bg-amber-50 text-amber-700 border-amber-200',
  '低落': 'bg-sky-50 text-sky-700 border-sky-200',
  '愤怒': 'bg-coral-50 text-coral-700 border-coral-200',
  '疲惫': 'bg-warm-100 text-warm-700 border-warm-200',
  '平静': 'bg-sage-50 text-sage-700 border-sage-200',
  '愉悦': 'bg-rose-50 text-rose-700 border-rose-200',
  '其他': 'bg-warm-50 text-warm-700 border-warm-200',
}

interface RecordFormProps {
  onSubmit: (entry: MoodEntry) => void
}

function parseDescription(text: string): Pick<MoodEntry, 'location' | 'activity' | 'people' | 'bodySensation' | 'note'> {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0)
  return {
    location: lines[0] || '未填写',
    activity: lines[1] || '未填写',
    people: lines[2] || '未填写',
    bodySensation: lines[3] || '未填写',
    note: lines.slice(4).join('\n') || undefined,
  }
}

export function RecordForm({ onSubmit }: RecordFormProps) {
  const [description, setDescription] = useState('')
  const [emotionType, setEmotionType] = useState('焦虑')
  const [intensity, setIntensity] = useState(5)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = parseDescription(description)
    const entry: MoodEntry = {
      id: uuidv4(),
      userId: '',
      timestamp: Date.now(),
      emotionType,
      intensity,
      ...parsed,
    }
    onSubmit(entry)
    setDescription('')
    setEmotionType('焦虑')
    setIntensity(5)
  }

  return (
    <Card className="border-0">
      <CardHeader className="pb-2">
        <CardTitle>记录当下</CardTitle>
        <p className="text-sm text-warm-400">不用完整，想到什么写什么。</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-3">
            <Label className="text-warm-600">情绪类型</Label>
            <div className="flex flex-wrap gap-2">
              {EMOTION_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmotionType(e)}
                  className={`px-3.5 py-2 rounded-xl text-sm border transition-all duration-200 ${
                    emotionType === e
                      ? EMOTION_BG[e] + ' shadow-soft'
                      : 'bg-white/60 text-warm-500 border-warm-200 hover:bg-warm-50'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-warm-600">强度（1-10）</Label>
            <Slider min={1} max={10} step={1} value={intensity} onChange={setIntensity} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="desc" className="text-warm-600">发生了什么</Label>
            <Textarea
              id="desc"
              placeholder={'例如：\n在家里的沙发上\n刷短视频\n独自一人\n胸口有点闷，喘不过气'}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[140px] text-base leading-relaxed placeholder:text-sm placeholder:text-warm-400"
            />
            <p className="text-xs text-warm-400">
              提示：可以写地点、在做什么、和谁在一起、身体感受，用换行分开。
            </p>
          </div>

          <Button type="submit" className="w-full rounded-xl h-12 text-base">
            保存记录
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
