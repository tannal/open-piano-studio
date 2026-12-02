(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  const PREFS_KEY = 'pianoStudio.workspace.prefs.v1';
  const PROFILE_KEY = 'pianoStudio.workspace.profile.v1';
  const COMMENTS_KEY = 'pianoStudio.workspace.comments.v1';

  const DEFAULT_PREFS = {
    uiTheme: 'dark',     // 'dark' | 'light'
    chatDock: 'right',   // 'right' (Zed default) | 'left' (Antigravity)
    sidebarWidth: 260,
    chatWidth: 380,
    activeTab: 'stage',  // 'stage' | 'score' | 'comments'
    scoreView: 'staff',  // 'staff' (Grand Staff五线谱) | 'grid' (Bar Grid)
  };

  const DEFAULT_PROFILE = {
    name: 'Guest Pianist',
    handle: '@creator',
    plan: 'Local Studio',
  };

  function safeJsonParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback; } catch (e) { return fallback; }
  }

  class WorkspaceShell {
    constructor(app) {
      this.app = app;
      this.prefs = { ...DEFAULT_PREFS, ...safeJsonParse(localStorage.getItem(PREFS_KEY), {}) };
      this.profile = { ...DEFAULT_PROFILE, ...safeJsonParse(localStorage.getItem(PROFILE_KEY), {}) };
      this.comments = safeJsonParse(localStorage.getItem(COMMENTS_KEY), {});
      this.searchQuery = '';
    }

    init() {
      this._applyUiTheme();
      this._applyPaneWidths();
      this._renderProfileFooter();
      this._bindTabs();
      this._bindSplitters();
      this._bindSearch();
      this._bindQuickControls();
      this._bindMobileShell();
      this._bindSettingsModal();
      this._bindCommentsComposer();
      this.switchTab(this.prefs.activeTab || 'stage', false);
    }

    savePrefs() {
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs)); } catch (e) {}
    }

    saveProfile() {
      try { localStorage.setItem(PROFILE_KEY, JSON.stringify(this.profile)); } catch (e) {}
    }

    saveComments() {
      try { localStorage.setItem(COMMENTS_KEY, JSON.stringify(this.comments)); } catch (e) {}
    }

    _applyUiTheme() {
      const theme = this.prefs.uiTheme === 'light' ? 'light' : 'dark';
      document.body.setAttribute('data-ui-theme', theme);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#ffffff' : '#131314');
      const btn = document.getElementById('uiThemeToggleBtn');
      if (btn) {
        btn.title = theme === 'dark' ? 'Switch to Light Mode (ChatGPT/Zed style)' : 'Switch to Dark Mode (Antigravity/Gemini style)';
        btn.innerHTML = theme === 'dark'
          ? '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
          : '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
      this._syncSettingsModalState();
    }

    toggleUiTheme() {
      this.prefs.uiTheme = this.prefs.uiTheme === 'dark' ? 'light' : 'dark';
      this.savePrefs();
      this._applyUiTheme();
    }

    setChatDock(dock) {
      const target = dock === 'left' ? 'left' : 'right';
      this.prefs.chatDock = target;
      this.savePrefs();
      if (this.app) {
        this.app.state.chatDock = target;
        try { localStorage.setItem('pianoStudio.ui.chatDock', target); } catch (e) {}
        if (typeof this.app._applyLayoutPrefs === 'function') {
          this.app._applyLayoutPrefs();
        }
      }
      this._updateSplitterOrder();
      this._syncSettingsModalState();
    }

    _updateSplitterOrder() {
      const chatSplitter = document.getElementById('chatSplitter');
      if (!chatSplitter) return;
      const isRight = (this.app ? this.app.state.chatDock : this.prefs.chatDock) === 'right';
      const chatOpen = this.app ? this.app.state.historyOpen : true;
      chatSplitter.classList.toggle('hidden', !chatOpen);
      chatSplitter.style.order = isRight ? '3' : '2';

      const sidebarSplitter = document.getElementById('sidebarSplitter');
      if (sidebarSplitter && this.app) {
        const hasMulti = Object.keys(PianoStudio.songs || {}).length > 1;
        sidebarSplitter.classList.toggle('hidden', !hasMulti || this.app.state.sidebarFolded);
      }
    }

    _applyPaneWidths() {
      const sidebar = document.getElementById('songSidebar');
      const chat = document.getElementById('historyPanel');
      if (window.innerWidth >= 1280) {
        if (sidebar) sidebar.style.width = `${Math.max(200, Math.min(380, this.prefs.sidebarWidth))}px`;
        if (chat) chat.style.width = `${Math.max(300, Math.min(560, this.prefs.chatWidth))}px`;
      } else {
        if (sidebar) sidebar.style.width = '';
        if (chat) chat.style.width = '';
      }
    }

    _bindSplitters() {
      const leftSplitter = document.getElementById('sidebarSplitter');
      const chatSplitter = document.getElementById('chatSplitter');

      const attachDrag = (splitter, onMove, onReset) => {
        if (!splitter) return;
        splitter.addEventListener('dblclick', () => {
          onReset();
          this.savePrefs();
          this._applyPaneWidths();
        });
        splitter.addEventListener('mousedown', (ev) => {
          if (window.innerWidth < 1280) return;
          ev.preventDefault();
          splitter.classList.add('is-dragging');
          document.body.style.cursor = 'col-resize';
          document.body.style.userSelect = 'none';
          const startX = ev.clientX;
          const startSidebarW = this.prefs.sidebarWidth;
          const startChatW = this.prefs.chatWidth;

          const handleMove = (mEv) => {
            onMove(mEv.clientX - startX, startSidebarW, startChatW);
            this._applyPaneWidths();
          };
          const handleUp = () => {
            splitter.classList.remove('is-dragging');
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mouseup', handleUp);
            this.savePrefs();
          };
          window.addEventListener('mousemove', handleMove);
          window.addEventListener('mouseup', handleUp);
        });
      };

      attachDrag(
        leftSplitter,
        (dx, startSW) => { this.prefs.sidebarWidth = Math.max(200, Math.min(380, startSW + dx)); },
        () => { this.prefs.sidebarWidth = DEFAULT_PREFS.sidebarWidth; }
      );

      attachDrag(
        chatSplitter,
        (dx, _sw, startCW) => {
          const isRight = (this.app ? this.app.state.chatDock : this.prefs.chatDock) === 'right';
          const delta = isRight ? -dx : dx;
          this.prefs.chatWidth = Math.max(300, Math.min(560, startCW + delta));
        },
        () => { this.prefs.chatWidth = DEFAULT_PREFS.chatWidth; }
      );

      window.addEventListener('resize', () => this._applyPaneWidths());
    }

    _bindTabs() {
      document.querySelectorAll('[data-ws-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.switchTab(btn.dataset.wsTab, true);
        });
      });
    }

    switchTab(tabId, persist = true) {
      const valid = ['stage', 'score', 'comments'].includes(tabId) ? tabId : 'stage';
      this.prefs.activeTab = valid;
      if (persist) this.savePrefs();

      document.querySelectorAll('[data-ws-tab]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.wsTab === valid);
      });

      const views = {
        stage: document.getElementById('wsTabStage'),
        score: document.getElementById('wsTabScore'),
        comments: document.getElementById('wsTabComments'),
      };
      Object.entries(views).forEach(([k, el]) => {
        if (el) el.classList.toggle('hidden', k !== valid);
      });

      if (valid === 'score') this.renderScoreEditor();
      if (valid === 'comments') this.renderComments();
    }

    _bindSearch() {
      const input = document.getElementById('sidebarSearchInput');
      if (!input) return;
      input.addEventListener('input', (e) => {
        this.searchQuery = (e.target.value || '').trim().toLowerCase();
        if (this.app && typeof this.app._renderSongSidebar === 'function') {
          this.app._renderSongSidebar();
        }
      });
    }

    _bindQuickControls() {
      const themeBtn = document.getElementById('uiThemeToggleBtn');
      if (themeBtn) themeBtn.addEventListener('click', () => this.toggleUiTheme());

      // Secondary attach-MIDI button inside the floating pill chat composer
      const composerUploadBtn = document.getElementById('composerAttachMidiBtn');
      const midiInput = document.getElementById('midiFileInput');
      if (composerUploadBtn && midiInput) {
        composerUploadBtn.addEventListener('click', () => midiInput.click());
      }

      // Score sub-view toggle (Grand Staff vs Bar Grid) + Print / PDF
      const staffBtn = document.getElementById('scoreViewStaffBtn');
      const gridBtn = document.getElementById('scoreViewGridBtn');
      const printBtn = document.getElementById('scorePrintBtn');
      if (staffBtn) {
        staffBtn.addEventListener('click', () => {
          this.prefs.scoreView = 'staff';
          this.savePrefs();
          this.renderScoreEditor();
        });
      }
      if (gridBtn) {
        gridBtn.addEventListener('click', () => {
          this.prefs.scoreView = 'grid';
          this.savePrefs();
          this.renderScoreEditor();
        });
      }
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          this.prefs.scoreView = 'staff';
          this.renderScoreEditor();
          window.print();
        });
      }
    }

    _bindMobileShell() {
      const backdrop = document.getElementById('mobileDrawerBackdrop');
      const sidebarToggle = document.getElementById('sidebarToggleBtn');
      const foldInside = document.getElementById('foldSidebarInsideBtn');
      const mobileTitleBtn = document.getElementById('mobileSongTitleBtn');
      const sidebarList = document.getElementById('songSidebarList');

      const setDrawer = (open) => {
        document.body.classList.toggle('mobile-drawer-open', !!open);
        if (backdrop) backdrop.classList.toggle('hidden', !open);
      };

      const isMobile = () => window.innerWidth < 1280;

      if (sidebarToggle) {
        sidebarToggle.addEventListener('click', (e) => {
          if (!isMobile()) return;
          e.stopImmediatePropagation();
          setDrawer(!document.body.classList.contains('mobile-drawer-open'));
        }, true);
      }
      if (foldInside) {
        foldInside.addEventListener('click', (e) => {
          if (!isMobile()) return;
          e.stopImmediatePropagation();
          setDrawer(false);
        }, true);
      }
      if (mobileTitleBtn) {
        mobileTitleBtn.addEventListener('click', () => setDrawer(true));
      }
      if (backdrop) {
        backdrop.addEventListener('click', () => setDrawer(false));
      }
      if (sidebarList) {
        sidebarList.addEventListener('click', () => {
          if (isMobile()) setTimeout(() => setDrawer(false), 60);
        });
      }

      // ChatGPT-style mobile segmented switcher: Practice | Score | Chat
      const setMobileView = (view) => {
        const v = ['practice', 'score', 'chat'].includes(view) ? view : 'practice';
        document.body.setAttribute('data-mobile-view', v);
        document.querySelectorAll('[data-mobile-nav]').forEach(btn => {
          btn.classList.toggle('is-active', btn.dataset.mobileNav === v);
        });
        if (v === 'practice') this.switchTab('stage', false);
        else if (v === 'score') this.switchTab('score', false);
      };

      document.querySelectorAll('[data-mobile-nav]').forEach(btn => {
        btn.addEventListener('click', () => setMobileView(btn.dataset.mobileNav));
      });
    }

    _syncMobileHeader() {
      if (!this.app || !this.app.song) return;
      const titleEl = document.getElementById('mobileSongTitle');
      const verEl = document.getElementById('mobileVersionPill');
      const keyEl = document.getElementById('mobileKeyBarPill');
      const turn = this.app.historyManager ? this.app.historyManager.getActiveTurn() : null;
      if (titleEl) titleEl.textContent = this.app.song.title;
      if (verEl) verEl.textContent = turn ? turn.id : 'v1';
      if (keyEl) {
        const tonic = (this.app.song.keySignature && this.app.song.keySignature.tonic) || 'C';
        const disp = PianoStudio.theory.formatDisplayNote(tonic);
        keyEl.textContent = this.app.state.showJianpu ? `1 = ${disp}` : `${disp} Maj`;
      }
    }

    _renderProfileFooter() {
      const nameEl = document.getElementById('accountDisplayName');
      const subEl = document.getElementById('accountSubLabel');
      const avatarEl = document.getElementById('accountAvatarInitials');
      if (nameEl) nameEl.textContent = this.profile.name || 'Guest Pianist';
      if (subEl) subEl.textContent = `${this.profile.handle || '@creator'} · ${this.profile.plan || 'Local Studio'}`;
      if (avatarEl) {
        const initials = (this.profile.name || 'GP')
          .split(/\s+/)
          .map(w => w[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
        avatarEl.textContent = initials || 'GP';
      }
    }

    _syncSettingsModalState() {
      const dockRightBtn = document.getElementById('wsDockRightOpt');
      const dockLeftBtn = document.getElementById('wsDockLeftOpt');
      const themeDarkBtn = document.getElementById('wsThemeDarkOpt');
      const themeLightBtn = document.getElementById('wsThemeLightOpt');
      const curDock = this.app ? this.app.state.chatDock : this.prefs.chatDock;

      const setOpt = (el, active) => {
        if (!el) return;
        el.classList.toggle('border-amber-400', active);
        el.classList.toggle('bg-amber-500/10', active);
        el.classList.toggle('border-slate-700/70', !active);
      };
      setOpt(dockRightBtn, curDock === 'right');
      setOpt(dockLeftBtn, curDock === 'left');
      setOpt(themeDarkBtn, this.prefs.uiTheme === 'dark');
      setOpt(themeLightBtn, this.prefs.uiTheme === 'light');
    }

    _bindSettingsModal() {
      const modal = document.getElementById('workspaceSettingsModal');
      const openBtns = [
        document.getElementById('workspaceSettingsBtn'),
        document.getElementById('accountProfileBtn'),
      ].filter(Boolean);
      const closeBtn = document.getElementById('wsSettingsCloseBtn');
      const saveBtn = document.getElementById('wsSettingsSaveBtn');
      const nameInput = document.getElementById('wsProfileNameInput');
      const handleInput = document.getElementById('wsProfileHandleInput');

      openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          if (nameInput) nameInput.value = this.profile.name || '';
          if (handleInput) handleInput.value = this.profile.handle || '';
          this._syncSettingsModalState();
          if (modal) modal.classList.remove('hidden');
        });
      });

      if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.add('hidden');
        });
      }

      const dockRightBtn = document.getElementById('wsDockRightOpt');
      const dockLeftBtn = document.getElementById('wsDockLeftOpt');
      const themeDarkBtn = document.getElementById('wsThemeDarkOpt');
      const themeLightBtn = document.getElementById('wsThemeLightOpt');

      if (dockRightBtn) dockRightBtn.addEventListener('click', () => this.setChatDock('right'));
      if (dockLeftBtn) dockLeftBtn.addEventListener('click', () => this.setChatDock('left'));
      if (themeDarkBtn) themeDarkBtn.addEventListener('click', () => { this.prefs.uiTheme = 'dark'; this.savePrefs(); this._applyUiTheme(); });
      if (themeLightBtn) themeLightBtn.addEventListener('click', () => { this.prefs.uiTheme = 'light'; this.savePrefs(); this._applyUiTheme(); });

      if (saveBtn && modal) {
        saveBtn.addEventListener('click', () => {
          const n = (nameInput && nameInput.value.trim()) || 'Guest Pianist';
          let h = (handleInput && handleInput.value.trim()) || '@creator';
          if (!h.startsWith('@')) h = '@' + h;
          this.profile.name = n;
          this.profile.handle = h;
          this.saveProfile();
          this._renderProfileFooter();
          this.renderComments();
          modal.classList.add('hidden');
        });
      }

      const openByokFromSettings = document.getElementById('wsOpenByokBtn');
      const byokBtn = document.getElementById('byokSettingsBtn');
      if (openByokFromSettings && byokBtn && modal) {
        openByokFromSettings.addEventListener('click', () => {
          modal.classList.add('hidden');
          byokBtn.click();
        });
      }

      // IndexedDB Creations Backup / Restore (Zero-Data-Loss Safety Net)
      const exportBackupBtn = document.getElementById('wsExportBackupBtn');
      const importBackupBtn = document.getElementById('wsImportBackupBtn');
      const importBackupInput = document.getElementById('wsImportBackupInput');
      if (exportBackupBtn) {
        exportBackupBtn.addEventListener('click', async () => {
          if (!PianoStudio.mcpTools) return;
          const json = await PianoStudio.mcpTools.exportAllUserCreations();
          if (!json) return;
          const blob = new Blob([json], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `open-piano-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
          URL.revokeObjectURL(url);
        });
      }
      if (importBackupBtn && importBackupInput) {
        importBackupBtn.addEventListener('click', () => importBackupInput.click());
        importBackupInput.addEventListener('change', async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file || !PianoStudio.mcpTools) return;
          try {
            const text = await file.text();
            const n = await PianoStudio.mcpTools.importUserCreations(text, this.app);
            alert(`Restored ${n} song(s) & variant histories into IndexedDB.`);
          } catch (err) {
            alert(`Backup import failed: ${err.message}`);
          } finally {
            importBackupInput.value = '';
          }
        });
      }
    }

    // --- Score Tab: Standard Piano Grand Staff (五线谱) + Bar Grid ---
    renderScoreEditor() {
      const staffView = document.getElementById('scoreGrandStaffView');
      const grid = document.getElementById('scoreBarsGrid');
      const metaEl = document.getElementById('scoreEditorMeta');
      const staffBtn = document.getElementById('scoreViewStaffBtn');
      const gridBtn = document.getElementById('scoreViewGridBtn');
      if (!this.app || !this.app.song) return;

      const song = this.app.song;
      const bars = song.bars || [];
      const activeIdx = this.app.state.barIdx || 0;
      const view = this.prefs.scoreView === 'grid' ? 'grid' : 'staff';

      if (staffBtn) staffBtn.classList.toggle('is-active', view === 'staff');
      if (gridBtn) gridBtn.classList.toggle('is-active', view === 'grid');
      if (staffView) staffView.classList.toggle('hidden', view !== 'staff');
      if (grid) grid.classList.toggle('hidden', view !== 'grid');

      if (metaEl) {
        const turn = this.app.historyManager ? this.app.historyManager.getActiveTurn() : null;
        const keyLabel = (song.keySignature && song.keySignature.label) || 'C Major';
        metaEl.textContent = `${keyLabel} · ${bars.length} measures · ${song.bpm || 72} BPM · ${turn ? `v${turn.version} (${turn.timestamp})` : 'v1'} · Click any measure to jump`;
      }

      if (view === 'staff' && staffView && PianoStudio.staffRenderer) {
        PianoStudio.staffRenderer.renderGrandStaffScore(staffView, song, {
          activeBarIdx: activeIdx,
          showJianpu: !!this.app.state.showJianpu,
          barsPerSystem: 4,
          formatChord: (c) => (typeof this.app.formatChordForUI === 'function' ? this.app.formatChordForUI(c) : c),
          onBarClick: (barIdx) => {
            this.app.jumpToBar(barIdx);
            this.renderScoreEditor();
          },
        });
        return;
      }

      if (!grid) return;
      const { getItemNotes } = PianoStudio.theory;

      grid.innerHTML = '';
      let lastSection = null;

      bars.forEach((bar, idx) => {
        if (bar.section !== lastSection) {
          lastSection = bar.section;
          const secHeader = document.createElement('div');
          secHeader.className = 'col-span-full flex items-center gap-2 pt-2 first:pt-0';
          secHeader.innerHTML = `
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-400">${bar.section || 'Section'}</span>
            <div class="flex-1 h-px" style="background: var(--border-subtle);"></div>
          `;
          grid.appendChild(secHeader);
        }

        const isCurrent = idx === activeIdx;
        const card = document.createElement('div');
        card.className = `ws-card rounded-xl p-2.5 flex flex-col gap-1.5 cursor-pointer transition ${
          isCurrent ? 'ring-2 ring-amber-400/70' : 'hover:border-amber-400/40'
        }`;

        const fmtN = (n) => (typeof this.app.formatNoteForUI === 'function' ? this.app.formatNoteForUI(n) : n);
        const fmtC = (c) => (typeof this.app.formatChordForUI === 'function' ? this.app.formatChordForUI(c) : c);
        const rhPreview = (bar.rh || []).slice(0, 6).map(it => getItemNotes(it).map(fmtN).join('+')).join(' ');
        const lhPreview = (bar.lh || []).slice(0, 4).map(it => getItemNotes(it).map(fmtN).join('+')).join(' ');
        const chordDisp = fmtC(bar.chord || '—');

        card.innerHTML = `
          <div class="flex items-center justify-between gap-1">
            <span class="font-mono text-[10px] ws-text-muted">B${String(bar.barNumber || idx + 1).padStart(2, '0')}</span>
            <span class="ws-badge-lh font-mono text-xs font-bold px-1.5 py-0.5 rounded">${chordDisp}</span>
          </div>
          <div class="font-mono text-[10px] ws-text-rh truncate" title="RH: ${rhPreview}">RH: ${rhPreview || 'rest'}</div>
          <div class="font-mono text-[10px] ws-text-secondary truncate" title="LH: ${lhPreview}">LH: ${lhPreview || 'rest'}</div>
        `;

        card.addEventListener('click', () => {
          this.app.jumpToBar(idx);
          this.switchTab('stage', true);
        });
        grid.appendChild(card);
      });
    }

    // --- Comments & Practice Notes Tab (Local-first, ready for future user accounts & cloud sync) ---
    _bindCommentsComposer() {
      const form = document.getElementById('commentForm');
      const input = document.getElementById('commentInput');
      if (!form || !input) return;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text || !this.app || !this.app.song) return;

        const songId = this.app.song.id;
        const turn = this.app.historyManager ? this.app.historyManager.getActiveTurn() : null;
        const barNum = (this.app.state.barIdx || 0) + 1;

        if (!Array.isArray(this.comments[songId])) this.comments[songId] = [];
        this.comments[songId].unshift({
          id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          songId,
          versionId: turn ? `v${turn.version}` : 'v1',
          barNumber: barNum,
          author: this.profile.name || 'Guest Pianist',
          handle: this.profile.handle || '@creator',
          text,
          createdAt: new Date().toLocaleString(),
        });
        this.saveComments();
        input.value = '';
        this.renderComments();
      });
    }

    renderComments() {
      const list = document.getElementById('commentsList');
      const countBadge = document.getElementById('commentsTabCount');
      const contextHint = document.getElementById('commentContextHint');
      if (!this.app || !this.app.song) return;

      const songId = this.app.song.id;
      const items = Array.isArray(this.comments[songId]) ? this.comments[songId] : [];
      const turn = this.app.historyManager ? this.app.historyManager.getActiveTurn() : null;
      const barNum = (this.app.state.barIdx || 0) + 1;

      if (countBadge) {
        countBadge.textContent = items.length > 0 ? String(items.length) : '';
        countBadge.classList.toggle('hidden', items.length === 0);
      }
      if (contextHint) {
        contextHint.textContent = `Posting as ${this.profile.name} (${this.profile.handle}) · tagged ${turn ? `v${turn.version}` : 'v1'} · Bar ${barNum}`;
      }
      if (!list) return;

      list.innerHTML = '';
      if (items.length === 0) {
        list.innerHTML = `
          <div class="ws-card rounded-2xl p-6 text-center">
            <div class="text-sm font-semibold ws-text-primary">No comments or practice notes yet</div>
            <p class="text-xs ws-text-muted mt-1">Leave a fingering tip, tempo reminder, or arrangement critique for this song. Stored locally today — schema ready for user accounts &amp; community sync.</p>
          </div>
        `;
        return;
      }

      items.forEach(item => {
        const el = document.createElement('div');
        el.className = 'ws-card rounded-2xl p-3.5 flex flex-col gap-2';
        const initials = (item.author || 'GP').split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
        el.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 font-bold text-[11px] flex items-center justify-center shrink-0">${initials}</div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-semibold ws-text-primary truncate">${item.author}</span>
                  <span class="text-[10px] ws-text-muted">${item.handle}</span>
                </div>
                <div class="text-[10px] ws-text-muted">${item.createdAt}</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" class="comment-jump-btn font-mono text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25 cursor-pointer" data-bar="${item.barNumber}">${item.versionId} · Bar ${item.barNumber}</button>
              <button type="button" class="comment-del-btn ws-icon-btn px-1.5 py-0.5 text-[11px]" title="Delete note">✕</button>
            </div>
          </div>
          <p class="text-xs ws-text-primary leading-relaxed whitespace-pre-wrap">${item.text.replace(/</g, '&lt;')}</p>
        `;
        el.querySelector('.comment-jump-btn').addEventListener('click', () => {
          this.app.jumpToBar(Math.max(0, (item.barNumber || 1) - 1));
          this.switchTab('stage', true);
        });
        el.querySelector('.comment-del-btn').addEventListener('click', () => {
          this.comments[songId] = items.filter(c => c.id !== item.id);
          this.saveComments();
          this.renderComments();
        });
        list.appendChild(el);
      });
    }

    onSongOrVersionChanged() {
      this._updateSplitterOrder();
      this._syncMobileHeader();
      this.renderComments();
      if (this.prefs.activeTab === 'score') {
        this.renderScoreEditor();
      }
    }
  }

  PianoStudio.WorkspaceShell = WorkspaceShell;
})(window);
