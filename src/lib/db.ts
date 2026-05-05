import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { MoodEntry, Responsibility } from '@/types'
import { getCurrentUserId } from '@/lib/auth'

interface MoodDB extends DBSchema {
  entries: {
    key: string
    value: MoodEntry
    indexes: { byTimestamp: number; byUserId: string }
  }
  responsibilities: {
    key: string
    value: Responsibility
    indexes: { byCreatedAt: number; byUserId: string }
  }
}

const DB_NAME = 'mood-anchor-db'
const DB_VERSION = 3

let dbPromise: Promise<IDBPDatabase<MoodDB>> | null = null

function getDB(): Promise<IDBPDatabase<MoodDB>> {
  if (!dbPromise) {
    dbPromise = openDB<MoodDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion, _newVersion, transaction) {
        if (oldVersion < 1) {
          const store = db.createObjectStore('entries', { keyPath: 'id' })
          store.createIndex('byTimestamp', 'timestamp')
        }
        if (oldVersion < 2) {
          const store = db.createObjectStore('responsibilities', { keyPath: 'id' })
          store.createIndex('byCreatedAt', 'createdAt')
        }
        if (oldVersion < 3) {
          const entriesStore = transaction.objectStore('entries')
          entriesStore.createIndex('byUserId', 'userId')

          const respStore = transaction.objectStore('responsibilities')
          respStore.createIndex('byUserId', 'userId')

          // 给存量数据补 userId
          const anonId = getCurrentUserId()
          entriesStore.openCursor().then(function patch(cursor) {
            if (!cursor) return
            const entry = cursor.value as MoodEntry
            if (!entry.userId) {
              entry.userId = anonId
              cursor.update(entry)
            }
            cursor.continue().then(patch)
          })
          respStore.openCursor().then(function patch(cursor) {
            if (!cursor) return
            const r = cursor.value as Responsibility
            if (!r.userId) {
              r.userId = anonId
              cursor.update(r)
            }
            cursor.continue().then(patch)
          })
        }
      },
    })
  }
  return dbPromise
}

// ===== entries =====

export async function addEntry(entry: MoodEntry): Promise<void> {
  const db = await getDB()
  await db.put('entries', entry)
}

export async function getEntriesByUser(userId: string): Promise<MoodEntry[]> {
  const db = await getDB()
  const tx = db.transaction('entries', 'readonly')
  const index = tx.store.index('byUserId')
  const entries = await index.getAll(userId)
  await tx.done
  return entries.sort((a, b) => b.timestamp - a.timestamp)
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('entries', id)
}

export async function updateEntriesUserId(oldUserId: string, newUserId: string): Promise<number> {
  const db = await getDB()
  const tx = db.transaction('entries', 'readwrite')
  const index = tx.store.index('byUserId')
  const entries = await index.getAll(oldUserId)
  let count = 0
  for (const entry of entries) {
    entry.userId = newUserId
    await tx.store.put(entry)
    count++
  }
  await tx.done
  return count
}

// ===== responsibilities =====

export async function addResponsibility(r: Responsibility): Promise<void> {
  const db = await getDB()
  await db.put('responsibilities', r)
}

export async function getResponsibilitiesByUser(userId: string): Promise<Responsibility[]> {
  const db = await getDB()
  const tx = db.transaction('responsibilities', 'readonly')
  const index = tx.store.index('byUserId')
  const list = await index.getAll(userId)
  await tx.done
  return list.sort((a, b) => b.createdAt - a.createdAt)
}

export async function updateResponsibility(r: Responsibility): Promise<void> {
  const db = await getDB()
  await db.put('responsibilities', r)
}

export async function deleteResponsibility(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('responsibilities', id)
}

export async function updateResponsibilitiesUserId(oldUserId: string, newUserId: string): Promise<number> {
  const db = await getDB()
  const tx = db.transaction('responsibilities', 'readwrite')
  const index = tx.store.index('byUserId')
  const items = await index.getAll(oldUserId)
  let count = 0
  for (const item of items) {
    item.userId = newUserId
    await tx.store.put(item)
    count++
  }
  await tx.done
  return count
}

export async function clearEntriesByUser(userId: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction('entries', 'readwrite')
  const index = tx.store.index('byUserId')
  let cursor = await index.openCursor(userId)
  while (cursor) {
    await cursor.delete()
    cursor = await cursor.continue()
  }
  await tx.done
}

export async function clearResponsibilitiesByUser(userId: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction('responsibilities', 'readwrite')
  const index = tx.store.index('byUserId')
  let cursor = await index.openCursor(userId)
  while (cursor) {
    await cursor.delete()
    cursor = await cursor.continue()
  }
  await tx.done
}
