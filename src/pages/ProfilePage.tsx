import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getUserDisplay } from '@/lib/auth'
import { calculateStreak } from '@/lib/patterns'
import type { MoodEntry, Responsibility } from '@/types'
import {
  User,
  LogOut,
  Download,
  Trash2,
  ArrowRight,
  Flame,
  BookOpen,
  Sprout,
} from 'lucide-react'

interface ProfilePageProps {
  auth: { userId: string; type: 'anonymous' | 'authenticated'; isAuth: boolean }
  entries: MoodEntry[]
  responsibilities: Responsibility[]
  onNavigateToLogin: () => void
  onLogout: () => Promise<void>
  onClear: () => Promise<void>
}

function getTotalCheckIns(responsibilities: Responsibility[]): number {
  return responsibilities.reduce((sum, r) => sum + r.checkIns.length, 0)
}

export function ProfilePage({
  auth,
  entries,
  responsibilities,
  onNavigateToLogin,
  onLogout,
  onClear,
}: ProfilePageProps) {
  const display = getUserDisplay()
  const streak = calculateStreak(entries)
  const totalCheckIns = getTotalCheckIns(responsibilities)

  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [clearing, setClearing] = useState(false)

  const handleExport = useCallback(() => {
    const data = {
      exportedAt: Date.now(),
      userId: auth.userId,
      entries,
      responsibilities,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mood-anchor-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [auth.userId, entries, responsibilities])

  const handleClear = async () => {
    setClearing(true)
    try {
      await onClear()
      setShowClearConfirm(false)
    } finally {
      setClearing(false)
    }
  }

  return (
    <div className="space-y-5 pb-8 min-h-[80vh] flex flex-col">
      <div className="pt-2">
        <h1 className="text-xl font-bold text-warm-900">个人中心</h1>
      </div>

      {/* 用户信息 */}
      <Card className="border-0">
        <CardContent className="py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center">
              <User className="w-6 h-6 text-sage-500" />
            </div>
            <div>
              <p className="font-semibold text-warm-900">{display.label}</p>
              <p className="text-sm text-warm-400">{display.sub}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 自愈之旅 */}
      <Card className="border-0">
        <CardContent className="py-5 space-y-4">
          <h2 className="text-sm font-semibold text-warm-800">自愈之旅</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-warm-50 rounded-xl p-3 text-center">
              <BookOpen className="w-4 h-4 text-warm-400 mx-auto mb-1" />
              <p className="text-lg font-semibold text-warm-800">{entries.length}</p>
              <p className="text-[10px] text-warm-400">情绪记录</p>
            </div>
            <div className="bg-warm-50 rounded-xl p-3 text-center">
              <Sprout className="w-4 h-4 text-warm-400 mx-auto mb-1" />
              <p className="text-lg font-semibold text-warm-800">{totalCheckIns}</p>
              <p className="text-[10px] text-warm-400">小任务完成</p>
            </div>
            <div className="bg-warm-50 rounded-xl p-3 text-center">
              <Flame className="w-4 h-4 text-coral-400 mx-auto mb-1" />
              <p className="text-lg font-semibold text-warm-800">{streak}</p>
              <p className="text-[10px] text-warm-400">连续记录天</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 功能列表 */}
      <Card className="border-0">
        <CardContent className="py-4 space-y-2">
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-warm-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Download className="w-4 h-4 text-warm-400" />
              <span className="text-sm text-warm-700">导出历史数据</span>
            </div>
            <ArrowRight className="w-4 h-4 text-warm-300" />
          </button>

          <button
            onClick={() => setShowClearConfirm(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-warm-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Trash2 className="w-4 h-4 text-coral-400" />
              <span className="text-sm text-coral-500">删除历史数据</span>
            </div>
            <ArrowRight className="w-4 h-4 text-warm-300" />
          </button>
        </CardContent>
      </Card>

      {/* 登录/登出 */}
      {!auth.isAuth ? (
        <Button onClick={onNavigateToLogin} className="w-full rounded-xl h-12">
          登录
        </Button>
      ) : (
        <Button
          variant="outline"
          onClick={onLogout}
          className="w-full rounded-xl h-12 border-warm-200 text-warm-700 hover:bg-warm-50"
        >
          <LogOut className="w-4 h-4 mr-2" />
          退出登录
        </Button>
      )}

      {/* 清空确认弹窗 */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-lg">
            <h3 className="text-lg font-semibold text-warm-900">确认删除？</h3>
            <p className="text-sm text-warm-500 leading-relaxed">
              这将删除你当前账号下的所有情绪记录和小照料数据，操作不可恢复。
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 rounded-xl border-warm-200"
              >
                取消
              </Button>
              <Button
                onClick={handleClear}
                disabled={clearing}
                className="flex-1 rounded-xl bg-coral-400 hover:bg-coral-500 text-white"
              >
                {clearing ? '删除中...' : '确认删除'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
