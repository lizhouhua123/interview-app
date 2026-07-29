import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import bookData from './data/book.json'
import type { BookData, QuestionState, Mastery, AppSettings } from './types'
import * as db from './db'

const book = bookData as unknown as BookData

interface StoreValue {
  book: BookData
  states: Record<string, QuestionState>
  settings: AppSettings
  loading: boolean
  // 操作
  setMastery: (questionId: string, mastery: Mastery) => Promise<void>
  toggleFavorite: (questionId: string) => Promise<void>
  toggleWrongBook: (questionId: string) => Promise<void>
  refreshStates: () => Promise<void>
  saveSettings: (s: Partial<AppSettings>) => Promise<void>
  regenerateDaily: () => Promise<void>
  // 派生
  getQuestionById: (id: string) => BookData['questions'][number] | undefined
  chapterStats: (chapterId: number) => { total: number; mastered: number; review: number; unknown: number; progress: number }
}

const StoreContext = createContext<StoreValue | null>(null)

function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<Record<string, QuestionState>>({})
  const [settings, setSettings] = useState<AppSettings>({ id: 'settings', dailyCount: 10, lastDailyDate: '', dailyQuestionIds: [] })
  const [loading, setLoading] = useState(true)

  const refreshStates = useCallback(async () => {
    const all = await db.getAllQuestionStates()
    const map: Record<string, QuestionState> = {}
    all.forEach((s) => (map[s.questionId] = s))
    setStates(map)
  }, [])

  useEffect(() => {
    ;(async () => {
      const s = await db.getSettings()
      // 每日推荐按日期刷新
      const today = todayStr()
      if (s.lastDailyDate !== today) {
        const updated = await generateDaily(s)
        setSettings(updated)
      } else {
        setSettings(s)
      }
      await refreshStates()
      setLoading(false)
    })()
  }, [refreshStates])

  // 生成每日推荐：优先未掌握的题，不足则用待复习，再不足用全部
  const generateDaily = async (current: AppSettings): Promise<AppSettings> => {
    const count = current.dailyCount || 10
    const allStates = await db.getAllQuestionStates()
    const stateMap: Record<string, QuestionState> = {}
    allStates.forEach((s) => (stateMap[s.questionId] = s))

    const unknownIds: string[] = []
    const reviewIds: string[] = []
    const masteredIds: string[] = []
    const noStateIds: string[] = []
    book.questions.forEach((q) => {
      const st = stateMap[q.id]
      if (!st || st.mastery === 'unknown') {
        if (st) unknownIds.push(q.id)
        else noStateIds.push(q.id)
      } else if (st.mastery === 'review') reviewIds.push(q.id)
      else if (st.mastery === 'mastered') masteredIds.push(q.id)
    })

    // 优先级：未标记 > 已标未掌握 > 待复习 > 已掌握
    const pool = [...noStateIds, ...unknownIds, ...reviewIds, ...masteredIds]
    // 打乱
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    const dailyQuestionIds = pool.slice(0, count)
    const next: AppSettings = { ...current, lastDailyDate: todayStr(), dailyQuestionIds }
    return db.saveSettings(next)
  }

  const handleSetMastery = useCallback(
    async (questionId: string, mastery: Mastery) => {
      await db.setMastery(questionId, mastery)
      await refreshStates()
    },
    [refreshStates],
  )

  const handleToggleFavorite = useCallback(
    async (questionId: string) => {
      await db.toggleFavorite(questionId)
      await refreshStates()
    },
    [refreshStates],
  )

  const handleToggleWrongBook = useCallback(
    async (questionId: string) => {
      await db.toggleWrongBook(questionId)
      await refreshStates()
    },
    [refreshStates],
  )

  const handleSaveSettings = useCallback(
    async (s: Partial<AppSettings>) => {
      // 如果改了每日数量，重新生成推荐
      const next = await db.saveSettings(s)
      if (s.dailyCount !== undefined && s.dailyCount !== settings.dailyCount) {
        const refreshed = await generateDaily(next)
        setSettings(refreshed)
      } else {
        setSettings(next)
      }
    },
    [settings.dailyCount],
  )

  // 手动刷新每日推荐：重新生成并同步到 state
  const handleRegenerateDaily = useCallback(async () => {
    const current = await db.getSettings()
    const refreshed = await generateDaily(current)
    setSettings(refreshed)
    await refreshStates()
  }, [refreshStates])

  const getQuestionById = useCallback((id: string) => book.questions.find((q) => q.id === id), [])

  const chapterStats = useCallback(
    (chapterId: number) => {
      const chapterQuestions = book.questions.filter((q) => q.chapterId === chapterId)
      const total = chapterQuestions.length
      let mastered = 0
      let review = 0
      let unknown = 0
      chapterQuestions.forEach((q) => {
        const st = states[q.id]
        if (!st || st.mastery === 'unknown') unknown++
        else if (st.mastery === 'review') review++
        else if (st.mastery === 'mastered') mastered++
      })
      const progress = total > 0 ? Math.round((mastered / total) * 100) : 0
      return { total, mastered, review, unknown, progress }
    },
    [states],
  )

  const value: StoreValue = {
    book,
    states,
    settings,
    loading,
    setMastery: handleSetMastery,
    toggleFavorite: handleToggleFavorite,
    toggleWrongBook: handleToggleWrongBook,
    refreshStates,
    saveSettings: handleSaveSettings,
    regenerateDaily: handleRegenerateDaily,
    getQuestionById,
    chapterStats,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
