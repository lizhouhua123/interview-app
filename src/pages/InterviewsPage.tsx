import { useState, useEffect, useCallback } from 'react'
import PageHeader from '../components/PageHeader'
import * as db from '../db'
import type { InterviewReview } from '../types'
import { PlusIcon, TrashIcon, PencilIcon } from '../components/icons'

export default function InterviewsPage() {
  const [reviews, setReviews] = useState<InterviewReview[]>([])
  const [adding, setAdding] = useState(false)
  const [question, setQuestion] = useState('')
  const [myAnswer, setMyAnswer] = useState('')

  const load = useCallback(async () => {
    setReviews(await db.getInterviewReviews())
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const handleAdd = async () => {
    if (!question.trim()) return
    await db.addInterviewReview(question.trim(), myAnswer.trim())
    setQuestion('')
    setMyAnswer('')
    setAdding(false)
    await load()
  }

  const handleDelete = async (id: number) => {
    await db.deleteInterviewReview(id)
    await load()
  }

  return (
    <>
      <PageHeader
        title="真实面试复盘"
        subtitle={`已记录 ${reviews.length} 条`}
        right={
          !adding && (
            <button type="button"
              onClick={() => setAdding(true)}
              className="flex h-9 items-center gap-1 rounded-full bg-primary-500 px-3 text-xs font-medium text-white active:bg-primary-600"
            >
              <PlusIcon width={16} height={16} />
              新增
            </button>
          )
        }
      />
      <div className="mx-auto max-w-md px-4 py-4">
        {/* 新增表单 */}
        {adding && (
          <div className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-gray-700">记录一次面试问题</h2>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="面试中被问到的问题"
              className="mb-3 w-full rounded-xl bg-gray-50 p-3 text-[15px] outline-none ring-1 ring-gray-100 focus:ring-primary-300"
            />
            <textarea
              value={myAnswer}
              onChange={(e) => setMyAnswer(e.target.value)}
              placeholder="我当时是怎么回答的（可选）"
              className="h-24 w-full resize-none rounded-xl bg-gray-50 p-3 text-[15px] leading-relaxed outline-none ring-1 ring-gray-100 focus:ring-primary-300"
            />
            <div className="mt-3 flex gap-2">
              <button type="button"
                onClick={() => { setAdding(false); setQuestion(''); setMyAnswer('') }}
                className="flex-1 rounded-xl bg-gray-100 py-2.5 text-sm text-gray-600 active:bg-gray-200"
              >
                取消
              </button>
              <button type="button"
                onClick={handleAdd}
                disabled={!question.trim()}
                className="flex-1 rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white active:bg-primary-600 disabled:bg-gray-200"
              >
                保存
              </button>
            </div>
          </div>
        )}

        {/* 记录列表 */}
        {reviews.length === 0 && !adding ? (
          <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center">
            <PencilIcon width={32} height={32} className="mx-auto mb-3 text-gray-300" />
            <p className="text-sm text-gray-400">还没有面试复盘记录</p>
            <p className="mt-1 text-xs text-gray-300">点击右上角"新增"记录每次真实面试</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <p className="flex-1 text-[15px] font-medium leading-relaxed text-gray-900">{r.question}</p>
                  <button type="button"
                    onClick={() => r.id && handleDelete(r.id)}
                    className="shrink-0 text-gray-300 active:text-rose-400"
                    aria-label="删除"
                  >
                    <TrashIcon width={16} height={16} />
                  </button>
                </div>
                {r.myAnswer && (
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="mb-1 text-[11px] text-gray-400">我的回答</p>
                    <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-gray-600">{r.myAnswer}</p>
                  </div>
                )}
                <p className="mt-2 text-[11px] text-gray-300">
                  {new Date(r.createdAt).toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
