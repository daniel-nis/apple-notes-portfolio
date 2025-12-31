# Dan's Notes

A personal developer portfolio styled as Apple Notes (dark mode). Built with Astro for scalability and maintainability.

## Features

- **Apple Notes aesthetic** - Dark mode UI matching macOS Notes
- **Content Collections** - Notes as Markdown files with frontmatter
- **Component Architecture** - Modular Astro components
- **Instant load** - Static site generation, minimal JS
- **Keyboard navigation** - Arrow keys to browse, `Cmd/Ctrl+K` to search
- **Shareable links** - Hash-based URLs for individual notes
- **Pinned notes** - Keep important notes at the top
- **MDX Components** - Reusable components for checklists, project cards, highlights

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Visit http://localhost:4321

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.astro         # Sidebar container
│   ├── SearchBox.astro       # Search input
│   ├── NotesList.astro       # Month-grouped notes
│   ├── NoteItem.astro        # Sidebar note item
│   ├── NoteContent.astro     # Note content wrapper
│   ├── NoteHeader.astro      # Date + copy link
│   ├── PinIcon.astro         # Pin icon SVG
│   ├── icons/                # Icon components
│   └── mdx/                  # MDX components
│       ├── Checklist.astro
│       ├── ProjectCard.astro
│       ├── Highlight.astro
│       ├── GrayText.astro
│       └── ContactButtons.astro
├── content/
│   ├── config.ts             # Content collection schema
│   └── notes/                # Markdown notes
│       ├── welcome.mdx
│       ├── about.mdx
│       └── ...
├── layouts/
│   └── BaseLayout.astro      # HTML shell
├── pages/
│   └── index.astro           # Main page
├── scripts/
│   └── app.ts                # Client-side interactivity
└── styles/
    └── global.css            # All styles
```

## Adding a New Note

Create a new `.mdx` file in `src/content/notes/`:

```mdx
---
title: "My New Note"
pinned: false
date: 2025-12-28T10:00:00
preview: "A short preview..."
---
import Highlight from '../../components/mdx/Highlight.astro';
import Checklist from '../../components/mdx/Checklist.astro';

This is my new note with <Highlight>highlighted text</Highlight>.

## A Section

<Checklist items={[
  { text: "First item", done: true },
  { text: "Second item", done: false }
]} />
```

That's it! The sidebar, routing, and search update automatically.

## Available MDX Components

### Highlight
```mdx
<Highlight>highlighted text</Highlight>
```

### Checklist
```mdx
<Checklist items={[
  { text: "Done item", done: true },
  { text: "Todo item", done: false }
]} />
```

### ProjectCard
```mdx
<ProjectCard
  title="Project Name"
  description="What it does"
  tags={["React", "TypeScript", "Node"]}
/>
```

### GrayText
```mdx
<GrayText>Subtle, de-emphasized text.</GrayText>
```

### ContactButtons
```mdx
<ContactButtons
  email="you@example.com"
  github="https://github.com/you"
  linkedin="https://linkedin.com/in/you"
/>
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `↑` / `k` | Previous note |
| `↓` / `j` | Next note |
| `Cmd/Ctrl + K` | Focus search |
| `Escape` | Clear search |

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).

### Netlify

```bash
netlify deploy --prod
```

## Tech Stack

- **Astro** - Static site generator
- **MDX** - Markdown with components
- **TypeScript** - Type-safe client code
- **CSS** - Custom properties, no framework

## Customization

### Colors
Edit CSS variables in `src/styles/global.css`:

```css
:root {
  --sidebar-bg: #1E1E1E;
  --sidebar-selected: #8B7B4D;
  --yellow: #FFD60A;
}
```

### Meta Tags
Update `src/layouts/BaseLayout.astro` with your domain and social images.

## License

MIT
