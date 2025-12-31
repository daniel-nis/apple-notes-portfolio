# Product Requirements Document (PRD)

## Product Overview

**Product Name:** Dan's Notes Portfolio  
**Version:** 1.0  
**Last Updated:** December 27, 2025

A personal developer portfolio styled as an Apple Notes clone, providing a unique and memorable way to showcase projects, technical writing, and professional information.

---

## User Stories

### Core Experience

| ID | User Story | Priority |
|----|------------|----------|
| US-01 | As a **visitor**, I want to browse notes by scrolling the sidebar so that I can discover content naturally | P0 |
| US-02 | As a **visitor**, I want to click a note to view its full content so that I can read about projects and posts | P0 |
| US-03 | As a **visitor**, I want to search notes by title so that I can quickly find specific content | P0 |
| US-04 | As a **visitor**, I want to see notes grouped by month so that I understand the recency of content | P1 |
| US-05 | As a **visitor**, I want to see contact information so that I can reach out to Dan | P0 |
| US-06 | As a **visitor**, I want the site to feel like Apple Notes so that the experience feels familiar and polished | P0 |

### Content & Presentation

| ID | User Story | Priority |
|----|------------|----------|
| US-07 | As a **visitor**, I want to see project cards with tech stack tags so that I understand what technologies were used | P1 |
| US-08 | As a **visitor**, I want to see code snippets properly formatted so that I can read technical content easily | P1 |
| US-09 | As a **visitor**, I want to see checklists that show progress so that I understand what's complete vs. in-progress | P2 |
| US-10 | As a **visitor**, I want highlighted text for emphasis so that key points stand out | P2 |

### Site Owner (Dan)

| ID | User Story | Priority |
|----|------------|----------|
| US-11 | As **Dan**, I want to easily add new notes so that I can keep my portfolio updated | P1 |
| US-12 | As **Dan**, I want the site to load instantly so that visitors don't bounce | P0 |
| US-13 | As **Dan**, I want the site to work on mobile so that recruiters can view it on any device | P1 |

---

## Feature Specifications

### F1: Sidebar Navigation

**Description:** Left sidebar displaying all notes organized by month

**Acceptance Criteria:**
- [ ] Sidebar is 260px wide on desktop
- [ ] Notes are grouped under month headers (e.g., "December", "November")
- [ ] Each note shows: title, date (MM/DD/YY), preview text
- [ ] Clicking a note highlights it with gold background (#8B7B4D)
- [ ] Clicking a note loads its content in the main area
- [ ] Sidebar is scrollable when content exceeds viewport

### F2: Search Functionality

**Description:** Real-time search filtering of notes

**Acceptance Criteria:**
- [ ] Search input is visible at top of sidebar
- [ ] Typing filters notes in real-time (no submit required)
- [ ] Search matches against note titles (case-insensitive)
- [ ] Empty search shows all notes
- [ ] No results state is handled gracefully

### F3: Note Content Display

**Description:** Main content area showing the selected note

**Acceptance Criteria:**
- [ ] Date displayed top-right in format "Month DD, YYYY at HH:MM AM/PM"
- [ ] Title displayed in large serif font (Source Serif 4, 34px)
- [ ] Body text in serif font (17px) with 1.7 line-height
- [ ] Supports: paragraphs, headings (h2, h3), lists, blockquotes, code blocks
- [ ] Content area scrolls independently from sidebar

### F4: Rich Text Elements

**Description:** Special formatting elements within notes

**Acceptance Criteria:**
- [ ] **Highlights:** Yellow background (#FFD60A) with dark text
- [ ] **Checklists:** Circular checkboxes with yellow fill when checked
- [ ] **Code blocks:** Dark background, monospace font, horizontal scroll
- [ ] **Blockquotes:** Left yellow border, italic gray text
- [ ] **Project cards:** Rounded container with title, description, tech tags

### F5: Contact Section

**Description:** Dedicated note with contact information and links

**Acceptance Criteria:**
- [ ] Email, GitHub, LinkedIn buttons displayed
- [ ] Buttons have hover state (yellow border/text)
- [ ] Links open in new tab (except email which opens mail client)
- [ ] "Currently open to" checklist shows availability

### F6: Responsive Design

**Description:** Site works on various screen sizes

**Acceptance Criteria:**
- [ ] Desktop (>768px): Full two-column layout
- [ ] Tablet (768px): Narrower sidebar (220px), adjusted padding
- [ ] Mobile (<768px): Future consideration (see Out of Scope)

---

## Out of Scope for v1

The following features are explicitly **not** included in version 1:

| Feature | Rationale |
|---------|-----------|
| Mobile hamburger menu | Complexity; desktop-first for recruiter audience |
| Note editing/CMS | Static site is simpler; content managed via code |
| Backend/database | No server needed; all content in JavaScript object |
| Dark/light mode toggle | Dark mode only (matches Apple Notes dark theme) |
| Note folders/categories | Month grouping is sufficient for current content volume |
| Analytics | Can be added later via simple script tag |
| Comments/reactions | Portfolio is one-way communication |
| RSS feed | Limited audience for RSS in 2025 |
| Pagination | 8-20 notes don't need pagination |
| Animations/transitions | Simplicity > flair for this design |

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Time to first meaningful paint | < 1 second |
| Lighthouse Performance score | > 95 |
| Bounce rate | < 40% |
| Average session duration | > 2 minutes |
| "This is cool" comments in interviews | At least 1 😄 |

---

## Dependencies

- **Google Fonts:** Source Serif 4 (serif body text)
- **No JavaScript frameworks**
- **No CSS frameworks**
- **No build tools required**

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Apple changes Notes design | Low | Our version is a "snapshot" tribute, not a 1:1 clone |
| Content becomes stale | Medium | Easy to update JS object; add reminder to update quarterly |
| Mobile experience is poor | Medium | Most recruiter traffic is desktop; mobile can be v1.1 |
