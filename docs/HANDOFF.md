# Development Handoff Guide

## Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code recommended)
- Git (for version control)
- Node.js (optional, only if you want a local dev server)

### Get Running in 30 Seconds

```bash
# Clone or download the project
cd your-project-folder

# Option A: Just open the file
open index.html
# or double-click index.html in Finder/Explorer

# Option B: Use a local server (recommended for development)
npx serve .
# Then visit http://localhost:3000
```

That's it. No build step, no npm install, no configuration.

---

## Project Structure

### Current (Single File)

```
dan-notes-portfolio/
└── index.html          # Everything lives here (~25KB)
```

### Recommended (For Continued Development)

```
dan-notes-portfolio/
├── index.html              # Main HTML structure
├── css/
│   └── styles.css          # All styles (extracted from <style>)
├── js/
│   ├── notes-data.js       # Note content (the `notes` object)
│   └── app.js              # Application logic (showNote, search)
├── assets/
│   └── images/             # If you add screenshots, etc.
├── docs/
│   ├── EXECUTIVE_SUMMARY.md
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── UI_SPECS.md
│   └── HANDOFF.md
└── README.md               # Public-facing readme
```

### Migration Steps (Optional)

If you want to split into multiple files:

1. **Extract CSS:**
   ```html
   <!-- Replace <style>...</style> with: -->
   <link rel="stylesheet" href="css/styles.css">
   ```

2. **Extract JavaScript:**
   ```html
   <!-- Replace <script>...</script> with: -->
   <script src="js/notes-data.js"></script>
   <script src="js/app.js"></script>
   ```

3. **Order matters:** `notes-data.js` must load before `app.js`

---

## Development Phases

### Phase 1: Polish & Deploy (Week 1)
- [ ] Review and finalize all note content
- [ ] Test on multiple browsers (Chrome, Safari, Firefox)
- [ ] Deploy to Vercel/Netlify
- [ ] Set up custom domain (optional)
- [ ] Add basic analytics (optional)

### Phase 2: Content Expansion (Week 2)
- [ ] Add 3-5 more technical blog posts
- [ ] Add project screenshots/images
- [ ] Write more detailed project case studies
- [ ] Add resume/CV download option

### Phase 3: Enhancements (Week 3-4)
- [ ] Mobile responsive design
- [ ] Add URL hash routing (`#note-id`)
- [ ] Keyboard navigation (arrow keys to browse notes)
- [ ] Reading time estimates
- [ ] "Copy link to note" button

### Phase 4: Future Ideas (Backlog)
- [ ] Light mode toggle
- [ ] Note categories/folders
- [ ] Markdown file support (with build step)
- [ ] Blog RSS feed
- [ ] View count tracking
- [ ] Related notes suggestions

---

## First 3 Tasks to Tackle

### Task 1: Personalize Content

**Goal:** Replace placeholder content with your real information

**Files to edit:** `index.html` (the `notes` object in `<script>`)

**Steps:**
1. Open `index.html` in your editor
2. Find the `const notes = {` section (~line 540)
3. Update each note:
   - `title`: Your actual note titles
   - `date`: Real dates in format "Month DD, YYYY at HH:MM AM/PM"
   - `body`: Your actual content (HTML)
4. Update sidebar note items to match (search for `class="note-item"`)
5. Update contact links (email, GitHub, LinkedIn URLs)

**Acceptance criteria:**
- [ ] All placeholder text replaced
- [ ] Dates are accurate
- [ ] Contact links work
- [ ] No "Lorem ipsum" anywhere

**Time estimate:** 1-2 hours

---

### Task 2: Deploy to Production

**Goal:** Get the site live on the internet

**Recommended:** Vercel (easiest, free)

**Steps:**
1. Create a GitHub repository:
   ```bash
   git init
   git add index.html
   git commit -m "Initial commit: Apple Notes portfolio"
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. Deploy with Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy" (no configuration needed)

3. (Optional) Add custom domain:
   - In Vercel dashboard, go to Settings → Domains
   - Add your domain (e.g., dan.dev)
   - Update DNS as instructed

**Acceptance criteria:**
- [ ] Site is accessible at a public URL
- [ ] HTTPS is working
- [ ] Site loads in under 2 seconds

**Time estimate:** 30 minutes

---

### Task 3: Add a New Note

**Goal:** Practice the workflow for adding content

**Steps:**

1. **Add to the `notes` object:**
   ```javascript
   const notes = {
     // Add your new note
     'new-note-id': {
       title: 'My New Note',
       date: 'December 28, 2025 at 10:00 AM',
       body: `
         <p>First paragraph of your note.</p>
         <h2>A Section Heading</h2>
         <p>More content here...</p>
       `
     },
     // ... existing notes
   };
   ```

2. **Add to the sidebar:**
   ```html
   <div class="note-item" data-note="new-note-id" onclick="showNote('new-note-id', this)">
     <div class="note-item-title">My New Note</div>
     <div class="note-item-meta">
       <span>12/28/25</span>
       <span class="note-item-preview">First paragraph...</span>
     </div>
   </div>
   ```

3. **Place it in the correct month group** (or create a new month group if needed)

4. **Update the note count** in the sidebar header

**Acceptance criteria:**
- [ ] New note appears in sidebar
- [ ] Clicking it displays content
- [ ] Note count is accurate
- [ ] Search finds the new note

**Time estimate:** 15 minutes

---

## Common Tasks Reference

### Add a Project Card

```html
<div class="card">
  <h3>🚀 Project Name</h3>
  <p>Brief description of what the project does.</p>
  <div class="tags">
    <span class="tag">Tech1</span>
    <span class="tag">Tech2</span>
  </div>
</div>
```

### Add a Checklist

```html
<ul class="checklist">
  <li><span class="chk done"></span>Completed item</li>
  <li><span class="chk"></span>Incomplete item</li>
</ul>
```

### Add a Code Block

```html
<pre><code>const greeting = "Hello, world!";
console.log(greeting);</code></pre>
```

### Add a Blockquote

```html
<blockquote>This is an inspiring quote or important callout.</blockquote>
```

### Highlight Text

```html
<p>This is <span class="hl">highlighted</span> text.</p>
```

### Add a New Month Group

```html
<div class="month-group">
  <div class="month-label">January</div>
  <div class="month-divider"></div>
  <!-- Note items go here -->
</div>
```

---

## Troubleshooting

### "Note doesn't show when I click it"
- Check that `data-note` attribute matches the key in `notes` object
- Check that `onclick` function has the correct note ID
- Check browser console for JavaScript errors

### "Styles look broken"
- Make sure you didn't accidentally delete a closing `}` in CSS
- Check that all HTML tags are properly closed
- Try hard refresh (Cmd+Shift+R / Ctrl+Shift+R)

### "Search doesn't work"
- Make sure note titles in sidebar match what you're searching for
- Search is case-insensitive but only matches titles, not content

### "Site won't deploy"
- Check that `index.html` is in the root of your repository
- Make sure there are no syntax errors (validate HTML)

---

## Resources

- [Source Serif 4 on Google Fonts](https://fonts.google.com/specimen/Source+Serif+4)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Vercel Deployment Docs](https://vercel.com/docs)
- [CSS Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

---

## Contact

Questions about this handoff? The original prototype was built by Claude (Anthropic) in conversation with Dan. 

For technical questions about the implementation, just ask Claude in Claude Code!

---

*Good luck with your portfolio. You've got this! 🚀*
