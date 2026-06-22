# Chapter Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build four reusable React primitives (`Chapter`, `CodeDemo`, `TextBlock`, `ImageBlock`) that compose into chapter pages with a tabbed Monaco code editor, live demo renderer, and prose/image explanation blocks.

**Architecture:** Each primitive is a focused single-file component in `src/components/`. `CodeDemo` owns its own tab state via `useState` and renders a read-only Monaco editor on the left and a live React component on the right using a CSS grid. Chapter pages compose these primitives freely above and below the code+demo row.

**Tech Stack:** React 19, TypeScript, `@monaco-editor/react`, `react-router-dom` (already installed), Vite

---

### Task 1: Install `@monaco-editor/react`

**Files:**
- Modify: `my-app/package.json` (via npm)

- [ ] **Step 1: Install the package**

```bash
cd my-app && npm install @monaco-editor/react
```

Expected output: `added N packages` with no errors.

- [ ] **Step 2: Verify TypeScript can see it**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd my-app && git add package.json package-lock.json
git commit -m "feat: install @monaco-editor/react"
```

---

### Task 2: Create `<Chapter>` component

**Files:**
- Create: `my-app/src/components/Chapter.tsx`

- [ ] **Step 1: Create the component**

Create `my-app/src/components/Chapter.tsx`:

```tsx
interface ChapterProps {
  title: string
  children: React.ReactNode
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
```

- [ ] **Step 2: Verify TypeScript is happy**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd my-app && git add src/components/Chapter.tsx
git commit -m "feat: add Chapter wrapper component"
```

---

### Task 3: Create `<TextBlock>` component

**Files:**
- Create: `my-app/src/components/TextBlock.tsx`

- [ ] **Step 1: Create the component**

Create `my-app/src/components/TextBlock.tsx`:

```tsx
interface TextBlockProps {
  children: React.ReactNode
}

export default function TextBlock({ children }: TextBlockProps) {
  return (
    <div style={{
      fontSize: '16px',
      lineHeight: '1.7',
      color: '#cdd6f4',
    }}>
      {children}
    </div>
  )
}
```

- [ ] **Step 2: Verify TypeScript is happy**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd my-app && git add src/components/TextBlock.tsx
git commit -m "feat: add TextBlock component"
```

---

### Task 4: Create `<ImageBlock>` component

**Files:**
- Create: `my-app/src/components/ImageBlock.tsx`

- [ ] **Step 1: Create the component**

Create `my-app/src/components/ImageBlock.tsx`:

```tsx
interface ImageBlockProps {
  src: string
  alt: string
  caption?: string
}

export default function ImageBlock({ src, alt, caption }: ImageBlockProps) {
  return (
    <figure style={{ margin: 0 }}>
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', borderRadius: '8px', display: 'block' }}
      />
      {caption && (
        <figcaption style={{
          marginTop: '8px',
          fontSize: '14px',
          color: '#a6adc8',
          textAlign: 'center',
        }}>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
```

- [ ] **Step 2: Verify TypeScript is happy**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd my-app && git add src/components/ImageBlock.tsx
git commit -m "feat: add ImageBlock component"
```

---

### Task 5: Create `<CodeDemo>` component

**Files:**
- Create: `my-app/src/components/CodeDemo.tsx`

- [ ] **Step 1: Create the component**

Create `my-app/src/components/CodeDemo.tsx`:

```tsx
import { useState } from 'react'
import Editor from '@monaco-editor/react'

interface CodeFile {
  name: string
  code: string
  language: string
}

interface CodeDemoProps {
  files: CodeFile[]
  demo: React.ReactNode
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
          height="400px"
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
        minHeight: '400px',
        background: '#1e1e2e',
      }}>
        {demo}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify TypeScript is happy**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd my-app && git add src/components/CodeDemo.tsx
git commit -m "feat: add CodeDemo component with Monaco editor and live demo"
```

---

### Task 6: Update `ChapterOne` to use the new primitives

**Files:**
- Modify: `my-app/src/chapters/ChapterOne.tsx`

- [ ] **Step 1: Write the example code strings**

Replace `my-app/src/chapters/ChapterOne.tsx` with:

```tsx
import Chapter from '../components/Chapter'
import CodeDemo from '../components/CodeDemo'
import TextBlock from '../components/TextBlock'

const counterCode = `import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default Counter`

function CounterExample() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

// Add this import at the top of the file
// import { useState } from 'react'
```

Wait — the `useState` import needs to be at the top. Write the full file:

```tsx
import { useState } from 'react'
import Chapter from '../components/Chapter'
import CodeDemo from '../components/CodeDemo'
import TextBlock from '../components/TextBlock'

const counterCode = `import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default Counter`

function CounterExample() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default function ChapterOne() {
  return (
    <Chapter title="What causes re-renders">
      <TextBlock>
        A component re-renders whenever its <strong>state</strong> or <strong>props</strong> change.
        Below is a simple counter — each click updates state, which triggers a re-render.
      </TextBlock>
      <CodeDemo
        files={[{ name: 'Counter.tsx', code: counterCode, language: 'typescript' }]}
        demo={<CounterExample />}
      />
    </Chapter>
  )
}
```

- [ ] **Step 2: Verify TypeScript is happy**

```bash
cd my-app && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Start the dev server and visually verify**

```bash
cd my-app && npm run dev
```

Open `http://localhost:5173`, click "Chapter One", and verify:
- Title "What causes re-renders" appears
- Text block renders above the two-column row
- Monaco editor shows `Counter.tsx` code with syntax highlighting in dark theme
- Right panel shows a working counter (button increments)

- [ ] **Step 4: Commit**

```bash
cd my-app && git add src/chapters/ChapterOne.tsx
git commit -m "feat: update ChapterOne to use Chapter, CodeDemo, TextBlock primitives"
```
