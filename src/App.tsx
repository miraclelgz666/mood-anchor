import { useState, useCallback } from 'react'
import { HomePage } from '@/pages/HomePage'
import { RecordPage } from '@/pages/RecordPage'
import { ReportPage } from '@/pages/ReportPage'
import { ResponsibilityPage } from '@/pages/ResponsibilityPage'
import { ReleasePage } from '@/pages/ReleasePage'
import { ProfilePage } from '@/pages/ProfilePage'
import { LoginPage } from '@/pages/LoginPage'
import { useStore } from '@/hooks/useStore'
import type { MoodEntry } from '@/types'
import { Home, PenLine, BarChart3, User } from 'lucide-react'

type Page = 'home' | 'record' | 'report' | 'responsibility' | 'release' | 'profile' | 'login'

function App() {
  const [page, setPage] = useState<Page>('home')
  const { entries, responsibilities, loaded, add, remove, addResp, updateResp, removeResp, auth, login, logout, clearData } = useStore()

  const handleAddAndStay = useCallback(
    async (entry: MoodEntry) => {
      await add(entry)
    },
    [add]
  )

  const handleDelete = useCallback(
    async (id: string) => {
      await remove(id)
    },
    [remove]
  )

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5]">
        <p className="text-warm-400">加载中...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <main className="max-w-md mx-auto px-4 pt-6 pb-28">
        {page === 'home' && (
          <HomePage
            entries={entries}
            responsibilities={responsibilities}
            onDelete={handleDelete}
            onNavigate={(p) => setPage(p as Page)}
          />
        )}
        {page === 'record' && <RecordPage entries={entries} onSubmit={handleAddAndStay} onDelete={handleDelete} />}
        {page === 'report' && <ReportPage entries={entries} onDelete={handleDelete} />}
        {page === 'responsibility' && (
          <ResponsibilityPage
            items={responsibilities}
            onAdd={addResp}
            onUpdate={updateResp}
            onDelete={removeResp}
            onBack={() => setPage('home')}
          />
        )}
        {page === 'release' && <ReleasePage onBack={() => setPage('home')} />}
        {page === 'profile' && (
          <ProfilePage
            auth={auth}
            entries={entries}
            responsibilities={responsibilities}
            onNavigateToLogin={() => setPage('login')}
            onLogout={logout}
            onClear={clearData}
          />
        )}
        {page === 'login' && <LoginPage onLogin={login} onBack={() => setPage('profile')} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-warm-100">
        <div className="max-w-md mx-auto flex items-center justify-around h-16">
          <button
            onClick={() => setPage('home')}
            className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${page === 'home' ? 'text-sage-600' : 'text-warm-300'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">首页</span>
          </button>
          <button
            onClick={() => setPage('record')}
            className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${page === 'record' ? 'text-sage-600' : 'text-warm-300'}`}
          >
            <PenLine className="w-5 h-5" />
            <span className="text-[10px]">记录</span>
          </button>
          <button
            onClick={() => setPage('report')}
            className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${page === 'report' ? 'text-sage-600' : 'text-warm-300'}`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-[10px]">报告</span>
          </button>
          <button
            onClick={() => setPage('profile')}
            className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${page === 'profile' ? 'text-sage-600' : 'text-warm-300'}`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">我的</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default App
