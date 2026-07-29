import { NavLink } from 'react-router-dom'
import { SunIcon, BookIcon, RefreshIcon, UserIcon } from './icons'

const tabs = [
  { to: '/', label: '每日推荐', Icon: SunIcon },
  { to: '/library', label: '题库', Icon: BookIcon },
  { to: '/review', label: '复盘', Icon: RefreshIcon },
  { to: '/profile', label: '我的', Icon: UserIcon },
]

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-gray-200 bg-white/95 backdrop-blur"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      {tabs.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] transition-colors ${
              isActive ? 'text-primary-600' : 'text-gray-400'
            }`
          }
        >
          <Icon width={22} height={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
