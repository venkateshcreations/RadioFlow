import { useState } from 'react'
import { BarChart2, Clock } from 'lucide-react'
import { Poll } from '../../types'

interface PollCardProps {
  poll: Poll
}

export default function PollCard({ poll }: PollCardProps) {
  const [voted, setVoted] = useState<string | null>(null)
  const [localPoll, setLocalPoll] = useState(poll)

  const handleVote = (optionId: string) => {
    if (voted) return
    setVoted(optionId)
    setLocalPoll(prev => ({
      ...prev,
      totalVotes: prev.totalVotes + 1,
      options: prev.options.map(opt =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      ),
    }))
  }

  const getPercentage = (votes: number) =>
    Math.round((votes / (localPoll.totalVotes || 1)) * 100)

  const timeLeft = () => {
    const ms = localPoll.endsAt.getTime() - Date.now()
    if (ms < 0) return 'Ended'
    const mins = Math.floor(ms / 60000)
    return mins > 60 ? `${Math.floor(mins / 60)}h left` : `${mins}m left`
  }

  return (
    <div className="rounded-2xl p-5 glass card-hover"
      style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}>
      <div className="flex items-center gap-2 mb-3">
        <BarChart2 size={16} className="text-purple-400" />
        <span className="text-xs font-heading tracking-wider text-purple-400">LIVE POLL</span>
        <div className="ml-auto flex items-center gap-1 text-gray-400">
          <Clock size={12} />
          <span className="text-xs">{timeLeft()}</span>
        </div>
      </div>
      
      <h3 className="font-heading font-semibold text-white mb-4 text-sm">{localPoll.question}</h3>
      
      <div className="space-y-2.5">
        {localPoll.options.map(option => {
          const pct = getPercentage(option.votes)
          const isWinning = option.votes === Math.max(...localPoll.options.map(o => o.votes))
          const isMyVote = voted === option.id
          
          return (
            <button key={option.id} onClick={() => handleVote(option.id)}
              disabled={!!voted}
              className="w-full text-left relative overflow-hidden rounded-xl p-3 transition-all duration-200"
              style={{
                background: voted ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.05)',
                border: isMyVote
                  ? '1px solid rgba(var(--color-primary-rgb),0.6)'
                  : isWinning && voted
                  ? '1px solid rgba(var(--color-accent-rgb),0.4)'
                  : '1px solid rgba(255,255,255,0.08)',
                cursor: voted ? 'default' : 'pointer',
              }}>
              {/* Fill bar */}
              {voted && (
                <div className="absolute inset-0 rounded-xl transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: isMyVote
                      ? 'linear-gradient(90deg, rgba(var(--color-primary-rgb),0.3), rgba(var(--color-primary-rgb),0.1))'
                      : 'rgba(255,255,255,0.04)',
                  }} />
              )}
              <div className="relative flex items-center justify-between">
                <span className="text-sm text-white">{option.text}</span>
                {voted && (
                  <span className={`text-xs font-bold ${isMyVote ? 'text-purple-400' : 'text-gray-400'}`}>
                    {pct}%
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
      
      <p className="text-xs text-gray-500 mt-3 text-center">
        {localPoll.totalVotes.toLocaleString()} votes
      </p>
    </div>
  )
}
