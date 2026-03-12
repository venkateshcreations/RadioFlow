import { useState, useRef, useEffect } from 'react'
import { Send, MessageCircle, X } from 'lucide-react'
import { useAppStore } from '../../store'
import { ChatMessage } from '../../types'
import { mockMessages } from '../../utils/mockData'

const EMOJIS = ['🔥', '❤️', '🎵', '🙌', '💜', '🌊', '⚡', '🎧']

export default function ChatPanel() {
  const { isOpen, setOpen, user, unreadCount, clearUnread } = useAppStore()
  const [input, setInput] = useState('')
  const [allMessages, setAllMessages] = useState<ChatMessage[]>(mockMessages)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      clearUnread()
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [isOpen, allMessages])

  // Simulate incoming messages
  useEffect(() => {
    const usernames = ['bass_witch', 'neon_rider', 'techno_ghost', 'wave_rider99', 'dark_matter']
    const msgs = [
      'This track is incredible!',
      '🔥🔥🔥',
      'Anyone know the track name?',
      'Greetings from Tokyo!',
      'Been listening for 3 hours straight',
    ]
    const interval = setInterval(() => {
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        userId: `user-${Math.random()}`,
        username: usernames[Math.floor(Math.random() * usernames.length)],
        content: msgs[Math.floor(Math.random() * msgs.length)],
        timestamp: new Date(),
      }
      setAllMessages(prev => [...prev.slice(-50), newMsg])
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const sendMessage = () => {
    if (!input.trim() || !user) return
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: user.id,
      username: user.username,
      content: input.trim(),
      timestamp: new Date(),
    }
    setAllMessages(prev => [...prev, msg])
    setInput('')
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
  }

  return (
    <>
      {/* Chat toggle button */}
      <button onClick={() => setOpen(!isOpen)}
        className="fixed right-4 bottom-28 z-40 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
          boxShadow: '0 0 20px rgba(var(--color-primary-rgb),0.5)',
        }}>
        <MessageCircle size={20} className="text-white" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed right-4 bottom-28 z-40 w-80 h-[28rem] rounded-2xl flex flex-col overflow-hidden glass-dark"
          style={{ border: '1px solid rgba(var(--color-primary-rgb),0.2)', boxShadow: '0 0 40px rgba(var(--color-primary-rgb),0.2)' }}>
          
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between"
            style={{ borderBottom: '1px solid rgba(var(--color-primary-rgb),0.15)', background: 'rgba(var(--color-primary-rgb),0.1)' }}>
            <div className="flex items-center gap-2">
              <span className="live-dot" />
              <span className="text-sm font-heading font-semibold text-white">Live Chat</span>
              <span className="text-xs text-gray-400">{allMessages.length} msgs</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
            {allMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.userId === user?.id ? 'flex-row-reverse' : ''}`}>
                <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                  style={{
                    background: msg.isDJ
                      ? 'linear-gradient(135deg, var(--color-primary), var(--color-accent))'
                      : 'rgba(var(--color-primary-rgb),0.3)',
                  }}>
                  {msg.username[0].toUpperCase()}
                </div>
                <div className={`flex-1 ${msg.userId === user?.id ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`text-xs font-medium ${msg.isDJ ? 'text-cyan-400' : 'text-gray-400'}`}>
                      {msg.username}
                      {msg.isDJ && <span className="ml-1 text-xs px-1 py-0.5 rounded" style={{ background: 'rgba(var(--color-accent-rgb),0.2)', color: 'var(--color-accent)' }}>DJ</span>}
                    </span>
                    <span className="text-xs text-gray-600">{formatTime(msg.timestamp)}</span>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl text-sm text-white max-w-[90%] ${
                    msg.userId === user?.id
                      ? 'rounded-tr-sm'
                      : msg.isDJ
                      ? 'rounded-tl-sm'
                      : 'rounded-tl-sm'
                  }`}
                    style={{
                      background: msg.userId === user?.id
                        ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.6), rgba(var(--color-primary-rgb),0.4))'
                        : msg.isDJ
                        ? 'linear-gradient(135deg, rgba(var(--color-accent-rgb),0.2), rgba(var(--color-accent-rgb),0.1))'
                        : 'rgba(255,255,255,0.07)',
                      border: msg.isDJ ? '1px solid rgba(var(--color-accent-rgb),0.3)' : 'none',
                    }}>
                    {msg.content}
                  </div>
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {Object.entries(msg.reactions).map(([emoji, count]) => (
                        <span key={emoji} className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(255,255,255,0.1)' }}>
                          {emoji} {count}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Emoji bar */}
          <div className="px-3 py-1.5 flex gap-1.5 overflow-x-auto"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            {EMOJIS.map(emoji => (
              <button key={emoji}
                onClick={() => setInput(prev => prev + emoji)}
                className="text-lg hover:scale-125 transition-transform flex-shrink-0">
                {emoji}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-3 py-3 flex gap-2"
            style={{ borderTop: '1px solid rgba(var(--color-primary-rgb),0.15)' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Say something..."
              className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none px-3 py-1.5 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(var(--color-primary-rgb),0.2)' }}
            />
            <button onClick={sendMessage}
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}>
              <Send size={14} className="text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
