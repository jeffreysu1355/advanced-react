import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ChapterOne from './chapters/ChapterOne'
import './App.css'

function Home() {
  return (
    <ul>
      <li><Link to="/chapter-one">Chapter One</Link></li>
    </ul>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chapter-one" element={<ChapterOne />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
