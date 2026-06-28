import { useState } from 'react'
import type { ReactNode } from 'react'
import Editor from '@monaco-editor/react'

interface CodeFile {
  name: string
  code: string
  language: string
}

interface CodeDemoProps {
  files: [CodeFile, ...CodeFile[]]
  demo: ReactNode
}

export default function CodeDemo({ files, demo }: CodeDemoProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeFile = files[activeIndex]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      alignItems: 'start',
    }}>
      <div>
        <div style={{
          display: 'flex',
          gap: '4px',
          marginBottom: '0',
          background: '#1e1e1e',
          padding: '6px 8px 0',
          borderRadius: '8px 8px 0 0',
        }}>
          {files.map((file, i) => (
            <button
              key={file.name}
              onClick={() => setActiveIndex(i)}
              style={{
                padding: '6px 14px',
                fontSize: '13px',
                border: 'none',
                borderRadius: '4px 4px 0 0',
                cursor: 'pointer',
                background: i === activeIndex ? '#2d2d2d' : 'transparent',
                color: i === activeIndex ? '#cdd6f4' : '#6c7086',
              }}
            >
              {file.name}
            </button>
          ))}
        </div>
        <Editor
          height="500px"
          language={activeFile.language}
          value={activeFile.code}
          theme="vs-dark"
          options={{
            readOnly: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            fontSize: 13,
          }}
        />
      </div>
      <div style={{
        border: '1px solid #313244',
        borderRadius: '8px',
        padding: '24px',
        minHeight: '500px',
        background: '#1e1e2e',
      }}>
        {demo}
      </div>
    </div>
  )
}
