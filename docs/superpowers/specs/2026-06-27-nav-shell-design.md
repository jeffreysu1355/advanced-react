# Nav Shell Design

**Date:** 2026-06-27

## Goal

Add a top bar with a home link and a collapsible left sidebar that lists all chapters and highlights the currently active section.

---

## Architecture

A `chapters` config array in `App.tsx` is the single source of truth for both routing and navigation. `AppShell` receives this config and renders the top bar, sidebar, and content area. Routes are rendered inside `AppShell`'s `<main>`.

```
App.tsx
  chapters: ChapterConfig[]
  AppShell (top bar + sidebar + <main>)
    Routes
      / → Home
      /chapter-one → ChapterOne
      /chapter-one/<section-id> → (future sub-routes)
```

---

## Data Shape

```ts
type Section = {
  id: string
  title: string
  path: string       // absolute path, e.g. "/chapter-one/state-changes"
}

type ChapterConfig = {
  id: string
  title: string
  path: string       // base path, e.g. "/chapter-one"
  component: React.ComponentType
  sections: Section[]
}
```

`ChapterOne` gets one section entry for now (`path: "/chapter-one"`, title: "What causes re-renders"). Adding sub-sections later means pushing new entries into `sections` and adding sub-routes.

---

## Components

### `AppShell`

- Props: `chapters: ChapterConfig[]`
- Renders: top bar + sidebar + `<main>` content slot (via `<Outlet />`)
- Manages: sidebar open/collapsed state (local `useState`)
- On desktop (≥768px): sidebar pushes content; open by default
- On mobile (<768px): sidebar overlays content as a drawer; closed by default

### Top Bar

- Fixed, full-width, height 52px, `z-index` above sidebar
- Left side: home icon/logo linking to `/`
- Right side (mobile only): hamburger button to toggle sidebar
- Desktop: sidebar has its own collapse toggle on its edge — hamburger not shown in top bar

### Sidebar

- Width 240px when open, 0 (hidden) when closed
- Desktop: collapse toggle button on the right edge of the sidebar
- Mobile: closes when user taps outside (backdrop click) or navigates
- Content: vertical list of chapters; each chapter is expandable to show sections
- Active chapter auto-expands on mount/navigation
- Active section highlighted with `--accent` color; active chapter title highlighted with `--text-h`

### Sidebar Nav Item Behavior

- Clicking a chapter title navigates to its base `path` and expands its section list
- Clicking a section navigates to the section `path`
- A chapter can be manually expanded/collapsed without navigating (caret toggle)
- Only the active chapter auto-expands; others respect manual toggle state

---

## Styling

- Uses existing CSS variables (`--bg`, `--border`, `--text`, `--text-h`, `--accent`, `--accent-bg`)
- Sidebar and top bar use `border-right` / `border-bottom` with `var(--border)`
- Sidebar transition: `width` or `transform` CSS transition (240ms ease)
- Mobile overlay: semi-transparent backdrop `rgba(0,0,0,0.3)` behind the drawer
- `#root` loses its fixed `width: 1126px` centering — content inside `<main>` retains `max-width` per-component

---

## File Changes

| File | Change |
|------|--------|
| `src/App.tsx` | Add `chapters` config array; wrap routes in `AppShell`; add `<Outlet />` |
| `src/components/AppShell.tsx` | New: top bar + sidebar + main layout |
| `src/components/SidebarNav.tsx` | New: chapter/section tree with active state |
| `src/index.css` | Remove fixed `width: 1126px` from `#root`; add layout utility styles |

`Chapter.tsx`, `ChapterOne.tsx`, `CodeDemo.tsx`, `TextBlock.tsx` — no changes needed.

---

## Out of Scope

- Dark/light mode toggle in top bar
- Search
- Progress tracking
- Breadcrumbs
- Mobile bottom nav
