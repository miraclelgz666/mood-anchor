import { v4 as uuidv4 } from 'uuid'
import type { User } from '@/types'

const USER_ID_KEY = 'mood-anchor-user-id'
const AUTH_TOKEN_KEY = 'mood-anchor-auth-token'
const AUTH_TYPE_KEY = 'mood-anchor-auth-type'

export function getCurrentUserId(): string {
  const stored = localStorage.getItem(USER_ID_KEY)
  if (stored) return stored

  const anonId = `anon_${uuidv4()}`
  localStorage.setItem(USER_ID_KEY, anonId)
  localStorage.setItem(AUTH_TYPE_KEY, 'anonymous')
  return anonId
}

export function getAuthState(): { userId: string; type: 'anonymous' | 'authenticated'; token: string | null } {
  const userId = getCurrentUserId()
  const type = (localStorage.getItem(AUTH_TYPE_KEY) as 'anonymous' | 'authenticated') || 'anonymous'
  const token = localStorage.getItem(AUTH_TOKEN_KEY)
  return { userId, type, token }
}

export function isAuthenticated(): boolean {
  return getAuthState().type === 'authenticated'
}

export function getUserDisplay(): { label: string; sub?: string } {
  const { type } = getAuthState()
  if (type === 'authenticated') {
    const phone = localStorage.getItem('mood-anchor-auth-phone')
    const email = localStorage.getItem('mood-anchor-auth-email')
    return {
      label: phone ? maskPhone(phone) : email ? maskEmail(email) : '已登录用户',
      sub: '本地数据已绑定',
    }
  }
  return { label: '访客', sub: '登录后可同步数据' }
}

function maskPhone(phone: string): string {
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

function maskEmail(email: string): string {
  const [name, domain] = email.split('@')
  const masked = name.length > 2 ? name.slice(0, 2) + '***' : name + '***'
  return `${masked}@${domain}`
}

// 模拟登录（纯前端阶段，后续接入后端时替换为真实 API 调用）
export async function mockLogin(payload: { phone?: string; email?: string }): Promise<User> {
  await new Promise((r) => setTimeout(r, 800))

  const userId = `user_${uuidv4()}`
  const user: User = {
    id: userId,
    type: 'authenticated',
    phone: payload.phone,
    email: payload.email,
    createdAt: Date.now(),
  }

  localStorage.setItem(USER_ID_KEY, userId)
  localStorage.setItem(AUTH_TYPE_KEY, 'authenticated')
  localStorage.setItem(AUTH_TOKEN_KEY, `mock_token_${uuidv4()}`)
  if (payload.phone) localStorage.setItem('mood-anchor-auth-phone', payload.phone)
  if (payload.email) localStorage.setItem('mood-anchor-auth-email', payload.email)

  return user
}

export function logout(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(AUTH_TYPE_KEY)
  localStorage.removeItem('mood-anchor-auth-phone')
  localStorage.removeItem('mood-anchor-auth-email')

  // 登出后生成新的匿名ID，避免新数据混入已登录用户
  const anonId = `anon_${uuidv4()}`
  localStorage.setItem(USER_ID_KEY, anonId)
  localStorage.setItem(AUTH_TYPE_KEY, 'anonymous')
}

// 数据迁移：将旧 userId 的数据批量更新为新 userId
export async function migrateData(
  oldUserId: string,
  newUserId: string,
  updateFn: (oldId: string, newId: string) => Promise<void>
): Promise<void> {
  await updateFn(oldUserId, newUserId)
}
