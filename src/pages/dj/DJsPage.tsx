import { useState } from 'react'
import { Twitter, Instagram, Youtube, Users, Radio, ExternalLink } from 'lucide-react'
import { mockDJs, mockShows } from '../../utils/mockData'
import { DJ } from '../../types'

export default function DJsPage() {
  const [selected, setSelected] = useState<DJ | null>(null)

  const djShows = (djId: string) => mockShows.filter(s => s.djId === djId)

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-8 pt-8 lg:pt-10">
          <h1 className="font-heading font-bold text-3xl text-white">Resident DJs</h1>
          <p className="text-gray-400 mt-1">Meet the voices behind the frequencies</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockDJs.map(dj => (
            <div key={dj.id}
              onClick={() => setSelected(selected?.id === dj.id ? null : dj)}
              className="rounded-2xl overflow-hidden cursor-pointer card-hover"
              style={{
                border: selected?.id === dj.id ? '1px solid rgba(var(--color-primary-rgb),0.5)' : '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(15,15,26,0.7)',
              }}>
              
              {/* Cover */}
              <div className="relative h-40 overflow-hidden">
                <img src={dj.coverUrl} alt={dj.name}
                  className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(5,5,8,1) 0%, rgba(5,5,8,0.5) 50%, transparent)' }} />
                {dj.isOnAir && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(239,68,68,0.9)', boxShadow: '0 0 15px rgba(239,68,68,0.5)' }}>
                    <span className="live-dot" style={{ width: 6, height: 6 }} />
                    <span className="text-xs font-bold text-white font-heading">ON AIR</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="px-5 pb-5 -mt-8 relative">
                <div className="flex items-end gap-4 mb-3">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0"
                    style={{
                      border: dj.isOnAir ? '2px solid #a855f7' : '2px solid rgba(255,255,255,0.15)',
                      boxShadow: dj.isOnAir ? '0 0 20px rgba(var(--color-primary-rgb),0.6)' : 'none',
                    }}>
                    <img src={dj.avatarUrl} alt={dj.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-white">{dj.name}</h3>
                    <div className="flex items-center gap-3 text-gray-400">
                      <div className="flex items-center gap-1">
                        <Users size={12} />
                        <span className="text-xs">{(dj.listenerCount / 1000).toFixed(1)}k fans</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Radio size={12} />
                        <span className="text-xs">{djShows(dj.id).length} shows</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-400 mb-3 line-clamp-2">{dj.bio}</p>

                {/* Genres */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {dj.genres.map(g => (
                    <span key={g} className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{ background: 'rgba(var(--color-primary-rgb),0.15)', color: '#a855f7', border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
                      {g}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div className="flex items-center gap-2">
                  {dj.socialLinks.twitter && (
                    <a href={dj.socialLinks.twitter} onClick={e => e.stopPropagation()}
                      className="p-2 rounded-xl text-gray-400 hover:text-white transition-colors"
                      style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <Twitter size={14} />
                    </a>
                  )}
                  {dj.socialLinks.instagram && (
                    <a href={dj.socialLinks.instagram} onClick={e => e.stopPropagation()}
                      className="p-2 rounded-xl text-gray-400 hover:text-white transition-colors"
                      style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <Instagram size={14} />
                    </a>
                  )}
                  {dj.socialLinks.youtube && (
                    <a href={dj.socialLinks.youtube} onClick={e => e.stopPropagation()}
                      className="p-2 rounded-xl text-gray-400 hover:text-white transition-colors"
                      style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <Youtube size={14} />
                    </a>
                  )}
                  <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-purple-400 transition-all"
                    style={{ background: 'rgba(var(--color-primary-rgb),0.15)', border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
                    <ExternalLink size={12} />
                    Profile
                  </button>
                </div>

                {/* Expanded shows */}
                {selected?.id === dj.id && (
                  <div className="mt-4 pt-4 space-y-2"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-xs text-gray-500 font-heading tracking-wider mb-2">SHOWS</p>
                    {djShows(dj.id).map(show => (
                      <div key={show.id} className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <img src={show.coverUrl} alt={show.title}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{show.title}</p>
                          <p className="text-xs text-gray-500">{show.category}</p>
                        </div>
                        {show.isLive && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(239,68,68,0.9)' }}>
                            <span className="live-dot" style={{ width: 5, height: 5 }} />
                            <span className="text-white font-bold" style={{ fontSize: 9 }}>LIVE</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
