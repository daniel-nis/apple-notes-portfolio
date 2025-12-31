# Architecture Document

## System Overview

Dan's Notes Portfolio is a **static single-page application (SPA)** that requires no backend, database, or build process. All content is embedded directly in the HTML file, making it trivially deployable to any static hosting service.

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    index.html                            ││
│  │  ┌──────────────┐  ┌──────────────────────────────────┐ ││
│  │  │   Sidebar    │  │         Content Area             │ ││
│  │  │              │  │                                  │ ││
│  │  │  - Search    │  │  - Date header                   │ ││
│  │  │  - Month     │  │  - Title                         │ ││
│  │  │    groups    │  │  - Body (HTML)                   │ ││
│  │  │  - Note      │  │                                  │ ││
│  │  │    items     │  │                                  │ ││
│  │  └──────────────┘  └──────────────────────────────────┘ ││
│  │                                                          ││
│  │  ┌──────────────────────────────────────────────────────┐││
│  │  │  <script> notes = { ... }  // Content data store     │││
│  │  └──────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### 1. Sidebar Component

```
Sidebar
├── Header
│   ├── Toggle button (decorative)
│   ├── Title ("Notes")
│   └── Count ("8 notes")
├── Search
│   └── Input field with real-time filtering
└── Notes List
    └── Month Group (repeated)
        ├── Month Label ("December")
        ├── Divider line
        └── Note Item (repeated)
            ├── Title
            └── Meta (date + preview)
```

**Responsibilities:**
- Display all available notes
- Handle note selection (click events)
- Filter notes based on search query
- Maintain visual selection state

### 2. Content Component

```
Content Area
├── Date (top-right aligned)
├── Title (h1)
└── Body
    ├── Paragraphs
    ├── Headings (h2, h3)
    ├── Lists (ul, ol, checklist)
    ├── Code (inline, blocks)
    ├── Blockquotes
    ├── Cards (project showcases)
    └── Contact buttons
```

**Responsibilities:**
- Render selected note content
- Apply typography and styling
- Handle internal link interactions

### 3. Data Store

```javascript
const notes = {
  'note-id': {
    title: 'Note Title',
    date: 'December 27, 2025 at 3:42 PM',
    body: `<p>HTML content...</p>`
  },
  // ... more notes
};
```

**Responsibilities:**
- Store all note content
- Provide data for rendering
- Act as single source of truth

---

## Data Flow

```
User Action                    System Response
───────────────────────────────────────────────────────────

1. Page Load
   │
   └──► showNote('welcome', firstElement)
         │
         └──► Render note content to #noteContent
               │
               └──► Set .active class on sidebar item

2. Click Note Item
   │
   └──► onclick="showNote('note-id', this)"
         │
         ├──► Remove .active from all items
         ├──► Add .active to clicked item
         ├──► Look up note in `notes` object
         ├──► Build HTML string with date, title, body
         └──► Set innerHTML of #noteContent

3. Search Input
   │
   └──► oninput event fires
         │
         ├──► Get search query (lowercase)
         ├──► For each .note-item:
         │     ├──► Get title text (lowercase)
         │     └──► Set display: '' or 'none'
         └──► (No content area change)
```

---

## Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Markup** | HTML5 | Universal, no build step |
| **Styling** | CSS3 (embedded) | No framework overhead, full control |
| **Interactivity** | Vanilla JavaScript | ~50 lines, no dependencies needed |
| **Fonts** | Google Fonts (Source Serif 4) | Beautiful serif that matches Notes aesthetic |
| **Icons** | Inline SVG | No external requests, crisp at any size |
| **Hosting** | Any static host | Vercel, Netlify, GitHub Pages, S3, etc. |

### Why No Framework?

| Consideration | React/Vue/etc. | Vanilla |
|---------------|----------------|---------|
| Bundle size | 40-100+ KB | 0 KB |
| Build step required | Yes | No |
| Time to interactive | 1-3s | <100ms |
| Complexity | High | Low |
| Maintenance burden | Dependencies to update | None |
| Learning curve for edits | Need to know framework | Basic HTML/JS |

**For a portfolio with 8-20 static notes, vanilla JS is the right choice.**

---

## Key Technical Decisions

### Decision 1: Single HTML File

**Context:** Should we split into multiple files (HTML, CSS, JS) or keep everything in one file?

**Decision:** Single file with embedded `<style>` and `<script>` tags.

**Rationale:**
- Simpler deployment (just upload one file)
- No CORS issues when opening locally
- Easier to share and fork
- No build process needed
- Total file size is still small (~25KB)

**Trade-off:** Harder to maintain if CSS grows significantly. Mitigated by good organization with comments.

---

### Decision 2: Content as JavaScript Object

**Context:** How should note content be stored?

**Decision:** JavaScript object literal in the HTML file.

**Alternatives considered:**
- Markdown files (requires build step or runtime parser)
- JSON file (requires fetch, CORS considerations)
- CMS/API (massive overkill)

**Rationale:**
- Zero latency (no network request)
- HTML in body allows rich formatting without parsing
- Easy to edit (just modify the object)
- No build step

---

### Decision 3: Dark Mode Only

**Context:** Should we support light/dark mode toggle?

**Decision:** Dark mode only, matching Apple Notes dark theme.

**Rationale:**
- Apple Notes defaults to system theme; dark is the "power user" aesthetic
- Simpler CSS (no CSS variables for theme switching)
- Dark mode is trendy and looks more premium
- Reduces decision fatigue for visitors

---

### Decision 4: No Client-Side Routing

**Context:** Should clicking notes change the URL?

**Decision:** No URL changes; all notes share the same URL.

**Rationale:**
- Simpler implementation
- No need for history API handling
- Portfolio is meant to be browsed, not deep-linked
- If deep linking is needed later, can add hash-based routing

**Future consideration:** Could add `#note-id` hash routing for shareability.

---

## File Structure (Current)

```
/
└── index.html      # Everything lives here
```

## File Structure (Recommended for Growth)

```
/
├── index.html          # Main page, imports below
├── css/
│   └── styles.css      # Extracted styles
├── js/
│   ├── notes.js        # Note content data
│   └── app.js          # Application logic
├── assets/
│   └── (images if needed)
└── README.md           # Setup instructions
```

---

## Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| HTML size | ~25 KB | Uncompressed |
| External requests | 1 | Google Fonts only |
| JavaScript execution | <10ms | Minimal DOM manipulation |
| Time to interactive | <500ms | On average connection |
| Lighthouse score | 95+ | Expected |

---

## Security Considerations

| Concern | Status | Notes |
|---------|--------|-------|
| XSS | Low risk | No user input rendered as HTML |
| CSRF | N/A | No forms or state changes |
| Data exposure | N/A | All content is intentionally public |
| Dependencies | None | No supply chain risk |

---

## Deployment

```bash
# Option 1: GitHub Pages
git push origin main
# Enable GitHub Pages in repo settings

# Option 2: Vercel
vercel deploy

# Option 3: Netlify
netlify deploy --prod

# Option 4: Manual
# Just upload index.html to any web server
```

**Recommended:** Vercel or Netlify for automatic HTTPS and global CDN.
