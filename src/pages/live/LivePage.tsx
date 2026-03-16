import { useState, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Users, Music, Heart, Share2 } from 'lucide-react'
import { useAppStore } from '../../store'
import { mockPoll, mockRequests } from '../../utils/mockData'
import PollCard from '../../components/polls/PollCard'

export default function LivePage() {
  const { isPlaying, setPlaying, volume, setVolume, isMuted, toggleMute, currentTrack, listenerCount, stations, fetchStations } = useAppStore()
  const [liked, setLiked] = useState(false)
  const [requestSearch, setRequestSearch] = useState('')
  const [requestSent, setRequestSent] = useState(false)

  // Use current track, or fallback to first station if loaded
  const activeRadio = currentTrack || (stations.length > 0 ? stations[0] : null)

  useEffect(() => {
    if (stations.length === 0) {
        fetchStations()
    }
  }, [fetchStations, stations.length])

  const handleRequest = () => {
    if (!requestSearch.trim()) return
    setRequestSent(true)
    setTimeout(() => setRequestSent(false), 3000)
    setRequestSearch('')
  }

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-2 mb-8 pt-8 lg:pt-10">
          <span className="live-dot" />
          <span className="text-sm font-heading tracking-widest text-red-400">BROADCASTING LIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Player */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Album Art + Visualizer */}
            <div className="relative rounded-3xl overflow-hidden aspect-video"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
              {activeRadio && (
                <img src={activeRadio.coverUrl} alt={activeRadio.title}
                  onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80')}
                  className="w-full h-full object-cover bg-black/50" />
              )}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(5,5,8,0.95) 0%, rgba(5,5,8,0.3) 60%, transparent 100%)' }} />
              
              {/* Visualizer bars */}
              <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 px-4 pb-20">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="flex-1 max-w-1.5 rounded-t"
                    style={{
                      background: isPlaying ? 'linear-gradient(to top, var(--color-primary), var(--color-accent))' : 'rgba(255,255,255,0.1)',
                      height: isPlaying ? `${Math.random() * 80 + 10}%` : '10%',
                      transition: 'height 0.3s ease',
                      opacity: isPlaying ? 0.8 : 0.3,
                      animation: isPlaying ? `waveform ${0.5 + Math.random() * 0.8}s ease-in-out infinite alternate` : 'none',
                      animationDelay: `${i * 0.05}s`,
                    }} />
                ))}
              </div>

              {/* Track info overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-end justify-between">
                  <div className="max-w-[70%]">
                    <p className="text-xs text-gray-400 mb-1">{activeRadio?.artist || 'International'} — {(activeRadio?.genre || 'Radio').toUpperCase()}</p>
                    <h2 className="font-heading font-bold text-white text-2xl truncate">{activeRadio?.title || 'Loading Station...'}</h2>
                    <p className="text-gray-300 truncate">{activeRadio?.artist || 'Connecting...'}</p>
                  </div>
                  <button onClick={() => setLiked(!liked)}
                    className="p-3 rounded-full glass transition-all"
                    style={{ border: liked ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.1)' }}>
                    <Heart size={20} fill={liked ? '#ef4444' : 'none'} color={liked ? '#ef4444' : 'white'} />
                  </button>
                </div>
              </div>
            </div>

            {/* Player Controls */}
            <div className="rounded-2xl p-6 glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="live-dot" />
                  <span className="text-xs font-heading tracking-widest text-red-400">LIVE STREAM</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Users size={14} />
                  <span className="text-sm">{listenerCount.toLocaleString()} listening</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 mt-6">
                {/* Play/Pause */}
                <button onClick={() => setPlaying(!isPlaying)}
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                    boxShadow: isPlaying ? '0 0 30px rgba(var(--color-primary-rgb),0.7), 0 0 60px rgba(var(--color-primary-rgb),0.3)' : '0 0 15px rgba(var(--color-primary-rgb),0.4)',
                  }}>
                  {isPlaying
                    ? <Pause size={24} className="text-white" />
                    : <Play size={24} className="text-white ml-1" />}
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-3 mt-6">
                <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors">
                  {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input type="range" min={0} max={1} step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="flex-1" />
                <span className="text-xs text-gray-400 w-8">{Math.round((isMuted ? 0 : volume) * 100)}%</span>
              </div>
            </div>

            {/* Song Request */}
            <div className="rounded-2xl p-6 glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <div className="flex items-center gap-2 mb-4">
                <Music size={16} className="text-cyan-400" />
                <h3 className="font-heading font-semibold text-white">Contact Station</h3>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={requestSearch}
                  onChange={(e) => setRequestSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRequest()}
                  placeholder="Send a message to this station..."
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <button onClick={handleRequest}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all"
                  style={{
                    background: requestSent ? 'rgba(16,185,129,0.3)' : 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                  }}>
                  {requestSent ? '✓ Sent!' : 'Send'}
                </button>
              </div>

              {/* Request Queue */}
              <div className="mt-4 space-y-2">
                <p className="text-xs text-gray-500 font-heading tracking-wider">RECENT MESSAGES</p>
                {mockRequests.slice(0, 2).map(req => (
                  <div key={req.id} className="flex items-center justify-between py-2 px-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <div>
                      <p className="text-sm text-white">{req.track.title}</p>
                      <p className="text-xs text-gray-500">by @{req.username}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Show Info */}
            {activeRadio && (
              <div className="rounded-2xl p-5 glass"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <img src={activeRadio.coverUrl} alt={activeRadio.artist}
                    onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80')}
                    className="w-12 h-12 rounded-xl object-contain bg-black/50"
                    style={{ boxShadow: '0 0 15px rgba(var(--color-primary-rgb),0.4)' }} />
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-bold text-white truncate">{activeRadio.title}</p>
                    <p className="text-xs text-purple-400 truncate">{activeRadio.artist}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400">Broadcasting live from {activeRadio.artist}. Tune in for the best {activeRadio.genre || 'independent'} radio.</p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {activeRadio.genre && (
                    <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(var(--color-primary-rgb),0.2)', color: '#a855f7' }}>
                      {activeRadio.genre}
                    </span>
                  )}
                  <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(var(--color-primary-rgb),0.2)', color: '#a855f7' }}>
                      Live
                  </span>
                </div>
              </div>
            )}

            {/* Poll */}
            <PollCard poll={mockPoll} />

            {/* Share */}
            <div className="rounded-2xl p-5 glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Share2 size={16} className="text-cyan-400" />
                <h3 className="font-heading font-semibold text-white text-sm">Share the Vibe</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Twitter', 'Instagram', 'WhatsApp', 'Copy Link'].map(platform => (
                  <button key={platform}
                    className="py-2 rounded-xl text-xs font-medium text-gray-300 hover:text-white transition-all"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
