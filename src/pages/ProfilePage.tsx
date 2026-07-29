import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { ClipboardIcon, SettingsIcon, ChevronRightIcon, TargetIcon, CheckCircleIcon } from '../components/icons'

const dailyOptions = [5, 10, 15]

export default function ProfilePage() {
  const { book, states, chapterStats, settings, saveSettings } = useStore()

  const totalQuestions = book.questions.length
  const totalMastered = Object.values(states).filter((s) => s.mastery === 'mastered').length
  const totalReview = Object.values(states).filter((s) => s.mastery === 'review').length
  const totalWrong = Object.values(states).filter((s) => s.inWrongBook).length
  const overallProgress = totalQuestions > 0 ? Math.round((totalMastered / totalQuestions) * 100) : 0

  return (
    <div className="mx-auto max-w-md px-4" style={{ paddingTop: 'calc(1rem + var(--safe-top))' }}>
      <h1 className="mb-4 text-2xl font-bold text-gray-900">我的</h1>

      {/* 总览卡片 */}
      <div className="mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-5 text-white shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">总学习进度</p>
            <p className="mt-1 text-3xl font-bold">{overallProgress}%</p>
          </div>
          <TargetIcon width={48} height={48} className="opacity-30" />
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white transition-all" style={{ width: `${overallProgress}%` }} />
        </div>
        <div className="mt-3 flex gap-4 text-xs">
          <span className="flex items-center gap-1">
            <CheckCircleIcon width={14} height={14} />
            已掌握 {totalMastered}
          </span>
          <span className="opacity-80">待复习 {totalReview}</span>
          <span className="opacity-80">共 {totalQuestions} 题</span>
        </div>
      </div>

      {/* 章节进度 */}
      <div className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold text-gray-700">章节进度</h2>
        <div className="space-y-3">
          {book.chapters.map((ch) => {
            const stats = chapterStats(ch.id)
            return (
              <Link
                key={ch.id}
                to={`/library/${ch.id}`}
                className="flex items-center gap-3 active:opacity-60"
              >
                <div className="w-20 shrink-0">
                  <p className="truncate text-[13px] font-medium text-gray-700">第{ch.id}章 {ch.title}</p>
                  <p className="text-[11px] text-gray-400">{stats.mastered}/{stats.total}</p>
                </div>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all"
                    style={{ width: `${stats.progress}%` }}
                  />
                </div>
                <span className="w-9 shrink-0 text-right text-[11px] font-medium text-gray-400">{stats.progress}%</span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* 功能入口 */}
      <div className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm">
        <Link
          to="/profile/wrongbook"
          className="flex items-center gap-3 border-b border-gray-50 px-4 py-3.5 active:bg-gray-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
            <ClipboardIcon width={20} height={20} />
          </div>
          <span className="flex-1 text-[15px] text-gray-800">错题本</span>
          {totalWrong > 0 && (
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] text-rose-500">{totalWrong}</span>
          )}
          <ChevronRightIcon width={18} height={18} className="text-gray-300" />
        </Link>
      </div>

      {/* 设置 */}
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <SettingsIcon width={18} height={18} className="text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-700">设置</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] text-gray-800">每日推荐题数</p>
            <p className="text-[11px] text-gray-400">每天推送的题目数量</p>
          </div>
          <div className="flex gap-1.5">
            {dailyOptions.map((n) => (
              <button type="button"
                key={n}
                onClick={() => saveSettings({ dailyCount: n })}
                className={`h-9 w-9 rounded-xl text-sm font-medium transition ${
                  settings.dailyCount === n
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-500 active:bg-gray-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 关于 */}
      <div className="mt-4 pb-4 text-center">
        <p className="text-xs text-gray-400">基于《世界500强企业面试全真题》</p>
        <p className="mt-1 text-[11px] text-gray-300">数据存储于本机，无需联网 · PWA 离线可用</p>
      </div>
    </div>
  )
}
