import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Radio, Home, Calendar, Mic, Music, LayoutDashboard, Menu, X, Headphones, Bell } from 'lucide-react'
import { useAppStore } from '../../store'

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/live', label: 'Live', icon: Radio },
  { path: '/schedule', label: 'Schedule', icon: Calendar },
  { path: '/shows', label: 'Shows', icon: Music },
  { path: '/djs', label: 'DJs', icon: Mic },
  { path: '/dj-dashboard', label: 'DJ Studio', icon: Headphones },
  { path: '/admin', label: 'Admin', icon: LayoutDashboard },
]

export default function Navigation() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const { sidebarOpen, setSidebarOpen, isPlaying, currentTrack, listenerCount } = useAppStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col"
        style={{ background: 'linear-gradient(180deg, #0a0a12 0%, #050508 100%)', borderRight: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
        
        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(var(--color-primary-rgb),0.15)' }}>
          <Link to="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', boxShadow: '0 0 20px rgba(var(--color-primary-rgb),0.5)' }}>
              <Radio size={20} className="text-white" />
            </div>
            <div>
              <span className="font-heading font-bold text-xl" style={{
                background: 'linear-gradient(135deg, #a855f7, var(--color-accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>RadioFlow</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="live-dot" />
                <span className="text-xs text-gray-400">{listenerCount.toLocaleString()} listening</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path
              return (
                <Link key={path} to={path}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{
                    background: active ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.3), rgba(var(--color-accent-rgb),0.1))' : 'transparent',
                    color: active ? '#a855f7' : '#9ca3af',
                    border: active ? '1px solid rgba(var(--color-primary-rgb),0.3)' : '1px solid transparent',
                  }}>
                  <Icon size={18} />
                  {label}
                  {path === '/live' && isPlaying && (
                    <div className="ml-auto flex gap-0.5 h-4 items-end">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="eq-bar" style={{ height: `${Math.random() * 12 + 4}px`, animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  )}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Now Playing Mini */}
        {currentTrack && (
          <div className="p-4 border-t" style={{ borderColor: 'rgba(var(--color-primary-rgb),0.15)' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-black/50"
                style={{ boxShadow: '0 0 10px rgba(var(--color-primary-rgb),0.4)' }}>
                <img src={currentTrack.coverUrl} alt={currentTrack.title}
                  onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80')}
                  className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{currentTrack.title}</p>
                <p className="text-xs text-gray-500 truncate">{currentTrack.artist}</p>
              </div>
              {isPlaying && (
                <div className="flex gap-0.5 h-5 items-end flex-shrink-0">
                  {[1,2,3].map(i => (
                    <div key={i} className="eq-bar" style={{ height: '100%', animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </aside>

      {/* Top bar for mobile */}
      <header className={`lg:hidden fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between transition-all duration-300 ${scrolled ? 'glass-dark' : 'bg-transparent'}`}>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
            <Radio size={16} className="text-white" />
          </div>
          <span className="font-heading font-bold text-lg gradient-text">RadioFlow</span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg glass text-gray-300">
            <Bell size={18} />
          </button>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg glass text-gray-300">
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40" onClick={() => setSidebarOpen(false)}>
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} />
          <div className="absolute left-0 top-0 h-full w-72 glass-dark p-6 space-y-2"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
                <Radio size={20} className="text-white" />
              </div>
              <span className="font-heading font-bold text-xl gradient-text">RadioFlow</span>
            </div>
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path
              return (
                <Link key={path} to={path}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
                  style={{
                    background: active ? 'rgba(var(--color-primary-rgb),0.2)' : 'transparent',
                    color: active ? '#a855f7' : '#9ca3af',
                  }}>
                  <Icon size={18} />
                  {label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
