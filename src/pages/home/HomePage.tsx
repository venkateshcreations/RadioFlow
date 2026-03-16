import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, Radio, Users, TrendingUp, ChevronRight, Activity } from 'lucide-react'
import { useAppStore } from '../../store'
import { mockSchedule, mockDJs } from '../../utils/mockData'

export default function HomePage() {
  const { isPlaying, setPlaying, currentTrack, listenerCount, setTrack, stations, isLoadingStations, fetchStations } = useAppStore()
  
  // Real station fallback for the hero if we have them
  const liveShow = currentTrack || (stations.length > 0 ? stations[0] : null)
  const upcomingSlots = mockSchedule.slice(1, 4)

  useEffect(() => {
    // Fetch real stations on mount
    if (stations.length === 0) {
      fetchStations()
    }
  }, [fetchStations, stations.length])

  return (
    <div className="page-enter min-h-screen pb-24">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          {liveShow && (
            <img src={liveShow.coverUrl} alt=""
              className="w-full h-full object-cover opacity-20 scale-105"
              style={{ filter: 'blur(40px)' }} />
          )}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.15) 0%, transparent 50%, rgba(var(--color-accent-rgb),0.08) 100%)' }} />
          <div className="absolute inset-0 scanline" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(var(--color-primary-rgb),0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--color-primary-rgb),0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-10 pt-24 lg:pt-10">
          <div className="max-w-5xl">
            
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <span className="live-dot" />
              <span className="text-sm font-medium text-red-400 font-heading tracking-wider">ON AIR NOW</span>
              <span className="text-gray-400 text-sm">•</span>
              <Users size={14} className="text-gray-400" />
              <span className="text-gray-400 text-sm">{listenerCount.toLocaleString()} listeners</span>
            </div>

            {/* Title */}
            <h1 className="font-heading font-extrabold mb-4"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1.1 }}>
              <span className="gradient-text">The Worldwide</span>
              <br />
              <span className="text-white">Radio Network</span>
              <br />
              <span className="text-white">Is Alive.</span>
            </h1>

            {/* Current show info */}
            {liveShow && (
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
                  style={{ boxShadow: '0 0 20px rgba(var(--color-primary-rgb),0.5)', background: 'rgba(255,255,255,0.1)' }}>
                  <img src={liveShow.coverUrl} alt={liveShow.title} className="w-full h-full object-cover" 
                    onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80')} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-heading tracking-wider">{isPlaying ? 'NOW PLAYING' : 'READY TO PLAY'}</p>
                  <p className="font-heading font-bold text-white text-lg">{liveShow.title}</p>
                  <p className="text-sm text-gray-400">{liveShow.artist}</p>
                </div>
                {/* Waveform */}
                <div className="hidden sm:flex items-end gap-1 h-12 ml-4">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="waveform-bar w-1"
                      style={{ height: isPlaying ? `${Math.random() * 100}%` : '5%', animationDelay: `${i * 0.08}s`, animationDuration: `${0.8 + Math.random() * 0.6}s` }} />
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={() => {
                  if (!currentTrack && liveShow) setTrack(liveShow);
                  setPlaying(!isPlaying)
                }}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl font-heading font-bold text-white transition-all duration-200 active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, var(--color-primary), #4c1d95)',
                  boxShadow: isPlaying ? '0 0 30px rgba(var(--color-primary-rgb),0.6)' : '0 0 15px rgba(var(--color-primary-rgb),0.3)',
                }}>
                {isPlaying ? (
                  <>
                    <div className="flex gap-1 h-5 items-end">
                      {[1,2,3,4].map(i => <div key={i} className="eq-bar w-1" style={{ animationDelay: `${i*0.15}s` }} />)}
                    </div>
                    Listening Live
                  </>
                ) : (
                  <>
                    <Play size={18} fill="white" />
                    Tune In Live
                  </>
                )}
              </button>
              <Link to="/schedule"
                className="flex items-center gap-2 px-6 py-4 rounded-2xl font-heading font-semibold text-white transition-all duration-200 hover:border-purple-400"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Radio size={18} />
                Explore Stations
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs font-heading tracking-widest">EXPLORE</span>
          <div className="w-px h-8 animate-bounce"
            style={{ background: 'linear-gradient(to bottom, rgba(var(--color-primary-rgb),0.8), transparent)' }} />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-6 lg:px-10 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Live Listeners', value: listenerCount.toLocaleString(), icon: Users, color: '#a855f7' },
            { label: 'Total Stations', value: '40,000+', icon: Radio, color: 'var(--color-accent)' },
            { label: 'Active Streams', value: stations.length.toString(), icon: Activity, color: '#f59e0b' },
            { label: 'Countries', value: '180+', icon: TrendingUp, color: '#10b981' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-2xl p-5 glass card-hover"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400 font-heading tracking-wider">{label.toUpperCase()}</span>
                <Icon size={16} style={{ color }} />
              </div>
              <p className="font-heading font-bold text-2xl text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Global Stations */}
      <section className="px-6 lg:px-10 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-bold text-2xl text-white">Top Global Stations</h2>
          <button onClick={() => fetchStations()} className="text-sm text-purple-400 hover:text-cyan-400 transition-colors">
            {isLoadingStations ? 'Loading...' : 'Refresh'}
          </button>
        </div>
        
        {isLoadingStations ? (
          <div className="flex justify-center py-20">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {stations.slice(0, 12).map(station => (
              <div key={station.id}
                onClick={() => {
                  setTrack(station);
                  setPlaying(true);
                }}
                className="group relative rounded-2xl overflow-hidden card-hover cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(15,15,26,0.7)' }}>
                <div className="relative h-40 overflow-hidden bg-black/50 flex flex-col items-center justify-center p-6">
                  <img src={station.coverUrl} alt={station.title}
                    className="w-20 h-20 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110" 
                    onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80')} />
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center shadow-[0_0_30px_rgba(147,51,234,0.6)]">
                      <Play size={24} fill="white" className="ml-1" />
                    </div>
                  </div>

                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(239,68,68,0.9)' }}>
                    <span className="live-dot" style={{ width: 6, height: 6 }} />
                    <span className="text-xs font-bold text-white font-heading">LIVE</span>
                  </div>
                </div>
                <div className="p-4 border-t border-white/5">
                  <span className="text-xs text-purple-400 font-heading tracking-wider truncate block overflow-hidden">
                    {station.genre?.toUpperCase() || 'GENERAL'}
                  </span>
                  <h3 className="font-heading font-bold text-white mt-1 group-hover:text-purple-300 transition-colors truncate">
                    {station.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1 truncate">{station.artist}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* DJ Highlights */}
      <section className="px-6 lg:px-10 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-bold text-2xl text-white">Resident DJs</h2>
          <Link to="/djs" className="flex items-center gap-1 text-sm text-purple-400 hover:text-cyan-400 transition-colors">
            Meet all DJs <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockDJs.map(dj => (
            <Link key={dj.id} to="/djs"
              className="group text-center p-5 rounded-2xl card-hover"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(15,15,26,0.5)' }}>
              <div className="relative mx-auto w-16 h-16 mb-3">
                <div className="w-full h-full rounded-full overflow-hidden"
                  style={{
                    border: dj.isOnAir ? '2px solid #a855f7' : '2px solid rgba(255,255,255,0.1)',
                    boxShadow: dj.isOnAir ? '0 0 15px rgba(var(--color-primary-rgb),0.5)' : 'none',
                  }}>
                  <img src={dj.avatarUrl} alt={dj.name} className="w-full h-full object-cover" />
                </div>
                {dj.isOnAir && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(239,68,68,0.9)', fontSize: '9px' }}>
                    <span className="text-white font-bold font-heading">ON AIR</span>
                  </div>
                )}
              </div>
              <p className="font-heading font-bold text-white text-sm group-hover:text-purple-300 transition-colors">{dj.name}</p>
              <p className="text-xs text-gray-500 mt-1">{dj.genres.slice(0, 2).join(' · ')}</p>
              <div className="flex items-center justify-center gap-1 mt-2 text-gray-400">
                <Users size={10} />
                <span className="text-xs">{(dj.listenerCount / 1000).toFixed(1)}k</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Schedule */}
      <section className="px-6 lg:px-10 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-bold text-2xl text-white">Coming Up</h2>
          <Link to="/schedule" className="flex items-center gap-1 text-sm text-purple-400 hover:text-cyan-400 transition-colors">
            Full schedule <ChevronRight size={16} />
          </Link>
        </div>
        <div className="space-y-3">
          {upcomingSlots.map(slot => (
            <div key={slot.id} className="flex items-center gap-4 p-4 rounded-xl glass"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              <img src={slot.coverUrl} alt={slot.showTitle} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-heading font-semibold text-white truncate">{slot.showTitle}</p>
                <p className="text-sm text-gray-400">{slot.djName}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-medium text-cyan-400">
                  {slot.startTime.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false })}
                </p>
                <p className="text-xs text-gray-500">Today</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
