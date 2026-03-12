// Core domain types for RadioFlow

export interface Track {
  id: string
  title: string
  artist: string
  album?: string
  duration: number // seconds
  coverUrl: string
  genre?: string
  streamUrl?: string
}

export interface Show {
  id: string
  title: string
  description: string
  djId: string
  djName: string
  coverUrl: string
  category: ShowCategory
  schedule?: ScheduleSlot[]
  isLive?: boolean
  listenerCount?: number
  tags?: string[]
  archived?: ArchivedEpisode[]
}

export type ShowCategory = 'Music' | 'Talk Shows' | 'News' | 'Interviews' | 'Live Events'

export interface ScheduleSlot {
  id: string
  showId: string
  showTitle: string
  djId: string
  djName: string
  startTime: Date
  endTime: Date
  dayOfWeek: number // 0-6
  coverUrl: string
  isLive?: boolean
}

export interface DJ {
  id: string
  name: string
  bio: string
  avatarUrl: string
  coverUrl: string
  genres: string[]
  shows: string[] // show IDs
  socialLinks: SocialLinks
  listenerCount: number
  isOnAir?: boolean
}

export interface SocialLinks {
  twitter?: string
  instagram?: string
  facebook?: string
  youtube?: string
  tiktok?: string
}

export interface ChatMessage {
  id: string
  userId: string
  username: string
  avatarUrl?: string
  content: string
  timestamp: Date
  reactions?: Record<string, number>
  isDJ?: boolean
}

export interface SongRequest {
  id: string
  userId: string
  username: string
  track: Partial<Track>
  message?: string
  timestamp: Date
  status: 'pending' | 'approved' | 'playing' | 'rejected'
}

export interface Poll {
  id: string
  question: string
  options: PollOption[]
  endsAt: Date
  totalVotes: number
  userVoted?: string // option id
}

export interface PollOption {
  id: string
  text: string
  votes: number
}

export interface ArchivedEpisode {
  id: string
  showId: string
  title: string
  date: Date
  duration: number
  playCount: number
  streamUrl: string
}

export interface AnalyticsData {
  liveListeners: number
  peakToday: number
  totalToday: number
  weeklyListeners: number[]
  popularShows: { title: string; listeners: number }[]
  deviceBreakdown: { device: string; percentage: number }[]
  hourlyListeners: { hour: string; count: number }[]
}

export type UserRole = 'listener' | 'dj' | 'admin' | 'super-admin'

export type ThemeType = 'neon' | 'crimson' | 'emerald';

export interface User {
  id: string
  username: string
  email: string
  avatarUrl?: string
  role: UserRole
  favoriteShows?: string[]
}
