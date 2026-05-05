import { useState, useMemo } from 'react'
import type { MoodEntry } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getRecommendedKit, getAllKits, getKitById, getGroundingText } from '@/lib/grounding'
import { Wind, RotateCcw, ChevronRight } from 'lucide-react'

interface GroundingToolProps {
  entries: MoodEntry[]
}

type View = 'intro' | 'select' | 'practice' | 'done'

export function GroundingTool({ entries }: GroundingToolProps) {
  const [view, setView] = useState<View>('intro')
  const [kitId, setKitId] = useState('')
  const [step, setStep] = useState(0)

  const recommended = useMemo(() => getRecommendedKit(entries), [entries])
  const currentKit = useMemo(() => getKitById(kitId) || recommended, [kitId, recommended])

  const start = (id?: string) => {
    setKitId(id || recommended.id)
    setStep(0)
    setView('practice')
  }

  const next = () => {
    if (step < currentKit.steps.length - 1) {
      setStep((s) => s + 1)
    } else {
      setView('done')
    }
  }

  const reset = () => {
    setView('intro')
    setStep(0)
    setKitId('')
  }

  if (view === 'intro') {
    return (
      <Card className="border-0 bg-gradient-to-br from-sky-50/80 to-sage-50/60">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-sky-400" />
            <CardTitle className="text-base">情绪急救</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-warm-800">推荐：{recommended.name}</p>
            <p className="text-sm text-warm-600 leading-relaxed">{recommended.description}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => start()} className="flex-1 rounded-xl">
              开始练习
            </Button>
            <Button variant="outline" onClick={() => setView('select')} className="rounded-xl border-warm-200 text-warm-700 hover:bg-warm-50">
              换一套
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (view === 'select') {
    const kits = getAllKits()
    return (
      <Card className="border-0 bg-gradient-to-br from-sky-50/80 to-sage-50/60">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-sky-400" />
            <CardTitle className="text-base">选择一套练习</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {kits.map((kit) => (
            <button
              key={kit.id}
              onClick={() => start(kit.id)}
              className="w-full text-left bg-white/60 hover:bg-white/90 rounded-xl p-4 transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="text-sm font-medium text-warm-800">{kit.name}</p>
                <p className="text-xs text-warm-500 mt-0.5 leading-relaxed">{kit.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-warm-300 group-hover:text-warm-500 transition-colors" />
            </button>
          ))}
          <Button variant="ghost" size="sm" onClick={reset} className="w-full text-warm-400 hover:text-warm-600">
            返回
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (view === 'practice') {
    const text = getGroundingText(currentKit, step)

    return (
      <Card className="border-0 bg-gradient-to-br from-sky-50/80 to-sage-50/60">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-sky-400" />
              <CardTitle className="text-base">{currentKit.name}</CardTitle>
            </div>
            <span className="text-xs text-warm-400">
              {step + 1} / {currentKit.steps.length}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between text-xs text-warm-400">
            {currentKit.steps.map((s, i) => (
              <span
                key={s.label}
                className={`transition-colors ${i === step ? 'font-semibold text-sage-600' : ''}`}
              >
                {s.label}×{s.count}
              </span>
            ))}
          </div>

          <div className="bg-white/60 rounded-xl p-5">
            <p className="text-lg leading-relaxed text-warm-800">{text}</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={next} className="flex-1 rounded-xl">
              {step < currentKit.steps.length - 1 ? '下一步' : '完成'}
            </Button>
            <Button variant="outline" onClick={reset} className="rounded-xl border-warm-200 text-warm-700 hover:bg-warm-50 px-3">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // done
  return (
    <Card className="border-0 bg-gradient-to-br from-sky-50/80 to-sage-50/60">
      <CardContent className="py-8 space-y-5 text-center">
        <p className="text-lg font-medium text-warm-900">练习完成</p>
        <p className="text-sm text-warm-500 leading-relaxed">
          不用急着做什么。你现在回到了当下。如果愿意，可以添加一条情绪记录，把刚才的感受写下来。
        </p>
        <Button variant="outline" onClick={reset} className="w-full rounded-xl border-warm-200 text-warm-700 hover:bg-warm-50">
          再来一次
        </Button>
      </CardContent>
    </Card>
  )
}
