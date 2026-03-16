import { useState } from 'react'
import { Radio, Send, Check, X, Volume2, Play, Pause, SkipForward, Plus } from 'lucide-react'
import { mockRequests, mockMessages } from '../../utils/mockData'
import { useAppStore } from '../../store'

const PLAYLIST = [
  { id: 'p1', title: 'Phantom Circuit', artist: 'NOVA X', duration: '7:32', status: 'playing' },
  { id: 'p2', title: 'Digital Horizon', artist: 'NOVA X', duration: '6:14', status: 'queued' },
  { id: 'p3', title: 'Neon Pulse', artist: 'Synthetic Dreams', duration: '8:03', status: 'queued' },
  { id: 'p4', title: 'Static Rain', artist: 'NOVA X', duration: '5:47', status: 'queued' },
  { id: 'p5', title: 'Void Signal', artist: 'Dark Matter Collective', duration: '9:21', status: 'queued' },
]

export default function DJDashboardPage() {
  const { isPlaying, setPlaying, listenerCount } = useAppStore()
  const [broadcasting, setBroadcasting] = useState(false)
  const [requests, setRequests] = useState(mockRequests)
  const [announcement, setAnnouncement] = useState('')
  const [announcements, setAnnouncements] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'playlist' | 'requests' | 'chat'>('playlist')

  const handleRequest = (id: string, action: 'approved' | 'rejected') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r))
  }

  const sendAnnouncement = () => {
    if (!announcement.trim()) return
    setAnnouncements(prev => [announcement, ...prev])
    setAnnouncement('')
  }

  const stats = [
    { label: 'Live Listeners', value: listenerCount.toLocaleString(), color: '#a855f7' },
    { label: 'Peak This Session', value: '1,892', color: 'var(--color-accent)' },
    { label: 'Song Requests', value: requests.filter(r => r.status === 'pending').length.toString(), color: '#f59e0b' },
    { label: 'Session Duration', value: '2h 14m', color: '#10b981' },
  ]

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-8 lg:pt-10">
          <div>
            <h1 className="font-heading font-bold text-3xl text-white">DJ Studio</h1>
            <p className="text-gray-400 mt-1">Control your broadcast session</p>
          </div>
          <button onClick={() => setBroadcasting(!broadcasting)}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-heading font-bold text-white transition-all duration-200 active:scale-95"
            style={{
              background: broadcasting
                ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                : 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
              boxShadow: broadcasting ? '0 0 25px rgba(239,68,68,0.5)' : '0 0 20px rgba(var(--color-primary-rgb),0.4)',
            }}>
            <Radio size={18} />
            {broadcasting ? 'End Broadcast' : 'Go Live'}
          </button>
        </div>

        {/* Broadcast status bar */}
        {broadcasting && (
          <div className="mb-6 p-4 rounded-2xl flex items-center gap-3"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}>
            <span className="live-dot" />
            <span className="text-red-400 font-heading font-semibold">LIVE ON AIR</span>
            <span className="text-gray-400 text-sm">— Broadcasting to {listenerCount.toLocaleString()} listeners</span>
            <div className="ml-auto flex gap-1 h-6 items-end">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="eq-bar" style={{ height: '100%', animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, color }) => (
            <div key={label} className="p-4 rounded-2xl glass"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-gray-400 font-heading tracking-wider mb-1">{label.toUpperCase()}</p>
              <p className="font-heading font-bold text-2xl" style={{ color }}>{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Player & Controls */}
          <div className="space-y-5">
            {/* Now playing */}
            <div className="rounded-2xl p-5 glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
              <p className="text-xs text-purple-400 font-heading tracking-wider mb-3">NOW PLAYING</p>
              <div className="text-center mb-4">
                <div className="w-24 h-24 rounded-2xl mx-auto overflow-hidden mb-3"
                  style={{ boxShadow: isPlaying ? '0 0 25px rgba(var(--color-primary-rgb),0.6)' : 'none' }}>
                  <img src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&q=80"
                    alt="Cover" className="w-full h-full object-cover" />
                </div>
                <p className="font-heading font-bold text-white">Phantom Circuit</p>
                <p className="text-sm text-gray-400">NOVA X</p>
              </div>
              
              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <SkipForward size={18} className="rotate-180" />
                </button>
                <button onClick={() => setPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', boxShadow: '0 0 20px rgba(var(--color-primary-rgb),0.5)' }}>
                  {isPlaying ? <Pause size={20} className="text-white" /> : <Play size={20} className="text-white ml-0.5" />}
                </button>
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <SkipForward size={18} />
                </button>
              </div>
              
              {/* Volume */}
              <div className="flex items-center gap-2">
                <Volume2 size={14} className="text-gray-400" />
                <input type="range" min={0} max={100} defaultValue={80} className="flex-1" />
              </div>
            </div>

            {/* Announcement */}
            <div className="rounded-2xl p-5 glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <p className="text-xs text-cyan-400 font-heading tracking-wider mb-3">SEND ANNOUNCEMENT</p>
              <textarea
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                placeholder="Type your message to listeners..."
                rows={3}
                className="w-full px-3 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none resize-none mb-3"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <button onClick={sendAnnouncement}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white"
                style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
                <Send size={14} />
                Broadcast Message
              </button>
              {announcements.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-gray-600">Recent</p>
                  {announcements.slice(0, 2).map((msg, i) => (
                    <div key={i} className="text-xs text-gray-400 px-3 py-2 rounded-lg"
                      style={{ background: 'rgba(255,255,255,0.04)' }}>
                      "{msg}"
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panels */}
          <div className="lg:col-span-2 space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 p-1 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)' }}>
              {(['playlist', 'requests', 'chat'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className="flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize"
                  style={{
                    background: activeTab === tab ? 'rgba(var(--color-primary-rgb),0.3)' : 'transparent',
                    color: activeTab === tab ? '#a855f7' : '#6b7280',
                  }}>
                  {tab}
                  {tab === 'requests' && requests.filter(r => r.status === 'pending').length > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs bg-amber-500 text-black font-bold">
                      {requests.filter(r => r.status === 'pending').length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Playlist tab */}
            {activeTab === 'playlist' && (
              <div className="rounded-2xl glass overflow-hidden"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
                <div className="p-4 flex items-center justify-between"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="font-heading font-semibold text-white">Playlist Queue</span>
                  <button className="flex items-center gap-1 text-xs text-purple-400 hover:text-cyan-400 transition-colors">
                    <Plus size={14} />
                    Add Track
                  </button>
                </div>
                <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  {PLAYLIST.map((track, i) => (
                    <div key={track.id} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors">
                      <span className="text-xs text-gray-600 w-5 text-center">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${track.status === 'playing' ? 'text-purple-300' : 'text-white'}`}>
                          {track.title}
                        </p>
                        <p className="text-xs text-gray-500">{track.artist}</p>
                      </div>
                      <span className="text-xs text-gray-500 flex-shrink-0">{track.duration}</span>
                      {track.status === 'playing' && (
                        <div className="flex gap-0.5 h-4 items-end flex-shrink-0">
                          {[1,2,3].map(i => <div key={i} className="eq-bar w-0.5" style={{ height: '100%', animationDelay: `${i * 0.2}s` }} />)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requests tab */}
            {activeTab === 'requests' && (
              <div className="rounded-2xl glass overflow-hidden"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
                <div className="p-4"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="font-heading font-semibold text-white">Song Requests</span>
                </div>
                <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  {requests.map(req => (
                    <div key={req.id} className="flex items-center gap-3 px-4 py-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{req.track.title} — {req.track.artist}</p>
                        <p className="text-xs text-gray-500">@{req.username}</p>
                        {req.message && <p className="text-xs text-gray-400 italic">"{req.message}"</p>}
                      </div>
                      {req.status === 'pending' ? (
                        <div className="flex gap-2 flex-shrink-0">
                          <button onClick={() => handleRequest(req.id, 'approved')}
                            className="p-2 rounded-xl text-green-400 hover:bg-green-400/20 transition-colors">
                            <Check size={14} />
                          </button>
                          <button onClick={() => handleRequest(req.id, 'rejected')}
                            className="p-2 rounded-xl text-red-400 hover:bg-red-400/20 transition-colors">
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full capitalize flex-shrink-0"
                          style={{
                            background: req.status === 'playing' ? 'rgba(16,185,129,0.2)' :
                              req.status === 'approved' ? 'rgba(var(--color-primary-rgb),0.2)' : 'rgba(239,68,68,0.2)',
                            color: req.status === 'playing' ? '#10b981' :
                              req.status === 'approved' ? '#a855f7' : '#ef4444',
                          }}>
                          {req.status}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Chat tab */}
            {activeTab === 'chat' && (
              <div className="rounded-2xl glass overflow-hidden h-80 flex flex-col"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
                <div className="p-4 flex items-center gap-2"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="live-dot" />
                  <span className="font-heading font-semibold text-white">Live Chat</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {mockMessages.map(msg => (
                    <div key={msg.id} className="flex gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                        style={{ background: msg.isDJ ? 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' : 'rgba(var(--color-primary-rgb),0.3)' }}>
                        {msg.username[0]}
                      </div>
                      <div>
                        <span className={`text-xs ${msg.isDJ ? 'text-cyan-400' : 'text-gray-400'}`}>{msg.username}</span>
                        <p className="text-sm text-white">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
