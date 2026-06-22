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
