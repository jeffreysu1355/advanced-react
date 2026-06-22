import type { ReactNode } from 'react'

interface ChapterProps {
  title: string
  children: ReactNode
}

export default function Chapter({ title, children }: ChapterProps) {
  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '32px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px',
    }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      {children}
    </div>
  )
}
