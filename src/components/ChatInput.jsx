import { useEffect, useRef, useState } from 'react'

const FREE_MODELS = [
  {
    value: 'llama-3.3-70b-versatile',
    label: 'llama-3.3-70b-versatile',
    shortName: 'llama-3.3-70b',
  },
  {
    value: 'llama-3.1-8b-instant',
    label: 'llama-3.1-8b-instant',
    shortName: 'llama-3.1-8b',
  },
]

function ChatInput({
  disabled,
  onSend,
  model,
  onModelChange,
  inputValue,
  onInputChange,
}) {
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false)
  const modelMenuRef = useRef(null)

  useEffect(() => {
    const onOutsideClick = (event) => {
      if (!modelMenuRef.current?.contains(event.target)) {
        setIsModelMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', onOutsideClick)
    return () => document.removeEventListener('mousedown', onOutsideClick)
  }, [])

  const submit = () => {
    const message = inputValue.trim()
    if (!message || disabled) return
    onSend(message)
  }

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  const selectedModel = FREE_MODELS.find((entry) => entry.value === model)

  return (
    <div className="sticky bottom-0 mt-4 border-t border-slate-200/70 bg-white/75 px-3 pb-3 pt-3 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-950/30 sm:px-4">
      <div className="flex items-end justify-between gap-3 pb-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Model
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            Switch before sending to keep responses aligned.
          </p>
        </div>
        <div className="hidden rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 sm:block">
          Enter to send
        </div>
      </div>

      <div className="flex items-center gap-2" ref={modelMenuRef}>
        <div className="relative w-full max-w-[280px]">
          <button
            type="button"
            onClick={() => !disabled && setIsModelMenuOpen((prev) => !prev)}
            disabled={disabled}
            className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-left shadow-[0_14px_40px_-28px_rgba(15,23,42,0.45)] transition hover:border-cyan-200 hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-100 dark:hover:border-cyan-500/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                {selectedModel?.label ?? 'Select model'}
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {selectedModel?.shortName ?? 'Model name'}
              </span>
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xs text-slate-500 transition group-hover:bg-cyan-50 group-hover:text-cyan-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-cyan-500/15 dark:group-hover:text-cyan-300">
              {isModelMenuOpen ? '^' : 'v'}
            </span>
          </button>

          {isModelMenuOpen ? (
            <div className="absolute bottom-full left-0 z-20 mb-2 w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-25px_rgba(15,23,42,0.5)] dark:border-slate-700 dark:bg-slate-900">
              {FREE_MODELS.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => {
                    onModelChange(entry.value)
                    setIsModelMenuOpen(false)
                  }}
                  className={`block w-full border-b border-slate-100 px-4 py-3 text-left text-sm transition last:border-b-0 ${
                    model === entry.value
                      ? 'bg-cyan-50 font-semibold text-cyan-700 dark:border-slate-800 dark:bg-cyan-900/25 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex flex-col">
                    <span className="truncate">{entry.label}</span>
                    <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                      {entry.shortName}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="relative flex items-end gap-2 rounded-[26px] border border-slate-200/80 bg-white/85 p-2 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.6)] ring-1 ring-white/60 dark:border-slate-700/80 dark:bg-slate-950/50 dark:ring-slate-800/60">
        <div className="pointer-events-none absolute inset-0 rounded-[26px] bg-[linear-gradient(135deg,rgba(6,182,212,0.08),transparent_35%,rgba(59,130,246,0.08))] dark:bg-[linear-gradient(135deg,rgba(34,211,238,0.06),transparent_35%,rgba(99,102,241,0.08))]" />
        <textarea
          value={inputValue}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          placeholder="Ask me anything about coding..."
          disabled={disabled}
          className="relative z-10 max-h-40 min-h-[54px] flex-1 resize-none rounded-2xl border border-transparent bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white/40 focus:ring-2 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-100 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900/30 dark:focus:ring-cyan-500/20"
        />

        <button
          type="button"
          onClick={submit}
          disabled={disabled || !inputValue.trim()}
          className="relative z-10 h-[54px] rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 px-6 text-sm font-semibold text-white shadow-[0_16px_35px_-18px_rgba(14,116,144,0.95)] transition hover:scale-[1.02] hover:from-cyan-600 hover:via-sky-600 hover:to-blue-600 disabled:cursor-not-allowed disabled:from-slate-400 disabled:via-slate-400 disabled:to-slate-400 dark:disabled:from-slate-600 dark:disabled:via-slate-600 dark:disabled:to-slate-600"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatInput
