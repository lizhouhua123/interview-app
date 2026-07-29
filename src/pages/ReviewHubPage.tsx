import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { StarIcon, LightbulbIcon, ClipboardIcon, PencilIcon, ChevronRightIcon } from '../components/icons'

export default function ReviewHubPage() {
  const { states, book } = useStore()
  const favoriteCount = Object.values(states).filter((s) => s.favorited).length
  const reviewCount = Object.values(states).filter((s) => s.mastery === 'review').length

  const items = [
    {
      to: '/review/favorites',
      title: '重点收藏夹',
      desc: '收藏的重点题目',
      count: favoriteCount,
      Icon: StarIcon,
      color: 'bg-amber-50 text-amber-500',
    },
    {
      to: '/review/tips',
      title: '面试技巧学习',
      desc: '名企支招与章节导读卡片',
      count: book.tips.length,
      Icon: LightbulbIcon,
      color: 'bg-violet-50 text-violet-500',
    },
    {
      to: '/review/interviews',
      title: '真实面试复盘',
      desc: '记录面试问题与你的回答',
      Icon: PencilIcon,
      color: 'bg-emerald-50 text-emerald-500',
    },
    {
      to: '/profile/wrongbook',
      title: '错题本',
      desc: '未掌握的题目集中复习',
      count: reviewCount,
      Icon: ClipboardIcon,
      color: 'bg-rose-50 text-rose-500',
    },
  ]

  return (
    <div className="mx-auto max-w-md px-4" style={{ paddingTop: 'calc(1rem + var(--safe-top))' }}>
      <h1 className="mb-1 text-2xl font-bold text-gray-900">复盘</h1>
      <p className="mb-5 text-sm text-gray-400">收藏重点、学习技巧、记录真实面试</p>

      <div className="space-y-3 pb-4">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="card-tap flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm active:bg-gray-50"
          >
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
              <item.Icon width={24} height={24} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900">{item.title}</h2>
                {item.count !== undefined && item.count > 0 && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-500">{item.count}</span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-gray-400">{item.desc}</p>
            </div>
            <ChevronRightIcon width={20} height={20} className="text-gray-300" />
          </Link>
        ))}
      </div>
    </div>
  )
}
