import { useState, useRef, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Flame, Wind, Scissors } from 'lucide-react'

type Step = 'input' | 'ready' | 'animating' | 'done'
type Mode = 'shred' | 'burn' | 'scatter'

interface ReleasePageProps {
  onBack: () => void
}

/* ============ 剪碎特效 ============ */
function ShredEffect({ text }: { text: string }) {
  const pieces = useMemo(() => {
    const clips = [
      'polygon(0% 0%, 52% 0%, 46% 36%, 0% 40%)',
      'polygon(52% 0%, 100% 0%, 100% 32%, 46% 36%)',
      'polygon(0% 40%, 46% 36%, 42% 70%, 0% 76%)',
      'polygon(46% 36%, 100% 32%, 100% 66%, 42% 70%)',
      'polygon(0% 76%, 42% 70%, 38% 100%, 0% 100%)',
      'polygon(42% 70%, 100% 66%, 100% 100%, 38% 100%)',
    ]
    return clips.map((clip) => ({
      clip,
      tx: `${(Math.random() - 0.5) * 80}px`,
      dy: `${Math.random() * 100 + 160}px`,
      rot: `${(Math.random() - 0.5) * 50}deg`,
      delay: `${Math.random() * 0.15}s`,
    }))
  }, [])

  return (
    <div className="relative w-full">
      {/* 剪刀从卡片中间划过 */}
      <div className="absolute top-1/2 left-0 right-0 z-20 pointer-events-none overflow-hidden h-10 -mt-5">
        <Scissors className="w-8 h-8 text-warm-400 scissor-icon absolute top-0" style={{ left: '50%', marginLeft: '-16px' }} />
      </div>

      {/* 不规则碎片 */}
      <div className="relative">
        {pieces.map((p, i) => (
          <div
            key={i}
            className="bg-white/80 rounded-2xl px-5 py-4 text-base leading-relaxed whitespace-pre-wrap break-words shadow-sm border-0 shred-piece absolute top-0 left-0 w-full"
            style={{
              clipPath: p.clip,
              '--tx': p.tx,
              '--dy': p.dy,
              '--rot': p.rot,
              animationDelay: p.delay,
            } as React.CSSProperties}
          >
            {text}
          </div>
        ))}
        {/* 占位撑开高度 */}
        <div className="px-5 py-4 text-base leading-relaxed whitespace-pre-wrap break-words opacity-0">
          {text}
        </div>
      </div>
    </div>
  )
}

/* ============ 焚烧特效 ============ */
function BurnEffect({ text }: { text: string }) {
  const particles = useMemo(() => {
    const colors = ['#fb923c', '#f87171', '#facc15', '#fdba74', '#ef4444']
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 90 + 5}%`,
      bottom: `${Math.random() * 30 - 10}px`,
      size: `${Math.random() * 8 + 4}px`,
      duration: `${Math.random() * 0.8 + 0.9}s`,
      delay: `${Math.random() * 0.5}s`,
      drift: `${Math.random() * 30 - 15}px`,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
  }, [])

  return (
    <div className="relative w-full">
      {/* 火焰粒子 */}
      <div className="absolute -bottom-4 left-0 right-0 h-40 pointer-events-none z-10">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full flame-particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              '--duration': p.duration,
              '--drift': p.drift,
              animationDelay: p.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* 卡片整体燃烧 */}
      <Card className="border-0 shadow-sm bg-white/80 burn-text-container overflow-hidden">
        <CardContent className="py-5 text-base leading-relaxed whitespace-pre-wrap break-words text-warm-800">
          {text}
        </CardContent>
      </Card>
    </div>
  )
}

/* ============ 吹散特效 ============ */
function ScatterEffect({ text }: { text: string }) {
  const chars = useMemo(() => text.split(''), [text])

  const windLines = useMemo(
    () =>
      Array.from({ length: 3 }, (_, i) => ({
        top: `${20 + i * 30}%`,
        delay: `${i * 0.18}s`,
        duration: `${0.9 + Math.random() * 0.3}s`,
      })),
    []
  )

  return (
    <div className="relative w-full overflow-hidden">
      {/* 风线 */}
      {windLines.map((w, i) => (
        <div
          key={i}
          className="absolute left-0 w-full h-px bg-sky-200/40 wind-line pointer-events-none z-10"
          style={{
            top: w.top,
            animationDelay: w.delay,
            animationDuration: w.duration,
          }}
        />
      ))}

      {/* 逐字飞散 + 卡片吹走 */}
      <Card
        className="border-0 shadow-sm bg-white/80 card-blow"
        style={{
          '--tx': `${Math.random() * 80 + 100}px`,
          '--ty': `${-(Math.random() * 40 + 20)}px`,
          '--rot': `${Math.random() * 8 + 4}deg`,
          '--skew': `${-(Math.random() * 6 + 4)}deg`,
        } as React.CSSProperties}
      >
        <CardContent className="py-5 text-base leading-relaxed whitespace-pre-wrap break-words text-warm-800">
          {chars.map((ch, i) => {
            const tx = `${Math.random() * 160 + 40}px`
            const ty = `${-(Math.random() * 80 + 30)}px`
            const rot = `${Math.random() * 40 - 20}deg`
            const delay = `${Math.random() * 0.35}s`
            return (
              <span
                key={i}
                className="inline-block char-fly"
                style={{
                  '--tx': tx,
                  '--ty': ty,
                  '--rot': rot,
                  animationDelay: delay,
                  whiteSpace: ch === ' ' ? 'pre' : undefined,
                } as React.CSSProperties}
              >
                {ch === ' ' ? ' ' : ch}
              </span>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}

export function ReleasePage({ onBack }: ReleasePageProps) {
  const [text, setText] = useState('')
  const [step, setStep] = useState<Step>('input')
  const [mode, setMode] = useState<Mode | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleReady = () => {
    if (!text.trim()) return
    setStep('ready')
  }

  const handleRelease = (m: Mode) => {
    setMode(m)
    setStep('animating')
    // 与 CSS animation-duration 对齐：shred ~2.2s, burn ~2.8s, scatter ~1.8s
    const duration = m === 'burn' ? 2800 : m === 'scatter' ? 1800 : 2200
    timerRef.current = setTimeout(() => {
      setStep('done')
    }, duration)
  }

  const handleReset = () => {
    setText('')
    setStep('input')
    setMode(null)
  }

  return (
    <div className="space-y-5 pb-8 min-h-[80vh] flex flex-col">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-warm-500 hover:text-warm-800">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回
        </Button>
        <h1 className="text-xl font-bold text-warm-900">释放室</h1>
      </div>

      {step === 'input' && (
        <div className="flex-1 flex flex-col space-y-4">
          <p className="text-sm text-warm-500 leading-relaxed">
            这里写下的任何东西都不会被保存。写完，销毁，然后让它过去。
          </p>
          <Textarea
            placeholder="把烦心的事写下来，不用完整，不用通顺，想到什么写什么。"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 min-h-[200px] text-base leading-relaxed rounded-2xl"
          />
          <Button onClick={handleReady} disabled={!text.trim()} className="w-full rounded-xl h-12 text-base">
            写好了
          </Button>
        </div>
      )}

      {step === 'ready' && (
        <div className="flex-1 flex flex-col space-y-5">
          <Card className="flex-1 border-0">
            <CardContent className="py-5 text-base leading-relaxed whitespace-pre-wrap break-words text-warm-800">
              {text}
            </CardContent>
          </Card>

          <p className="text-sm text-center text-warm-400">选择一种方式，让它消失</p>

          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" onClick={() => handleRelease('shred')} className="h-auto py-4 flex flex-col gap-1.5 rounded-2xl border-warm-200 text-warm-700 hover:bg-warm-50">
              <Scissors className="w-5 h-5" />
              <span className="text-xs">撕碎</span>
            </Button>
            <Button variant="outline" onClick={() => handleRelease('burn')} className="h-auto py-4 flex flex-col gap-1.5 rounded-2xl border-warm-200 text-warm-700 hover:bg-orange-50 hover:border-orange-200">
              <Flame className="w-5 h-5 text-orange-400" />
              <span className="text-xs">焚烧</span>
            </Button>
            <Button variant="outline" onClick={() => handleRelease('scatter')} className="h-auto py-4 flex flex-col gap-1.5 rounded-2xl border-warm-200 text-warm-700 hover:bg-sky-50 hover:border-sky-200">
              <Wind className="w-5 h-5 text-sky-400" />
              <span className="text-xs">吹散</span>
            </Button>
          </div>
        </div>
      )}

      {step === 'animating' && mode && (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            {mode === 'shred' && <ShredEffect text={text} />}
            {mode === 'burn' && <BurnEffect text={text} />}
            {mode === 'scatter' && <ScatterEffect text={text} />}
          </div>
        </div>
      )}

      {step === 'done' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-warm-900">已释放</h2>
            <p className="text-warm-500 leading-relaxed">它不在了。你也可以试着松一口气。</p>
          </div>
          <Button onClick={handleReset} variant="outline" className="rounded-xl border-warm-200 text-warm-700 hover:bg-warm-50">
            再写一条
          </Button>
        </div>
      )}
    </div>
  )
}
