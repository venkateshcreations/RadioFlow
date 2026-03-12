import { ReactNode } from 'react'
import Navigation from '../components/navigation/Navigation'
import AudioPlayer from '../components/audio-player/AudioPlayer'
import ChatPanel from '../components/chat/ChatPanel'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      <Navigation />
      
      {/* Main content area */}
      <main className="lg:ml-64 min-h-screen">
        {children}
      </main>

      {/* Persistent Audio Player */}
      <AudioPlayer />

      {/* Chat Panel (floating) */}
      <ChatPanel />
    </div>
  )
}
