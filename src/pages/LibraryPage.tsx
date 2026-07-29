import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { SearchIcon, ChevronRightIcon, BookIcon } from '../components/icons'
import QuestionCard from '../components/QuestionCard'

const chapterIcons = ['1', '2', '3', '4', '5', '6']
const chapterColors = [
  'from-rose-400 to-rose-500',
  'from-violet-400 to-violet-500',
  'from-sky-400 to-sky-500',
  'from-emerald-400 to-emerald-500',
  'from-amber-400 to-amber-500',
  'from-indigo-400 to-indigo-500',
]

export default function LibraryPage() {
  const { book, states, chapterStats } = useStore()
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)

  const searchResults = useMemo(() => {
    if (!query.trim()) return []
    const q = query.trim().toLowerCase()
    return book.questions.filter((ques) => ques.text.toLowerCase().includes(q)).slice(0, 50)
  }, [query, book.questions])

  return (
    <div className="mx-auto max-w-md" style={{ paddingTop: 'var(--safe-top)' }}>
      {/* 搜索栏 */}
      <div className="sticky top-0 z-10 bg-[#f5f6f8] px-4 pb-3 pt-3">
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm ring-1 ring-gray-100">
          <SearchIcon width={18} height={18} className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSearching(true)
            }}
            onFocus={() => setSearching(true)}
            placeholder="搜索题目..."
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-gray-400"
          />
          {query && (
            <button type="button" onClick={() => { setQuery(''); }} className="text-xs text-gray-400">
              清除
            </button>
          )}
        </div>
      </div>

      <div className="px-4">
        {searching && query.trim() ? (
          // 搜索结果
          <div className="pb-4">
            <p className="mb-3 text-xs text-gray-400">
              找到 {searchResults.length} 道相关题目
            </p>
            {searchResults.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-400">
                未找到包含“{query}”的题目
              </div>
            ) : (
              <div className="space-y-3">
                {searchResults.map((q) => (
                  <QuestionCard key={q.id} question={q} state={states[q.id]} />
                ))}
              </div>
            )}
          </div>
        ) : (
          // 章节列表
          <>
            <div className="mb-4 flex items-center gap-2">
              <BookIcon width={20} height={20} className="text-primary-500" />
              <h1 className="text-xl font-bold text-gray-900">题库</h1>
              <span className="ml-auto text-xs text-gray-400">共 {book.stats.totalQuestions} 题</span>
            </div>

            <div className="space-y-3 pb-4">
              {book.chapters.map((ch, idx) => {
                const stats = chapterStats(ch.id)
                return (
                  <Link
                    key={ch.id}
                    to={`/library/${ch.id}`}
                    className="card-tap block overflow-hidden rounded-2xl bg-white shadow-sm active:bg-gray-50"
                  >
                    <div className="flex items-stretch">
                      <div className={`flex w-16 shrink-0 items-center justify-center bg-gradient-to-br ${chapterColors[idx]} text-white`}>
                        <span className="text-2xl font-bold">{chapterIcons[idx]}</span>
                      </div>
                      <div className="flex-1 p-4">
                        <div className="flex items-center justify-between">
                          <h2 className="font-semibold text-gray-900">第{ch.id}章 {ch.title}</h2>
                          <ChevronRightIcon width={18} height={18} className="text-gray-300" />
                        </div>
                        <p className="mt-0.5 text-xs text-gray-400">{stats.total} 题</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-emerald-400 transition-all"
                              style={{ width: `${stats.progress}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-medium text-gray-400">{stats.progress}%</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
