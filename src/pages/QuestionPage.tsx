import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import * as db from '../db'
import type { PracticeRecord, Mastery } from '../types'
import {
  ArrowLeftIcon,
  StarIcon,
  StarFilledIcon,
  CheckCircleIcon,
  AlertIcon,
  XIcon,
  TrashIcon,
  ChevronRightIcon,
} from '../components/icons'

const masteryOptions: { value: Mastery; label: string; cls: string; Icon: typeof CheckCircleIcon }[] = [
  { value: 'unknown', label: '未掌握', cls: 'border-rose-200 bg-rose-50 text-rose-500', Icon: XIcon },
  { value: 'review', label: '待复习', cls: 'border-amber-200 bg-amber-50 text-amber-600', Icon: AlertIcon },
  { value: 'mastered', label: '已掌握', cls: 'border-emerald-200 bg-emerald-50 text-emerald-600', Icon: CheckCircleIcon },
]

export default function QuestionPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { book, states, setMastery, toggleFavorite } = useStore()
  const [answer, setAnswer] = useState('')
  const [records, setRecords] = useState<PracticeRecord[]>([])
  const [showAnswer, setShowAnswer] = useState(false)

  const question = book.questions.find((q) => q.id === id)
  const state = id ? states[id] : undefined

  const loadRecords = useCallback(async () => {
    if (!id) return
    const r = await db.getPracticeRecords(id)
    setRecords(r)
  }, [id])

  useEffect(() => {
    setAnswer('')
    setShowAnswer(false)
    loadRecords()
  }, [id, loadRecords])

  if (!question) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-gray-400">
        <p>题目不存在</p>
        <button type="button" onClick={() => navigate(-1)} className="mt-2 text-primary-500">返回</button>
      </div>
    )
  }

  const chapterTitle = ['基本素质', '智商测试', '工作能力', '分类面试', '职位面试', '名企面试解析'][question.chapterId - 1]
  const currentMastery = state?.mastery ?? 'unknown'

  const handleSave = async () => {
    if (!answer.trim() || !id) return
    await db.addPracticeRecord(id, answer.trim())
    setAnswer('')
    await loadRecords()
  }

  const handleDeleteRecord = async (rid: number) => {
    await db.deletePracticeRecord(rid)
    await loadRecords()
  }

  // 上/下题
  const chapterQuestions = book.questions.filter((q) => q.chapterId === question.chapterId)
  const currentIndex = chapterQuestions.findIndex((q) => q.id === question.id)
  const goNext = (dir: 1 | -1) => {
    const next = chapterQuestions[currentIndex + dir]
    if (next) navigate(`/question/${next.id}`)
  }

  return (
    <div className="flex h-full flex-col bg-[#f5f6f8]">
      {/* 顶部栏 */}
      <header
        className="flex items-center gap-2 border-b border-gray-100 bg-white px-3 py-2"
        style={{ paddingTop: 'calc(0.5rem + var(--safe-top))' }}
      >
        <button type="button" onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 active:bg-gray-100">
          <ArrowLeftIcon width={22} height={22} />
        </button>
        <div className="min-w-0 flex-1">
          <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] text-primary-600">第{question.chapterId}章 {chapterTitle}</span>
        </div>
        <button type="button"
          onClick={() => id && toggleFavorite(id)}
          className="flex h-9 w-9 items-center justify-center rounded-full active:bg-gray-100"
          aria-label="收藏"
        >
          {state?.favorited ? (
            <StarFilledIcon width={22} height={22} className="text-amber-400" />
          ) : (
            <StarIcon width={22} height={22} className="text-gray-400" />
          )}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="mx-auto max-w-md px-4 py-4">
          {/* 题目 */}
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            {question.section && (
              <p className="mb-2 text-xs text-gray-400">{question.section}</p>
            )}
            <h1 className="text-[17px] font-semibold leading-relaxed text-gray-900">{question.text}</h1>
          </div>

          {/* 回答框 */}
          <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">我的作答</h2>
              <span className="text-xs text-gray-400">{answer.length} 字</span>
            </div>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="在此输入你的回答，练习后可保存记录..."
              className="h-32 w-full resize-none rounded-xl bg-gray-50 p-3 text-[15px] leading-relaxed outline-none ring-1 ring-gray-100 focus:ring-primary-300"
            />
            <button type="button"
              onClick={handleSave}
              disabled={!answer.trim()}
              className="mt-3 w-full rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white transition active:bg-primary-600 disabled:bg-gray-200 disabled:text-gray-400"
            >
              保存练习记录
            </button>
          </div>

          {/* 掌握度标记 */}
          <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-gray-700">掌握程度</h2>
            <div className="grid grid-cols-3 gap-2">
              {masteryOptions.map((opt) => {
                const active = currentMastery === opt.value
                return (
                  <button type="button"
                    key={opt.value}
                    onClick={() => id && setMastery(id, opt.value)}
                    className={`flex flex-col items-center gap-1 rounded-xl border-2 py-2.5 transition ${active ? opt.cls : 'border-gray-100 text-gray-400'}`}
                  >
                    <opt.Icon width={20} height={20} />
                    <span className="text-xs font-medium">{opt.label}</span>
                  </button>
                )
              })}
            </div>
            {currentMastery === 'unknown' && (
              <p className="mt-2 text-center text-[11px] text-rose-400">已自动加入错题本</p>
            )}
          </div>

          {/* 参考答案 */}
          <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <button type="button"
              onClick={() => setShowAnswer(!showAnswer)}
              className="flex w-full items-center justify-between"
            >
              <h2 className="text-sm font-semibold text-gray-700">参考答案 / 回答案例</h2>
              <ChevronRightIcon width={18} height={18} className={`text-gray-400 transition-transform ${showAnswer ? 'rotate-90' : ''}`} />
            </button>
            {showAnswer && (
              <div className="mt-3 space-y-3">
                <p className="rounded-xl bg-emerald-50/60 p-3 text-[14px] leading-relaxed text-gray-700">
                  {question.answer}
                </p>
                {question.comment && (
                  <div>
                    <p className="mb-1 text-xs font-medium text-gray-400">试题点评</p>
                    <p className="rounded-xl bg-amber-50/50 p-3 text-[13px] leading-relaxed text-gray-600">
                      {question.comment}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 练习记录 */}
          <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="mb-3 flex items-center justify-between text-sm font-semibold text-gray-700">
              练习记录
              <span className="text-xs font-normal text-gray-400">共 {records.length} 条</span>
            </h2>
            {records.length === 0 ? (
              <p className="py-4 text-center text-xs text-gray-400">暂无练习记录，输入回答后保存即可记录</p>
            ) : (
              <div className="space-y-3">
                {records.map((r) => (
                  <div key={r.id} className="rounded-xl bg-gray-50 p-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[11px] text-gray-400">
                        {new Date(r.createdAt).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <button type="button"
                        onClick={() => r.id && handleDeleteRecord(r.id)}
                        className="text-gray-300 active:text-rose-400"
                        aria-label="删除"
                      >
                        <TrashIcon width={15} height={15} />
                      </button>
                    </div>
                    <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-gray-700">{r.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="h-4" />
        </div>
      </div>

      {/* 底部上/下题 */}
      <div className="flex border-t border-gray-100 bg-white" style={{ paddingBottom: 'var(--safe-bottom)' }}>
        <button type="button"
          onClick={() => goNext(-1)}
          disabled={currentIndex <= 0}
          className="flex flex-1 items-center justify-center gap-1 py-3 text-sm text-gray-600 disabled:text-gray-300"
        >
          <ChevronRightIcon width={18} height={18} className="rotate-180" />
          上一题
        </button>
        <div className="w-px bg-gray-100" />
        <button type="button"
          onClick={() => goNext(1)}
          disabled={currentIndex >= chapterQuestions.length - 1}
          className="flex flex-1 items-center justify-center gap-1 py-3 text-sm text-primary-600 disabled:text-gray-300"
        >
          下一题
          <ChevronRightIcon width={18} height={18} />
        </button>
      </div>
    </div>
  )
}
