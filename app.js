// ==========================================================================
// TNPSC Group 4 — Learning Books & Interactive Quiz Application Engine
// Zero-build, offline-ready state persistence via localStorage
// ==========================================================================

(function () {
  const STORAGE_KEY = 'tnpsc_g4_state_v1';
  const ACTIVE_QUIZ_KEY = 'tnpsc_g4_active_quiz_v1';
  const BOOKS = window.TNPSC_BOOKS || [];
  const QUIZZES = window.TNPSC_QUIZZES || {};

  function saveActiveQuiz() {
    try {
      if (!quizSession) {
        localStorage.removeItem(ACTIVE_QUIZ_KEY);
      } else {
        localStorage.setItem(ACTIVE_QUIZ_KEY, JSON.stringify(quizSession));
      }
    } catch {
      // ignore storage errors
    }
  }

  function loadActiveQuiz() {
    try {
      const raw = localStorage.getItem(ACTIVE_QUIZ_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  }

  // ---- Persistent State ----
  const defaultState = {
    theme: 'light',
    lang: 'en',          // 'en' | 'ta'
    lastView: 'home',    // restored on refresh
    readPdfs: {},        // { fileId: true }
    bookmarks: {},       // { questionId: true }
    wrongBank: {},       // { questionId: true }
    bestScores: {},      // { quizId: { score, total, pct } }
    history: []          // [{ quizId, title, score, total, pct, timeSec, date }]
  };

  function tr(key, ...args) {
    const dict = (window.TNPSC_I18N && window.TNPSC_I18N[state.lang]) || (window.TNPSC_I18N && window.TNPSC_I18N.en) || {};
    const val = dict[key];
    if (typeof val === 'function') return val(...args);
    return val !== undefined ? val : key;
  }

  function applyLanguage(lang) {
    state.lang = lang === 'ta' ? 'ta' : 'en';
    document.documentElement.setAttribute('lang', state.lang);
    $$('[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));

    const setText = (sel, key) => {
      const el = $(sel);
      if (el) el.textContent = tr(key);
    };
    const setHtml = (sel, key) => {
      const el = $(sel);
      if (el) el.innerHTML = tr(key);
    };

    setText('.brand-text strong', 'brandTitle');
    setText('.brand-text span', 'brandSub');
    setText('.desktop-nav [data-nav="home"]', 'navHome');
    setText('.desktop-nav [data-nav="learn"]', 'navLearn');
    setText('.desktop-nav [data-nav="quiz"]', 'navQuiz');
    setText('.desktop-nav [data-nav="progress"]', 'navProgress');
    setText('.mobile-bottom-nav [data-nav="home"] span:last-child', 'mobHome');
    setText('.mobile-bottom-nav [data-nav="learn"] span:last-child', 'mobLearn');
    setText('.mobile-bottom-nav [data-nav="quiz"] span:last-child', 'mobQuiz');
    setText('.mobile-bottom-nav [data-nav="progress"] span:last-child', 'mobProgress');

    setText('.hero-badge', 'heroBadge');
    setText('.hero h1', 'heroTitle');
    setText('.hero p', 'heroDesc');
    setText('.hero-actions [data-nav="learn"]', 'heroBtnLearn');
    setText('.hero-actions [data-nav="quiz"]', 'heroBtnQuiz');
    setText('#view-home .hero-stat:nth-child(1) .lbl', 'statSubjects');
    setText('#view-home .hero-stat:nth-child(2) .lbl', 'statPdfs');
    setText('#view-home .hero-stat:nth-child(3) .lbl', 'statMcqs');
    setText('#view-home .hero-stat:nth-child(4) .lbl', 'statProgress');
    setHtml('.notice-banner > div', 'noticeHtml');
    setText('#view-home .section-head h2', 'homeSecTitle');
    setText('#view-home .section-head p', 'homeSecSub');
    setText('#launchMockBtn', 'mockBtn');

    setText('#view-learn .section-head h2', 'learnSecTitle');
    setText('#view-learn .section-head p', 'learnSecSub');
    setText('#expandAllBooks', 'unfoldAll');
    setText('#collapseAllBooks', 'foldAll');
    const searchEl = $('#bookSearch');
    if (searchEl) searchEl.placeholder = tr('searchPlaceholder');
    const stdAll = $('#stdFilter option[value="all"]');
    if (stdAll) stdAll.textContent = tr('allClasses');

    setText('#quizHub .section-head h2', 'quizSecTitle');
    setText('#quizHub .section-head p', 'quizSecSub');
    setText('#lblModeLearn', 'modeLearn');
    setText('#lblModeExam', 'modeExam');
    setText('#lblShuffle', 'shuffleLabel');
    setText('#lblQuizLang', 'quizLangLabel');
    setText('#startMockQuizBtn', 'startMockBtn');
    setText('#exitQuizBtn', 'backQuizzes');
    setText('#prevQBtn', 'prevBtn');
    setText('#nextQBtn', 'nextBtn');
    setText('#finishQuizBtn', 'finishBtn');
    setText('#qExplanation strong', 'explanationTitle');
    setText('.q-palette-title', 'paletteTitle');
    setText('#retakeQuizBtn', 'retakeBtn');
    setText('#backToHubBtn', 'allQuizzesBtn');
    setText('#quizResults .section-head h2', 'reviewTitle');
    setText('#quizResults .section-head p', 'reviewSub');

    setText('#view-progress .section-head h2', 'progTitle');
    setText('#view-progress .section-head p', 'progSub');
    setText('#resetProgressBtn', 'resetBtn');
    setText('#view-progress .stat-tile:nth-child(1) .lbl', 'stRead');
    setText('#view-progress .stat-tile:nth-child(2) .lbl', 'stQuizzes');
    setText('#view-progress .stat-tile:nth-child(3) .lbl', 'stAvg');
    setText('#view-progress .stat-tile:nth-child(4) .lbl', 'stBm');
    setText('#view-progress .section-head:nth-of-type(2) h2', 'recentTitle');
    setText('#view-progress .section-head:nth-of-type(2) p', 'recentSub');
    setText('#view-progress thead th:nth-child(1)', 'thTopic');
    setText('#view-progress thead th:nth-child(2)', 'thScore');
    setText('#view-progress thead th:nth-child(3)', 'thAcc');
    setText('#view-progress thead th:nth-child(4)', 'thTime');
    setText('#view-progress thead th:nth-child(5)', 'thDate');

    setText('#unfoldCoverBtn', 'unfoldCoverBtn');
    setText('#leafQuizJumpBtn', 'chapterQuizLeaf');
    setHtml('.pdf-fallback-tip', 'fallbackTip');

    if (state.lang === 'ta') openQuizBookIds.add('tamilmedium');
    saveState();

    // Re-render current active view cleanly
    if (currentView === 'home') renderHome();
    if (currentView === 'learn') renderLearn();
    if (currentView === 'quiz') {
      if (quizSession) renderCurrentQuestion();
      else renderQuizHub();
    }
    if (currentView === 'progress') renderProgress();
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  let state = loadState();

  // ---- UI State ----
  let currentView = 'home';
  let activeSubjectFilter = 'all';
  let activeSearch = '';
  let activeStdFilter = 'all';
  let openBookIds = new Set(['geography']); // unfold first book by default
  let openChapterIds = new Set(['geo-units']);
  let openQuizBookIds = new Set(['tamilmedium', 'expected', 'geography', 'polity']);
  let currentModalFileId = null;

  // ---- Quiz Session State ----
  let quizSession = null;
  let timerInterval = null;

  // ---- Helpers ----
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2300);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getAllQuestions() {
    const all = [];
    Object.values(QUIZZES).forEach((qz) => {
      qz.questions.forEach((q) => {
        all.push({ ...q, quizId: qz.id, quizTitle: qz.title });
      });
    });
    return all;
  }

  function getTotalPdfCount(book) {
    if (book) {
      return book.chapters.reduce((sum, ch) => sum + ch.items.length, 0);
    }
    return BOOKS.reduce((sum, b) => sum + getTotalPdfCount(b), 0);
  }

  function getReadPdfCount(book) {
    if (book) {
      return book.chapters.reduce(
        (sum, ch) => sum + ch.items.filter((i) => state.readPdfs[i.id]).length,
        0
      );
    }
    return BOOKS.reduce((sum, b) => sum + getReadPdfCount(b), 0);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---- Theme ----
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = $('#themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme(state.theme);
  });

  $$('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
      showToast(btn.dataset.lang === 'ta' ? 'மொழி: தமிழ் மாற்றப்பட்டது ✓' : 'Language switched to English ✓');
    });
  });

  // ---- Navigation ----
  function navigate(viewName, skipHash) {
    const valid = ['home', 'learn', 'quiz', 'progress'];
    if (!valid.includes(viewName)) viewName = 'home';
    currentView = viewName;
    state.lastView = viewName;
    saveState();
    if (!skipHash) {
      try { history.replaceState(null, '', `#${viewName}`); } catch {}
    }

    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'home') renderHome();
    if (viewName === 'learn') renderLearn();
    if (viewName === 'quiz') {
      if (quizSession) {
        $('#quizHub').style.display = 'none';
        $('#quizResults').style.display = 'none';
        $('#quizPlayer').style.display = 'block';
        $('#quizActiveTitle').textContent = quizSession.title;
        renderCurrentQuestion();
      } else {
        showQuizHub();
        renderQuizHub();
      }
    }
    if (viewName === 'progress') renderProgress();
  }

  $$('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    });
  });

  // ---- Home View ----
  function renderHome() {
    const totalPdfs = getTotalPdfCount();
    const readPdfs = getReadPdfCount();
    const pct = totalPdfs ? Math.round((readPdfs / totalPdfs) * 100) : 0;

    $('#heroTotalSubjects').textContent = BOOKS.length;
    $('#heroTotalPdfs').textContent = totalPdfs;
    $('#heroTotalMcqs').textContent = getAllQuestions().length;
    $('#heroOverallProgress').textContent = `${pct}%`;

    const grid = $('#homeSubjectsGrid');
    grid.innerHTML = BOOKS.map((book) => {
      const total = getTotalPdfCount(book);
      const read = getReadPdfCount(book);
      const bookPct = total ? Math.round((read / total) * 100) : 0;
      const qz = QUIZZES[book.id];
      const best = state.bestScores[book.id];

      return `
        <article class="subject-card" style="--card-accent: ${book.color};">
          <div class="subject-top">
            <div class="subject-icon">${book.icon}</div>
            <span class="pill">${total} PDFs • ${qz ? qz.questions.length : 0} MCQs</span>
          </div>
          <h3>${book.title}</h3>
          <div class="tamil-sub">${book.tamilTitle}</div>
          <p>${book.description}</p>
          <div class="progress-row">
            <div class="progress-meta">
              <span>${tr('readProgress', read, total, bookPct)}</span>
              <span>${best ? tr('bestQuiz', best.score, best.total) : tr('notTaken')}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${bookPct}%;"></div>
            </div>
          </div>
          <div class="subject-actions">
            <button class="btn btn-soft btn-sm" data-open-book="${book.id}">${tr('readBookBtn')}</button>
            <button class="btn btn-primary btn-sm" data-start-quiz="${book.id}">📝 ${qz ? qz.questions.length : 0} MCQs</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-book]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.openBook;
        activeSubjectFilter = id;
        openBookIds.add(id);
        const book = BOOKS.find((b) => b.id === id);
        if (book && book.chapters[0]) openChapterIds.add(book.chapters[0].id);
        navigate('learn');
      });
    });

    grid.querySelectorAll('[data-start-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuizBookIds.add(btn.dataset.startQuiz);
        navigate('quiz');
        showQuizHub();
        renderQuizHub();
      });
    });
  }

  $('#launchMockBtn').addEventListener('click', () => {
    navigate('quiz');
    startMixedMock();
  });

  // ---- Learning Library (Foldable Books) ----
  function renderLearnChips() {
    const chips = $('#learnSubjectChips');
    const allChip = `<button class="chip ${activeSubjectFilter === 'all' ? 'active' : ''}" data-sub="all">📚 All Subjects (${getTotalPdfCount()})</button>`;
    const rest = BOOKS.map((b) => `
      <button class="chip ${activeSubjectFilter === b.id ? 'active' : ''}" data-sub="${b.id}">
        ${b.icon} ${b.title} (${getTotalPdfCount(b)})
      </button>
    `).join('');
    chips.innerHTML = allChip + rest;

    chips.querySelectorAll('.chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        activeSubjectFilter = ch.dataset.sub;
        if (activeSubjectFilter !== 'all') {
          openBookIds.add(activeSubjectFilter);
        }
        renderLearn();
      });
    });
  }

  function renderLearn() {
    renderLearnChips();
    const shelf = $('#booksShelf');
    const q = activeSearch.trim().toLowerCase();

    const filteredBooks = BOOKS.filter((b) => activeSubjectFilter === 'all' || b.id === activeSubjectFilter);

    const htmlParts = [];
    filteredBooks.forEach((book) => {
      const matchedChapters = book.chapters.map((ch) => {
        const items = ch.items.filter((item) => {
          const stdMatch = activeStdFilter === 'all' || item.std === activeStdFilter || ch.std.includes(activeStdFilter);
          const textMatch = !q ||
            item.title.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q) ||
            book.title.toLowerCase().includes(q) ||
            book.tamilTitle.toLowerCase().includes(q);
          return stdMatch && textMatch;
        });
        return { ...ch, items };
      }).filter((ch) => ch.items.length > 0);

      if (matchedChapters.length === 0) return;

      const total = getTotalPdfCount(book);
      const read = getReadPdfCount(book);
      const isOpen = openBookIds.has(book.id) || q.length > 0 || activeStdFilter !== 'all';

      const chaptersHtml = matchedChapters.map((ch) => {
        const chOpen = openChapterIds.has(ch.id) || q.length > 0 || activeStdFilter !== 'all';
        const itemsHtml = ch.items.map((item) => {
          const isRead = !!state.readPdfs[item.id];
          const driveViewUrl = `https://drive.google.com/file/d/${item.id}/view`;
          const isImg = item.type === 'img';

          return `
            <div class="pdf-item ${isRead ? 'read' : ''}">
              <div class="pdf-item-head">
                <div class="pdf-badge ${isImg ? 'img' : ''}">${isImg ? 'IMG' : 'PDF'}</div>
                <div class="pdf-title">${item.title}</div>
              </div>
              <div class="pdf-actions">
                <button class="btn btn-primary btn-sm" data-preview-mode="drive" data-preview="${item.id}" data-title="${item.title.replace(/"/g, '&quot;')}" data-sub="${book.title} • ${ch.title.replace(/"/g, '&quot;')}" data-url="${driveViewUrl}" data-book-id="${book.id}" data-chapter-id="${ch.id}">
                  ${tr('readPdfBtn')}
                </button>
                <button class="btn btn-soft btn-sm" data-preview-mode="flip" data-preview="${item.id}" data-title="${item.title.replace(/"/g, '&quot;')}" data-sub="${book.title} • ${ch.title.replace(/"/g, '&quot;')}" data-url="${driveViewUrl}" data-book-id="${book.id}" data-chapter-id="${ch.id}">
                  ${tr('flipBookBtn')}
                </button>
                <a class="btn btn-outline btn-sm" href="${driveViewUrl}" target="_blank" rel="noopener noreferrer">${tr('openDriveBtn')}</a>
                <button class="mark-read-btn ${isRead ? 'active' : ''}" data-toggle-read="${item.id}" title="${isRead ? 'Completed' : 'Mark as read'}">
                  ${isRead ? '✓' : '○'}
                </button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="chapter-group ${chOpen ? 'open' : ''}">
            <div class="chapter-toggle" data-toggle-chapter="${ch.id}" role="button" tabindex="0">
              <span class="chapter-toggle-left">
                <span class="chapter-arrow">▶</span>
                <span>${ch.title}</span>
              </span>
              <span style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="pill">${ch.items.length} file${ch.items.length > 1 ? 's' : ''}</span>
                <button class="btn btn-soft btn-sm" style="padding:5px 10px; font-size:0.76rem;" data-chapter-quiz-book="${book.id}" data-chapter-quiz-id="${ch.id}" title="${tr('chapterQuizBtn')}">${tr('chapterQuizBtn')}</button>
              </span>
            </div>
            <div class="chapter-list">${itemsHtml}</div>
          </div>
        `;
      }).join('');

      htmlParts.push(`
        <article class="foldable-book ${isOpen ? 'open' : ''}" style="--book-color: ${book.color};">
          <button class="book-cover-btn" data-toggle-book="${book.id}" aria-expanded="${isOpen}">
            <div class="book-3d">
              <div class="book-3d-emoji">${book.icon}</div>
              <div class="book-3d-tag">${book.tag}</div>
            </div>
            <div class="book-meta">
              <div class="book-meta-top">
                <h3>${book.title}</h3>
                <span class="pill">${book.tamilTitle}</span>
                <span class="pill">${read}/${total} Read</span>
              </div>
              <p>${book.description}</p>
            </div>
            <div class="book-chevron">▼</div>
          </button>
          <div class="book-pages">
            <div class="book-pages-inner">
              <div class="book-body">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                  <a class="btn btn-outline btn-sm" href="https://drive.google.com/drive/folders/${book.folderId}" target="_blank" rel="noopener noreferrer">
                    📁 Open Full Google Drive Folder ↗
                  </a>
                  <button class="btn btn-soft btn-sm" data-book-quiz="${book.id}">
                    📝 Open ${book.title} Quiz Book →
                  </button>
                </div>
                ${chaptersHtml}
              </div>
            </div>
          </div>
        </article>
      `);
    });

    if (htmlParts.length === 0) {
      shelf.innerHTML = `<div class="empty-state"><h3>No matching PDFs found</h3><p>Try clearing your search or changing the class filter.</p></div>`;
      return;
    }

    shelf.innerHTML = htmlParts.join('');

    // Events
    shelf.querySelectorAll('[data-toggle-book]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleBook;
        if (openBookIds.has(id)) openBookIds.delete(id);
        else openBookIds.add(id);
        renderLearn();
      });
    });

    shelf.querySelectorAll('[data-toggle-chapter]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.target.closest('[data-chapter-quiz-id]')) return;
        const id = btn.dataset.toggleChapter;
        if (openChapterIds.has(id)) openChapterIds.delete(id);
        else openChapterIds.add(id);
        btn.closest('.chapter-group').classList.toggle('open');
      });
    });

    shelf.querySelectorAll('[data-chapter-quiz-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigate('quiz');
        startChapterQuiz(btn.dataset.chapterQuizBook, btn.dataset.chapterQuizId);
      });
    });

    shelf.querySelectorAll('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPdfModal(btn.dataset.preview, btn.dataset.title, btn.dataset.sub, btn.dataset.url, btn.dataset.bookId, btn.dataset.chapterId, btn.dataset.previewMode || 'drive');
      });
    });

    shelf.querySelectorAll('[data-toggle-read]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleRead;
        if (state.readPdfs[id]) delete state.readPdfs[id];
        else state.readPdfs[id] = true;
        saveState();
        showToast(state.readPdfs[id] ? 'Marked as read ✓' : 'Removed from completed');
        renderLearn();
      });
    });

    shelf.querySelectorAll('[data-book-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuizBookIds.add(btn.dataset.bookQuiz);
        navigate('quiz');
        showQuizHub();
        renderQuizHub();
      });
    });
  }

  $('#bookSearch').addEventListener('input', (e) => {
    activeSearch = e.target.value;
    renderLearn();
  });

  $('#stdFilter').addEventListener('change', (e) => {
    activeStdFilter = e.target.value;
    renderLearn();
  });

  $('#expandAllBooks').addEventListener('click', () => {
    BOOKS.forEach((b) => {
      openBookIds.add(b.id);
      b.chapters.forEach((c) => openChapterIds.add(c.id));
    });
    renderLearn();
  });

  $('#collapseAllBooks').addEventListener('click', () => {
    openBookIds.clear();
    openChapterIds.clear();
    renderLearn();
  });

  // ---- TRUE 3D PAGE-TURNING FLIP BOOK + PDF.js + DRIVE PDF READER ----
  let currentReaderBookId = null;
  let currentReaderChapterId = null;
  let flipPages = [];       // array of HTML strings OR canvas dataURL objects { type: 'img', src }
  let flipSpreadIdx = 0;    // left page index (even: 0, 2, 4, ...)
  let isFlipping = false;
  let activeReaderMode = 'flip'; // 'flip' | 'drive'

  function isMobileFlip() {
    return window.innerWidth <= 820;
  }

  function buildChapterFlipPages(book, chapter, title, sub) {
    const pages = [];
    const color = (book && book.color) || '#1d4ed8';
    const icon = (book && book.icon) || '📖';
    const tag = (book && book.tag) || 'TNPSC';

    // Page 1: Book Front Cover
    pages.push(`
      <div class="fb-cover" style="--reader-color:${color};">
        <div class="fb-emoji">${icon}</div>
        <h3>${title}</h3>
        <p>${sub}</p>
        <div class="fb-tag">${tag} • 3D Flip Book Edition</div>
      </div>
    `);

    // Page 2: Chapter Overview & Direct Drive Link
    const qz = QUIZZES[book ? book.id : ''];
    const chQz = qz && qz.chapters ? qz.chapters.find((c) => c.id === (chapter && chapter.id)) : null;
    const items = (chapter && chapter.items) || [];
    pages.push(`
      <div class="flip-page-inner">
        <h3 style="margin:0 0 8px; color:${color};">📘 Chapter Overview</h3>
        <p style="margin:0 0 12px; font-size:0.84rem; color:#475569;">${(book && book.description) || ''}</p>
        <div style="background:#f8f5ec; border:1px solid #e7dec8; border-radius:10px; padding:12px; font-size:0.82rem; margin-bottom:12px;">
          <strong>📂 Files in this chapter (${items.length}):</strong>
          <ul style="margin:6px 0 0 16px; padding:0; color:#334155; line-height:1.6;">
            ${items.slice(0, 8).map((i) => `<li>${i.title}</li>`).join('')}
            ${items.length > 8 ? `<li><em>+ ${items.length - 8} more files in this chapter</em></li>` : ''}
          </ul>
        </div>
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:10px 12px; font-size:0.8rem; color:#065f46;">
          💡 <strong>Want to flip the real PDF pages?</strong><br/>
          Click <strong>📂 Load PDF</strong> above and pick any downloaded PDF — every page will render inside this 3D Flip Book!
        </div>
      </div>
    `);

    // Pages 3+: 25 Most-Wanted Chapter Q&A Revision Flashcards (3 per page!)
    const questions = (chQz && chQz.questions) || (qz && qz.questions) || [];
    const perPage = 3;
    for (let i = 0; i < questions.length; i += perPage) {
      const slice = questions.slice(i, i + perPage);
      const cards = slice.map((q, k) => {
        const idx = i + k + 1;
        return `
          <div class="fb-qa" style="--reader-color:${color};">
            <div class="fb-qa-num">Q${idx} • ${q.difficulty || 'Important'}</div>
            <div class="fb-qa-q">${q.q}</div>
            <div class="fb-qa-a">✓ Answer: ${q.options[q.answer]}</div>
            <div class="fb-qa-e">${q.explanation || ''}</div>
          </div>
        `;
      }).join('');
      pages.push(`
        <div class="flip-page-inner">
          <div style="font-size:0.74rem; font-weight:800; color:${color}; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.04em;">Quick Revision Flashcards</div>
          <div class="fb-card-list">${cards}</div>
        </div>
      `);
    }

    // Back Cover
    if (pages.length % 2 !== 0) {
      pages.push(`
        <div class="fb-cover" style="--reader-color:${color};">
          <div class="fb-emoji">🏆</div>
          <h3>Chapter Completed!</h3>
          <p>Test your memory with the interactive 25-Question Chapter Quiz.</p>
          <div class="fb-tag">Keep Practicing • TNPSC Group 4</div>
        </div>
      `);
    }
    return pages;
  }

  // ---- Auto-load ORIGINAL Google Drive PDF into 3D Flip Book via /pdf proxy ----
  let pdfLoadToken = 0;

  async function renderPdfDocIntoFlipBook(arrayBuffer, title, fallbackMode) {
    if (!window.pdfjsLib) {
      throw new Error('PDF.js not loaded yet');
    }
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const myToken = pdfLoadToken;
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const maxPages = Math.min(pdf.numPages, 80); // safe smooth cap

    // Prepare placeholder array so user can flip immediately as pages stream in!
    flipPages = Array.from({ length: maxPages }, (_, idx) => ({
      type: 'loading',
      num: idx + 1,
      total: pdf.numPages
    }));
    flipSpreadIdx = 0;
    $('#flipStatusHint').textContent = `Loading original PDF: 0/${maxPages} pages...`;
    setReaderMode('flip');
    renderFlipSpread();

    for (let i = 1; i <= maxPages; i++) {
      if (myToken !== pdfLoadToken) return; // user closed or switched books
      const page = await pdf.getPage(i);
      const vp = page.getViewport({ scale: 1.25 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      if (myToken !== pdfLoadToken) return;
      flipPages[i - 1] = { type: 'img', src: canvas.toDataURL('image/jpeg', 0.85) };
      $('#flipStatusHint').textContent = `Original PDF: ${i}/${maxPages} pages loaded${pdf.numPages > maxPages ? ` (of ${pdf.numPages})` : ''}`;

      // Re-render current visible spread as soon as its pages finish!
      if (i - 1 === flipSpreadIdx || i - 1 === flipSpreadIdx + 1) {
        renderFlipSpread();
      }
    }
    if (myToken === pdfLoadToken) {
      $('#flipStatusHint').textContent = `Original PDF ready • ${maxPages} pages (use ← / → or click edges)`;
      renderFlipSpread();
      if (fallbackMode) showToast(`Loaded original PDF (${maxPages} pages) 📖`);
    }
  }

  function renderFlipPageContent(pageObj, num) {
    if (!pageObj) return `<div class="flip-page-inner"></div>`;
    if (typeof pageObj === 'object' && pageObj.type === 'loading') {
      return `
        <div class="flip-page-inner" style="display:grid; place-items:center; text-align:center; color:#64748b;">
          <div>
            <div style="font-size:2rem; margin-bottom:8px;">📄</div>
            <strong>Rendering Page ${pageObj.num}...</strong>
            <div style="font-size:0.78rem; margin-top:4px;">Fetching original PDF from Google Drive</div>
          </div>
        </div>
        <div class="flip-page-footer"><span>Original PDF</span><span>Page ${num} / ${flipPages.length}</span></div>
      `;
    }
    if (typeof pageObj === 'object' && pageObj.type === 'img') {
      return `
        <div class="flip-page-inner" style="padding:0; overflow:hidden; display:grid; place-items:center;">
          <img src="${pageObj.src}" alt="PDF Page ${num}" style="width:100%; height:100%; object-fit:contain;" />
        </div>
        <div class="flip-page-footer"><span>Original PDF</span><span>Page ${num} / ${flipPages.length}</span></div>
      `;
    }
    return `${pageObj}<div class="flip-page-footer"><span>TNPSC Group 4</span><span>Page ${num} / ${flipPages.length}</span></div>`;
  }

  function renderFlipSpread() {
    const mobile = isMobileFlip();
    const total = flipPages.length;
    if (mobile) {
      $('#flipRightPage').innerHTML = renderFlipPageContent(flipPages[flipSpreadIdx], flipSpreadIdx + 1);
      $('#flipPageIndicator').textContent = `Page ${flipSpreadIdx + 1} of ${total}`;
      $('#flipPrevBtn').disabled = flipSpreadIdx <= 0;
      $('#flipNextBtn').disabled = flipSpreadIdx >= total - 1;
    } else {
      const leftIdx = flipSpreadIdx;
      const rightIdx = flipSpreadIdx + 1;
      $('#flipLeftPage').innerHTML = renderFlipPageContent(flipPages[leftIdx], leftIdx + 1);
      $('#flipRightPage').innerHTML = rightIdx < total
        ? renderFlipPageContent(flipPages[rightIdx], rightIdx + 1)
        : `<div class="flip-page-inner"></div>`;
      const endShow = Math.min(rightIdx + 1, total);
      $('#flipPageIndicator').textContent = `Pages ${leftIdx + 1}–${endShow} of ${total}`;
      $('#flipPrevBtn').disabled = flipSpreadIdx <= 0;
      $('#flipNextBtn').disabled = flipSpreadIdx + 2 >= total;
    }
  }

  function turnFlipPage(dir) {
    if (isFlipping || activeReaderMode !== 'flip') return;
    const step = isMobileFlip() ? 1 : 2;
    const nextIdx = flipSpreadIdx + dir * step;
    if (nextIdx < 0 || nextIdx >= flipPages.length) return;

    isFlipping = true;
    const sheet = $('#flipTurnSheet');
    const front = $('#flipTurnFront');
    const back = $('#flipTurnBack');

    if (dir > 0) {
      front.innerHTML = renderFlipPageContent(flipPages[flipSpreadIdx + 1], flipSpreadIdx + 2);
      back.innerHTML = renderFlipPageContent(flipPages[nextIdx], nextIdx + 1);
      sheet.className = 'flip-turn-sheet turn-next';
    } else {
      front.innerHTML = renderFlipPageContent(flipPages[nextIdx + 1], nextIdx + 2);
      back.innerHTML = renderFlipPageContent(flipPages[flipSpreadIdx], flipSpreadIdx + 1);
      sheet.className = 'flip-turn-sheet turn-prev';
    }

    setTimeout(() => {
      flipSpreadIdx = nextIdx;
      renderFlipSpread();
      sheet.className = 'flip-turn-sheet';
      isFlipping = false;
    }, 560);
  }

  function setReaderMode(mode) {
    activeReaderMode = mode;
    const isFlip = mode === 'flip';
    $('#flipbookStage').style.display = isFlip ? 'flex' : 'none';
    $('#drivePdfWrap').style.display = isFlip ? 'none' : 'block';
    $('#modeFlipBtn').className = isFlip ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
    $('#modePdfBtn').className = isFlip ? 'btn btn-outline btn-sm' : 'btn btn-primary btn-sm';
  }

  function openPdfModal(fileId, title, sub, externalUrl, bookId, chapterId, initialMode = 'drive') {
    currentModalFileId = fileId;
    currentReaderBookId = bookId || null;
    currentReaderChapterId = chapterId || null;
    const myToken = ++pdfLoadToken;

    const book = BOOKS.find((b) => b.id === bookId) || null;
    const chapter = book ? (book.chapters || []).find((c) => c.id === chapterId) : null;
    const accentColor = (book && book.color) || '#1d4ed8';

    $('#bookStage').style.setProperty('--reader-color', accentColor);
    $('#pdfModalTitle').textContent = title;
    $('#pdfModalSub').textContent = sub;
    $('#pdfOpenExternalBtn').href = externalUrl;
    $('#pdfIframe').src = `https://drive.google.com/file/d/${fileId}/preview`;
    updateModalReadBtn();

    // Open directly in requested mode (default: 'drive' Read PDF; second option: 'flip' Flip Book)
    const startInFlip = initialMode === 'flip';
    setReaderMode(startInFlip ? 'flip' : 'drive');

    $('#pdfModal').classList.add('open');
    document.body.style.overflow = 'hidden';

    if (startInFlip) {
      // Immediately show loading placeholder spread inside 3D Flip Book
      flipPages = [
        { type: 'loading', num: 1, total: 1 },
        { type: 'loading', num: 2, total: 2 }
      ];
      flipSpreadIdx = 0;
      $('#flipStatusHint').textContent = 'Downloading original PDF from Google Drive...';
      renderFlipSpread();

      const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
      if (isHttp && !title.toLowerCase().includes('(png)') && !title.toLowerCase().includes('image')) {
        fetch(`/pdf?id=${encodeURIComponent(fileId)}`)
          .then((res) => {
            if (!res.ok) throw new Error('Proxy returned ' + res.status);
            return res.arrayBuffer();
          })
          .then((buf) => {
            if (myToken !== pdfLoadToken) return;
            return renderPdfDocIntoFlipBook(buf, title, true);
          })
          .catch(() => {
            if (myToken !== pdfLoadToken) return;
            flipPages = buildChapterFlipPages(book, chapter, title, sub);
            flipSpreadIdx = 0;
            $('#flipStatusHint').textContent = 'Preview notes ready • Click 📄 Read PDF or 📂 Load PDF for original file';
            renderFlipSpread();
          });
      } else {
        flipPages = buildChapterFlipPages(book, chapter, title, sub);
        flipSpreadIdx = 0;
        $('#flipStatusHint').textContent = 'Click 📄 Read PDF to view original image/PDF';
        renderFlipSpread();
      }
    } else {
      // Pre-build flashcards in case user clicks Flip Book tab inside modal
      flipPages = buildChapterFlipPages(book, chapter, title, sub);
      flipSpreadIdx = 0;
      $('#flipStatusHint').textContent = 'Click page edges or use ← / → keys to flip';
    }
  }

  function closePdfModal() {
    pdfLoadToken++; // cancel any in-flight PDF rendering
    $('#pdfModal').classList.remove('open');
    $('#pdfIframe').src = '';
    document.body.style.overflow = '';
    currentModalFileId = null;
  }

  function updateModalReadBtn() {
    const btn = $('#pdfMarkReadModalBtn');
    const isRead = currentModalFileId && state.readPdfs[currentModalFileId];
    btn.innerHTML = isRead ? `✓ <span class="btn-text-hide">${tr('completed')}</span>` : `○ <span class="btn-text-hide">${tr('markRead')}</span>`;
    btn.style.background = isRead ? 'var(--success-light)' : '';
    btn.style.color = isRead ? 'var(--success)' : '';
  }

  // Flip book navigation buttons & edge clicks
  $('#flipPrevBtn').addEventListener('click', () => turnFlipPage(-1));
  $('#flipNextBtn').addEventListener('click', () => turnFlipPage(1));
  $('#flipLeftPage').addEventListener('click', () => turnFlipPage(-1));
  $('#flipRightPage').addEventListener('click', () => turnFlipPage(1));
  $('#modeFlipBtn').addEventListener('click', () => {
    setReaderMode('flip');
    renderFlipSpread();
  });
  $('#modePdfBtn').addEventListener('click', () => setReaderMode('drive'));

  // Keyboard arrows for turning pages inside Flip Book
  document.addEventListener('keydown', (e) => {
    if (!$('#pdfModal').classList.contains('open') || activeReaderMode !== 'flip') return;
    if (e.key === 'ArrowRight') turnFlipPage(1);
    if (e.key === 'ArrowLeft') turnFlipPage(-1);
  });

  // Touch swipe support on mobile
  let swipeStartX = 0;
  $('#flipbookBook').addEventListener('touchstart', (e) => {
    swipeStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  $('#flipbookBook').addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - swipeStartX;
    if (Math.abs(dx) > 45) turnFlipPage(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Load any REAL local PDF via PDF.js directly into the 3D Flip Book!
  $('#localPdfInput').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!window.pdfjsLib) {
      showToast('PDF.js still loading — try again in a second.');
      return;
    }
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      showToast(`Loading ${file.name} into 3D Flip Book...`);
      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
      const maxPages = Math.min(pdf.numPages, 60); // cap at 60 pages for smooth memory
      const rendered = [];
      for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const vp = page.getViewport({ scale: 1.25 });
        const canvas = document.createElement('canvas');
        canvas.width = vp.width;
        canvas.height = vp.height;
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
        rendered.push({ type: 'img', src: canvas.toDataURL('image/jpeg', 0.86) });
      }
      flipPages = rendered;
      flipSpreadIdx = 0;
      $('#pdfModalTitle').textContent = file.name;
      $('#flipStatusHint').textContent = `Real PDF loaded (${maxPages}/${pdf.numPages} pages)`;
      setReaderMode('flip');
      renderFlipSpread();
      showToast(`Ready! Flip through ${maxPages} PDF pages 📖`);
    } catch (err) {
      showToast('Could not render PDF. Try opening in Drive PDF mode.');
    }
    e.target.value = '';
  });

  $('#pdfCloseBtn').addEventListener('click', closePdfModal);
  $('#pdfModal').addEventListener('click', (e) => {
    if (e.target.id === 'pdfModal') closePdfModal();
  });

  $('#pdfMarkReadModalBtn').addEventListener('click', () => {
    if (!currentModalFileId) return;
    if (state.readPdfs[currentModalFileId]) delete state.readPdfs[currentModalFileId];
    else state.readPdfs[currentModalFileId] = true;
    saveState();
    updateModalReadBtn();
    showToast(state.readPdfs[currentModalFileId] ? 'Lesson marked completed ✓' : 'Unmarked');
    if (currentView === 'learn') renderLearn();
  });

  // ---- Quiz Hub ----
  function showQuizHub() {
    stopTimer();
    quizSession = null;
    saveActiveQuiz();
    $('#quizHub').style.display = 'block';
    $('#quizPlayer').style.display = 'none';
    $('#quizResults').style.display = 'none';
  }

  function renderQuizHub() {
    const wrongCount = Object.keys(state.wrongBank).length;
    const bmCount = Object.keys(state.bookmarks).length;
    $('#wrongCount').textContent = wrongCount;
    $('#bookmarkCount').textContent = bmCount;

    const grid = $('#quizCardsGrid');
    grid.innerHTML = Object.values(QUIZZES).map((qz) => {
      const chapters = qz.chapters || [];
      const isOpen = openQuizBookIds.has(qz.id);
      const bookTag = (BOOKS.find((b) => b.id === qz.id) || {}).tag || (qz.id === 'expected' ? 'VIP' : qz.id === 'tamilmedium' ? 'தமிழ்' : 'QZ');

      const chaptersHtml = chapters.map((ch) => {
        const chKey = `${qz.id}::${ch.id}`;
        const best = state.bestScores[chKey];
        return `
          <div class="pdf-item" style="gap:8px;">
            <div class="pdf-item-head" style="align-items:center;">
              <div class="pdf-badge" style="background:${qz.color}1e; color:${qz.color};">${ch.questions.length}Q</div>
              <div class="pdf-title">${ch.title}</div>
            </div>
            <div class="quiz-meta-row">
              <span>${ch.std}</span>
              ${best ? `<span class="best-score-badge">🏆 ${best.score}/${best.total} (${best.pct}%)</span>` : `<span>• Not attempted</span>`}
            </div>
            <div class="pdf-actions">
              <button class="btn btn-primary btn-sm" style="width:100%; background:${qz.color};" data-start-chapter="${ch.id}" data-start-book="${qz.id}">
                ${tr('startQuizArrow', ch.questions.length)}
              </button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <article class="foldable-book ${isOpen ? 'open' : ''}" style="--book-color: ${qz.color};">
          <button class="book-cover-btn" data-toggle-qbook="${qz.id}" aria-expanded="${isOpen}">
            <div class="book-3d">
              <div class="book-3d-emoji">${qz.icon}</div>
              <div class="book-3d-tag">${bookTag}</div>
            </div>
            <div class="book-meta">
              <div class="book-meta-top">
                <h3>${qz.title}</h3>
                <span class="pill">${chapters.length} Chapter${chapters.length > 1 ? 's' : ''}</span>
                <span class="pill" style="background:${qz.color}18; color:${qz.color};">${qz.questions.length} Most-Wanted MCQs</span>
              </div>
              <p>${qz.subtitle}</p>
            </div>
            <div class="book-chevron">▼</div>
          </button>
          <div class="book-pages">
            <div class="book-pages-inner">
              <div class="book-body">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                  <span style="font-size:0.84rem; color:var(--text-soft); font-weight:600;">${tr('chooseChTip')}</span>
                  <button class="btn btn-soft btn-sm" data-launch-topic="${qz.id}">
                    ${tr('random25', qz.title)}
                  </button>
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:12px;">
                  ${chaptersHtml}
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-toggle-qbook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleQbook;
        if (openQuizBookIds.has(id)) openQuizBookIds.delete(id);
        else openQuizBookIds.add(id);
        renderQuizHub();
      });
    });

    grid.querySelectorAll('[data-start-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => startChapterQuiz(btn.dataset.startBook, btn.dataset.startChapter));
    });

    grid.querySelectorAll('[data-launch-topic]').forEach((btn) => {
      btn.addEventListener('click', () => startTopicQuiz(btn.dataset.launchTopic));
    });
  }

  function getSelectedMode() {
    const checked = document.querySelector('input[name="quizMode"]:checked');
    return checked ? checked.value : 'learn';
  }

  function startQuiz(id, title, questions) {
    if (!questions || questions.length === 0) {
      showToast('No questions available in this set yet.');
      return;
    }
    const shouldShuffle = $('#shuffleToggle').checked;
    const ordered = shouldShuffle ? shuffleArray(questions) : questions.slice();

    quizSession = {
      id,
      title,
      mode: getSelectedMode(),
      questions: ordered,
      answers: {}, // { index: optionIndex }
      currentIdx: 0,
      seconds: 0
    };

    $('#quizHub').style.display = 'none';
    $('#quizResults').style.display = 'none';
    $('#quizPlayer').style.display = 'block';
    $('#quizActiveTitle').textContent = title;
    saveActiveQuiz();
    startTimer();
    renderCurrentQuestion();
  }

  function startChapterQuiz(quizId, chapterId) {
    const qz = QUIZZES[quizId];
    if (!qz) return;
    const ch = (qz.chapters || []).find((c) => c.id === chapterId);
    if (!ch) return startTopicQuiz(quizId);
    startQuiz(`${quizId}::${ch.id}`, `${qz.icon} ${ch.title}`, ch.questions);
  }

  function startTopicQuiz(quizId) {
    const qz = QUIZZES[quizId];
    if (!qz) return;
    const picked = shuffleArray(qz.questions).slice(0, 25);
    startQuiz(qz.id, `${qz.title} — Mixed 25`, picked);
  }

  function startMixedMock() {
    const picked = shuffleArray(getAllQuestions()).slice(0, 25);
    startQuiz('mixed-mock', 'TNPSC Group 4 Mixed Mock (25 Qs)', picked);
  }

  $('#startMockQuizBtn').addEventListener('click', startMixedMock);

  $('#retryWrongBtn').addEventListener('click', () => {
    const list = getAllQuestions().filter((q) => state.wrongBank[q.id]);
    if (list.length === 0) {
      showToast('No wrong answers saved yet — nice work! 🎉');
      return;
    }
    startQuiz('wrong-retry', `Wrong Answer Review (${list.length})`, list);
  });

  $('#practiceBookmarksBtn').addEventListener('click', () => {
    const list = getAllQuestions().filter((q) => state.bookmarks[q.id]);
    if (list.length === 0) {
      showToast('Tap ☆ Save during a quiz to bookmark questions.');
      return;
    }
    startQuiz('bookmarks', `Bookmarked Questions (${list.length})`, list);
  });

  // ---- Timer ----
  function startTimer() {
    stopTimer();
    const startSec = quizSession ? (quizSession.seconds || 0) : 0;
    $('#quizTimer').textContent = `⏱ ${formatTime(startSec)}`;
    timerInterval = setInterval(() => {
      if (!quizSession) return;
      quizSession.seconds += 1;
      $('#quizTimer').textContent = `⏱ ${formatTime(quizSession.seconds)}`;
      if (quizSession.seconds % 5 === 0) saveActiveQuiz();
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // ---- Reliable Cached Bilingual Tamil Translator (EN -> TA) ----
  const TA_CACHE_KEY = 'tnpsc_g4_ta_cache_v3';
  let taCache = {};
  try {
    const rawCache = JSON.parse(localStorage.getItem(TA_CACHE_KEY) || '{}');
    // Purge any corrupted non-Tamil Indic entries (Telugu, Kannada, Malayalam, Hindi, etc.)
    Object.keys(rawCache).forEach((k) => {
      if (!/[\u0900-\u0B7F\u0C00-\u0D7F]/.test(rawCache[k] || '')) {
        taCache[k] = rawCache[k];
      }
    });
  } catch {
    taCache = {};
  }
  let taReqToken = 0;

  function hasWrongIndicScript(text) {
    // Reject Devanagari/Bengali/Gurmukhi/Gujarati/Oriya (0900–0B7F) & Telugu/Kannada/Malayalam (0C00–0D7F)
    // Tamil Unicode block is 0B80–0BFF (ALLOWED)
    return /[\u0900-\u0B7F\u0C00-\u0D7F]/.test(text || '');
  }

  function isValidTamilTranslation(text) {
    if (!text) return false;
    if (hasWrongIndicScript(text)) return false;
    return hasTamilScript(text);
  }

  // Instant zero-latency glossary for common TNPSC proper nouns & short codes
  const TA_GLOSSARY = {
    'chennai': 'சென்னை',
    'madurai': 'மதுரை',
    'coimbatore': 'கோயம்புத்தூர்',
    'tiruppur': 'திருப்பூர்',
    'trichy': 'திருச்சி',
    'tiruchirappalli': 'திருச்சிராப்பள்ளி',
    'salem': 'சேலம்',
    'erode': 'ஈரோடு',
    'vellore': 'வேலூர்',
    'thanjavur': 'தஞ்சாவூர்',
    'kanyakumari': 'கன்னியாகுமரி',
    'thoothukudi': 'தூத்துக்குடி',
    'tirunelveli': 'திருநெல்வேலி',
    'kanchipuram': 'காஞ்சிபுரம்',
    'kancheepuram': 'காஞ்சிபுரம்',
    'dindigul': 'திண்டுக்கல்',
    'karur': 'கரூர்',
    'namakkal': 'நாமக்கல்',
    'hosur': 'ஓசூர்',
    'sivakasi': 'சிவகாசி',
    'nilgiris': 'நீலகிரி',
    'ooty': 'ஊட்டி',
    'doddabetta': 'தொட்டபெட்டா',
    'anaimudi': 'ஆனைமுடி',
    'mahendragiri': 'மகேந்திரகிரி',
    'velliangiri': 'வெள்ளியங்கிரி',
    'delhi': 'டெல்லி',
    'new delhi': 'புது டெல்லி',
    'mumbai': 'மும்பை',
    'kolkata': 'கொல்கத்தா',
    'bengaluru': 'பெங்களூரு',
    'hyderabad': 'ஹைதராபாத்',
    'pune': 'புனே',
    'jaipur': 'ஜெய்ப்பூர்',
    'agra': 'ஆக்ரா',
    'india': 'இந்தியா',
    'tamil nadu': 'தமிழ்நாடு',
    'kerala': 'கேரளா',
    'karnataka': 'கர்நாடகா',
    'andhra pradesh': 'ஆந்திரப் பிரதேசம்',
    'bihar': 'பீகார்',
    'gujarat': 'குஜராத்',
    'maharashtra': 'மகாராஷ்டிரா',
    'rajasthan': 'ராஜஸ்தான்',
    'punjab': 'பஞ்சாப்',
    'odisha': 'ஒடிசா',
    'assam': 'அசாம்',
    'west bengal': 'மேற்கு வங்காளம்',
    'goa': 'கோவா',
    'usa': 'அமெரிக்கா (USA)',
    'uk': 'இங்கிலாந்து (UK)',
    'ireland': 'அயர்லாந்து',
    'canada': 'கனடா',
    'china': 'சீனா',
    'japan': 'ஜப்பான்',
    'russia': 'ரஷ்யா',
    'france': 'பிரான்ஸ்',
    'switzerland': 'சுவிட்சர்லாந்து',
    'rbi': 'இந்திய ரிசர்வ் வங்கி (RBI)',
    'sbi': 'பாரத ஸ்டேட் வங்கி (SBI)',
    'gst': 'சரக்கு மற்றும் சேவை வரி (GST)',
    'sebi': 'செபி (SEBI)',
    'nabard': 'நபார்டு (NABARD)',
    'wto': 'உலக வர்த்தக அமைப்பு (WTO)',
    'imf': 'சர்வதேச நாணய நிதியம் (IMF)',
    'undp': 'UNDP',
    'un': 'ஐக்கிய நாடுகள் சபை (UN)',
    'isro': 'இஸ்ரோ (ISRO)',
    'niti aayog': 'நிதி ஆயோக்',
    'speaker': 'சபாநாயகர்',
    'speaker of lok sabha': 'மக்களவை சபாநாயகர்',
    'governor': 'ஆளுநர்',
    'chief minister': 'முதலமைச்சர்',
    'prime minister': 'பிரதமர்',
    'president of india': 'இந்தியக் குடியரசுத் தலைவர்',
    'chandragupta i': 'முதலாம் சந்திரகுப்தர்',
    'chandragupta ii': 'இரண்டாம் சந்திரகுப்தர்',
    'rajaraja chola i': 'முதலாம் இராஜராஜ சோழன்',
    'rajendra chola i': 'முதலாம் இராஜேந்திர சோழன்',
    'force': 'விசை',
    'what is the si unit of force?': 'விசையின் (Force) SI அலகு என்ன?'
  };

  function hasTamilScript(text) {
    return /[\u0B80-\u0BFF]/.test(text || '');
  }

  function saveTaCache() {
    try {
      const keys = Object.keys(taCache);
      if (keys.length > 2500) {
        keys.slice(0, keys.length - 2000).forEach((k) => delete taCache[k]);
      }
      localStorage.setItem(TA_CACHE_KEY, JSON.stringify(taCache));
    } catch {
      // ignore quota errors
    }
  }

  function checkGlossary(clean) {
    const lower = clean.toLowerCase();
    if (TA_GLOSSARY[lower]) return TA_GLOSSARY[lower];
    // National Highway pattern: NH-7, NH-44, etc.
    const nhMatch = clean.match(/^NH[-\s]?(\d+[A-Z]?)$/i);
    if (nhMatch) return `தேசிய நெடுஞ்சாலை-${nhMatch[1]}`;
    // Article pattern: Article 32, Articles 5–11
    const artMatch = clean.match(/^Articles?\s+(.+)$/i);
    if (artMatch) return `சரத்து ${artMatch[1]}`;
    // Pure numbers/years/percentages need no API hit
    if (/^[\d.,%₹$°′′–\-\s/]+$/.test(clean)) return clean;
    return null;
  }

  async function googleTranslateEnToTa(text) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('GTX failed ' + res.status);
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      return data[0].map((part) => part[0] || '').join('').trim();
    }
    throw new Error('Unexpected GTX response');
  }

  async function myMemoryTranslateEnToTa(text) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ta`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('MyMemory failed ' + res.status);
    const data = await res.json();
    const t = data && data.responseData && data.responseData.translatedText;
    if (t && !/MYMEMORY WARNING/i.test(t)) return t.trim();
    throw new Error('MyMemory empty');
  }

  async function translateEnToTa(text) {
    if (!text || hasTamilScript(text)) return null;
    const clean = text.trim();
    if (!clean) return null;

    // 1. Glossary / Pattern instant match
    const g = checkGlossary(clean);
    if (g !== null) return g;

    // 2. LocalStorage cache
    if (taCache[clean]) return taCache[clean];

    // 3. Google Translate GTX (fast, accurate, high quota)
    try {
      const t = await googleTranslateEnToTa(clean);
      if (t && !hasWrongIndicScript(t)) {
        taCache[clean] = t;
        saveTaCache();
        return t;
      }
    } catch {
      // fall through to MyMemory
    }

    // 4. Fallback: MyMemory API (strictly rejecting non-Tamil Indic scripts!)
    try {
      const t = await myMemoryTranslateEnToTa(clean);
      if (t && isValidTamilTranslation(t)) {
        taCache[clean] = t;
        saveTaCache();
        return t;
      }
    } catch {
      // ignore if both offline
    }
    return null;
  }

  // Batch-translate question + 4 options in ONE single request (no rate-limit bursts!)
  async function translateBatchEnToTa(items) {
    const results = new Array(items.length).fill(null);
    const missingIdx = [];
    const missingTexts = [];

    items.forEach((raw, i) => {
      if (!raw || hasTamilScript(raw)) return;
      const clean = raw.trim();
      const g = checkGlossary(clean);
      if (g !== null) {
        results[i] = g;
      } else if (taCache[clean]) {
        results[i] = taCache[clean];
      } else {
        missingIdx.push(i);
        missingTexts.push(clean);
      }
    });

    if (missingTexts.length === 0) return results;

    // Try single batched Google GTX call separated by newline delimiter
    try {
      const joined = missingTexts.join('\n@@\n');
      const translatedJoined = await googleTranslateEnToTa(joined);
      const parts = translatedJoined.split(/\s*@@\s*/);
      if (parts.length === missingTexts.length) {
        const retryList = [];
        parts.forEach((t, k) => {
          const val = (t || '').trim();
          if (val && !hasWrongIndicScript(val)) {
            taCache[missingTexts[k]] = val;
            results[missingIdx[k]] = val;
          } else {
            // Re-translate any dropped or non-Tamil Indic item individually!
            retryList.push(k);
          }
        });
        saveTaCache();
        for (const k of retryList) {
          results[missingIdx[k]] = await translateEnToTa(missingTexts[k]);
        }
        return results;
      }
    } catch {
      // fall back to per-item sequential calls below
    }

    // Safe sequential fallback so we never trigger burst rate limits (Option A never drops!)
    for (let k = 0; k < missingTexts.length; k++) {
      const val = await translateEnToTa(missingTexts[k]);
      results[missingIdx[k]] = val;
    }
    return results;
  }

  async function applyBilingualTamilOverlay(q, hasAnswered, mode) {
    const myToken = ++taReqToken;
    const oldBox = document.getElementById('qTaBox');
    if (oldBox) oldBox.remove();
    const oldStatus = document.getElementById('qTaStatus');
    if (oldStatus) oldStatus.remove();
    const oldExpTa = document.getElementById('expTaSub');
    if (oldExpTa) oldExpTa.remove();

    if (state.lang !== 'ta' || hasTamilScript(q.q)) return;

    const qTextEl = $('#qText');
    const status = document.createElement('div');
    status.id = 'qTaStatus';
    status.className = 'q-ta-status';
    status.textContent = '🌐 தமிழ் மொழிபெயர்ப்பு ஏற்றப்படுகிறது...';
    qTextEl.parentNode.insertBefore(status, qTextEl.nextSibling);

    const batch = await translateBatchEnToTa([q.q, ...q.options]);
    const [taQ, ...taOpts] = batch;

    if (myToken !== taReqToken || !quizSession) return;
    status.remove();

    if (taQ) {
      const box = document.createElement('div');
      box.id = 'qTaBox';
      box.className = 'q-ta-box';
      box.textContent = taQ;
      qTextEl.parentNode.insertBefore(box, qTextEl.nextSibling);
    }

    const optContents = $$('#qOptions .option-content');
    taOpts.forEach((tOpt, idx) => {
      if (tOpt && optContents[idx] && !optContents[idx].querySelector('.opt-ta-sub')) {
        // Don't duplicate identical pure numbers/symbols
        if (tOpt.trim() !== q.options[idx].trim()) {
          const span = document.createElement('span');
          span.className = 'opt-ta-sub';
          span.textContent = tOpt;
          optContents[idx].appendChild(span);
        }
      }
    });

    if (mode === 'learn' && hasAnswered && q.explanation) {
      const taExp = await translateEnToTa(q.explanation);
      if (myToken !== taReqToken) return;
      if (taExp) {
        const expEl = $('#qExplanationText');
        if (expEl && !document.getElementById('expTaSub')) {
          const eSpan = document.createElement('span');
          eSpan.id = 'expTaSub';
          eSpan.className = 'exp-ta-sub';
          eSpan.textContent = `தமிழ் விளக்கம்: ${taExp}`;
          expEl.parentNode.appendChild(eSpan);
        }
      }
    }
  }

  // ---- Render One-by-One Question ----
  function renderCurrentQuestion() {
    if (!quizSession) return;
    const { questions, currentIdx, answers, mode } = quizSession;
    const q = questions[currentIdx];
    const total = questions.length;
    const answeredIdx = answers[currentIdx];
    const hasAnswered = answeredIdx !== undefined;
    const answeredTotal = Object.keys(answers).length;

    $('#quizProgressText').textContent = tr('qOf', currentIdx + 1, total);
    $('#quizAnsweredCount').textContent = tr('answeredOf', answeredTotal, total);
    $('#quizProgressBar').style.width = `${Math.round(((currentIdx + 1) / total) * 100)}%`;

    $('#qSubtopic').textContent = q.subtopic || 'General';
    const diff = $('#qDifficulty');
    diff.textContent = q.difficulty || 'Medium';
    diff.className = `diff-pill diff-${q.difficulty || 'Medium'}`;

    const bmBtn = $('#qBookmarkBtn');
    const isBm = !!state.bookmarks[q.id];
    bmBtn.textContent = isBm ? tr('savedActiveBtn') : tr('saveBtn');
    bmBtn.classList.toggle('active', isBm);

    $('#qText').textContent = q.q;

    const letters = ['A', 'B', 'C', 'D'];
    const optionsEl = $('#qOptions');
    optionsEl.innerHTML = q.options.map((opt, idx) => {
      let cls = 'option-btn';
      let disabled = '';
      if (mode === 'learn' && hasAnswered) {
        disabled = 'disabled';
        if (idx === q.answer) cls += ' correct';
        else if (idx === answeredIdx && idx !== q.answer) cls += ' wrong';
      } else if (answeredIdx === idx) {
        cls += ' selected';
      }
      return `
        <button class="${cls}" data-opt="${idx}" ${disabled}>
          <span class="option-key">${letters[idx]}</span>
          <span class="option-content"><span>${opt}</span></span>
        </button>
      `;
    }).join('');

    optionsEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.opt);
        quizSession.answers[currentIdx] = chosen;
        if (mode === 'learn') {
          if (chosen === q.answer) {
            delete state.wrongBank[q.id];
          } else {
            state.wrongBank[q.id] = true;
          }
          saveState();
        }
        saveActiveQuiz();
        renderCurrentQuestion();
      });
    });

    const expBox = $('#qExplanation');
    if (mode === 'learn' && hasAnswered) {
      expBox.style.display = 'block';
      $('#qExplanationText').textContent = q.explanation || '';
    } else {
      expBox.style.display = 'none';
    }

    // Trigger live cached bilingual Tamil translation when Tamil mode is active!
    applyBilingualTamilOverlay(q, hasAnswered, mode);

    // Nav buttons
    $('#prevQBtn').disabled = currentIdx === 0;
    const isLast = currentIdx === total - 1;
    $('#nextQBtn').style.display = isLast ? 'none' : 'inline-flex';
    $('#finishQuizBtn').style.display = isLast ? 'inline-flex' : 'none';

    // Palette dots
    const dots = $('#qDots');
    dots.innerHTML = questions.map((item, i) => {
      let cls = 'q-dot';
      if (i === currentIdx) cls += ' current';
      const ans = answers[i];
      if (ans !== undefined) {
        if (mode === 'learn') cls += ans === item.answer ? ' correct' : ' wrong';
        else cls += ' answered';
      }
      return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
    }).join('');

    dots.querySelectorAll('[data-jump]').forEach((d) => {
      d.addEventListener('click', () => {
        quizSession.currentIdx = Number(d.dataset.jump);
        saveActiveQuiz();
        renderCurrentQuestion();
      });
    });
  }

  $('#qBookmarkBtn').addEventListener('click', () => {
    if (!quizSession) return;
    const q = quizSession.questions[quizSession.currentIdx];
    if (state.bookmarks[q.id]) delete state.bookmarks[q.id];
    else state.bookmarks[q.id] = true;
    saveState();
    renderCurrentQuestion();
    showToast(state.bookmarks[q.id] ? 'Saved to bookmarks ★' : 'Removed from bookmarks');
  });

  $('#prevQBtn').addEventListener('click', () => {
    if (!quizSession || quizSession.currentIdx === 0) return;
    quizSession.currentIdx -= 1;
    saveActiveQuiz();
    renderCurrentQuestion();
  });

  $('#nextQBtn').addEventListener('click', () => {
    if (!quizSession || quizSession.currentIdx >= quizSession.questions.length - 1) return;
    quizSession.currentIdx += 1;
    saveActiveQuiz();
    renderCurrentQuestion();
  });

  $('#exitQuizBtn').addEventListener('click', () => {
    showQuizHub();
    renderQuizHub();
  });

  $('#finishQuizBtn').addEventListener('click', finishQuiz);

  function finishQuiz() {
    if (!quizSession) return;
    stopTimer();
    const { id, title, questions, answers, seconds } = quizSession;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((q, idx) => {
      const ans = answers[idx];
      if (ans === undefined) {
        skipped++;
      } else if (ans === q.answer) {
        correct++;
        delete state.wrongBank[q.id];
      } else {
        wrong++;
        state.wrongBank[q.id] = true;
      }
    });

    const total = questions.length;
    const pct = Math.round((correct / total) * 100);

    // Save best score & history
    const prevBest = state.bestScores[id];
    if (!prevBest || pct >= prevBest.pct) {
      state.bestScores[id] = { score: correct, total, pct };
    }
    state.history.unshift({
      quizId: id,
      title,
      score: correct,
      total,
      pct,
      timeSec: seconds,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    state.history = state.history.slice(0, 30);
    saveState();
    localStorage.removeItem(ACTIVE_QUIZ_KEY); // quiz completed — clear resume state

    // Render Results
    $('#quizPlayer').style.display = 'none';
    $('#quizResults').style.display = 'block';
    $('#scoreRing').style.setProperty('--pct', pct);
    $('#resultPercent').textContent = `${pct}%`;
    $('#resultScoreText').textContent = `${correct} / ${total}`;
    $('#rCorrect').textContent = correct;
    $('#rWrong').textContent = wrong;
    $('#rSkipped').textContent = skipped;
    $('#rTime').textContent = formatTime(seconds);

    let heading = 'Keep Practicing! 💪';
    let message = 'Review the explanations below and revisit the foldable PDF books to boost your score.';
    if (pct >= 85) {
      heading = 'Outstanding! Exam Ready 🏆';
      message = 'Excellent command of this topic! You are on track for a top TNPSC Group 4 score.';
    } else if (pct >= 60) {
      heading = 'Good Job! Solid Progress 👍';
      message = 'You have a strong foundation. Check the missed questions below to sharpen your accuracy.';
    }
    $('#resultHeading').textContent = heading;
    $('#resultMessage').textContent = message;

    const letters = ['A', 'B', 'C', 'D'];
    $('#reviewList').innerHTML = questions.map((q, idx) => {
      const ans = answers[idx];
      const status = ans === undefined ? 'skipped' : ans === q.answer ? 'correct' : 'wrong';
      const statusLabel = status === 'correct' ? '✓ Correct' : status === 'wrong' ? '✕ Wrong' : '○ Skipped';
      const statusColor = status === 'correct' ? 'var(--success)' : status === 'wrong' ? 'var(--danger)' : 'var(--amber)';

      return `
        <div class="review-item ${status}">
          <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:6px; font-size:0.8rem; font-weight:700;">
            <span style="color:var(--text-soft);">Q${idx + 1} • ${q.subtopic || ''}</span>
            <span style="color:${statusColor};">${statusLabel}</span>
          </div>
          <div style="font-weight:700; margin-bottom:8px;">${q.q}</div>
          <div style="font-size:0.86rem; color:var(--text-muted); margin-bottom:6px;">
            ${ans !== undefined ? `Your answer: <strong>${letters[ans]}. ${q.options[ans]}</strong> &nbsp;|&nbsp; ` : ''}
            Correct answer: <strong style="color:var(--success);">${letters[q.answer]}. ${q.options[q.answer]}</strong>
          </div>
          <div style="font-size:0.84rem; color:var(--text-soft); background:var(--bg-subtle); padding:10px 12px; border-radius:10px;">
            💡 ${q.explanation || ''}
          </div>
        </div>
      `;
    }).join('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $('#retakeQuizBtn').addEventListener('click', () => {
    if (!quizSession) return;
    const { id, title, questions } = quizSession;
    startQuiz(id, title, questions);
  });

  $('#backToHubBtn').addEventListener('click', () => {
    showQuizHub();
    renderQuizHub();
  });

  // Keyboard shortcuts during quiz
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#pdfModal').classList.contains('open')) {
      closePdfModal();
      return;
    }
    if (!quizSession || $('#quizPlayer').style.display === 'none') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
    const k = e.key.toLowerCase();
    if (k in keyMap) {
      const btn = document.querySelector(`[data-opt="${keyMap[k]}"]`);
      if (btn && !btn.disabled) btn.click();
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      if (quizSession.currentIdx < quizSession.questions.length - 1) $('#nextQBtn').click();
    } else if (e.key === 'ArrowLeft') {
      $('#prevQBtn').click();
    }
  });

  // ---- Progress View ----
  function renderProgress() {
    $('#stReadCount').textContent = `${getReadPdfCount()}/${getTotalPdfCount()}`;
    $('#stQuizzesTaken').textContent = state.history.length;
    const avg = state.history.length
      ? Math.round(state.history.reduce((s, h) => s + h.pct, 0) / state.history.length)
      : 0;
    $('#stAvgScore').textContent = `${avg}%`;
    $('#stBookmarks').textContent = Object.keys(state.bookmarks).length;

    const body = $('#historyTableBody');
    if (state.history.length === 0) {
      body.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-soft); padding:28px;">No quizzes completed yet. Take your first 25-question chapter quiz!</td></tr>`;
      return;
    }

    body.innerHTML = state.history.map((h) => `
      <tr>
        <td><strong>${h.title}</strong></td>
        <td>${h.score} / ${h.total}</td>
        <td><span class="pill" style="background:${h.pct >= 60 ? 'var(--success-light)' : 'var(--amber-light)'}; color:${h.pct >= 60 ? 'var(--success)' : 'var(--amber)'};">${h.pct}%</span></td>
        <td>${formatTime(h.timeSec || 0)}</td>
        <td style="color:var(--text-soft);">${h.date}</td>
      </tr>
    `).join('');
  }

  $('#resetProgressBtn').addEventListener('click', () => {
    if (!confirm('Reset all reading progress, quiz history, and bookmarks on this device?')) return;
    const theme = state.theme;
    state = { ...defaultState, theme };
    saveState();
    renderProgress();
    showToast('Progress cleared.');
  });

  // ---- Init (restore active view & in-progress quiz across refresh!) ----
  applyTheme(state.theme);
  const savedQuiz = loadActiveQuiz();
  const hashView = (location.hash || '').replace('#', '');
  const initialView = ['home', 'learn', 'quiz', 'progress'].includes(hashView)
    ? hashView
    : (['home', 'learn', 'quiz', 'progress'].includes(state.lastView) ? state.lastView : 'home');

  if (savedQuiz) {
    quizSession = savedQuiz;
    startTimer();
  }
  applyLanguage(state.lang || 'en');
  navigate(savedQuiz && initialView === 'quiz' ? 'quiz' : initialView, true);

  if (savedQuiz && initialView === 'quiz') {
    showToast(
      state.lang === 'ta'
        ? `தேர்வு வினா ${savedQuiz.currentIdx + 1}-இலிருந்து தொடரப்பட்டது ✓`
        : `Resumed your quiz at Question ${savedQuiz.currentIdx + 1} ✓`
    );
  }
})();
