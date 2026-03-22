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
    <main className="relative min-h-screen overflow-hidden bg-white px-3 py-4 text-slate-900 transition-colors dark:bg-[#070c18] dark:text-slate-100 sm:px-6 sm:py-8">
      <section className="relative mx-auto flex h-[calc(100vh-2rem)] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_70px_-24px_rgba(15,23,42,0.2)] dark:border-slate-700/80 dark:bg-slate-900/70 dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)] sm:h-[calc(100vh-4rem)]">
        <header className="flex items-center justify-between border-b border-slate-200/70 bg-white/60 px-4 py-3 backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/60 sm:px-6">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">AI Chat Assistant</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Coding help with real-time model selection</p>
          </div>

          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full border border-slate-300/80 bg-white/80 p-2 text-slate-700 transition hover:scale-105 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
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
        </header>

        <div className="flex-1 overflow-y-auto px-3 py-5 sm:px-6">
          <div className="space-y-3">
            {messages.map((message) => (
              <ChatMessage key={message.id} role={message.role} content={message.content} />
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white/90 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200/80 animate-pulse dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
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
