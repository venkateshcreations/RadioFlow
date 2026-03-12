import { create } from 'zustand'
import { Track, ChatMessage, SongRequest, User } from '../types'

interface PlayerState {
  isPlaying: boolean
  isLive: boolean
  volume: number
  isMuted: boolean
  currentTrack: Track | null
  listenerCount: number
  streamUrl: string
  bufferPercent: number
  showMiniPlayer: boolean
  setPlaying: (playing: boolean) => void
  setVolume: (vol: number) => void
  toggleMute: () => void
  setTrack: (track: Track | null) => void
  setListenerCount: (count: number) => void
  toggleMiniPlayer: () => void
}

interface ChatState {
  messages: ChatMessage[]
  isOpen: boolean
  unreadCount: number
  addMessage: (msg: ChatMessage) => void
  setOpen: (open: boolean) => void
  clearUnread: () => void
}

interface RequestState {
  requests: SongRequest[]
  addRequest: (req: SongRequest) => void
  updateStatus: (id: string, status: SongRequest['status']) => void
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
}

interface AppState extends PlayerState, ChatState, RequestState, AuthState {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Player
  isPlaying: false,
  isLive: true,
  volume: 0.8,
  isMuted: false,
  currentTrack: {
    id: 'track-1',
    title: 'Phantom Circuit',
    artist: 'NOVA X',
    duration: 480,
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&q=80',
    genre: 'Techno',
  },
  listenerCount: 1247,
  streamUrl: 'https://stream.radioflow.fm/live',
  bufferPercent: 0,
  showMiniPlayer: false,
  setPlaying: (playing) => set({ isPlaying: playing }),
  setVolume: (vol) => set({ volume: vol, isMuted: vol === 0 }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  setTrack: (track) => set({ currentTrack: track }),
  setListenerCount: (count) => set({ listenerCount: count }),
  toggleMiniPlayer: () => set((state) => ({ showMiniPlayer: !state.showMiniPlayer })),

  // Chat
  messages: [],
  isOpen: false,
  unreadCount: 0,
  addMessage: (msg) =>
    set((state) => ({
      messages: [...state.messages, msg],
      unreadCount: state.isOpen ? 0 : state.unreadCount + 1,
    })),
  setOpen: (open) => set({ isOpen: open, unreadCount: 0 }),
  clearUnread: () => set({ unreadCount: 0 }),

  // Requests
  requests: [],
  addRequest: (req) => set((state) => ({ requests: [...state.requests, req] })),
  updateStatus: (id, status) =>
    set((state) => ({
      requests: state.requests.map((r) => (r.id === id ? { ...r, status } : r)),
    })),

  // Auth
  user: {
    id: 'user-demo',
    username: 'RadioFan',
    email: 'demo@radioflow.fm',
    role: 'listener',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
  },
  isAuthenticated: true,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),

  // UI
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
