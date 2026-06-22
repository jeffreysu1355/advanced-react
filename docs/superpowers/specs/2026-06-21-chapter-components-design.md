# Chapter Components Design

**Date:** 2026-06-21  
**Project:** advanced-react personal learning site

## Overview

A set of reusable React components for building chapter pages that display code examples, live rendered demos, and explanatory text/images. Each chapter is a `.tsx` file that composes these primitives.

## Goals

- Display multi-file code with syntax highlighting in a tabbed Monaco editor (read-only, dark theme)
- Render the corresponding live React component side-by-side with the code
- Support text and image explanation blocks that stack above/below the code+demo row
- Make adding new chapters easy: just compose primitives

## Component Architecture

All components live in `src/components/`.

### `<Chapter title>`

Page-level wrapper. Renders a heading and stacks children vertically with consistent spacing. Max-width capped (~900px), centered.

**Props:**
- `title: string` — displayed as a heading at the top of the page

### `<CodeDemo files demo>`

The main two-column row. Left side is a tabbed Monaco editor; right side is the live rendered demo.

**Props:**
- `files: { name: string, code: string, language: string }[]` — one entry per tab
- `demo: React.ReactNode` — the live component to render on the right

**Behavior:**
- Tab state (`activeFile`) is local `useState` inside `<CodeDemo>` — no external state needed
- Monaco options: `readOnly: true`, `theme: "vs-dark"`, `minimap: { enabled: false }`, fixed height `400px`
- Uses `@monaco-editor/react`

### `<TextBlock>`

Styled prose section. Accepts plain text or JSX children (bold, inline code, etc.). Full width.

**Props:**
- `children: React.ReactNode`

### `<ImageBlock src alt caption?>`

Displays an image with an optional caption. Full width.

**Props:**
- `src: string` — imported asset path
- `alt: string`
- `caption?: string`

## Layout

```
<Chapter title="...">
  <TextBlock>           ← optional, above
  <CodeDemo />          ← two-column: editor left, demo right
  <TextBlock>           ← optional, below
  <ImageBlock>          ← optional, anywhere
</Chapter>
```

`<CodeDemo>` uses CSS grid: `grid-template-columns: 1fr 1fr`. The right panel is a bordered box rendering the `demo` prop inline (no iframe — cleaner since examples are all React components).

## File Structure

```
src/
  assets/
    chapter-one/
      *.png
  chapters/
    ChapterOne.tsx
  components/
    Chapter.tsx
    CodeDemo.tsx
    TextBlock.tsx
    ImageBlock.tsx
```

Images live in `src/assets/<chapter-name>/` and are imported directly in the chapter file.

## Dependencies

- `@monaco-editor/react` — Monaco editor wrapper for React
- `react-router-dom` — already installed, handles chapter routing

## Example Usage

```tsx
import diagram from '../assets/chapter-one/diagram.png'

function ChapterOne() {
  return (
    <Chapter title="What causes re-renders">
      <TextBlock>
        A re-render happens when a component's state or props change...
      </TextBlock>
      <CodeDemo
        files={[
          { name: 'App.tsx', code: appCode, language: 'typescript' },
          { name: 'Counter.tsx', code: counterCode, language: 'typescript' },
        ]}
        demo={<MyExample />}
      />
      <ImageBlock src={diagram} alt="Re-render flow" caption="How React decides to re-render" />
    </Chapter>
  )
}
```
