import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

interface LoginFormProps {
  onLogin: (payload: { phone?: string; email?: string }, migrate: boolean) => Promise<void>
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [mode, setMode] = useState<'phone' | 'email'>('phone')
  const [value, setValue] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [migrate, setMigrate] = useState(true)

  const isPhone = mode === 'phone'
  const isValid = isPhone ? /^1\d{10}$/.test(value) : /^\S+@\S+\.\S+$/.test(value)

  const sendCode = () => {
    if (!isValid) return
    setSent(true)
  }

  const handleSubmit = async () => {
    if (!code.trim()) return
    setLoading(true)
    try {
      const payload = isPhone ? { phone: value } : { email: value }
      await onLogin(payload, migrate)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-0">
      <CardContent className="space-y-5 pt-2">
        <div className="flex gap-2">
          <button
            onClick={() => { setMode('phone'); setValue(''); setCode(''); setSent(false) }}
            className={`flex-1 text-sm py-2 rounded-xl border transition-colors ${mode === 'phone' ? 'bg-warm-50 border-warm-200 text-warm-800' : 'border-transparent text-warm-400'}`}
          >
            手机号
          </button>
          <button
            onClick={() => { setMode('email'); setValue(''); setCode(''); setSent(false) }}
            className={`flex-1 text-sm py-2 rounded-xl border transition-colors ${mode === 'email' ? 'bg-warm-50 border-warm-200 text-warm-800' : 'border-transparent text-warm-400'}`}
          >
            邮箱
          </button>
        </div>

        <div className="space-y-2">
          <Label className="text-warm-600">{isPhone ? '手机号' : '邮箱'}</Label>
          <Input
            type={isPhone ? 'tel' : 'email'}
            placeholder={isPhone ? '请输入11位手机号' : '请输入邮箱地址'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="rounded-xl"
          />
        </div>

        {sent && (
          <div className="space-y-2">
            <Label className="text-warm-600">验证码</Label>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="输入6位验证码"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="rounded-xl"
                maxLength={6}
              />
              <Button variant="outline" onClick={sendCode} disabled={!isValid} className="shrink-0 rounded-xl border-warm-200">
                重新发送
              </Button>
            </div>
            <p className="text-xs text-warm-400">纯前端演示阶段，任意6位数字均可通过</p>
          </div>
        )}

        {!sent ? (
          <Button onClick={sendCode} disabled={!isValid} className="w-full rounded-xl h-12">
            获取验证码
          </Button>
        ) : (
          <>
            <div className="flex items-start gap-2">
              <input
                id="migrate"
                type="checkbox"
                checked={migrate}
                onChange={(e) => setMigrate(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-warm-300 text-sage-500 focus:ring-sage-400"
              />
              <label htmlFor="migrate" className="text-sm text-warm-600 leading-relaxed">
                将当前本地记录合并到登录账号
              </label>
            </div>
            <Button onClick={handleSubmit} disabled={!code.trim() || loading} className="w-full rounded-xl h-12">
              {loading ? '登录中...' : '登录'}
            </Button>
          </>
        )}

      </CardContent>
    </Card>
  )
}
