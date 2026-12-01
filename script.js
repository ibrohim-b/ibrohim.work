(() => {
  const desktop = document.getElementById('desktop');
  const windows = Array.from(document.querySelectorAll('.win95-window'));
  const taskButtonsEl = document.getElementById('task-buttons');
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');
  const contextMenu = document.getElementById('context-menu');
  const clockEl = document.getElementById('tray-clock');

  let zCounter = 20;

  // 1. Live Tashkent Tray Clock
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tashkent',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      clockEl.textContent = new Date().toTimeString().slice(0, 5);
    }
  }
  updateClock();
  setInterval(updateClock, 15000);

  // 2. Window Focus, Open, Close, Minimize, Maximize, Taskbar Sync
  function renderTaskbar() {
    if (!taskButtonsEl) return;
    taskButtonsEl.innerHTML = '';
    windows.forEach((win) => {
      if (win.classList.contains('is-closed')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'task-tab';
      if (win.classList.contains('win-active') && !win.classList.contains('is-minimized')) {
        btn.classList.add('is-active');
      }
      btn.textContent = win.dataset.title || win.id;
      btn.addEventListener('click', () => {
        if (win.classList.contains('is-minimized') || !win.classList.contains('win-active')) {
          openWindow(win.id);
        } else {
          minimizeWindow(win);
        }
      });
      taskButtonsEl.appendChild(btn);
    });
  }

  function focusTopWindow() {
    const visible = windows.filter(
      (w) => !w.classList.contains('is-closed') && !w.classList.contains('is-minimized')
    );
    if (!visible.length) {
      windows.forEach((w) => w.classList.remove('win-active'));
      renderTaskbar();
      return;
    }
    const top = visible.reduce((best, w) =>
      Number(w.style.zIndex || 0) > Number(best.style.zIndex || 0) ? w : best
    );
    focusWindow(top);
  }

  function focusWindow(win) {
    if (win.classList.contains('win-active') && Number(win.style.zIndex) === zCounter) {
      return;
    }
    zCounter += 1;
    win.style.zIndex = String(zCounter);
    windows.forEach((w) => w.classList.toggle('win-active', w === win));
    renderTaskbar();
  }

  function clampWindow(win) {
    if (win.classList.contains('is-maximized')) return;
    const rect = win.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    const maxTop = Math.max(8, window.innerHeight - rect.height - 42);
    const curLeft = parseFloat(win.style.left) || rect.left;
    const curTop = parseFloat(win.style.top) || rect.top;
    win.style.left = `${Math.max(8, Math.min(maxLeft, curLeft))}px`;
    win.style.top = `${Math.max(8, Math.min(maxTop, curTop))}px`;
  }

  function openWindow(winId) {
    const win = document.getElementById(winId);
    if (!win) return;
    win.classList.remove('is-closed', 'is-minimized');
    focusWindow(win);
    clampWindow(win);
  }

  function minimizeWindow(win) {
    const wasActive = win.classList.contains('win-active');
    win.classList.add('is-minimized');
    win.classList.remove('win-active');
    if (wasActive) {
      focusTopWindow();
    } else {
      renderTaskbar();
    }
  }

  function closeWindow(win) {
    const wasActive = win.classList.contains('win-active');
    win.classList.add('is-closed');
    win.classList.remove('win-active', 'is-maximized');
    const maxBtn = win.querySelector('[data-action="max"]');
    if (maxBtn) maxBtn.setAttribute('aria-label', 'Maximize');
    if (wasActive) {
      focusTopWindow();
    } else {
      renderTaskbar();
    }
  }

  function runWindowAction(win, btn) {
    const action = btn.getAttribute('data-action');
    if (action === 'min') {
      minimizeWindow(win);
    } else if (action === 'max') {
      const isMax = win.classList.toggle('is-maximized');
      btn.setAttribute('aria-label', isMax ? 'Restore' : 'Maximize');
      focusWindow(win);
    } else if (action === 'close') {
      closeWindow(win);
    }
  }

  windows.forEach((win, idx) => {
    if (!win.classList.contains('is-closed')) {
      win.style.zIndex = win.classList.contains('win-active') ? String(zCounter) : String(10 + idx);
    }
    win.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, input, select, textarea, label')) return;
      focusWindow(win);
    });
    win.addEventListener('click', () => {
      if (win.classList.contains('is-closed') || win.classList.contains('is-minimized')) return;
      focusWindow(win);
    });

    win.querySelectorAll('[data-action]').forEach((btn) => {
      let lastPointerUp = 0;

      btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });

      btn.addEventListener('pointerup', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.stopPropagation();
        const hit = document.elementFromPoint(e.clientX, e.clientY);
        if (hit && hit.closest('[data-action]') !== btn) return;
        lastPointerUp = Date.now();
        runWindowAction(win, btn);
      });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (Date.now() - lastPointerUp < 500) return;
        runWindowAction(win, btn);
      });
    });
  });

  if (window.innerWidth <= 720) {
    windows.forEach((win) => {
      win.style.left = '8px';
      win.style.top = '82px';
    });
    const explorer = document.getElementById('win-explorer');
    if (explorer && !explorer.classList.contains('is-closed')) {
      explorer.classList.add('is-minimized');
    }
  }
  windows.forEach((win) => clampWindow(win));
  window.addEventListener('resize', () => {
    windows.forEach((win) => clampWindow(win));
  });

  document.querySelectorAll('[data-close-parent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = document.getElementById(btn.getAttribute('data-close-parent'));
      if (win) closeWindow(win);
    });
  });

  document.querySelectorAll('[data-open-direct]').forEach((btn) => {
    btn.addEventListener('click', () => openWindow(btn.getAttribute('data-open-direct')));
  });

  // 3. Real Win95 Window Dragging
  windows.forEach((win) => {
    const handle = win.querySelector('[data-drag]');
    if (!handle) return;

    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.title-controls')) return;
      if (win.classList.contains('is-maximized')) return;

      focusWindow(win);
      const rect = win.getBoundingClientRect();
      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;

      handle.setPointerCapture(e.pointerId);

      function onMove(ev) {
        const maxLeft = Math.max(0, window.innerWidth - 80);
        const maxTop = Math.max(0, window.innerHeight - 70);
        const nextLeft = Math.max(-rect.width + 80, Math.min(maxLeft, ev.clientX - offsetX));
        const nextTop = Math.max(0, Math.min(maxTop, ev.clientY - offsetY));
        win.style.left = `${nextLeft}px`;
        win.style.top = `${nextTop}px`;
      }

      function onUp() {
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onUp);
        handle.removeEventListener('pointercancel', onUp);
      }

      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onUp);
      handle.addEventListener('pointercancel', onUp);
    });
  });

  // 4. Desktop Icons (Select on click, Open on double-click OR touch/Enter)
  const deskIcons = document.querySelectorAll('.desk-icon[data-open]');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  deskIcons.forEach((icon) => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      deskIcons.forEach((i) => i.classList.remove('is-selected'));
      icon.classList.add('is-selected');
      if (isTouch || e.detail === 0) openWindow(icon.getAttribute('data-open'));
    });

    icon.addEventListener('dblclick', () => {
      openWindow(icon.getAttribute('data-open'));
    });
  });

  desktop?.addEventListener('click', () => {
    deskIcons.forEach((i) => i.classList.remove('is-selected'));
  });

  // 5. System Properties Tabs
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
  const tabPanes = document.querySelectorAll('.tab-pane');

  function activateTab(btn) {
    const targetId = btn.getAttribute('data-tab');
    tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-selected', active);
      b.setAttribute('aria-selected', String(active));
    });
    tabPanes.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % tabBtns.length
        : (idx - 1 + tabBtns.length) % tabBtns.length;
      activateTab(tabBtns[nextIdx]);
      tabBtns[nextIdx].focus();
    });
  });

  // 6. Explorer Tree Filter
  const treeItems = document.querySelectorAll('.tree-item[data-proj]');
  const projCards = document.querySelectorAll('[data-proj-card]');
  const projCardsWrap = document.getElementById('proj-cards');
  const explorerAddress = document.getElementById('explorer-address');
  const explorerCount = document.getElementById('explorer-count');

  treeItems.forEach((item) => {
    item.addEventListener('click', () => {
      const key = item.getAttribute('data-proj');
      const path = item.getAttribute('data-path');
      treeItems.forEach((t) => {
        const selected = t === item;
        t.classList.toggle('is-selected', selected);
        t.setAttribute('aria-selected', String(selected));
      });
      let visibleCount = 0;
      projCards.forEach((card) => {
        const match = key === 'all' || card.getAttribute('data-proj-card') === key;
        card.classList.toggle('is-hidden', !match);
        if (match) visibleCount += 1;
      });
      projCardsWrap?.classList.toggle('is-single', key !== 'all');
      if (explorerAddress && path) explorerAddress.textContent = path;
      if (explorerCount) explorerCount.textContent = `${visibleCount} object(s)`;
    });
  });

  // 7. Wallpaper Selector (Display Properties)
  const wpClasses = ['wp-teal', 'wp-clouds', 'wp-hills', 'wp-plus'];
  const wpPreview = document.getElementById('wp-preview');
  const wpOptions = document.querySelectorAll('.wp-option[data-wp]');

  function applyWallpaper(wp) {
    if (!wpClasses.includes(wp)) wp = 'wp-teal';
    document.body.classList.remove(...wpClasses);
    document.body.classList.add(wp);
    if (wpPreview) {
      wpPreview.classList.remove(...wpClasses);
      wpPreview.classList.add(wp);
    }
    wpOptions.forEach((opt) => {
      const selected = opt.getAttribute('data-wp') === wp;
      opt.classList.toggle('is-selected', selected);
      opt.setAttribute('aria-selected', String(selected));
    });
    try {
      localStorage.setItem('ibrohim-wp', wp);
    } catch {
      // ignore storage errors
    }
  }

  try {
    const savedWp = localStorage.getItem('ibrohim-wp');
    if (savedWp) applyWallpaper(savedWp);
  } catch {
    // ignore
  }

  wpOptions.forEach((opt) => {
    opt.addEventListener('click', () => applyWallpaper(opt.getAttribute('data-wp')));
  });

  // 8. Start Menu & Desktop Context Menu
  function closeMenus() {
    if (startMenu) startMenu.hidden = true;
    startBtn?.setAttribute('aria-expanded', 'false');
    if (contextMenu) contextMenu.hidden = true;
  }

  startBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = startMenu.hidden;
    closeMenus();
    startMenu.hidden = !willOpen;
    startBtn.setAttribute('aria-expanded', String(willOpen));
  });

  document.querySelectorAll('[data-start-open], [data-ctx-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-start-open') || btn.getAttribute('data-ctx-open');
      openWindow(id);
      closeMenus();
    });
  });

  desktop?.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.win95-window')) return;
    e.preventDefault();
    closeMenus();
    if (!contextMenu) return;
    contextMenu.hidden = false;
    const x = Math.min(e.clientX, window.innerWidth - 220);
    const y = Math.min(e.clientY, window.innerHeight - 190);
    contextMenu.style.left = `${x}px`;
    contextMenu.style.top = `${y}px`;
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#start-menu') && e.target !== startBtn && !e.target.closest('#context-menu')) {
      closeMenus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenus();
    }
  });

  // 9. Copy Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email') || 'ibo.bahritidinov@gmail.com';
    const orig = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
    } catch {
      copyEmailBtn.textContent = email;
    }
    setTimeout(() => {
      copyEmailBtn.textContent = orig;
    }, 1600);
  });

  // 10. MS-DOS Prompt
  const dosForm = document.getElementById('dos-form');
  const dosInput = document.getElementById('dos-input');
  const dosOutput = document.getElementById('dos-output');

  const dosCmds = {
    help: 'Commands: help, whoami, projects, awards, contact, wallpaper, cls',
    whoami: 'Ibrohim Bahritidinov | INHA CS Tashkent | React, TS, Python, Rust & Robotics',
    projects: 'LAGRANGE Rx (MILP+AI) | MediaGit (FastCDC+Zstd) | EMBER | minesweeper-cli',
    awards: '3rd National AI Hackathon (2026) | 1st Oogway Lab (2026) | 1st Farovon Lab | 2x NASA Global Nominee',
    contact: 'ibo.bahritidinov@gmail.com | github.com/ibrohim-b | t.me/what_a_view',
  };

  dosForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = dosInput.value.trim();
    if (!raw) return;
    const key = raw.toLowerCase();

    if (key === 'cls' || key === 'clear') {
      dosOutput.innerHTML = '';
      dosInput.value = '';
      return;
    }

    const line1 = document.createElement('div');
    line1.textContent = `C:\\IBROHIM> ${raw}`;
    const line2 = document.createElement('div');

    if (key === 'wallpaper') {
      openWindow('win-display');
      line2.textContent = 'Opening Display Properties...';
    } else {
      line2.textContent = dosCmds[key] || `Bad command or file name: '${raw}'. Type 'help'.`;
    }

    dosOutput.appendChild(line1);
    dosOutput.appendChild(line2);
    dosOutput.scrollTop = dosOutput.scrollHeight;
    dosInput.value = '';
  });

  // Initial render
  renderTaskbar();
})();
