import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Users, Radio, TrendingUp, Settings, UserPlus, Plus, Edit3, Trash2, Monitor } from 'lucide-react'
import { mockAnalytics, mockDJs, mockShows } from '../../utils/mockData'
import { useAppStore } from '../../store'
import { ThemeType } from '../../types'

const COLORS = ['var(--color-primary)', 'var(--color-accent)', '#f59e0b', '#10b981']

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'shows' | 'djs' | 'settings'>('overview')
  const { theme, setTheme } = useAppStore()
  const [pendingTheme, setPendingTheme] = useState<ThemeType>(theme)

  useEffect(() => {
    setPendingTheme(theme)
  }, [theme])

  const weeklyData = mockAnalytics.weeklyListeners.map((count, i) => ({
    day: weekDays[i], listeners: count
  }))

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-8 lg:pt-10">
          <div>
            <h1 className="font-heading font-bold text-3xl text-white">Admin Panel</h1>
            <p className="text-gray-400 mt-1">Station management & analytics</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass"
            style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
            <Monitor size={14} className="text-green-400" />
            <span className="text-xs text-green-400 font-medium">System Online</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-8"
          style={{ background: 'rgba(255,255,255,0.04)', width: 'fit-content' }}>
          {(['overview', 'shows', 'djs', 'settings'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize"
              style={{
                background: activeTab === tab ? 'rgba(var(--color-primary-rgb),0.3)' : 'transparent',
                color: activeTab === tab ? '#a855f7' : '#6b7280',
              }}>
              {tab}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Live Listeners', value: mockAnalytics.liveListeners.toLocaleString(), icon: Users, color: '#a855f7', trend: '+12%' },
                { label: 'Peak Today', value: mockAnalytics.peakToday.toLocaleString(), icon: TrendingUp, color: 'var(--color-accent)', trend: '+8%' },
                { label: 'Total Today', value: mockAnalytics.totalToday.toLocaleString(), icon: Radio, color: '#f59e0b', trend: '+23%' },
                { label: 'Active Shows', value: mockShows.length.toString(), icon: Settings, color: '#10b981', trend: 'stable' },
              ].map(({ label, value, icon: Icon, color, trend }) => (
                <div key={label} className="p-5 rounded-2xl glass card-hover"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <Icon size={18} style={{ color }} />
                    <span className="text-xs font-medium"
                      style={{ color: trend.startsWith('+') ? '#10b981' : '#6b7280' }}>
                      {trend}
                    </span>
                  </div>
                  <p className="font-heading font-bold text-2xl text-white">{value}</p>
                  <p className="text-xs text-gray-400 mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly listeners */}
              <div className="p-5 rounded-2xl glass"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
                <h3 className="font-heading font-semibold text-white mb-4">Weekly Listeners</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyData}>
                    <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#0f0f1a', border: '1px solid rgba(var(--color-primary-rgb),0.3)', borderRadius: 12 }}
                      labelStyle={{ color: '#e2e8f0' }}
                      itemStyle={{ color: '#a855f7' }}
                    />
                    <Bar dataKey="listeners" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" />
                        <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0.4} />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Device breakdown */}
              <div className="p-5 rounded-2xl glass"
                style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
                <h3 className="font-heading font-semibold text-white mb-4">Device Breakdown</h3>
                <div className="flex items-center gap-6">
                  <ResponsiveContainer width="50%" height={180}>
                    <PieChart>
                      <Pie data={mockAnalytics.deviceBreakdown} dataKey="percentage" nameKey="device"
                        cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                        {mockAnalytics.deviceBreakdown.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3">
                    {mockAnalytics.deviceBreakdown.map((item, i) => (
                      <div key={item.device} className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: COLORS[i % COLORS.length] }} />
                        <span className="text-sm text-gray-300">{item.device}</span>
                        <span className="text-sm font-medium text-white ml-auto">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hourly listeners */}
            <div className="p-5 rounded-2xl glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <h3 className="font-heading font-semibold text-white mb-4">Hourly Listeners Today</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={mockAnalytics.hourlyListeners}>
                  <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false}
                    tickFormatter={(v) => `${v}:00`} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#0f0f1a', border: '1px solid rgba(var(--color-accent-rgb),0.3)', borderRadius: 12 }}
                    labelStyle={{ color: '#e2e8f0' }}
                    itemStyle={{ color: 'var(--color-accent)' }}
                    labelFormatter={(v) => `${v}:00`}
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--color-primary)" />
                      <stop offset="100%" stopColor="var(--color-accent)" />
                    </linearGradient>
                  </defs>
                  <Line type="monotone" dataKey="count" stroke="url(#lineGradient)"
                    strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Popular shows */}
            <div className="p-5 rounded-2xl glass"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <h3 className="font-heading font-semibold text-white mb-4">Popular Shows</h3>
              <div className="space-y-3">
                {mockAnalytics.popularShows.map((show, i) => {
                  const pct = Math.round((show.listeners / mockAnalytics.popularShows[0].listeners) * 100)
                  return (
                    <div key={show.title} className="flex items-center gap-4">
                      <span className="text-xs text-gray-500 w-5 text-right">{i + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{show.title}</span>
                          <span className="text-xs text-gray-400">{show.listeners.toLocaleString()}</span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden"
                          style={{ background: 'rgba(255,255,255,0.08)' }}>
                          <div className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${pct}%`,
                              background: `linear-gradient(90deg, ${COLORS[i % COLORS.length]}, ${COLORS[(i + 1) % COLORS.length]})`,
                            }} />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* SHOWS MANAGEMENT */}
        {activeTab === 'shows' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-semibold text-white">Manage Shows</h2>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
                style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
                <Plus size={14} />
                New Show
              </button>
            </div>
            <div className="rounded-2xl glass overflow-hidden"
              style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
              <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                {mockShows.map(show => (
                  <div key={show.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                    <img src={show.coverUrl} alt={show.title}
                      className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{show.title}</p>
                      <p className="text-sm text-gray-400">{show.djName} · {show.category}</p>
                    </div>
                    {show.isLive && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: 'rgba(239,68,68,0.9)' }}>
                        <span className="live-dot" style={{ width: 5, height: 5 }} />
                        <span className="text-white font-bold" style={{ fontSize: 9 }}>LIVE</span>
                      </span>
                    )}
                    <div className="flex gap-2 flex-shrink-0">
                      <button className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                        <Edit3 size={14} />
                      </button>
                      <button className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DJ MANAGEMENT */}
        {activeTab === 'djs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-semibold text-white">Manage DJs</h2>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
                style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
                <UserPlus size={14} />
                Add DJ
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockDJs.map(dj => (
                <div key={dj.id} className="flex items-center gap-4 p-4 rounded-2xl glass"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                  <img src={dj.avatarUrl} alt={dj.name}
                    className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                    style={{ border: dj.isOnAir ? '2px solid #a855f7' : '2px solid transparent' }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-white">{dj.name}</p>
                      {dj.isOnAir && (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-white font-bold"
                          style={{ background: 'rgba(239,68,68,0.9)', fontSize: 8 }}>
                          <span className="live-dot" style={{ width: 4, height: 4 }} />
                          AIR
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400">{dj.genres.join(' · ')}</p>
                    <p className="text-xs text-gray-500">{(dj.listenerCount / 1000).toFixed(1)}k followers</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                      <Edit3 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            {[
              { label: 'Station Name', value: 'RadioFlow', type: 'text' },
              { label: 'Stream URL', value: 'https://stream.radioflow.fm/live', type: 'text' },
              { label: 'Station Tagline', value: 'The Future of Radio', type: 'text' },
              { label: 'Max Bitrate (kbps)', value: '320', type: 'number' },
            ].map(field => (
              <div key={field.label}>
                <label className="text-xs text-gray-400 font-heading tracking-wider mb-2 block">
                  {field.label.toUpperCase()}
                </label>
                <input type={field.type} defaultValue={field.value}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            ))}

            <div>
              <label className="text-xs text-gray-400 font-heading tracking-wider mb-2 block">THEME</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'neon', label: 'Neon Dark', primary: '#7c3aed', accent: '#22d3ee' },
                  { id: 'crimson', label: 'Crimson', primary: '#dc2626', accent: '#f59e0b' },
                  { id: 'emerald', label: 'Emerald', primary: '#059669', accent: '#3b82f6' },
                ].map(t => (
                  <button key={t.id}
                    onClick={() => setPendingTheme(t.id as ThemeType)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all"
                    style={{ border: pendingTheme === t.id ? '1px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.08)', background: pendingTheme === t.id ? 'rgba(var(--color-primary-rgb),0.1)' : 'rgba(255,255,255,0.04)' }}>
                    <div className="flex gap-1">
                      <div className="w-6 h-6 rounded-full" style={{ background: t.primary }} />
                      <div className="w-6 h-6 rounded-full" style={{ background: t.accent }} />
                    </div>
                    <span className="text-xs text-gray-300">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setTheme(pendingTheme)}
              className="px-8 py-3 rounded-xl font-medium text-white transition-all duration-200 active:scale-95"
              style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
              Save Settings
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
