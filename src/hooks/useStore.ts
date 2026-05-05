import { useState, useEffect, useCallback } from 'react'
import type { MoodEntry, Responsibility } from '@/types'
import {
  getCurrentUserId,
  getAuthState,
  isAuthenticated,
  logout,
  mockLogin,
  migrateData,
} from '@/lib/auth'
import {
  addEntry,
  getEntriesByUser,
  deleteEntry,
  updateEntriesUserId,
  addResponsibility,
  getResponsibilitiesByUser,
  updateResponsibility,
  deleteResponsibility,
  updateResponsibilitiesUserId,
  clearEntriesByUser,
  clearResponsibilitiesByUser,
} from '@/lib/db'

interface AuthInfo {
  userId: string
  type: 'anonymous' | 'authenticated'
  isAuth: boolean
}

export function useStore() {
  const [entries, setEntries] = useState<MoodEntry[]>([])
  const [responsibilities, setResponsibilities] = useState<Responsibility[]>([])
  const [loaded, setLoaded] = useState(false)
  const [auth, setAuth] = useState<AuthInfo>(() => {
    const state = getAuthState()
    return { userId: state.userId, type: state.type, isAuth: state.type === 'authenticated' }
  })

  const refresh = useCallback(async () => {
    const userId = getCurrentUserId()
    try {
      const [userEntries, userResp] = await Promise.all([
        getEntriesByUser(userId),
        getResponsibilitiesByUser(userId),
      ])
      setEntries(userEntries)
      setResponsibilities(userResp)
      setAuth({ userId, type: getAuthState().type, isAuth: isAuthenticated() })
    } catch (err) {
      console.error('数据加载失败:', err)
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const add = useCallback(async (entry: MoodEntry) => {
    entry.userId = getCurrentUserId()
    await addEntry(entry)
    await refresh()
  }, [refresh])

  const remove = useCallback(async (id: string) => {
    await deleteEntry(id)
    await refresh()
  }, [refresh])

  const addResp = useCallback(async (r: Responsibility) => {
    r.userId = getCurrentUserId()
    await addResponsibility(r)
    await refresh()
  }, [refresh])

  const updateResp = useCallback(async (r: Responsibility) => {
    r.userId = getCurrentUserId()
    await updateResponsibility(r)
    await refresh()
  }, [refresh])

  const removeResp = useCallback(async (id: string) => {
    await deleteResponsibility(id)
    await refresh()
  }, [refresh])

  const login = useCallback(
    async (payload: { phone?: string; email?: string }, migrate: boolean) => {
      const oldUserId = getCurrentUserId()
      await mockLogin(payload)
      const newUserId = getCurrentUserId()

      if (migrate && oldUserId !== newUserId) {
        await migrateData(oldUserId, newUserId, async (from, to) => {
          await updateEntriesUserId(from, to)
          await updateResponsibilitiesUserId(from, to)
        })
      }

      await refresh()
    },
    [refresh]
  )

  const doLogout = useCallback(async () => {
    logout()
    await refresh()
  }, [refresh])

  const clearData = useCallback(async () => {
    const userId = getCurrentUserId()
    await clearEntriesByUser(userId)
    await clearResponsibilitiesByUser(userId)
    await refresh()
  }, [refresh])

  return {
    entries,
    responsibilities,
    loaded,
    auth,
    add,
    remove,
    addResp,
    updateResp,
    removeResp,
    refresh,
    login,
    logout: doLogout,
    clearData,
  }
}
