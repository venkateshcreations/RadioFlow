import { useState } from 'react'
import { Calendar, Bell } from 'lucide-react'
import { mockSchedule } from '../../utils/mockData'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const HOURS = Array.from({ length: 24 }, (_, i) => i)

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState(new Date().getDay())
  const [view, setView] = useState<'day' | 'week'>('day')
  const [reminders, setReminders] = useState<Set<string>>(new Set())

  const todayDate = new Date()
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - d.getDay() + i)
    return d
  })

  const toggleReminder = (slotId: string) => {
    setReminders(prev => {
      const next = new Set(prev)
      next.has(slotId) ? next.delete(slotId) : next.add(slotId)
      return next
    })
  }

  const currentHour = new Date().getHours()

  return (
    <div className="page-enter min-h-screen pb-28 pt-16 lg:pt-0 px-6 lg:px-10 py-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-8 lg:pt-10">
          <div>
            <h1 className="font-heading font-bold text-3xl text-white">Programme Schedule</h1>
            <p className="text-gray-400 mt-1">Plan your listening sessions</p>
          </div>
          <div className="flex items-center gap-2 p-1 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {(['day', 'week'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: view === v ? 'rgba(var(--color-primary-rgb),0.4)' : 'transparent',
                  color: view === v ? '#a855f7' : '#9ca3af',
                }}>
                {v === 'day' ? 'Day View' : 'Week View'}
              </button>
            ))}
          </div>
        </div>

        {/* Day Selector */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {weekDates.map((date, i) => {
            const isToday = date.toDateString() === todayDate.toDateString()
            const isSelected = selectedDay === i
            return (
              <button key={i} onClick={() => setSelectedDay(i)}
                className="flex flex-col items-center gap-1 px-4 py-3 rounded-2xl flex-shrink-0 transition-all duration-200"
                style={{
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.4), rgba(var(--color-accent-rgb),0.2))'
                    : 'rgba(255,255,255,0.04)',
                  border: isSelected
                    ? '1px solid rgba(var(--color-primary-rgb),0.4)'
                    : '1px solid rgba(255,255,255,0.06)',
                  minWidth: '64px',
                }}>
                <span className="text-xs text-gray-400">{DAYS[i]}</span>
                <span className={`font-heading font-bold text-lg ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {date.getDate()}
                </span>
                {isToday && <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />}
              </button>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="rounded-2xl overflow-hidden glass"
          style={{ border: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
          <div className="p-4 flex items-center gap-2"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(var(--color-primary-rgb),0.05)' }}>
            <Calendar size={16} className="text-purple-400" />
            <span className="font-heading font-semibold text-white">
              {weekDates[selectedDay]?.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
          </div>

          <div className="relative">
            {/* Current time indicator */}
            <div className="absolute left-16 right-0 z-10 flex items-center pointer-events-none"
              style={{ top: `${(currentHour / 24) * 100}%` }}>
              <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
              <div className="flex-1 h-px" style={{ background: 'rgba(var(--color-accent-rgb),0.5)' }} />
            </div>

            <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              {HOURS.map(hour => {
                const slot = mockSchedule.find(s =>
                  new Date(s.startTime).getHours() === hour
                )
                const isPast = selectedDay === new Date().getDay() && hour < currentHour
                const isCurrent = selectedDay === new Date().getDay() && hour === currentHour

                return (
                  <div key={hour} className="flex items-stretch min-h-[3rem]"
                    style={{ background: isCurrent ? 'rgba(var(--color-accent-rgb),0.03)' : 'transparent' }}>
                    {/* Hour label */}
                    <div className="w-16 flex-shrink-0 flex items-center justify-center px-3">
                      <span className={`text-xs font-mono ${isCurrent ? 'text-cyan-400' : 'text-gray-600'}`}>
                        {String(hour).padStart(2, '0')}:00
                      </span>
                    </div>

                    {/* Show block */}
                    <div className="flex-1 py-1 px-3">
                      {slot ? (
                        <div className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${!isPast ? 'hover:border-purple-400/50' : ''}`}
                          style={{
                            background: slot.isLive
                              ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.2), rgba(var(--color-accent-rgb),0.1))'
                              : isPast
                              ? 'rgba(255,255,255,0.03)'
                              : 'rgba(255,255,255,0.06)',
                            border: slot.isLive
                              ? '1px solid rgba(var(--color-primary-rgb),0.4)'
                              : isPast
                              ? '1px solid rgba(255,255,255,0.03)'
                              : '1px solid rgba(255,255,255,0.08)',
                            opacity: isPast ? 0.5 : 1,
                          }}>
                          <img src={slot.coverUrl} alt={slot.showTitle}
                            className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className={`font-heading font-semibold text-sm truncate ${isPast ? 'text-gray-500' : 'text-white'}`}>
                                {slot.showTitle}
                              </p>
                              {slot.isLive && (
                                <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full flex-shrink-0"
                                  style={{ background: 'rgba(239,68,68,0.9)' }}>
                                  <span className="live-dot" style={{ width: 5, height: 5 }} />
                                  <span className="text-white font-bold" style={{ fontSize: 9 }}>LIVE</span>
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500">{slot.djName}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <div className="text-right hidden sm:block">
                              <p className="text-xs text-gray-400">
                                {new Date(slot.startTime).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false })}
                                {' — '}
                                {new Date(slot.endTime).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false })}
                              </p>
                            </div>
                            {!isPast && (
                              <button onClick={() => toggleReminder(slot.id)}
                                className="p-1.5 rounded-lg transition-all"
                                style={{
                                  background: reminders.has(slot.id) ? 'rgba(var(--color-primary-rgb),0.3)' : 'rgba(255,255,255,0.06)',
                                  color: reminders.has(slot.id) ? '#a855f7' : '#6b7280',
                                }}>
                                <Bell size={14} fill={reminders.has(slot.id) ? '#a855f7' : 'none'} />
                              </button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="h-10 flex items-center">
                          <div className="h-px flex-1 opacity-20"
                            style={{ background: 'rgba(255,255,255,0.2)' }} />
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
