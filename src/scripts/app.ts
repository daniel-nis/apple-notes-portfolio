/**
 * Dan's Notes Portfolio - Client-Side Interactivity
 *
 * Features:
 * - Note switching (show/hide pre-rendered articles)
 * - Real-time search filtering
 * - Keyboard navigation (↑/↓, j/k, Cmd+K, Escape)
 * - Hash URL routing for shareable links
 * - Copy link functionality
 * - Smooth fade transitions
 */

interface NoteData {
  id: string;
  title: string;
  pinned: boolean;
  month: string;
  shortDate: string;
  fullDate: string;
  preview: string;
}

declare global {
  interface Window {
    NOTES_DATA: NoteData[];
  }
}

(function () {
  'use strict';

  // State
  let currentNoteId: string | null = null;
  let notesData: NoteData[] = [];
  let isResizing = false;

  // DOM Elements (cached after init)
  let notesWrap: HTMLElement | null = null;
  let searchInput: HTMLInputElement | null = null;
  let contentArea: HTMLElement | null = null;
  let sidebar: HTMLElement | null = null;
  let resizeHandle: HTMLElement | null = null;

  // ===========================================
  // INITIALIZATION
  // ===========================================

  function init(): void {
    // Get notes data from server-rendered script
    notesData = window.NOTES_DATA || [];

    // Cache DOM elements
    notesWrap = document.getElementById('notesWrap');
    searchInput = document.getElementById('searchInput') as HTMLInputElement;
    contentArea = document.getElementById('contentArea');
    sidebar = document.querySelector('.sidebar');
    resizeHandle = document.getElementById('sidebarResizeHandle');

    setupEventListeners();
    handleInitialRoute();
    restoreSidebarWidth();
  }

  function handleInitialRoute(): void {
    const hash = window.location.hash.slice(1);
    const note = notesData.find(n => n.id === hash);

    if (note) {
      showNote(note.id);
    } else {
      // Default to 'welcome' or first note
      const welcomeNote = notesData.find(n => n.id === 'welcome');
      const defaultId = welcomeNote ? 'welcome' : notesData[0]?.id;
      if (defaultId) {
        showNote(defaultId, true); // Skip transition on initial load
      }
    }
  }

  // ===========================================
  // NOTE SWITCHING
  // ===========================================

  function showNote(id: string, skipTransition = false): void {
    if (!contentArea) return;

    const targetArticle = contentArea.querySelector(`[data-note-id="${id}"]`) as HTMLElement;
    if (!targetArticle) return;

    // Update URL hash (without triggering hashchange if same)
    if (window.location.hash !== `#${id}`) {
      history.pushState(null, '', `#${id}`);
    }

    // Update sidebar active state
    updateSidebarActiveState(id);

    currentNoteId = id;

    // Get all articles
    const allArticles = contentArea.querySelectorAll('.note-article') as NodeListOf<HTMLElement>;

    if (skipTransition) {
      // No transition - just show/hide
      allArticles.forEach(article => {
        article.style.display = article.dataset.noteId === id ? '' : 'none';
      });
    } else {
      // Fade transition
      const currentVisible = contentArea.querySelector('.note-article:not([style*="display: none"])') as HTMLElement;

      if (currentVisible && currentVisible.dataset.noteId !== id) {
        const noteContent = currentVisible.querySelector('.note-content') as HTMLElement;
        if (noteContent) {
          noteContent.classList.add('fade-out');

          setTimeout(() => {
            allArticles.forEach(article => {
              article.style.display = article.dataset.noteId === id ? '' : 'none';
            });
            noteContent.classList.remove('fade-out');

            // Reset scroll position
            const content = document.querySelector('.content');
            if (content) content.scrollTop = 0;
          }, 150);
        }
      } else {
        // No current visible or same note
        allArticles.forEach(article => {
          article.style.display = article.dataset.noteId === id ? '' : 'none';
        });
      }
    }
  }

  function updateSidebarActiveState(activeId: string): void {
    // Remove active from all
    document.querySelectorAll('.note-item').forEach(item => {
      item.classList.remove('active');
    });

    // Add active to current
    const activeItem = document.querySelector(`[data-note-id="${activeId}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
      // Scroll into view if needed
      activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // ===========================================
  // SEARCH
  // ===========================================

  function handleSearch(query: string): void {
    const q = query.toLowerCase().trim();

    // Filter sidebar items
    const noteItems = document.querySelectorAll('.note-item') as NodeListOf<HTMLElement>;
    const monthGroups = document.querySelectorAll('.month-group') as NodeListOf<HTMLElement>;

    let visibleCount = 0;

    noteItems.forEach(item => {
      const noteId = item.dataset.noteId;
      const note = notesData.find(n => n.id === noteId);

      if (!note) return;

      const matches = !q ||
        note.title.toLowerCase().includes(q) ||
        note.preview.toLowerCase().includes(q);

      item.style.display = matches ? '' : 'none';
      if (matches) visibleCount++;
    });

    // Hide empty month groups
    monthGroups.forEach(group => {
      const visibleItems = group.querySelectorAll('.note-item:not([style*="display: none"])');
      group.style.display = visibleItems.length > 0 ? '' : 'none';
    });

    // Show empty state if no results
    showEmptyState(visibleCount === 0 && q.length > 0);
  }

  function showEmptyState(show: boolean): void {
    let emptyState = document.querySelector('.empty-state') as HTMLElement;

    if (show && !emptyState && notesWrap) {
      // Create empty state
      emptyState = document.createElement('div');
      emptyState.className = 'empty-state';
      emptyState.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <p>No notes found</p>
      `;
      notesWrap.appendChild(emptyState);
    } else if (!show && emptyState) {
      emptyState.remove();
    }
  }

  // ===========================================
  // KEYBOARD NAVIGATION
  // ===========================================

  function handleKeyboardNav(e: KeyboardEvent): void {
    // Cmd/Ctrl + K is now handled by spotlight.ts for AI chat
    // Keeping search accessible via clicking the search box

    // Escape to clear search and blur
    if (e.key === 'Escape' && searchInput) {
      if (document.activeElement === searchInput) {
        searchInput.blur();
        searchInput.value = '';
        handleSearch('');
      }
      return;
    }

    // Arrow keys only when not in search
    if (document.activeElement === searchInput) {
      return;
    }

    const visibleItems = Array.from(
      document.querySelectorAll('.note-item:not([style*="display: none"])')
    ) as HTMLElement[];

    if (visibleItems.length === 0) return;

    const currentIndex = visibleItems.findIndex(
      item => item.dataset.noteId === currentNoteId
    );

    if (e.key === 'ArrowDown' || e.key === 'j') {
      e.preventDefault();
      const nextIndex = Math.min(currentIndex + 1, visibleItems.length - 1);
      const nextId = visibleItems[nextIndex].dataset.noteId;
      if (nextId) showNote(nextId);
    } else if (e.key === 'ArrowUp' || e.key === 'k') {
      e.preventDefault();
      const prevIndex = Math.max(currentIndex - 1, 0);
      const prevId = visibleItems[prevIndex].dataset.noteId;
      if (prevId) showNote(prevId);
    }
  }

  // ===========================================
  // SIDEBAR RESIZE
  // ===========================================

  function restoreSidebarWidth(): void {
    const savedWidth = localStorage.getItem('sidebarWidth');
    if (savedWidth && sidebar) {
      const width = parseInt(savedWidth, 10);
      if (width >= 180 && width <= 400) {
        document.documentElement.style.setProperty('--sidebar-width', `${width}px`);
      }
    }
  }

  function startResize(e: MouseEvent): void {
    e.preventDefault();
    isResizing = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }

  function handleResize(e: MouseEvent): void {
    if (!isResizing || !sidebar) return;

    const newWidth = Math.min(400, Math.max(180, e.clientX));
    document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
  }

  function stopResize(): void {
    if (!isResizing) return;

    isResizing = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';

    // Save to localStorage
    const currentWidth = getComputedStyle(document.documentElement)
      .getPropertyValue('--sidebar-width')
      .trim();
    if (currentWidth) {
      localStorage.setItem('sidebarWidth', parseInt(currentWidth, 10).toString());
    }
  }

  // ===========================================
  // COPY LINK
  // ===========================================

  function handleCopyLink(): void {
    const url = window.location.href;

    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById('copyLinkBtn');
      if (!btn) return;

      const span = btn.querySelector('span');
      const originalText = span?.textContent || 'Copy link';

      btn.classList.add('copied');
      if (span) span.textContent = 'Copied!';

      setTimeout(() => {
        btn.classList.remove('copied');
        if (span) span.textContent = originalText;
      }, 2000);
    });
  }

  // ===========================================
  // EVENT LISTENERS
  // ===========================================

  function setupEventListeners(): void {
    // Search input
    searchInput?.addEventListener('input', (e) => {
      handleSearch((e.target as HTMLInputElement).value);
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNav);

    // Hash change (browser back/forward)
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1);
      if (hash && hash !== currentNoteId) {
        showNote(hash);
      }
    });

    // Note item clicks (event delegation)
    notesWrap?.addEventListener('click', (e) => {
      const noteItem = (e.target as HTMLElement).closest('.note-item');
      if (noteItem instanceof HTMLElement && noteItem.dataset.noteId) {
        showNote(noteItem.dataset.noteId);
      }
    });

    // Copy link button (event delegation for dynamic content)
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.closest('#copyLinkBtn') || target.closest('.copy-link-btn')) {
        handleCopyLink();
      }
    });

    // Sidebar resize
    resizeHandle?.addEventListener('mousedown', startResize);
    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', stopResize);
  }

  // ===========================================
  // START
  // ===========================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
