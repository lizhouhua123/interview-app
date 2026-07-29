import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { StoreProvider, useStore } from './store'
import BottomNav from './components/BottomNav'
import DailyPage from './pages/DailyPage'
import LibraryPage from './pages/LibraryPage'
import ChapterPage from './pages/ChapterPage'
import QuestionPage from './pages/QuestionPage'
import ReviewHubPage from './pages/ReviewHubPage'
import FavoritesPage from './pages/FavoritesPage'
import TipsPage from './pages/TipsPage'
import InterviewsPage from './pages/InterviewsPage'
import WrongBookPage from './pages/WrongBookPage'
import ProfilePage from './pages/ProfilePage'

function Loading() {
  return (
    <div className="flex h-full items-center justify-center text-gray-400">
      <div className="text-center">
        <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-primary-200 border-t-primary-500" />
        <p className="text-sm">加载中...</p>
      </div>
    </div>
  )
}

function AppRoutes() {
  const { loading } = useStore()
  const location = useLocation()
  const isDetail = location.pathname.startsWith('/question/')

  if (loading) return <Loading />

  return (
    <div className="flex h-full flex-col">
      <main className="flex-1 overflow-y-auto no-scrollbar" style={{ paddingBottom: isDetail ? 0 : 'calc(4.5rem + var(--safe-bottom))' }}>
        <Routes>
          <Route path="/" element={<DailyPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/library/:chapterId" element={<ChapterPage />} />
          <Route path="/question/:id" element={<QuestionPage />} />
          <Route path="/review" element={<ReviewHubPage />} />
          <Route path="/review/favorites" element={<FavoritesPage />} />
          <Route path="/review/tips" element={<TipsPage />} />
          <Route path="/review/interviews" element={<InterviewsPage />} />
          <Route path="/profile/wrongbook" element={<WrongBookPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isDetail && <BottomNav />}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  )
}
