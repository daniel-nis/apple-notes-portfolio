/**
 * Spotlight Chat - AI Assistant
 *
 * Features:
 * - Cmd+K to open/close
 * - Mock AI responses based on knowledge.json
 * - Typing animation
 * - Message history
 */

interface KnowledgeData {
  profile: {
    name: string;
    title: string;
    location: string;
    education: string;
    currentRole: string;
    interests: string[];
  };
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    specialties: string[];
  };
  experience: Array<{
    title: string;
    description: string;
    highlights: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
    tech: string[];
    impact: string;
  }>;
  goals: string[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
  responses: {
    [key: string]: string;
  };
}

declare global {
  interface Window {
    KNOWLEDGE_DATA: KnowledgeData;
  }
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

(function () {
  'use strict';

  // State
  let isOpen = false;
  let messages: Message[] = [];
  let knowledge: KnowledgeData | null = null;

  // DOM Elements
  let overlay: HTMLElement | null = null;
  let backdrop: HTMLElement | null = null;
  let input: HTMLInputElement | null = null;
  let messagesContainer: HTMLElement | null = null;
  let typingIndicator: HTMLElement | null = null;

  // ===========================================
  // INITIALIZATION
  // ===========================================

  function init(): void {
    knowledge = window.KNOWLEDGE_DATA || null;

    overlay = document.getElementById('spotlightOverlay');
    backdrop = document.getElementById('spotlightBackdrop');
    input = document.getElementById('spotlightInput') as HTMLInputElement;
    messagesContainer = document.getElementById('spotlightMessages');
    typingIndicator = document.getElementById('spotlightTyping');

    setupEventListeners();
  }

  // ===========================================
  // OPEN / CLOSE
  // ===========================================

  function openSpotlight(): void {
    if (!overlay || !input) return;

    isOpen = true;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus input after animation
    setTimeout(() => {
      input?.focus();
    }, 100);

    // Show greeting if no messages yet
    if (messages.length === 0 && knowledge) {
      addMessage('assistant', knowledge.responses.greeting);
    }
  }

  function closeSpotlight(): void {
    if (!overlay) return;

    isOpen = false;
    overlay.classList.remove('open');
    document.body.style.overflow = '';

    // Clear input
    if (input) {
      input.value = '';
    }
  }

  function toggleSpotlight(): void {
    if (isOpen) {
      closeSpotlight();
    } else {
      openSpotlight();
    }
  }

  // ===========================================
  // MESSAGES
  // ===========================================

  function addMessage(role: 'user' | 'assistant', content: string): void {
    messages.push({ role, content });
    renderMessages();
  }

  function renderMessages(): void {
    if (!messagesContainer) return;

    messagesContainer.innerHTML = messages
      .map(
        (msg) => `
        <div class="spotlight-message ${msg.role}">
          <div class="message-avatar">
            ${msg.role === 'user' ? '👤' : '🤖'}
          </div>
          <div class="message-content">${msg.content}</div>
        </div>
      `
      )
      .join('');

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // ===========================================
  // AI RESPONSE LOGIC
  // ===========================================

  function getAIResponse(query: string): string {
    if (!knowledge) {
      return "I'm sorry, I don't have any information loaded right now.";
    }

    const q = query.toLowerCase();

    // Pattern matching for responses
    if (/experience|work|job|career|employment/i.test(q)) {
      return knowledge.responses.experience;
    }

    if (/skill|tech|stack|language|framework/i.test(q)) {
      return knowledge.responses.skills;
    }

    if (/project|built|build|create|made/i.test(q)) {
      return knowledge.responses.projects;
    }

    if (/contact|email|reach|connect|message|linkedin|github/i.test(q)) {
      return knowledge.responses.contact;
    }

    if (/education|study|school|degree|university|ut austin|graduate/i.test(q)) {
      return knowledge.responses.education;
    }

    if (/goal|looking|opportunity|hire|hiring|job search/i.test(q)) {
      return knowledge.responses.goals;
    }

    if (/hello|hi|hey|greet/i.test(q)) {
      return knowledge.responses.greeting;
    }

    if (/navy|ai|chatbot|rag/i.test(q)) {
      const project = knowledge.projects.find((p) =>
        p.name.toLowerCase().includes('navy')
      );
      if (project) {
        return `${project.description} It uses ${project.tech.join(', ')}. ${project.impact}.`;
      }
    }

    if (/raft|distributed|consensus/i.test(q)) {
      const project = knowledge.projects.find((p) =>
        p.name.toLowerCase().includes('raft')
      );
      if (project) {
        return `${project.description} ${project.impact}.`;
      }
    }

    if (/hiring|portal|fleet/i.test(q)) {
      const project = knowledge.projects.find((p) =>
        p.name.toLowerCase().includes('fleet')
      );
      if (project) {
        return `${project.description} It uses ${project.tech.join(', ')}. ${project.impact}.`;
      }
    }

    if (/who|about|dan|yourself/i.test(q)) {
      const { profile } = knowledge;
      return `Dan is a ${profile.title} based in ${profile.location}. ${profile.currentRole}. He's currently pursuing his ${profile.education} and is passionate about ${profile.interests.slice(0, 2).join(' and ')}.`;
    }

    // Fallback
    return knowledge.responses.fallback;
  }

  function handleUserMessage(content: string): void {
    if (!content.trim()) return;

    // Add user message
    addMessage('user', content);

    // Clear input
    if (input) {
      input.value = '';
    }

    // Show typing indicator
    showTyping();

    // Simulate AI response delay
    setTimeout(() => {
      hideTyping();
      const response = getAIResponse(content);
      addMessage('assistant', response);
    }, 800 + Math.random() * 400);
  }

  function showTyping(): void {
    if (typingIndicator) {
      typingIndicator.classList.add('visible');
    }
  }

  function hideTyping(): void {
    if (typingIndicator) {
      typingIndicator.classList.remove('visible');
    }
  }

  // ===========================================
  // EVENT LISTENERS
  // ===========================================

  function setupEventListeners(): void {
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Cmd/Ctrl + K to toggle
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleSpotlight();
        return;
      }

      // Escape to close
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closeSpotlight();
        return;
      }
    });

    // Click backdrop to close
    backdrop?.addEventListener('click', closeSpotlight);

    // Handle input submit
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleUserMessage(input?.value || '');
      }
    });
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
