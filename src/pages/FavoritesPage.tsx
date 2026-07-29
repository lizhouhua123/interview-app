import { useStore } from '../store'
import PageHeader from '../components/PageHeader'
import QuestionCard from '../components/QuestionCard'

export default function FavoritesPage() {
  const { book, states } = useStore()
  const favorites = book.questions.filter((q) => states[q.id]?.favorited)

  return (
    <>
      <PageHeader title="重点收藏夹" subtitle={`已收藏 ${favorites.length} 题`} />
      <div className="mx-auto max-w-md px-4 py-4">
        {favorites.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center">
            <p className="text-sm text-gray-400">还没有收藏的题目</p>
            <p className="mt-1 text-xs text-gray-300">在题目详情页点击星标即可收藏</p>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((q, i) => (
              <QuestionCard key={q.id} question={q} state={states[q.id]} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
