// components/proposals/ProposalViewer.tsx
// Renders generated proposal markdown cleanly with no external dependencies.

interface ProposalViewerProps {
  content: string
}

export function ProposalViewer({ content }: ProposalViewerProps) {
  const lines = content.split('\n')

  return (
    <div className="space-y-1 text-sm leading-relaxed text-slate-700 font-sans">
      {lines.map((line, i) => {
        // H1
        if (line.startsWith('# ')) {
          return (
            <h1 key={i} className="text-2xl font-bold text-slate-900 pt-2 pb-2 leading-tight">
              {line.replace(/^# /, '')}
            </h1>
          )
        }

        // H2
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="text-base font-bold text-slate-900 pt-6 pb-1.5 border-b border-slate-100">
              {line.replace(/^## /, '')}
            </h2>
          )
        }

        // H3
        if (line.startsWith('### ')) {
          return (
            <h3 key={i} className="text-sm font-semibold text-slate-800 pt-4 pb-0.5">
              {line.replace(/^### /, '')}
            </h3>
          )
        }

        // Horizontal rule
        if (line.trim() === '---') {
          return <hr key={i} className="border-slate-100 my-4" />
        }

        // Table rows
        if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
          if (line.includes('---')) return null
          const cells = line.split('|').map((c) => c.trim()).filter(Boolean)
          const isHeader = lines[i + 1]?.includes('---')

          return (
            <div
              key={i}
              className={`grid border-b border-slate-100 ${isHeader ? 'bg-slate-50' : 'hover:bg-slate-50/50 transition-colors'}`}
              style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}
            >
              {cells.map((cell, j) => (
                <span
                  key={j}
                  className={`px-4 py-2.5 text-xs border-r last:border-r-0 border-slate-100 ${
                    isHeader ? 'font-semibold text-slate-700' : 'text-slate-600'
                  }`}
                >
                  {renderInline(cell)}
                </span>
              ))}
            </div>
          )
        }

        // Bullet points
        if (line.startsWith('- ')) {
          return (
            <div key={i} className="flex items-start gap-2.5 pl-2 py-0.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span className="text-slate-600">{renderInline(line.replace(/^- /, ''))}</span>
            </div>
          )
        }

        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          const num = line.match(/^(\d+)\./)?.[1]
          return (
            <div key={i} className="flex items-start gap-2.5 pl-2 py-0.5">
              <span className="shrink-0 font-semibold text-blue-600 text-xs mt-0.5 w-5">
                {num}.
              </span>
              <span className="text-slate-600">{renderInline(line.replace(/^\d+\.\s/, ''))}</span>
            </div>
          )
        }

        // Empty line
        if (line.trim() === '') {
          return <div key={i} className="h-2" />
        }

        // Paragraph
        return (
          <p key={i} className="text-slate-600 leading-relaxed">
            {renderInline(line)}
          </p>
        )
      })}
    </div>
  )
}

// ─── Inline renderer ──────────────────────────────────────────────────────────

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-slate-800">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={i} className="italic text-slate-600">{part.slice(1, -1)}</em>
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
