import { Button } from '@/components/ui/button'
import { LoginForm } from '@/components/LoginForm'
import { ArrowLeft } from 'lucide-react'

interface LoginPageProps {
  onLogin: (payload: { phone?: string; email?: string }, migrate: boolean) => Promise<void>
  onBack: () => void
}

export function LoginPage({ onLogin, onBack }: LoginPageProps) {
  return (
    <div className="space-y-5 pb-8 min-h-[80vh] flex flex-col">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-warm-500 hover:text-warm-800">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回
        </Button>
        <h1 className="text-xl font-bold text-warm-900">登录</h1>
      </div>

      <LoginForm onLogin={onLogin} />
    </div>
  )
}
