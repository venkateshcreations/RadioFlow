import { useState } from 'react'
import { Search, Play, Users } from 'lucide-react'
import { mockShows } from '../../utils/mockData'
import { ShowCategory } from '../../types'
import { useAppStore } from '../../store'

const CATEGORIES: ('All' | ShowCategory)[] = ['All', 'Music', 'Talk Shows', 'News', 'Interviews', 'Live Events']

export default function ShowsPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<'All' | ShowCategory>('All')
  const { setPlaying } = useAppStore()

  const filtered = mockShows.filter(show => {
    const matchesSearch = show.title.toLowerCase().includes(search.toLowerCase()) ||
      show.djName.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'All' || show.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 pt-8 lg:pt-10">
          <h1 className="font-heading font-bold text-3xl text-white">Shows & Programs</h1>
          <p className="text-gray-400 mt-1">Discover our full programme library</p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shows or DJs..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-xl text-sm font-medium flex-shrink-0 transition-all"
              style={{
                background: activeCategory === cat ? 'rgba(var(--color-primary-rgb),0.3)' : 'rgba(255,255,255,0.05)',
                color: activeCategory === cat ? '#a855f7' : '#9ca3af',
                border: activeCategory === cat ? '1px solid rgba(var(--color-primary-rgb),0.4)' : '1px solid rgba(255,255,255,0.06)',
              }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Shows grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(show => (
            <div key={show.id}
              className="group rounded-2xl overflow-hidden card-hover"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(15,15,26,0.7)' }}>
              
              {/* Cover */}
              <div className="relative h-48 overflow-hidden">
                <img src={show.coverUrl} alt={show.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(5,5,8,0.95), transparent 60%)' }} />
                
                {/* Play button overlay */}
                <button onClick={() => setPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', boxShadow: '0 0 25px rgba(var(--color-primary-rgb),0.7)' }}>
                    <Play size={22} fill="white" className="text-white ml-1" />
                  </div>
                </button>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {show.isLive && (
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(239,68,68,0.9)' }}>
                      <span className="live-dot" style={{ width: 6, height: 6 }} />
                      <span className="text-xs font-bold text-white font-heading">LIVE</span>
                    </div>
                  )}
                </div>

                {/* Stats overlay */}
                {show.isLive && show.listenerCount && show.listenerCount > 0 && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full glass">
                    <Users size={10} className="text-white" />
                    <span className="text-xs text-white">{show.listenerCount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-purple-400 font-heading tracking-wider">{show.category.toUpperCase()}</span>
                </div>
                <h3 className="font-heading font-bold text-white group-hover:text-purple-300 transition-colors">{show.title}</h3>
                <p className="text-sm text-gray-400 mt-0.5">with {show.djName}</p>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2">{show.description}</p>
                
                {/* Tags */}
                {show.tags && show.tags.length > 0 && (
                  <div className="flex gap-1.5 mt-3 flex-wrap">
                    {show.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(var(--color-primary-rgb),0.15)', color: '#a855f7' }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <Music size={40} className="mx-auto mb-4 opacity-30" />
            <p>No shows found for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

function Music({ size, className }: { size: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>
  )
}
