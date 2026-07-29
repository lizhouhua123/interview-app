import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { BookQuestion, QuestionState, Mastery } from '../types'
import { CheckCircleIcon, AlertIcon, StarFilledIcon, StarIcon, ChevronRightIcon } from './icons'

const masteryMeta: Record<Mastery, { label: string; cls: string; Icon: typeof CheckCircleIcon }> = {
  mastered: { label: '已掌握', cls: 'bg-emerald-50 text-emerald-600', Icon: CheckCircleIcon },
  review: { label: '待复习', cls: 'bg-amber-50 text-amber-600', Icon: AlertIcon },
  unknown: { label: '未掌握', cls: 'bg-rose-50 text-rose-500', Icon: AlertIcon },
}

interface Props {
  question: BookQuestion
  state?: QuestionState
  index?: number
}

export default function QuestionCard({ question, state, index }: Props) {
  const mastery = state?.mastery ?? 'unknown'
  const meta = masteryMeta[mastery]
  const Icon = meta.Icon
  const chapterTitle = ['基本素质', '智商测试', '工作能力', '分类面试', '职位面试', '名企面试解析'][question.chapterId - 1]
  const [showAnswer, setShowAnswer] = useState(false)
  const hasAnswer = question.answer && question.answer.length > 0

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* 头部：序号 + 章节 + 小节 */}
      <div className="mb-2 flex items-center gap-2">
        {index !== undefined && <span className="text-xs font-medium text-gray-300">#{index + 1}</span>}
        <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] text-primary-600">{chapterTitle}</span>
        {question.section && (
          <span className="truncate text-[11px] text-gray-400">{question.section}</span>
        )}
      </div>

      {/* 题干：点击跳转详情页 */}
      <Link to={`/question/${question.id}`} className="block active:bg-gray-50">
        <p className="line-clamp-3 text-[15px] leading-relaxed text-gray-800">{question.text}</p>
      </Link>

      {/* 参考答案：可展开 */}
      {hasAnswer && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowAnswer(!showAnswer)}
            className="flex w-full items-center justify-between rounded-lg bg-emerald-50/60 px-3 py-1.5 text-[12px] font-medium text-emerald-700 active:bg-emerald-100"
          >
            <span>{showAnswer ? '收起参考答案' : '查看参考答案'}</span>
            <ChevronRightIcon width={14} height={14} className={`text-emerald-600 transition-transform ${showAnswer ? 'rotate-90' : ''}`} />
          </button>
          {showAnswer && (
            <div className="mt-2 space-y-2">
              <p className="whitespace-pre-line rounded-lg bg-emerald-50/40 p-3 text-[13px] leading-relaxed text-gray-700">
                {question.answer}
              </p>
              {question.comment && (
                <div>
                  <p className="mb-1 px-1 text-[11px] text-gray-400">试题点评</p>
                  <p className="whitespace-pre-line rounded-lg bg-amber-50/40 p-3 text-[12px] leading-relaxed text-gray-600">
                    {question.comment}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 底部：掌握度 + 收藏 */}
      <div className="mt-3 flex items-center justify-between">
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${meta.cls}`}>
          <Icon width={13} height={13} />
          {meta.label}
        </span>
        <span className="text-gray-300">
          {state?.favorited ? <StarFilledIcon width={16} height={16} className="text-amber-400" /> : <StarIcon width={16} height={16} />}
        </span>
      </div>
    </div>
  )
}
