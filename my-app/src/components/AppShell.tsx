import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import type { ChapterConfig } from '../App'
import SidebarNav from './SidebarNav'


interface AppShellProps {
  chapters: ChapterConfig[]
}

const SIDEBAR_WIDTH = 240
const TOPBAR_HEIGHT = 52
const MOBILE_BREAKPOINT = 768
const TRANSITION_MS = 240

function getIsMobile() {
  return window.innerWidth < MOBILE_BREAKPOINT
}

export default function AppShell({ chapters }: AppShellProps) {
  const [mobile, setMobile] = useState(() => getIsMobile())
  const [open, setOpen] = useState(() => !getIsMobile())
  const location = useLocation()

  // Close mobile sidebar on navigation
  useEffect(() => {
    if (mobile) setOpen(false)
  }, [location.pathname, mobile])

  // Sync open and mobile state when window resizes across breakpoint
  useEffect(() => {
    function handleResize() {
      const nowMobile = getIsMobile()
      setMobile(nowMobile)
      setOpen(!nowMobile)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh' }}>
      {/* Top bar */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: `${TOPBAR_HEIGHT}px`,
        background: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        zIndex: 100,
        gap: '12px',
        boxSizing: 'border-box',
      }}>
        <Link
          to="/"
          aria-label="Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            color: 'var(--text-h)',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '15px',
            gap: '6px',
          }}
        >
          ⌂ Home
        </Link>

        {/* Mobile hamburger */}
        {mobile && (
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            style={{
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              color: 'var(--text-h)',
              fontSize: '20px',
              lineHeight: 1,
            }}
          >
            {open ? '✕' : '☰'}
          </button>
        )}
      </header>

      {/* Body below top bar */}
      <div style={{
        display: 'flex',
        marginTop: `${TOPBAR_HEIGHT}px`,
        flex: 1,
        position: 'relative',
      }}>
        {/* Desktop expand tab — fixed to left edge when sidebar is collapsed */}
        {!mobile && !open && (
          <button
            onClick={() => setOpen(true)}
            aria-label="Expand sidebar"
            style={{
              position: 'fixed',
              top: `${TOPBAR_HEIGHT + 8}px`,
              left: 0,
              zIndex: 60,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderLeft: 'none',
              borderRadius: '0 4px 4px 0',
              cursor: 'pointer',
              padding: '6px 6px 6px 4px',
              fontSize: '11px',
              color: 'var(--text)',
              lineHeight: 1,
            }}
          >
            ▶
          </button>
        )}

        {/* Mobile backdrop */}
        {mobile && open && (
          <div
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed',
              top: `${TOPBAR_HEIGHT}px`,
              right: 0,
              bottom: 0,
              left: 0,
              background: 'rgba(0,0,0,0.3)',
              zIndex: 49,
            }}
          />
        )}

        {/* Sidebar */}
        <aside
          inert={(!open && !mobile) ? true : undefined}
          role={mobile && open ? 'dialog' : undefined}
          aria-modal={mobile && open ? true : undefined}
          aria-label={mobile && open ? 'Navigation' : undefined}
          style={{
            width: open ? `${SIDEBAR_WIDTH}px` : 0,
            minWidth: open ? `${SIDEBAR_WIDTH}px` : 0,
            overflow: 'hidden',
            background: 'var(--bg)',
            borderRight: '1px solid var(--border)',
            transition: `width ${TRANSITION_MS}ms ease, min-width ${TRANSITION_MS}ms ease`,
            position: mobile ? 'fixed' : 'sticky',
            top: `${TOPBAR_HEIGHT}px`,
            left: 0,
            height: mobile ? `calc(100svh - ${TOPBAR_HEIGHT}px)` : 'auto',
            alignSelf: mobile ? undefined : 'flex-start',
            maxHeight: mobile ? undefined : `calc(100svh - ${TOPBAR_HEIGHT}px)`,
            overflowY: 'auto',
            zIndex: mobile ? 50 : undefined,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ width: `${SIDEBAR_WIDTH}px` }}>
            {/* Desktop collapse toggle */}
            {!mobile && (
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                padding: '8px 8px 0',
              }}>
                <button
                  onClick={() => setOpen((v) => !v)}
                  aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
                  style={{
                    background: 'none',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    padding: '4px 8px',
                    fontSize: '12px',
                    color: 'var(--text)',
                  }}
                >
                  {open ? '◀' : '▶'}
                </button>
              </div>
            )}
            <SidebarNav chapters={chapters} />
          </div>
        </aside>

        {/* Main content */}
        <main
          inert={(mobile && open) ? true : undefined}
          style={{ flex: 1, minWidth: 0 }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
