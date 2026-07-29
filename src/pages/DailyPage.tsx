import { useMemo, useState } from 'react'
import { useStore } from '../store'
import QuestionCard from '../components/QuestionCard'
import { SunIcon, RefreshIcon } from '../components/icons'

export default function DailyPage() {
  const { settings, states, getQuestionById, regenerateDaily } = useStore()
  const [refreshing, setRefreshing] = useState(false)

  const questions = useMemo(() => {
    return settings.dailyQuestionIds
      .map((id) => getQuestionById(id))
      .filter(Boolean)
      .map((q) => q!)
  }, [settings.dailyQuestionIds, getQuestionById])

  const today = new Date()
  const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`
  const weekday = ['日', '一', '二', '三', '四', '五', '六'][today.getDay()]

  const handleRefresh = async () => {
    if (refreshing) return
    setRefreshing(true)
    try {
      await regenerateDaily()
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4" style={{ paddingTop: 'calc(1rem + var(--safe-top))' }}>
      {/* 头部 */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <SunIcon width={16} height={16} className="text-amber-400" />
            <span>星期{weekday}</span>
            <span>·</span>
            <span>{dateStr}</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">今日推荐</h1>
        </div>
        <button type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600 active:bg-primary-100 disabled:opacity-60"
          aria-label="换一批"
        >
          <RefreshIcon width={20} height={20} className={refreshing ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* 摘要 */}
      <div className="mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-4 text-white shadow-md">
        <p className="text-sm opacity-90">每天 {settings.dailyCount} 题，优先推送未掌握的题目</p>
        <p className="mt-1 text-3xl font-bold">{questions.length} 题</p>
        <p className="mt-1 text-xs opacity-80">坚持每日练习，稳步提升面试能力</p>
      </div>

      {/* 题目列表 */}
      <div className="space-y-3 pb-4">
        {questions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-400">
            暂无推荐题目，点击右上角刷新
          </div>
        ) : (
          questions.map((q, i) => <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />)
        )}
      </div>
    </div>
  )
}
