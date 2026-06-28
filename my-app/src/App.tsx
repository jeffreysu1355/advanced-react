import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import type { ComponentType } from 'react'
import ChapterOne from './chapters/ChapterOne'
import AppShell from './components/AppShell'
import './App.css'

export type Section = {
  id: string
  title: string
  path: string
}

export type ChapterConfig = {
  id: string
  title: string
  path: string
  component: ComponentType
  sections: Section[]
}

export const chapters: ChapterConfig[] = [
  {
    id: 'chapter-one',
    title: 'Chapter One',
    path: '/chapter-one',
    component: ChapterOne,
    sections: [
      {
        id: 'what-causes-re-renders',
        title: 'What causes re-renders',
        path: '/chapter-one#what-causes-re-renders',
      },
    ],
  },
]

function Home() {
  return (
    <div style={{ padding: '32px 24px', maxWidth: '900px', margin: '0 auto' }}>
      <ul style={{ textAlign: 'left' }}>
        <li><Link to="/chapter-one">Chapter One</Link></li>
      </ul>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell chapters={chapters} />}>
          <Route path="/" element={<Home />} />
          {chapters.map((ch) => (
            <Route key={ch.id} path={ch.path} element={<ch.component />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
