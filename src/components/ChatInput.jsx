import { useEffect, useRef, useState } from 'react'

const FREE_MODELS = [
  { value: 'llama-3.3-70b-versatile', label: 'Default (70B)' },
  { value: 'llama-3.1-8b-instant', label: 'Fast (8B)' },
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

  return (
    <div className="sticky bottom-0 mt-4 space-y-3 border-t border-slate-200/70 bg-white/80 px-3 pb-3 pt-3 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/80 sm:px-4">
      <div className="flex items-center gap-2" ref={modelMenuRef}>
        <div className="relative w-full max-w-[170px]">
          <button
            type="button"
            onClick={() => !disabled && setIsModelMenuOpen((prev) => !prev)}
            disabled={disabled}
            className="flex w-full items-center justify-between rounded-xl border border-slate-300/80 bg-white/90 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <span>{FREE_MODELS.find((entry) => entry.value === model)?.label ?? 'Select'}</span>
            <span className="text-xs">{isModelMenuOpen ? '▴' : '▾'}</span>
          </button>

          {isModelMenuOpen ? (
            <div className="absolute bottom-full left-0 z-20 mb-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
              {FREE_MODELS.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => {
                    onModelChange(entry.value)
                    setIsModelMenuOpen(false)
                  }}
                  className={`block w-full px-3 py-2 text-left text-sm transition ${
                    model === entry.value
                      ? 'bg-cyan-50 font-semibold text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-end gap-2 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-[0_10px_30px_-20px_rgba(2,6,23,0.55)] dark:border-slate-700 dark:bg-slate-900/80">
        <textarea
          value={inputValue}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          placeholder="Ask me anything about coding..."
          disabled={disabled}
          className="max-h-40 min-h-[46px] flex-1 resize-none rounded-xl border border-transparent bg-transparent px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-100 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:bg-slate-800 dark:focus:ring-cyan-500/20"
        />

        <button
          type="button"
          onClick={submit}
          disabled={disabled || !inputValue.trim()}
          className="h-[46px] rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 text-sm font-semibold text-white shadow-[0_12px_25px_-14px_rgba(14,116,144,0.9)] transition hover:scale-[1.02] hover:from-cyan-600 hover:to-blue-600 disabled:cursor-not-allowed disabled:from-slate-400 disabled:to-slate-400 dark:disabled:from-slate-600 dark:disabled:to-slate-600"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatInput
