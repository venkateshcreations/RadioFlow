import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2, Users, ChevronDown } from 'lucide-react'
import { useAppStore } from '../../store'
import { Link } from 'react-router-dom'

export default function AudioPlayer() {
  const { isPlaying, setPlaying, volume, setVolume, isMuted, currentTrack, listenerCount } = useAppStore()
  const [showVolume, setShowVolume] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Sync volume & mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }, [volume, isMuted])

  // Sync play/pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Audio playback failed:", e);
          setPlaying(false)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  const handlePlayPause = () => setPlaying(!isPlaying)

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:left-64 slide-up"
      style={{ background: 'linear-gradient(90deg, rgba(5,5,8,0.98), rgba(10,10,18,0.98))', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
      
      {/* Hidden Audio Element */}
      {currentTrack?.streamUrl && (
        <audio 
          ref={audioRef}
          src={currentTrack.streamUrl}
          onEnded={() => setPlaying(false)}
          onError={(e) => {
            console.error("Audio stream error:", e)
            setPlaying(false)
          }}
        />
      )}
      
      {/* Progress bar (simulated for live) */}
      <div className="h-0.5 w-full relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="absolute inset-y-0 left-0 w-full animate-pulse"
          style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))', boxShadow: '0 0 10px rgba(var(--color-primary-rgb),0.8)' }} />
      </div>

      <div className={`transition-all duration-300 ${collapsed ? 'h-12' : 'h-20'} flex items-center px-4 gap-4`}>
        
        {/* Cover + track info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {currentTrack && (
            <>
              <div className="relative flex-shrink-0">
                <img src={currentTrack.coverUrl} alt={currentTrack.title}
                  className={`rounded-lg object-cover transition-all duration-300 ${collapsed ? 'w-8 h-8' : 'w-12 h-12'}`}
                  style={{ boxShadow: isPlaying ? '0 0 15px rgba(var(--color-primary-rgb),0.6)' : 'none' }} />
                {isPlaying && !collapsed && (
                  <div className="absolute inset-0 rounded-lg flex items-center justify-center gap-0.5"
                    style={{ background: 'rgba(0,0,0,0.3)' }}>
                    {[1,2,3].map(i => (
                      <div key={i} className="eq-bar" style={{ height: '70%', animationDelay: `${i * 0.2}s` }} />
                    ))}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="live-dot" />
                  <span className="text-xs font-medium text-red-400 font-heading tracking-wider">LIVE</span>
                </div>
                <p className={`font-medium text-white truncate transition-all ${collapsed ? 'text-xs' : 'text-sm'}`}>
                  {currentTrack.title}
                </p>
                {!collapsed && (
                  <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button onClick={handlePlayPause}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
            style={{
              background: isPlaying
                ? 'linear-gradient(135deg, var(--color-primary), var(--color-accent))'
                : 'rgba(var(--color-primary-rgb),0.2)',
              boxShadow: isPlaying ? '0 0 20px rgba(var(--color-primary-rgb),0.5)' : 'none',
              border: '1px solid rgba(var(--color-primary-rgb),0.4)',
            }}>
            {isPlaying
              ? <Pause size={18} className="text-white" />
              : <Play size={18} className="text-white ml-0.5" />}
          </button>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          {/* Listeners */}
          {!collapsed && (
            <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
              <Users size={14} />
              <span className="text-xs">{listenerCount.toLocaleString()}</span>
            </div>
          )}

          {/* Volume */}
          <div className="relative hidden sm:block">
            <button onClick={() => setShowVolume(!showVolume)}
              className="p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
              onMouseEnter={() => setShowVolume(true)}
              onMouseLeave={() => setShowVolume(false)}>
              {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            {showVolume && (
              <div className="absolute bottom-full right-0 mb-2 p-3 rounded-xl glass-dark w-32"
                onMouseEnter={() => setShowVolume(true)}
                onMouseLeave={() => setShowVolume(false)}>
                <input type="range" min={0} max={1} step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full" />
              </div>
            )}
          </div>

          {/* Expand to full player */}
          <Link to="/live" className="p-2 rounded-lg text-gray-400 hover:text-purple-400 transition-colors">
            <Maximize2 size={16} />
          </Link>

          {/* Collapse */}
          <button onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg text-gray-400 hover:text-white transition-colors">
            <ChevronDown size={16} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
