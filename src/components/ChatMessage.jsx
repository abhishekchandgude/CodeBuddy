import { useState } from 'react'

function normalizeInfoText(text) {
  return text
    .replace(/^\s*[.]+\s*(\*{1,3}.*)$/gm, '$1')
    .replace(/^\s*\*{1,3}\s*([A-Za-z][^:\n]{0,40})\s*:\s*\*{1,3}\s*$/gm, '$1:')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .trim()
}

function createInfoBlocks(text) {
  const lines = text.split('\n')
  const blocks = []
  let paragraph = []
  let list = []

  const flushParagraph = () => {
    if (!paragraph.length) return
    blocks.push({ type: 'paragraph', text: paragraph.join('\n').trim() })
    paragraph = []
  }

  const flushList = () => {
    if (!list.length) return
    blocks.push({ type: 'list', items: [...list] })
    list = []
  }

  lines.forEach((line) => {
    const trimmed = line.trim()

    if (!trimmed) {
      flushParagraph()
      flushList()
      return
    }

    const listMatch = line.match(/^(\s*)(?:[-*]\s+|\d+[.)]\s+)(.+)$/)
    if (listMatch) {
      flushParagraph()
      const indent = listMatch[1].length
      list.push({
        level: indent >= 2 ? 1 : 0,
        text: listMatch[2].trim(),
      })
      return
    }

    flushList()
    paragraph.push(trimmed)
  })

  flushParagraph()
  flushList()

  return blocks
}

function parseMessageContent(content) {
  const codeBlocks = []
  let text = ''
  let lastIndex = 0
  const regex = /```(\w+)?\n?([\s\S]*?)```/g
  let match = regex.exec(content)

  while (match) {
    const [fullMatch, language = '', code = ''] = match
    const start = match.index
    text += content.slice(lastIndex, start)
    codeBlocks.push({
      language: language.trim(),
      code: code.replace(/\n$/, ''),
    })
    lastIndex = start + fullMatch.length
    match = regex.exec(content)
  }

  text += content.slice(lastIndex)

  return {
    infoText: normalizeInfoText(text),
    codeBlocks,
  }
}

function ChatMessage({ role, content }) {
  const isUser = role === 'user'
  const [copiedIndex, setCopiedIndex] = useState(null)
  const { infoText, codeBlocks } = parseMessageContent(content)
  const hasCode = codeBlocks.length > 0
  const infoBlocks = createInfoBlocks(infoText)

  const copyCode = async (code, index) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 1400)
    } catch {
      setCopiedIndex(null)
    }
  }

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-[fadeIn_220ms_ease-out]`}>
      <div
        className={[
          'max-w-[94%] rounded-[22px] px-4 py-3 text-sm leading-relaxed sm:max-w-[86%]',
          isUser
            ? 'rounded-br-md bg-gradient-to-br from-slate-950 via-slate-900 to-slate-700 text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.85)] dark:from-cyan-500 dark:via-sky-500 dark:to-blue-500 dark:text-slate-950'
            : 'rounded-bl-md border border-slate-200/80 bg-white/88 text-slate-800 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.42)] backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-100',
        ].join(' ')}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{content}</p>
        ) : (
          <div className={`grid gap-3 ${infoText ? 'md:grid-cols-[1.2fr,1fr]' : 'grid-cols-1'}`}>
            {infoText ? (
              <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 text-slate-700 dark:border-slate-700 dark:bg-slate-950/30 dark:text-slate-200">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Information
                </p>
                <div className="space-y-2">
                  {infoBlocks.map((block, blockIndex) =>
                    block.type === 'list' ? (
                      <div key={`list-${blockIndex}`} className="space-y-1.5">
                        {block.items.map((item, itemIndex) => (
                          <div
                            key={`${item.text}-${itemIndex}`}
                            className={`flex items-start gap-2 ${item.level === 1 ? 'ml-5' : ''}`}
                          >
                            <span className="mt-[1px] text-sm font-semibold text-cyan-500 dark:text-cyan-300">
                              {item.level === 1 ? '-' : '\u2022'}
                            </span>
                            <span className="leading-6">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p key={`paragraph-${blockIndex}`} className="whitespace-pre-wrap leading-6">
                        {block.text}
                      </p>
                    ),
                  )}
                </div>
              </div>
            ) : null}

            {hasCode ? (
              <div className="space-y-2">
                {codeBlocks.map((block, index) => (
                  <div
                    key={`${block.language}-${index}`}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-[0_18px_40px_-28px_rgba(2,6,23,0.9)] dark:border-slate-700"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
                        {block.language || 'code'}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyCode(block.code, index)}
                        className="rounded-lg border border-slate-600 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-slate-700"
                      >
                        {copiedIndex === index ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-3 text-xs leading-relaxed text-slate-100">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatMessage
