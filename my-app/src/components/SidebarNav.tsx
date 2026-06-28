import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import type { ChapterConfig } from '../App'

interface SidebarNavProps {
  chapters: ChapterConfig[]
}

export default function SidebarNav({ chapters }: SidebarNavProps) {
  const location = useLocation()

  const activeChapterId = chapters.find(
    (ch) => location.pathname === ch.path || location.pathname.startsWith(ch.path + '/')
  )?.id ?? null

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    chapters.forEach((ch) => { init[ch.id] = ch.id === activeChapterId })
    return init
  })

  useEffect(() => {
    if (activeChapterId) {
      setExpanded((prev) => ({ ...prev, [activeChapterId]: true }))
    }
  }, [activeChapterId])

  function toggleExpand(id: string) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <nav style={{ padding: '8px 0' }}>
      {chapters.map((ch) => {
        const isActiveChapter = ch.id === activeChapterId
        return (
          <div key={ch.id}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Link
                to={ch.path}
                onClick={() => { if (!expanded[ch.id]) toggleExpand(ch.id) }}
                style={{
                  flex: 1,
                  textAlign: 'left',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  fontWeight: isActiveChapter ? 600 : 400,
                  color: isActiveChapter ? 'var(--text-h)' : 'var(--text)',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                {ch.title}
              </Link>
              <button
                onClick={() => toggleExpand(ch.id)}
                aria-label={expanded[ch.id] ? 'Collapse' : 'Expand'}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px 12px 8px 4px',
                  color: 'var(--text)',
                  fontSize: '10px',
                  lineHeight: 1,
                }}
              >
                {expanded[ch.id] ? '▾' : '▸'}
              </button>
            </div>

            {expanded[ch.id] && (
              <div>
                {ch.sections.map((sec) => {
                  const isActiveSection = (location.pathname + location.hash) === sec.path
                  return (
                    <Link
                      key={sec.id}
                      to={sec.path}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        background: isActiveSection ? 'var(--accent-bg)' : 'none',
                        borderLeft: isActiveSection
                          ? '2px solid var(--accent)'
                          : '2px solid transparent',
                        padding: '6px 16px 6px 28px',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        color: isActiveSection ? 'var(--accent)' : 'var(--text)',
                        textDecoration: 'none',
                        boxSizing: 'border-box' as const,
                      }}
                    >
                      {sec.title}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
