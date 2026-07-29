import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import PageHeader from '../components/PageHeader'
import QuestionCard from '../components/QuestionCard'

export default function ChapterPage() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const { book, states } = useStore()
  const cid = Number(chapterId)
  const chapter = book.chapters.find((c) => c.id === cid)

  if (!chapter) {
    return (
      <div className="p-4 text-center text-gray-400">
        <p>章节不存在</p>
        <button type="button" onClick={() => navigate('/library')} className="mt-2 text-primary-500">返回题库</button>
      </div>
    )
  }

  const questions = book.questions.filter((q) => q.chapterId === cid)

  return (
    <>
      <PageHeader title={`第${chapter.id}章 ${chapter.title}`} subtitle={`共 ${questions.length} 题`} />
      <div className="mx-auto max-w-md px-4 py-4">
        {/* 小节导航（如果有） */}
        {chapter.sections.length > 0 && chapter.id !== 6 && (
          <div className="mb-4 -mx-4 overflow-x-auto no-scrollbar px-4">
            <div className="flex gap-2">
              {chapter.sections.map((s, i) => (
                <a
                  key={i}
                  href={`#sec-${i}`}
                  className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs text-gray-600 ring-1 ring-gray-100"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* 按小节分组 */}
        {chapter.id !== 6 ? (
          <div className="space-y-6">
            {chapter.sections.map((sec, si) => {
              const secQuestions = questions.filter((q) => q.section === sec.title)
              if (secQuestions.length === 0) return null
              return (
                <div key={si} id={`sec-${si}`}>
                  <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <span className="h-4 w-1 rounded-full bg-primary-400" />
                    {sec.title}
                    <span className="text-xs font-normal text-gray-400">({secQuestions.length})</span>
                  </h2>
                  {sec.intro && (
                    <p className="mb-2 rounded-xl bg-primary-50/50 p-3 text-xs leading-relaxed text-gray-500">
                      {sec.intro}
                    </p>
                  )}
                  <div className="space-y-3">
                    {secQuestions.map((q, i) => (
                      <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />
                    ))}
                  </div>
                </div>
              )
            })}
            {/* 未分组题目 */}
            {questions.filter((q) => !q.section || !chapter.sections.some((s) => s.title === q.section)).length > 0 && (
              <div>
                <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <span className="h-4 w-1 rounded-full bg-primary-400" />
                  其他题目
                </h2>
                <div className="space-y-3">
                  {questions
                    .filter((q) => !q.section || !chapter.sections.some((s) => s.title === q.section))
                    .map((q, i) => (
                      <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />
                    ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          // 第6章：按企业分组
          <div className="space-y-6">
            {chapter.companies?.map((c) => {
              const cQuestions = questions.filter((q) => q.section === c.name)
              return (
                <div key={c.id}>
                  <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <span className="h-4 w-1 rounded-full bg-indigo-400" />
                    {c.name}
                  </h2>
                  {c.flow && (
                    <details className="mb-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
                      <summary className="cursor-pointer font-medium text-gray-700">面试流程与特点</summary>
                      <p className="mt-2 whitespace-pre-line leading-relaxed">{c.flow}</p>
                    </details>
                  )}
                  {cQuestions.length > 0 ? (
                    <div className="space-y-3">
                      {cQuestions.map((q, i) => (
                        <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl bg-gray-50 p-3 text-xs text-gray-400">该企业暂无结构化题目，可查看上方面试流程</p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
