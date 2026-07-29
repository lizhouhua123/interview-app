import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from './icons'

interface Props {
  title: string
  subtitle?: string
  right?: ReactNode
  back?: boolean
}

export default function PageHeader({ title, subtitle, right, back = true }: Props) {
  const navigate = useNavigate()
  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-3 border-b border-gray-100 bg-white/95 px-4 py-3 backdrop-blur"
      style={{ paddingTop: 'calc(0.75rem + var(--safe-top))' }}
    >
      {back && (
        <button type="button"
          onClick={() => navigate(-1)}
          className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-gray-600 active:bg-gray-100"
          aria-label="返回"
        >
          <ArrowLeftIcon width={22} height={22} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-gray-900">{title}</h1>
        {subtitle && <p className="truncate text-xs text-gray-400">{subtitle}</p>}
      </div>
      {right}
    </header>
  )
}
