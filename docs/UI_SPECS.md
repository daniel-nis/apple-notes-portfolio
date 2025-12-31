# UI Specifications

## Overview

The application consists of a single screen with two primary regions: **Sidebar** and **Content Area**. This document details every visual element, interaction, and state.

---

## Layout Structure

```
┌────────────────────────────────────────────────────────────────────┐
│ ┌──────────────┐ ┌───────────────────────────────────────────────┐ │
│ │              │ │                                               │ │
│ │   SIDEBAR    │ │              CONTENT AREA                     │ │
│ │   (260px)    │ │              (flex: 1)                        │ │
│ │              │ │                                               │ │
│ │              │ │                                               │ │
│ └──────────────┘ └───────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

**Total viewport:** 100vw × 100vh (no scroll on body)

---

## Screen 1: Main View (Only Screen)

### 1.1 Sidebar

**Dimensions:** 260px wide, 100vh tall  
**Background:** #1E1E1E  
**Border:** 1px solid #3A3A3A (right edge)

#### 1.1.1 Sidebar Header

```
┌─────────────────────────────────┐
│ [□□]  Notes                     │
│ [□□]  8 notes                   │
└─────────────────────────────────┘
```

| Element | Spec |
|---------|------|
| Container | padding: 12px 16px |
| Grid icon | 28×28px button, yellow (#FFD60A) icon |
| Title | 15px, weight 600, white |
| Count | 12px, #999999 |

#### 1.1.2 Search Box

```
┌─────────────────────────────────┐
│ 🔍 Search                       │
└─────────────────────────────────┘
```

| Element | Spec |
|---------|------|
| Container | margin: 0 12px 12px, background: rgba(255,255,255,0.08), border-radius: 8px, padding: 8px 12px |
| Icon | 14×14px, #999999 |
| Input | 14px, white text, transparent background |
| Placeholder | "Search", #999999 |

#### 1.1.3 Month Group

```
┌─────────────────────────────────┐
│ December                        │
│ ─────────────────────────────   │
│ ┌─────────────────────────────┐ │
│ │ Welcome                     │ │
│ │ 12/27/25  Hi! I'm Dan...    │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │ This Website                │ │
│ │ 12/27/25  Building my...    │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

| Element | Spec |
|---------|------|
| Month label | 14px, weight 600, white, padding: 16px 16px 8px |
| Divider | 1px solid #3A3A3A, margin: 0 16px 8px |

#### 1.1.4 Note Item

| State | Background | Text Color |
|-------|------------|------------|
| Default | transparent | white / #999 |
| Hover | #2A2A2A | white / #999 |
| Active/Selected | #8B7B4D | white / rgba(255,255,255,0.8) |

| Element | Spec |
|---------|------|
| Container | padding: 10px 16px, border-radius: 10px, margin: 2px 8px |
| Title | 14px, weight 600, white |
| Date | 12px, #999999 |
| Preview | 12px, #999999, ellipsis overflow |

---

### 1.2 Content Area

**Dimensions:** Fills remaining width, 100vh tall  
**Background:** #1E1E1E  
**Scrolling:** Independent vertical scroll

#### 1.2.1 Content Container

| Element | Spec |
|---------|------|
| Max width | 800px |
| Padding | 24px 40px 80px |
| Margin | 0 auto (centered) |

#### 1.2.2 Date Header

```
                          December 27, 2025 at 3:42 PM
```

| Element | Spec |
|---------|------|
| Font size | 13px |
| Color | #999999 |
| Alignment | text-align: right |
| Margin | bottom: 16px |

#### 1.2.3 Note Title

```
Welcome
```

| Element | Spec |
|---------|------|
| Font | Source Serif 4, Georgia fallback |
| Size | 34px |
| Weight | 700 |
| Color | white |
| Line height | 1.2 |
| Margin | bottom: 20px |

#### 1.2.4 Body Text

| Element | Spec |
|---------|------|
| Font | Source Serif 4, Georgia fallback |
| Size | 17px |
| Color | white |
| Line height | 1.7 |
| Paragraph margin | bottom: 20px |

---

## Component Specifications

### Heading 2 (h2)

```
## What you'll find here
```

| Property | Value |
|----------|-------|
| Font | -apple-system, sans-serif |
| Size | 22px |
| Weight | 600 |
| Margin | 32px 0 16px |

### Heading 3 (h3)

| Property | Value |
|----------|-------|
| Font | -apple-system, sans-serif |
| Size | 18px |
| Weight | 600 |
| Margin | 24px 0 12px |

### Links

| State | Style |
|-------|-------|
| Default | color: #FFD60A, no underline |
| Hover | text-decoration: underline |

### Bullet List

| Property | Value |
|----------|-------|
| Margin | 0 0 20px 24px |
| Item spacing | margin-bottom: 8px |
| Line height | 1.6 |

### Checklist

```
◉ Completed item
○ Incomplete item
```

| Element | Spec |
|---------|------|
| List style | none |
| Gap | 12px between checkbox and text |
| Checkbox size | 20×20px |
| Checkbox border | 2px solid #666 |
| Checked fill | #FFD60A |
| Checkmark | White, rotated border trick |

### Code (Inline)

| Property | Value |
|----------|-------|
| Font | SF Mono, Menlo, monospace |
| Size | 15px |
| Background | rgba(255,255,255,0.1) |
| Padding | 3px 8px |
| Border radius | 5px |

### Code Block

| Property | Value |
|----------|-------|
| Font | SF Mono, Menlo, monospace |
| Size | 14px |
| Line height | 1.6 |
| Background | rgba(255,255,255,0.05) |
| Padding | 16px 20px |
| Border radius | 10px |
| Overflow | horizontal scroll |

### Blockquote

| Property | Value |
|----------|-------|
| Border left | 3px solid #FFD60A |
| Padding left | 20px |
| Font style | italic |
| Color | #999999 |
| Margin | 20px 0 |

### Highlight (`.hl`)

| Property | Value |
|----------|-------|
| Background | #FFD60A |
| Color | #1E1E1E |
| Padding | 2px 6px |
| Border radius | 4px |

### Gray Text (`.gray`)

| Property | Value |
|----------|-------|
| Color | #999999 |
| Font style | italic |

### Project Card

```
┌─────────────────────────────────────────┐
│ 🤖 Navy AI Assistant                    │
│ An intelligent chatbot that helps...    │
│ [RAG] [Vector Search] [C#] [Azure]      │
└─────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Background | rgba(255,255,255,0.05) |
| Border | 1px solid rgba(255,255,255,0.1) |
| Border radius | 12px |
| Padding | 20px 24px |
| Margin | 20px 0 |
| Title | 17px, weight 600 |
| Description | 15px, #999999 |

### Tech Tag

| Property | Value |
|----------|-------|
| Font | -apple-system, 12px, weight 500 |
| Background | rgba(255,214,10,0.2) |
| Color | #FFD60A |
| Padding | 5px 12px |
| Border radius | 6px |
| Gap between tags | 8px |

### Contact Button

| State | Background | Border | Text |
|-------|------------|--------|------|
| Default | rgba(255,255,255,0.08) | rgba(255,255,255,0.15) | white |
| Hover | rgba(255,214,10,0.15) | #FFD60A | #FFD60A |

| Property | Value |
|----------|-------|
| Padding | 12px 18px |
| Border radius | 10px |
| Icon size | 18×18px |
| Gap | 8px |

---

## Interactions

### Click Note Item

1. User clicks note item in sidebar
2. Remove `.active` class from all `.note-item` elements
3. Add `.active` class to clicked element
4. Retrieve note data from `notes` object
5. Build HTML: date → title → body
6. Set `innerHTML` of `#noteContent`
7. Scroll content area to top

### Search Input

1. User types in search box
2. On each keystroke, get input value
3. Convert to lowercase
4. For each `.note-item`:
   - Get title text, convert to lowercase
   - If title includes query → show (display: '')
   - Else → hide (display: 'none')
5. Month headers remain visible (could hide empty months in future)

### Contact Button Click

1. User clicks contact button
2. Email → opens mailto: link
3. GitHub/LinkedIn → opens URL in new tab

---

## Responsive Breakpoints

### Desktop (>768px)
- Sidebar: 260px
- Content padding: 24px 40px

### Tablet (768px)
- Sidebar: 220px
- Content padding: 20px 24px
- Title: 28px

### Mobile (<768px)
- **Not implemented in v1**
- Future: Collapsible sidebar, hamburger menu

---

## Color Reference

| Name | Hex | Usage |
|------|-----|-------|
| Background | #1E1E1E | Sidebar, content area |
| Sidebar hover | #2A2A2A | Note item hover |
| Sidebar selected | #8B7B4D | Active note item |
| Divider | #3A3A3A | Sidebar borders, month dividers |
| Text primary | #FFFFFF | Titles, body text |
| Text secondary | #999999 | Dates, previews, meta |
| Yellow accent | #FFD60A | Icons, links, highlights, tags |
| Yellow pale | rgba(255,214,10,0.2) | Tag backgrounds |

---

## Typography Reference

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Sidebar title | System | 15px | 600 |
| Sidebar count | System | 12px | 400 |
| Month label | System | 14px | 600 |
| Note item title | System | 14px | 600 |
| Note item meta | System | 12px | 400 |
| Content date | System | 13px | 400 |
| Content title | Source Serif 4 | 34px | 700 |
| Body text | Source Serif 4 | 17px | 400 |
| h2 | System | 22px | 600 |
| h3 | System | 18px | 600 |
| Code | SF Mono | 14-15px | 400 |
