// 书本静态数据类型
export interface BookQuestion {
  id: string
  chapterId: number
  section: string
  text: string
  answer: string
  comment: string
}

export interface BookTip {
  id: string
  source: string
  category: string
  content: string
}

export interface BookChapter {
  id: number
  title: string
  sections: { title: string; intro: string }[]
  companies?: CompanyInfo[]
}

export interface CompanyInfo {
  id: string
  name: string
  title: string
  intro: string
  flow: string
  tips: string[]
  questions: { text: string; answer: string; comment: string }[]
}

export interface BookData {
  chapters: BookChapter[]
  questions: BookQuestion[]
  tips: BookTip[]
  stats: { totalQuestions: number; totalTips: number; byChapter: Record<string, number> }
}

// 用户数据类型（存 IndexedDB）
export type Mastery = 'mastered' | 'review' | 'unknown'

export interface QuestionState {
  questionId: string
  mastery: Mastery
  favorited: boolean
  inWrongBook: boolean
  updatedAt: number
}

export interface PracticeRecord {
  id?: number
  questionId: string
  content: string
  createdAt: number
}

export interface InterviewReview {
  id?: number
  question: string
  myAnswer: string
  createdAt: number
}

export interface AppSettings {
  id: 'settings'
  dailyCount: number
  lastDailyDate: string // YYYY-MM-DD，记录上次生成每日推荐的日期
  dailyQuestionIds: string[] // 当日推荐题目
}
