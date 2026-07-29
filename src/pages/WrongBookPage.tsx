import { useStore } from '../store'
import PageHeader from '../components/PageHeader'
import QuestionCard from '../components/QuestionCard'

export default function WrongBookPage() {
  const { book, states } = useStore()
  // 错题本：inWrongBook 为 true 的题目
  const wrongQuestions = book.questions.filter((q) => states[q.id]?.inWrongBook)

  return (
    <>
      <PageHeader title="错题本" subtitle={`${wrongQuestions.length} 道待攻克`} />
      <div className="mx-auto max-w-md px-4 py-4">
        <div className="mb-4 rounded-2xl bg-rose-50/60 p-3 text-xs leading-relaxed text-rose-500">
          标记为"未掌握"的题目会自动加入错题本；标记为"已掌握"后会自动移出。也可在题目详情页手动加入。
        </div>
        {wrongQuestions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center">
            <p className="text-sm text-gray-400">错题本为空</p>
            <p className="mt-1 text-xs text-gray-300">继续练习，加油！</p>
          </div>
        ) : (
          <div className="space-y-3">
            {wrongQuestions.map((q, i) => (
              <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
