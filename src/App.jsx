import { useEffect, useRef, useState } from 'react'
import ChatInput from './components/ChatInput'
import ChatMessage from './components/ChatMessage'

const API_URL =
  import.meta.env.VITE_CHAT_API_URL?.trim() ||
  'https://code-buddybackend-n272-iiuhrx444-abhishek-03d11bc9.vercel.app/api/chat'

function App() {
  const [messages, setMessages] = useState([
    {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: 'Hi! I can help with coding questions, debugging, and API design.',
    },
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedModel, setSelectedModel] = useState('llama-3.3-70b-versatile')
  const [inputValue, setInputValue] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('chat.theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const bottomRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
    localStorage.setItem('chat.theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text) => {
    if (loading) return
    setMessages((prev) => {
      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'user',
          content: text,
        },
      ]
    })
    setError('')
    setInputValue('')
    setLoading(true)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text, model: selectedModel }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      const reply = typeof data?.reply === 'string' && data.reply.trim() ? data.reply : 'No response received.'

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: reply,
        },
      ])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while contacting the API.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-3 py-4 text-slate-900 transition-colors dark:bg-[#050816] dark:text-slate-100 sm:px-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.12),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(99,102,241,0.12),_transparent_28%),linear-gradient(to_bottom,_rgba(255,255,255,0.55),_transparent_24%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_30%),linear-gradient(to_bottom,_rgba(8,15,29,0.95),_rgba(5,8,22,1))]" />
      <section className="relative mx-auto flex h-[calc(100vh-2rem)] w-full max-w-5xl flex-col overflow-hidden rounded-[30px] border border-white/60 bg-white/75 shadow-[0_30px_90px_-35px_rgba(15,23,42,0.35)] backdrop-blur-2xl dark:border-slate-700/70 dark:bg-slate-900/70 dark:shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)] sm:h-[calc(100vh-4rem)]">
        <header className="flex items-center justify-between border-b border-slate-200/70 bg-white/70 px-4 py-4 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/35 sm:px-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-500 shadow-[0_0_0_6px_rgba(6,182,212,0.12)]" />
              <h1 className="text-base font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-lg">
                AI Chat Assistant
              </h1>
            </div>
            <p className="max-w-xl text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
              Fast coding help with a model switcher built into the composer.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 sm:block">
              Live
            </div>
            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition hover:scale-105 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isDarkMode ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a7 7 0 1 0 9 9 9 9 0 1 1-9-9z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-3 py-5 sm:px-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} role={message.role} content={message.content} />
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-3 rounded-2xl rounded-bl-md border border-slate-200/80 bg-white/90 px-4 py-3 text-sm text-slate-600 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.35)] animate-pulse dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
                  AI is typing...
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-300">
                {error}
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        <ChatInput
          disabled={loading}
          onSend={sendMessage}
          model={selectedModel}
          onModelChange={setSelectedModel}
          inputValue={inputValue}
          onInputChange={setInputValue}
        />
      </section>
    </main>
  )
}

export default App
