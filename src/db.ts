import { openDB, type IDBPDatabase } from 'idb'
import type { QuestionState, PracticeRecord, InterviewReview, AppSettings, Mastery } from './types'

const DB_NAME = 'interview-app'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('questionStates')) {
          const s = db.createObjectStore('questionStates', { keyPath: 'questionId' })
          s.createIndex('mastery', 'mastery')
          s.createIndex('inWrongBook', 'inWrongBook')
          s.createIndex('favorited', 'favorited')
        }
        if (!db.objectStoreNames.contains('practiceRecords')) {
          const s = db.createObjectStore('practiceRecords', { keyPath: 'id', autoIncrement: true })
          s.createIndex('questionId', 'questionId')
        }
        if (!db.objectStoreNames.contains('interviewReviews')) {
          db.createObjectStore('interviewReviews', { keyPath: 'id', autoIncrement: true })
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'id' })
        }
      },
    })
  }
  return dbPromise
}

// ===== 题目状态 =====
export async function getQuestionState(questionId: string): Promise<QuestionState | undefined> {
  const db = await getDB()
  return db.get('questionStates', questionId)
}

export async function getAllQuestionStates(): Promise<QuestionState[]> {
  const db = await getDB()
  return db.getAll('questionStates')
}

export async function setMastery(questionId: string, mastery: Mastery): Promise<void> {
  const db = await getDB()
  const existing = (await db.get('questionStates', questionId)) || {
    questionId,
    mastery: 'unknown' as Mastery,
    favorited: false,
    inWrongBook: false,
    updatedAt: 0,
  }
  // 已掌握自动移出错题本；未掌握自动加入错题本
  const inWrongBook = mastery === 'unknown' ? true : mastery === 'mastered' ? false : existing.inWrongBook
  await db.put('questionStates', {
    ...existing,
    mastery,
    inWrongBook,
    updatedAt: Date.now(),
  })
}

export async function toggleFavorite(questionId: string): Promise<void> {
  const db = await getDB()
  const existing = (await db.get('questionStates', questionId)) || {
    questionId,
    mastery: 'unknown' as Mastery,
    favorited: false,
    inWrongBook: false,
    updatedAt: 0,
  }
  await db.put('questionStates', {
    ...existing,
    favorited: !existing.favorited,
    updatedAt: Date.now(),
  })
}

export async function toggleWrongBook(questionId: string): Promise<void> {
  const db = await getDB()
  const existing = (await db.get('questionStates', questionId)) || {
    questionId,
    mastery: 'unknown' as Mastery,
    favorited: false,
    inWrongBook: false,
    updatedAt: 0,
  }
  await db.put('questionStates', {
    ...existing,
    inWrongBook: !existing.inWrongBook,
    updatedAt: Date.now(),
  })
}

// ===== 练习记录 =====
export async function addPracticeRecord(questionId: string, content: string): Promise<void> {
  const db = await getDB()
  await db.add('practiceRecords', { questionId, content, createdAt: Date.now() })
}

export async function getPracticeRecords(questionId: string): Promise<PracticeRecord[]> {
  const db = await getDB()
  const all = (await db.getAllFromIndex('practiceRecords', 'questionId', questionId)) as PracticeRecord[]
  return all.sort((a, b) => b.createdAt - a.createdAt)
}

export async function deletePracticeRecord(id: number): Promise<void> {
  const db = await getDB()
  await db.delete('practiceRecords', id)
}

// ===== 面试复盘 =====
export async function addInterviewReview(question: string, myAnswer: string): Promise<void> {
  const db = await getDB()
  await db.add('interviewReviews', { question, myAnswer, createdAt: Date.now() })
}

export async function getInterviewReviews(): Promise<InterviewReview[]> {
  const db = await getDB()
  const all = (await db.getAll('interviewReviews')) as InterviewReview[]
  return all.sort((a, b) => b.createdAt - a.createdAt)
}

export async function deleteInterviewReview(id: number): Promise<void> {
  const db = await getDB()
  await db.delete('interviewReviews', id)
}

// ===== 设置 =====
const DEFAULT_SETTINGS: AppSettings = {
  id: 'settings',
  dailyCount: 10,
  lastDailyDate: '',
  dailyQuestionIds: [],
}

export async function getSettings(): Promise<AppSettings> {
  const db = await getDB()
  const s = (await db.get('settings', 'settings')) as AppSettings | undefined
  return s || DEFAULT_SETTINGS
}

export async function saveSettings(settings: Partial<AppSettings>): Promise<AppSettings> {
  const db = await getDB()
  const current = await getSettings()
  const next = { ...current, ...settings, id: 'settings' as const }
  await db.put('settings', next)
  return next
}

// ===== 按状态批量查询 =====
export async function getFavorites(): Promise<QuestionState[]> {
  const db = await getDB()
  return db.getAllFromIndex('questionStates', 'favorited', 1)
}

export async function getWrongBook(): Promise<QuestionState[]> {
  const db = await getDB()
  return db.getAllFromIndex('questionStates', 'inWrongBook', 1)
}
