import { useState } from 'react'
import { useStore } from '../store'
import PageHeader from '../components/PageHeader'
import { ChevronRightIcon, LightbulbIcon } from '../components/icons'

const categoryColor: Record<string, string> = {
  名企支招: 'bg-violet-50 text-violet-600',
  章节导读: 'bg-sky-50 text-sky-600',
}

export default function TipsPage() {
  const { book } = useStore()
  const tips = book.tips
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  if (tips.length === 0) {
    return (
      <>
        <PageHeader title="面试技巧学习" />
        <div className="p-10 text-center text-sm text-gray-400">暂无技巧卡片</div>
      </>
    )
  }

  const tip = tips[index]
  const isLast = index === tips.length - 1

  const next = () => {
    setFlipped(false)
    setTimeout(() => setIndex((i) => Math.min(i + 1, tips.length - 1)), 150)
  }
  const prev = () => {
    setFlipped(false)
    setTimeout(() => setIndex((i) => Math.max(i - 1, 0)), 150)
  }

  return (
    <>
      <PageHeader
        title="面试技巧学习"
        subtitle={`${index + 1} / ${tips.length}`}
        right={
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] text-gray-500">{tip.category}</span>
        }
      />
      <div className="mx-auto flex max-w-md flex-col px-4 py-6" style={{ minHeight: 'calc(100vh - 8rem)' }}>
        {/* 卡片区 */}
        <div
          className="flip-card relative flex-1 cursor-pointer"
          onClick={() => setFlipped(!flipped)}
        >
          <div className={`flip-inner relative h-full min-h-[20rem] ${flipped ? 'flipped' : ''}`}>
            {/* 正面 */}
            <div className="flip-face absolute inset-0 flex flex-col rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 p-6 text-white shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <LightbulbIcon width={22} height={22} />
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] ${categoryColor[tip.category] || 'bg-white/20'}`}>
                  {tip.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-xs uppercase tracking-wide opacity-70">来源</p>
                <p className="mb-3 text-lg font-semibold">{tip.source}</p>
                <p className="text-[15px] leading-relaxed opacity-95 line-clamp-[8]">{tip.content}</p>
              </div>
              <p className="mt-4 text-center text-[11px] opacity-60">点击卡片查看全文</p>
            </div>
            {/* 背面（全文） */}
            <div className="flip-face flip-back absolute inset-0 flex flex-col overflow-y-auto no-scrollbar rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
              <div className="mb-3 flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[11px] ${categoryColor[tip.category] || 'bg-gray-100'}`}>
                  {tip.category}
                </span>
                <span className="text-xs text-gray-400">{tip.source}</span>
              </div>
              <p className="whitespace-pre-line text-[14px] leading-relaxed text-gray-700">{tip.content}</p>
              <p className="mt-4 text-center text-[11px] text-gray-300">点击返回</p>
            </div>
          </div>
        </div>

        {/* 控制区 */}
        <div className="mt-6 flex items-center justify-between">
          <button type="button"
            onClick={prev}
            disabled={index === 0}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm disabled:opacity-30 active:bg-gray-50"
          >
            <ChevronRightIcon width={22} height={22} className="rotate-180 text-gray-600" />
          </button>

          {/* 进度点 */}
          <div className="flex items-center gap-1.5">
            {tips.map((_, i) => (
              <button type="button"
                key={i}
                onClick={() => { setFlipped(false); setTimeout(() => setIndex(i), 150) }}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-primary-500' : 'w-1.5 bg-gray-300'}`}
              />
            ))}
          </div>

          {isLast ? (
            <button type="button"
              onClick={() => { setFlipped(false); setIndex(0) }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-50 text-primary-600 active:bg-primary-100"
            >
              <ChevronRightIcon width={22} height={22} className="rotate-[-90deg]" />
            </button>
          ) : (
            <button type="button"
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-500 text-white shadow-sm active:bg-primary-600"
            >
              <ChevronRightIcon width={22} height={22} />
            </button>
          )}
        </div>
      </div>
    </>
  )
}
