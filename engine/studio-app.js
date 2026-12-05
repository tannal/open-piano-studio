(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  const DYNAMIC_VELOCITY = {
    pp: 0.34,
    p:  0.46,
    mp: 0.58,
    mf: 0.72,
    f:  0.88,
    ff: 0.96,
  };

  const BEAT_LABELS = ['1', '1&', '2', '2&', '3', '3&', '4', '4&'];

  class PianoRollStudioApp {
    constructor() {
      this.pianoEngine = new PianoStudio.GrandPianoEngine();
      this.historyManager = PianoStudio.SongHistoryManager ? new PianoStudio.SongHistoryManager() : null;
      this.keyboardView = null;
      this.song = null;
      this.sections = [];
      this.chatMessagesBySong = new Map();

      this.state = {
        barIdx: 0,
        beatIdx: 0,
        isPlaying: false,
        tempoPct: 100,
        practiceMode: 'both', // 'both' | 'lh' | 'rh'
        loopSection: false,
        sustainPedal: true,
        showJianpu: true, // Default: 1-7 numbered notation (movable-do relative to key tonic)
        historyOpen: true,
        sidebarFolded: false,
        chatDock: 'right', // 'right' (Zed default) | 'left' (Antigravity)
        timerId: null,
        activeLhMidis: new Set(),
        activeRhMidis: new Set(),
        strikeMidis: new Set(),
      };
    }

    async init(initialSongId) {
      const keyboardContainer = document.getElementById('pianoKeyboard');
      this.keyboardView = new PianoStudio.PianoKeyboardView(keyboardContainer, (noteStr) => {
        this.auditionNotes([noteStr]);
      });

      // Restore any user-uploaded MIDI songs & paid DeepSeek variants saved in IndexedDB
      if (PianoStudio.songStore) {
        const savedSongs = await PianoStudio.songStore.loadAllSongs();
        savedSongs.forEach(s => PianoStudio.registerSong(s));
      }

      this._initControls();
      if (PianoStudio.WorkspaceShell) {
        this.workspaceShell = new PianoStudio.WorkspaceShell(this);
        this.workspaceShell.init();
      }
      this._populateSongSwitcher();

      const songs = PianoStudio.songs || {};
      const songIds = Object.keys(songs);
      const urlSong = new URLSearchParams(window.location.search).get('song');
      let lastSongId = null;
      try { lastSongId = window.localStorage.getItem('pianoStudio.ui.lastSongId'); } catch (e) {}
      const targetId = (urlSong && songs[urlSong])
        ? urlSong
        : (initialSongId && songs[initialSongId])
          ? initialSongId
          : (lastSongId && songs[lastSongId])
            ? lastSongId
            : songIds[0];

      if (targetId) {
        this.loadSong(targetId, false);
      }
    }

    _populateSongSwitcher() {
      const select = document.getElementById('songSwitcher');
      const sidebarList = document.getElementById('songSidebarList');
      const sidebarEl = document.getElementById('songSidebar');
      const songs = PianoStudio.songs || {};
      const ids = Object.keys(songs);

      if (select) {
        if (ids.length <= 1) {
          select.parentElement.classList.add('hidden');
        } else {
          select.innerHTML = '';
          ids.forEach(id => {
            const s = songs[id];
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = s.title + (s.subtitle ? ` (${s.subtitle})` : '');
            select.appendChild(opt);
          });
          select.addEventListener('change', (e) => {
            this.loadSong(e.target.value, true);
          });
        }
      }

      if (sidebarEl && ids.length <= 1) {
        sidebarEl.classList.add('hidden');
      }
      if (sidebarList) {
        this._renderSongSidebar();
      }
    }

    _renderSongSidebar() {
      const list = document.getElementById('songSidebarList');
      if (!list) return;
      const songs = PianoStudio.songs || {};
      const q = (this.workspaceShell && this.workspaceShell.searchQuery) || '';
      const ids = Object.keys(songs).filter(id => {
        if (!q) return true;
        const s = songs[id];
        return `${s.title || ''} ${s.subtitle || ''} ${s.artist || ''}`.toLowerCase().includes(q);
      });
      list.innerHTML = '';

      if (ids.length === 0) {
        list.innerHTML = '<div class="px-2.5 py-4 text-xs ws-text-muted text-center">No matching songs</div>';
        return;
      }

      const uploadedIds = ids.filter(id => songs[id] && songs[id].isUploaded);
      const curatedIds = ids.filter(id => !(songs[id] && songs[id].isUploaded));

      const renderGroup = (label, groupIds) => {
        if (!groupIds.length) return;
        const heading = document.createElement('div');
        heading.className = 'px-2.5 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider ws-text-muted';
        heading.textContent = label;
        list.appendChild(heading);

        groupIds.forEach(id => {
          const s = songs[id];
          const isCurrent = this.song && this.song.id === id;
          const turnCount = Array.isArray(s.history) && s.history.length ? s.history.length : 1;
          const row = document.createElement('div');
          row.className = `ws-nav-item w-full flex items-center gap-1 ${isCurrent ? 'is-active' : ''}`;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'flex-1 min-w-0 text-left px-2.5 py-2 cursor-pointer';
          btn.innerHTML = `
            <div class="flex items-center justify-between gap-1.5">
              <span class="text-[13px] font-medium truncate">${s.title}</span>
              <span class="font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${isCurrent ? 'bg-amber-500/20 text-amber-400 font-semibold' : 'ws-text-muted'}">v${turnCount}</span>
            </div>
            ${s.artist ? `<div class="text-[11px] ws-text-muted truncate mt-0.5">${s.artist}</div>` : (s.subtitle ? `<div class="text-[11px] ws-text-muted truncate mt-0.5">${s.subtitle}</div>` : '')}
          `;
          btn.addEventListener('click', () => this.loadSong(id, true));
          row.appendChild(btn);

          if (s.isUploaded) {
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'ws-icon-btn px-1.5 py-1 mr-1 text-[11px] hover:text-rose-400 shrink-0';
            del.title = 'Remove uploaded song from local browser storage';
            del.textContent = '✕';
            del.addEventListener('click', async (ev) => {
              ev.stopPropagation();
              if (PianoStudio.songStore) await PianoStudio.songStore.deleteSong(id);
              delete PianoStudio.songs[id];
              this._populateSongSwitcher();
              if (this.song && this.song.id === id) {
                const nextId = Object.keys(PianoStudio.songs)[0];
                if (nextId) this.loadSong(nextId, true);
              }
            });
            row.appendChild(del);
          }
          list.appendChild(row);
        });
      };

      if (uploadedIds.length) renderGroup('My Creations', uploadedIds);
      renderGroup(uploadedIds.length ? 'Library' : 'Conversations & Songs', curatedIds);
    }

    loadSong(songId, updateUrl = true) {
      const songs = PianoStudio.songs || {};
      const song = songs[songId];
      if (!song) return;

      this.pausePlayback();
      this.pianoEngine.stopAll();

      this.song = song;
      if (this.historyManager) {
        const activeTurn = this.historyManager.loadForSong(song);
        if (activeTurn && activeTurn.snapshot) {
          this.song = {
            ...song,
            bars: activeTurn.snapshot.bars,
            bpm: activeTurn.snapshot.bpm || song.bpm,
            theme: activeTurn.snapshot.theme || song.theme,
          };
        }
      }
      this.state.barIdx = 0;
      this.state.beatIdx = 0;
      this.state.tempoPct = 100;
      let savedNotation = null;
      try { savedNotation = window.localStorage.getItem('pianoStudio.ui.notationMode'); } catch (e) {}
      this.state.showJianpu = savedNotation ? savedNotation === '1-7' : true;
      this.state.activeLhMidis.clear();
      this.state.activeRhMidis.clear();

      // Synchronously pre-load saved AI chat messages so they appear immediately on frame 0
      if (PianoStudio.chatStore && PianoStudio.chatStore.loadThreadSync) {
        const syncMsgs = PianoStudio.chatStore.loadThreadSync(songId);
        if (syncMsgs.length > 0) this.chatMessagesBySong.set(songId, syncMsgs);
      }

      this._rebuildSections();
      this._applySongMetaToDom();
      this._renderSongSidebar();
      this._renderHistoryPanel({ scrollMode: 'top' });
      this._hydrateChatThreadForSong(songId);
      this._renderStemMixer(true);

      const select = document.getElementById('songSwitcher');
      if (select) select.value = songId;

      const slider = document.getElementById('tempoSlider');
      if (slider) slider.value = '100';
      this._updateTempoReadout();
      this._updateJianpuButtonUI();

      this.keyboardView.build(this.song, this.state.showJianpu);
      this.renderAll();
      if (this.workspaceShell) this.workspaceShell.onSongOrVersionChanged();

      try { window.localStorage.setItem('pianoStudio.ui.lastSongId', songId); } catch (e) {}
      if (updateUrl && window.history && window.history.replaceState && window.location.protocol !== 'file:') {
        const url = new URL(window.location.href);
        url.searchParams.set('song', songId);
        window.history.replaceState({}, '', url.toString());
      }
    }

    _rebuildSections() {
      this.sections = [];
      this.song.bars.forEach((bar, idx) => {
        const existing = this.sections.find(s => s.name === bar.section);
        if (!existing) {
          this.sections.push({ name: bar.section, startIdx: idx, endIdx: idx, count: 1 });
        } else {
          existing.endIdx = idx;
          existing.count++;
        }
      });
    }

    _applySongMetaToDom() {
      const song = this.song;
      // Apply per-song visual theme (default: 'studio-dark')
      document.body.dataset.theme = song.theme || 'studio-dark';

      // Update header & document title
      document.title = `${song.title}${song.subtitle ? ' (' + song.subtitle + ')' : ''} — Anchor-Step Beat Ribbon Piano`;
      const titleEl = document.getElementById('songTitle');
      const subtitleEl = document.getElementById('songSubtitle');
      const artistEl = document.getElementById('songArtist');
      const keyBadgeEl = document.getElementById('keySigBadge');
      const colorShiftEl = document.getElementById('colorShiftBadge');
      const rangeLabelEl = document.getElementById('keyboardRangeLabel');
      const landmarkLegendEl = document.getElementById('landmarkLegend');

      if (titleEl) titleEl.textContent = song.title;
      if (subtitleEl) subtitleEl.textContent = song.subtitle || '';
      if (artistEl) artistEl.textContent = song.artist ? `· ${song.artist}` : '';
      if (keyBadgeEl) {
        const tonic = (song.keySignature && song.keySignature.tonic) || 'C';
        const tonicDisp = PianoStudio.theory.formatDisplayNote(tonic);
        keyBadgeEl.textContent = this.state.showJianpu
          ? `1 = ${tonicDisp}`
          : song.keySignature.label;
      }
      if (colorShiftEl) colorShiftEl.textContent = song.keySignature.colorShiftLabel || '✦ Color Shift';
      if (rangeLabelEl) {
        const r = song.keyboardRange || ['C2', 'F5'];
        rangeLabelEl.textContent = `${r[0]} — ${r[1]}`;
      }
      if (landmarkLegendEl) {
        const bk = (song.keySignature.blackKeys || []).map(PianoStudio.theory.formatDisplayNote);
        landmarkLegendEl.textContent = bk.length > 0
          ? `Key Signature Landmark (${bk.join(', ')})`
          : 'No Key Signature Accidentals';
      }
    }

    _applyHistoryTurn(turn) {
      if (!turn || !turn.snapshot) return;
      this.pausePlayback();
      this.pianoEngine.stopAll();
      this.song = {
        ...this.song,
        bars: turn.snapshot.bars,
        bpm: turn.snapshot.bpm || this.song.bpm,
        theme: turn.snapshot.theme || this.song.theme,
      };
      this.state.barIdx = Math.min(this.state.barIdx, this.song.bars.length - 1);
      this.state.beatIdx = 0;
      this.state.activeLhMidis.clear();
      this.state.activeRhMidis.clear();
      this._rebuildSections();
      this._applySongMetaToDom();
      this._updateTempoReadout();
      this.renderAll();
      this._renderHistoryPanel();
      if (this.workspaceShell) this.workspaceShell.onSongOrVersionChanged();
    }

    _escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    getChatMessages(songId) {
      const id = songId || (this.song && this.song.id);
      if (!id) return [];
      return this.chatMessagesBySong.get(id) || [];
    }

    async _hydrateChatThreadForSong(songId) {
      if (!songId || !PianoStudio.chatStore) return;
      try {
        const msgs = await PianoStudio.chatStore.loadThread(songId);
        this.chatMessagesBySong.set(songId, Array.isArray(msgs) ? msgs : []);
        if (this.song && this.song.id === songId) {
          this._renderHistoryPanel({ scrollMode: 'preserve' });
        }
      } catch (e) {
        console.warn('[StudioApp] Failed to hydrate chat thread:', e);
      }
    }

    async _appendPersistedChatMessage(songId, msg) {
      if (!songId || !msg) return [];
      const entry = {
        id: msg.id || `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ts: msg.ts || Date.now(),
        ...msg,
      };
      const existing = this.chatMessagesBySong.get(songId) || [];
      const updated = [...existing, entry];
      this.chatMessagesBySong.set(songId, updated);
      if (PianoStudio.chatStore) {
        await PianoStudio.chatStore.saveThread(songId, updated);
      }
      return updated;
    }

    async processChatCommand(rawPrompt) {
      if (!this.historyManager || !this.song) return;
      const text = (rawPrompt || '').trim();
      if (!text) return;

      const songId = this.song.id;
      const activeTurn = this.historyManager.getActiveTurn();
      const activeVersionId = activeTurn ? activeTurn.id : 'v1';

      // 1. If BYOK DeepSeek API Key is configured, run the Skill + Browser MCP Tool Agent Loop!
      if (PianoStudio.byok && PianoStudio.byok.isConfigured() && PianoStudio.byok.runAgentTurnWithSkillAndTools) {
        const sendBtn = document.getElementById('chatSendBtn');
        const origHtml = sendBtn ? sendBtn.innerHTML : '↑';
        if (sendBtn) { sendBtn.textContent = '…'; sendBtn.disabled = true; }

        // Capture prior persisted chat history BEFORE appending the new user message
        const priorChatHistory = [...this.getChatMessages(songId)];

        // Persist user prompt immediately to IndexedDB so it is never lost
        await this._appendPersistedChatMessage(songId, {
          role: 'user',
          content: text,
          activeVersionId,
        });
        this._renderHistoryPanel({ scrollMode: 'bottom' });

        // Live agent progress bubble inside chatbox
        const thread = document.getElementById('historyThread');
        let statusEl = null;
        if (thread) {
          statusEl = document.createElement('div');
          statusEl.className = 'ws-card rounded-xl px-3 py-2 text-[11px] ws-text-secondary font-mono animate-pulse';
          statusEl.textContent = '✦ Starting Arranger Skill + MCP Tools…';
          thread.appendChild(statusEl);
          thread.scrollTop = thread.scrollHeight;
        }

        try {
          const result = await PianoStudio.byok.runAgentTurnWithSkillAndTools(
            this,
            text,
            (msg) => {
              if (statusEl) {
                statusEl.textContent = msg;
                if (thread) thread.scrollTop = thread.scrollHeight;
              }
            },
            priorChatHistory
          );
          if (statusEl) statusEl.remove();

          // ALWAYS persist the full assistant reply, tool call trace & token usage to IndexedDB!
          await this._appendPersistedChatMessage(songId, {
            role: 'assistant',
            content: result.reply,
            model: result.model,
            rounds: result.rounds,
            latencyMs: result.latencyMs,
            usage: result.usage,
            toolCalls: result.toolCalls || [],
            createdVersionIds: result.createdVersionIds || [],
            activeVersionId: (this.historyManager.getActiveTurn() && this.historyManager.getActiveTurn().id) || activeVersionId,
          });
          this._renderHistoryPanel({ scrollMode: 'bottom' });
          if (sendBtn) { sendBtn.innerHTML = origHtml; sendBtn.disabled = false; }
          return;
        } catch (err) {
          if (statusEl) statusEl.remove();
          if (sendBtn) { sendBtn.innerHTML = origHtml; sendBtn.disabled = false; }
          await this._appendPersistedChatMessage(songId, {
            role: 'error',
            content: `DeepSeek Agent error: ${err.message}. Check your API Key / Base URL in Key settings.`,
            activeVersionId,
          });
          this._renderHistoryPanel({ scrollMode: 'bottom' });
          return;
        }
      }

      // Prompt user to configure BYOK DeepSeek Key when none is set
      await this._appendPersistedChatMessage(songId, {
        role: 'user',
        content: text,
        activeVersionId,
      });
      await this._appendPersistedChatMessage(songId, {
        role: 'error',
        content: '请先点击上方 "Set Key" 配置你的 DeepSeek API Key，即可使用 Arranger Skill + MCP 工具对话编曲（所有对话与结果都会自动持久保存到 IndexedDB）。',
        activeVersionId,
      });
      this._renderHistoryPanel({ scrollMode: 'bottom' });
    }

    _renderHistoryPanel({ scrollMode = 'preserve' } = {}) {
      const badge = document.getElementById('historyVersionBadge');
      const thread = document.getElementById('historyThread');
      const chatSongTitle = document.getElementById('chatSongTitle');
      if (!this.historyManager) return;

      const turns = this.historyManager.getTurns();
      const activeIdx = this.historyManager.activeIdx;
      const activeTurn = this.historyManager.getActiveTurn();

      if (badge && activeTurn) {
        badge.textContent = `v${activeTurn.version} / ${turns.length}`;
      }
      if (chatSongTitle && this.song) {
        chatSongTitle.textContent = this.song.title;
      }
      if (!thread) return;

      const prevScrollTop = thread.scrollTop;
      thread.innerHTML = '';

      // If this song has saved AI chat messages, show a 1-tap jump pill at the top (especially helpful on mobile!)
      const chatMsgs = this.song ? this.getChatMessages(this.song.id) : [];
      if (chatMsgs.length > 0) {
        const jumpBar = document.createElement('button');
        jumpBar.type = 'button';
        jumpBar.className = 'w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/30 text-sky-400 text-[11px] font-medium cursor-pointer transition';
        jumpBar.innerHTML = `<span>✦ 已保存 ${chatMsgs.length} 条 DeepSeek 对话</span><span class="font-mono text-[10px]">直达底部 ↓</span>`;
        jumpBar.addEventListener('click', () => {
          thread.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' });
        });
        thread.appendChild(jumpBar);
      }

      let activeCardEl = null;
      turns.forEach((turn, idx) => {
        const isActive = idx === activeIdx;
        const wrap = document.createElement('div');
        wrap.className = 'flex flex-col gap-1.5';
        if (isActive) {
          wrap.dataset.activeTurn = 'true';
          activeCardEl = wrap;
        }

        const tagsHtml = (turn.tags || [])
          .map(t => `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700/70">${t}</span>`)
          .join('');

        const deleteBtnHtml = turn.isLocalEdit
          ? `<button type="button" class="delete-turn-btn text-[10px] text-rose-400/80 hover:text-rose-300 px-1.5 py-0.5 rounded cursor-pointer" title="Delete this version">✕</button>`
          : '';

        let lintBadgeHtml = '';
        if (PianoStudio.linter && turn.snapshot && turn.snapshot.bars) {
          const lint = PianoStudio.linter.lintBars(turn.snapshot.bars, this.song);
          const colorCls = lint.grade === 'S'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
            : lint.grade === 'A'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40'
              : lint.grade === 'B'
                ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                : 'bg-rose-500/20 text-rose-300 border-rose-400/40';
          lintBadgeHtml = `<button type="button" class="inspect-turn-btn font-mono text-[10px] px-1.5 py-0.5 rounded border cursor-pointer transition ${colorCls}" title="Inspect Music Linter & LLM Ops Trace">${lint.grade}·${lint.healthScore}</button>`;
        }

        wrap.innerHTML = `
          <!-- User prompt bubble (right-aligned, ChatGPT/Antigravity style) -->
          <div class="flex justify-end">
            <div class="ws-user-bubble max-w-[90%] px-3.5 py-2 text-[12.5px] leading-relaxed">
              ${turn.userPrompt}
            </div>
          </div>
          <!-- Arranger response & version card (left-aligned) -->
          <div class="ws-card rounded-2xl p-3 transition ${
            isActive
              ? 'ring-1 ring-amber-400/60'
              : 'hover:border-amber-400/35'
          }">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${isActive ? 'bg-amber-400 text-slate-950' : 'ws-elevated ws-text-secondary'}">${turn.id}</span>
                <span class="text-[11px] ws-text-muted truncate">${turn.timestamp || ''}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                ${lintBadgeHtml}
                ${deleteBtnHtml}
                <button type="button" class="checkout-turn-btn text-[11px] font-semibold px-2 py-0.5 rounded-lg cursor-pointer transition ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-400/35'
                    : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 border border-sky-400/30'
                }">${isActive ? '● Active' : 'Load ' + turn.id}</button>
              </div>
            </div>
            <p class="text-[12.5px] ws-text-secondary leading-relaxed">${turn.assistantSummary}</p>
            ${tagsHtml ? `<div class="flex flex-wrap gap-1 mt-2">${tagsHtml}</div>` : ''}
          </div>
        `;

        wrap.querySelector('.checkout-turn-btn').addEventListener('click', () => {
          const t = this.historyManager.checkout(idx);
          this._applyHistoryTurn(t);
        });
        const inspectBtn = wrap.querySelector('.inspect-turn-btn');
        if (inspectBtn) {
          inspectBtn.addEventListener('click', () => this.openObservabilityModal(idx));
        }
        const delBtn = wrap.querySelector('.delete-turn-btn');
        if (delBtn) {
          delBtn.addEventListener('click', () => {
            const nextActive = this.historyManager.deleteTurn(idx);
            if (nextActive) this._applyHistoryTurn(nextActive);
          });
        }
        thread.appendChild(wrap);
      });

      // Render persisted DeepSeek AI conversation messages for this song (NEVER lost on refresh or version switch!)
      if (chatMsgs.length > 0) {
        const divider = document.createElement('div');
        divider.className = 'flex items-center justify-between gap-2 pt-3 pb-1 border-t ws-divider';
        divider.innerHTML = `
          <span class="text-[10px] font-bold uppercase tracking-wider ws-text-muted">✦ AI Conversation · ${chatMsgs.length} saved</span>
          <button type="button" class="clear-chat-thread-btn text-[10px] ws-text-muted hover:text-rose-400 px-1.5 py-0.5 rounded cursor-pointer transition">Clear Chat</button>
        `;
        const clearBtn = divider.querySelector('.clear-chat-thread-btn');
        if (clearBtn) {
          clearBtn.addEventListener('click', async () => {
            if (!this.song) return;
            if (!window.confirm('Clear saved AI chat messages for this song? (Your piano versions will remain intact.)')) return;
            this.chatMessagesBySong.set(this.song.id, []);
            if (PianoStudio.chatStore) await PianoStudio.chatStore.clearThread(this.song.id);
            this._renderHistoryPanel({ scrollMode: 'preserve' });
          });
        }
        thread.appendChild(divider);

        chatMsgs.forEach((msg) => {
          const item = document.createElement('div');
          item.className = 'flex flex-col gap-1';
          const timeLabel = msg.ts ? new Date(msg.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

          if (msg.role === 'user') {
            item.innerHTML = `
              <div class="flex justify-end">
                <div class="ws-user-bubble max-w-[92%] px-3.5 py-2 text-[12.5px] leading-relaxed whitespace-pre-wrap">${this._escapeHtml(msg.content)}</div>
              </div>
              <div class="flex justify-end pr-1">
                <span class="text-[10px] ws-text-muted font-mono">${this._escapeHtml(msg.activeVersionId || '')}${timeLabel ? ' · ' + timeLabel : ''}</span>
              </div>
            `;
          } else if (msg.role === 'error') {
            item.innerHTML = `
              <div class="rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-wrap bg-rose-500/10 border border-rose-500/30 text-rose-300">
                ${this._escapeHtml(msg.content)}
              </div>
            `;
          } else {
            const u = msg.usage || {};
            const totalTok = Number(u.totalTokens || 0);
            const cachePct = u.promptTokens > 0 && u.cacheHitTokens > 0
              ? ` · ${Math.round((u.cacheHitTokens / u.promptTokens) * 100)}% cache`
              : '';
            const latStr = msg.latencyMs ? `${(msg.latencyMs / 1000).toFixed(1)}s` : '';
            const metaBits = [
              msg.model || 'deepseek',
              latStr,
              totalTok > 0 ? `${totalTok.toLocaleString()} tok${cachePct}` : '',
              timeLabel,
            ].filter(Boolean).join(' · ');

            const tcs = Array.isArray(msg.toolCalls) ? msg.toolCalls : [];
            const toolDetailsHtml = tcs.length > 0
              ? `<details class="mt-2 rounded-xl ws-elevated border ws-divider px-2.5 py-1.5 text-[11px]">
                   <summary class="cursor-pointer font-mono ws-text-secondary select-none">🔧 Tool Calls (${tcs.length}) · ${tcs.map(t => this._escapeHtml(t.tool)).join(', ')}</summary>
                   <div class="mt-2 space-y-1.5 font-mono text-[10px] max-h-56 overflow-y-auto">
                     ${tcs.map(t => `
                       <div class="rounded-lg p-1.5 border ws-divider bg-black/10">
                         <div class="flex items-center justify-between gap-2">
                           <span class="font-bold ${t.ok ? 'text-emerald-400' : 'text-rose-400'}">${t.ok ? '✓' : '✕'} ${this._escapeHtml(t.tool)}${t.label ? ` (${this._escapeHtml(t.label)})` : ''}</span>
                           <span class="ws-text-muted">${t.durationMs != null ? t.durationMs + 'ms' : ''}${t.saved ? ' · IndexedDB ✓' : ''}</span>
                         </div>
                         <div class="mt-1 ws-text-muted break-all">args: ${this._escapeHtml(JSON.stringify(t.args || {}).slice(0, 260))}</div>
                         <div class="mt-0.5 ws-text-secondary break-all">res: ${this._escapeHtml(t.resultSummary || '')}</div>
                       </div>
                     `).join('')}
                   </div>
                 </details>`
              : '';

            const verIds = Array.isArray(msg.createdVersionIds) ? [...new Set(msg.createdVersionIds)] : [];
            const verButtonsHtml = verIds.length > 0
              ? `<div class="flex flex-wrap gap-1 mt-2">${verIds.map(vid =>
                  `<button type="button" data-jump-vid="${this._escapeHtml(vid)}" class="jump-created-ver-btn font-mono text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-400/35 cursor-pointer">Load ${this._escapeHtml(vid)}</button>`
                ).join('')}</div>`
              : '';

            item.innerHTML = `
              <div class="ws-card rounded-2xl p-3">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-sky-500/15 text-sky-400 border border-sky-400/30">DeepSeek</span>
                  <span class="text-[10px] ws-text-muted font-mono truncate">${this._escapeHtml(metaBits)}</span>
                </div>
                <div class="text-[12.5px] ws-text-primary leading-relaxed whitespace-pre-wrap">${this._escapeHtml(msg.content)}</div>
                ${verButtonsHtml}
                ${toolDetailsHtml}
              </div>
            `;

            item.querySelectorAll('.jump-created-ver-btn').forEach(btn => {
              btn.addEventListener('click', () => {
                const vid = btn.getAttribute('data-jump-vid');
                const targetIdx = turns.findIndex(t => t.id === vid);
                if (targetIdx >= 0) {
                  const t = this.historyManager.checkout(targetIdx);
                  this._applyHistoryTurn(t);
                }
              });
            });
          }

          thread.appendChild(item);
        });
      }

      // Keep focus on clicked version instead of jumping to bottom!
      if (scrollMode === 'bottom') {
        thread.scrollTop = thread.scrollHeight;
      } else if (scrollMode === 'top') {
        thread.scrollTop = 0;
      } else {
        thread.scrollTop = prevScrollTop;
        if (activeCardEl && typeof activeCardEl.scrollIntoView === 'function') {
          activeCardEl.scrollIntoView({ block: 'nearest' });
        }
      }
    }

    openObservabilityModal(selectedIdx) {
      const modal = document.getElementById('observabilityModal');
      if (!modal || !PianoStudio.linter || !this.historyManager || !this.song) return;

      const turns = this.historyManager.getTurns();
      const report = PianoStudio.linter.buildSongObservabilityReport(this.song, turns);
      this._lastObsReport = report;

      const avgBadge = document.getElementById('obsAvgBadge');
      const subEl = document.getElementById('obsSubtitle');
      const tbody = document.getElementById('obsTableBody');
      const diagTitle = document.getElementById('obsDiagTitle');
      const diagContent = document.getElementById('obsDiagContent');
      const traceTitle = document.getElementById('obsTraceTitle');
      const traceContent = document.getElementById('obsTraceContent');
      const tabTraceBtn = document.getElementById('obsTabTraceBtn');
      const tabScoreBtn = document.getElementById('obsTabScoreBtn');
      let activeRightTab = 'trace'; // 'trace' | 'score'
      let currentVersionObj = null;

      if (avgBadge) avgBadge.textContent = `Avg ${report.avgHealthScore}/100`;
      if (subEl) subEl.textContent = `${report.songTitle} · ${report.keySignature || ''} · ${report.totalBars} bars · ${report.versions.length} versions`;

      const focusIdx = typeof selectedIdx === 'number'
        ? Math.max(0, Math.min(report.versions.length - 1, selectedIdx))
        : this.historyManager.activeIdx;

      const renderRightPane = () => {
        const v = currentVersionObj;
        if (!v || !traceContent) return;
        const latStr = v.latencyMs != null ? ` · ${(v.latencyMs / 1000).toFixed(2)}s` : '';
        if (activeRightTab === 'score') {
          if (traceTitle) traceTitle.textContent = `Rendered Score (All ${v.lint.totalBars} Bars) — ${v.id} · ${v.label}`;
          traceContent.textContent = v.renderedScore || '';
        } else {
          if (traceTitle) traceTitle.textContent = `Raw MusicIR / Ops Trace — ${v.id} (${v.source}${latStr}${v.repaired ? ' · self-healed' : ''})`;
          traceContent.textContent = v.rawPatch
            ? JSON.stringify(v.rawPatch, null, 2)
            : '// No LLM trace attached (authored song or deterministic local version).';
        }
        if (tabTraceBtn && tabScoreBtn) {
          tabTraceBtn.className = activeRightTab === 'trace'
            ? 'px-2 py-0.5 rounded bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 text-[10px] font-semibold cursor-pointer'
            : 'px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-semibold cursor-pointer';
          tabScoreBtn.className = activeRightTab === 'score'
            ? 'px-2 py-0.5 rounded bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 text-[10px] font-semibold cursor-pointer'
            : 'px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-semibold cursor-pointer';
        }
      };

      if (tabTraceBtn) tabTraceBtn.onclick = () => { activeRightTab = 'trace'; renderRightPane(); };
      if (tabScoreBtn) tabScoreBtn.onclick = () => { activeRightTab = 'score'; renderRightPane(); };

      const renderDetail = (v) => {
        if (!v) return;
        currentVersionObj = v;
        const l = v.lint;
        if (diagTitle) diagTitle.textContent = `Linter Diagnostics — ${v.id} · ${v.label} (${l.grade} ${l.healthScore})`;
        if (diagContent) {
          const rows = [];
          rows.push(`<div class="text-slate-200">Bass Match: <b>${l.bassMatchRate}%</b> · Voice-Leading Avg Jump: <b>${l.avgVoiceLeadingJump} st</b></div>`);
          if (l.bassMismatchCount) {
            rows.push(`<div class="text-rose-300">✕ Bass Mismatches (${l.bassMismatchCount}): ${l.bassMismatchBars.map(x => `B${x.bar}[${x.chord}: got ${x.got}, exp ${x.expected}]`).join(', ')}</div>`);
          } else {
            rows.push(`<div class="text-emerald-300">✓ 0 Bass Mismatches</div>`);
          }
          if (l.minorClashCount) {
            rows.push(`<div class="text-rose-300">✕ Minor 3rd Clashes (${l.minorClashCount}): ${l.minorClashBars.map(x => `B${x.bar}[${x.chord}: ${x.note}]`).join(', ')}</div>`);
          } else {
            rows.push(`<div class="text-emerald-300">✓ 0 Minor-Chord Major-3rd Clashes</div>`);
          }
          if (l.melodyClashCount) {
            rows.push(`<div class="text-amber-300">⚠ Strong-Beat Melody Clashes (${l.melodyClashCount}): ${l.melodyClashBars.map(x => `B${x.bar}[${x.chord}: ${x.note}@${x.beat}]`).join(', ')}</div>`);
          } else {
            rows.push(`<div class="text-emerald-300">✓ 0 Strong-Beat Melody Clashes</div>`);
          }
          if (l.handSpanViolations) {
            rows.push(`<div class="text-amber-300">⚠ Hand Span > 10th (${l.handSpanViolations}): ${l.handSpanBars.map(x => `B${x.bar}[${x.hand}:${x.notes}=${x.span}st]`).join(', ')}</div>`);
          } else {
            rows.push(`<div class="text-emerald-300">✓ 0 Hand-Span Violations</div>`);
          }
          if (l.monotoneCollapseCount) {
            rows.push(`<div class="text-amber-300">⚠ Monotone Collapse (${l.monotoneCollapseCount}): ${l.monotoneCollapseBars.map(x => `B${x.bar}(×${x.repeatCount})`).join(', ')}</div>`);
          }
          diagContent.innerHTML = rows.join('');
        }
        renderRightPane();
      };

      if (tbody) {
        tbody.innerHTML = '';
        report.versions.forEach((v, i) => {
          const l = v.lint;
          const tr = document.createElement('tr');
          tr.className = `cursor-pointer hover:bg-slate-800/70 transition ${i === focusIdx ? 'bg-cyan-500/15' : ''}`;
          const lat = v.latencyMs != null ? ` ${(v.latencyMs / 1000).toFixed(1)}s` : '';
          const gradeCls = l.grade === 'S' ? 'text-emerald-300' : l.grade === 'A' ? 'text-cyan-300' : l.grade === 'B' ? 'text-amber-300' : 'text-rose-300';
          tr.innerHTML = `
            <td class="px-2.5 py-1.5 font-bold text-amber-300">${v.id}</td>
            <td class="px-2.5 py-1.5">${v.label}</td>
            <td class="px-2.5 py-1.5 text-slate-400">${v.source}${lat}</td>
            <td class="px-2.5 py-1.5 text-right">${v.bpm}</td>
            <td class="px-2.5 py-1.5 text-right font-bold ${gradeCls}">${l.grade} (${l.healthScore})</td>
            <td class="px-2.5 py-1.5 text-right">${l.bassMatchRate}%</td>
            <td class="px-2.5 py-1.5 text-right ${l.minorClashCount ? 'text-rose-300 font-bold' : 'text-slate-400'}">${l.minorClashCount}</td>
            <td class="px-2.5 py-1.5 text-right ${l.melodyClashCount ? 'text-amber-300' : 'text-slate-400'}">${l.melodyClashCount}</td>
            <td class="px-2.5 py-1.5 text-right ${l.handSpanViolations ? 'text-amber-300' : 'text-slate-400'}">${l.handSpanViolations}</td>
            <td class="px-2.5 py-1.5 text-right text-slate-400">${l.avgVoiceLeadingJump}</td>
          `;
          tr.addEventListener('click', () => {
            tbody.querySelectorAll('tr').forEach(r => r.classList.remove('bg-cyan-500/15'));
            tr.classList.add('bg-cyan-500/15');
            renderDetail(v);
          });
          tbody.appendChild(tr);
        });
      }

      renderDetail(report.versions[focusIdx]);
      modal.classList.remove('hidden');
    }

    auditionNotes(noteList) {
      if (!this.song || !noteList || noteList.length === 0) return;
      const { parseNote, formatDisplayNote, isBlackKey, getNoteRole } = PianoStudio.theory;
      const bar = this.song.bars[this.state.barIdx];
      const avgMidi = noteList.reduce((acc, n) => acc + parseNote(n).midi, 0) / noteList.length;

      this.pianoEngine.playNotes(noteList, {
        velocity: 0.74,
        durationSec: 1.0,
        isLH: avgMidi < 58,
      });

      noteList.forEach(n => {
        this.keyboardView.flashNote(n, this.state.activeLhMidis, this.state.activeRhMidis);
      });

      const primary = noteList[noteList.length - 1];
      const role = getNoteRole(primary, bar.chord, this.song);
      const hasBlack = noteList.some(isBlackKey);
      const blackTag = hasBlack ? ' · Black Key' : '';
      const displayLabel = noteList.map(formatDisplayNote).join(' + ');

      document.getElementById('noteInspector').innerHTML =
        `<span class="font-mono font-bold text-amber-300">${displayLabel}</span> over <span class="font-mono font-bold text-sky-300">${bar.chord}</span> → <span class="text-slate-200">${role}${blackTag}</span>`;
    }

    _groupLaneItemsByBeat(items) {
      const { getItemNotes } = PianoStudio.theory;
      const map = new Map();
      (items || []).forEach(item => {
        const notes = getItemNotes(item);
        if (notes.length === 0) return;
        const slot = Math.max(0, Math.min(7, Math.floor(item.beat || 0)));
        const existing = map.get(slot);
        if (!existing) {
          map.set(slot, {
            beat: slot,
            dur: Math.max(1, Math.round(item.dur || 1)),
            notes: [...notes],
            motion: item.motion || '',
          });
        } else {
          notes.forEach(n => { if (!existing.notes.includes(n)) existing.notes.push(n); });
          existing.dur = Math.max(existing.dur, Math.max(1, Math.round(item.dur || 1)));
          if (!existing.motion && item.motion) existing.motion = item.motion;
        }
      });
      return map;
    }

    _renderSectionMap() {
      const nav = document.getElementById('sectionMap');
      nav.innerHTML = '';
      const currentBar = this.song.bars[this.state.barIdx];

      this.sections.forEach(sec => {
        const isActive = currentBar.section === sec.name;
        const isPast = this.state.barIdx > sec.endIdx;
        let fillPct = 0;
        if (isPast) fillPct = 100;
        else if (isActive) {
          const barsInto = (this.state.barIdx - sec.startIdx) + (this.state.beatIdx / 8);
          fillPct = Math.min(100, Math.max(8, (barsInto / sec.count) * 100));
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `relative overflow-hidden shrink-0 px-3 py-1.5 rounded-lg border text-left transition cursor-pointer ${
          isActive
            ? 'ws-pill-active'
            : 'ws-elevated ws-text-secondary hover:opacity-100'
        }`;

        btn.innerHTML = `
          <div class="absolute inset-y-0 left-0 transition-all duration-150" style="width:${fillPct}%; background: ${isActive ? 'var(--accent-soft)' : 'var(--bg-hover)'};"></div>
          <div class="relative z-10 flex items-center gap-1.5">
            <span class="text-xs font-semibold whitespace-nowrap">${sec.name}</span>
            <span class="text-[10px] font-mono opacity-70">${sec.count}b</span>
          </div>
        `;

        btn.addEventListener('click', () => this.jumpToBar(sec.startIdx));
        nav.appendChild(btn);
      });
    }

    formatNoteForUI(noteStr) {
      const { formatDisplayNote, formatJianpuNote } = PianoStudio.theory;
      if (!this.state.showJianpu || !this.song || !this.song.keySignature) {
        return formatDisplayNote(noteStr);
      }
      return formatJianpuNote(
        noteStr,
        this.song.keySignature.tonic || 'C',
        !!this.song.keySignature.preferSharps
      );
    }

    formatChordForUI(chordSpec) {
      const { formatJianpuChord } = PianoStudio.theory;
      if (!this.state.showJianpu || !this.song || !this.song.keySignature) {
        return chordSpec;
      }
      return formatJianpuChord(chordSpec, this.song.keySignature.tonic || 'C');
    }

    _renderLaneNotes(containerId, items, { hand, isCurrent, muted }) {
      const { formatDisplayNote, isBlackKey } = PianoStudio.theory;
      const container = document.getElementById(containerId);
      container.innerHTML = '';

      const grouped = this._groupLaneItemsByBeat(items);
      const sortedBeats = Array.from(grouped.keys()).sort((a, b) => a - b);

      let beat = 0;
      while (beat < 8) {
        const item = grouped.get(beat);
        if (item) {
          const nextBeat = sortedBeats.find(b => b > beat) ?? 8;
          const span = Math.max(1, Math.min(item.dur || 1, nextBeat - beat));
          const audioSpan = Math.min(item.dur || 1, 8 - beat);
          const isActiveNow = isCurrent && this.state.beatIdx >= item.beat && this.state.beatIdx < item.beat + audioSpan;
          const isStrikeNow = isCurrent && this.state.beatIdx === item.beat;
          const hasBlack = item.notes.some(isBlackKey);
          const isPoly = item.notes.length > 1;

          const pill = document.createElement('button');
          pill.type = 'button';
          pill.style.gridColumn = `span ${span} / span ${span}`;

          const pillStateClass = hand === 'rh'
            ? (isStrikeNow ? 'ws-pill-rh is-strike' : isActiveNow ? 'ws-pill-rh is-active' : 'ws-pill-rh')
            : (isStrikeNow ? 'ws-pill-lh is-strike' : isActiveNow ? 'ws-pill-lh is-active' : 'ws-pill-lh');

          pill.className = `h-10 rounded-lg border px-1.5 flex items-center justify-between gap-1 transition-all duration-100 cursor-pointer relative overflow-hidden ${pillStateClass} ${muted ? 'opacity-30 grayscale' : ''}`;

          const motionBadge = (hand === 'rh' && item.motion)
            ? `<span class="text-[11px] font-bold opacity-80 shrink-0">${item.motion}</span>`
            : '';

          const blackSymbol = (this.song.keySignature && this.song.keySignature.preferSharps) ? '♯' : '♭';
          const blackBadge = hasBlack
            ? `<span class="text-[9px] font-bold px-1 rounded shrink-0 ${isStrikeNow ? 'bg-black/20' : 'bg-violet-500/20 text-violet-400 border border-violet-400/30'}">${blackSymbol}</span>`
            : '';

          const tailVisual = span > 1
            ? `<span class="flex-1 h-1 rounded-full mx-1 min-w-[6px] opacity-35 bg-current"></span>`
            : '';

          let noteTextHtml = '';
          if (!isPoly) {
            noteTextHtml = `<span class="inline-flex items-center gap-0.5 font-mono text-xs font-bold whitespace-nowrap">${motionBadge}${this.formatNoteForUI(item.notes[0])}</span>`;
          } else {
            // Stack top & bottom notes cleanly for octaves/dyads/chords
            const topNote = this.formatNoteForUI(item.notes[item.notes.length - 1]);
            const lowNote = this.formatNoteForUI(item.notes[0]);
            const extraCount = item.notes.length > 2 ? `+${item.notes.length - 2}` : '';
            noteTextHtml = `
              <span class="inline-flex items-center gap-0.5 font-mono font-bold leading-none whitespace-nowrap">
                ${motionBadge}
                <span class="flex flex-col items-start text-[10px] leading-[1.1]">
                  <span>${topNote}${extraCount}</span>
                  <span class="opacity-75 text-[9px]">${lowNote}</span>
                </span>
              </span>`;
          }

          pill.innerHTML = `${noteTextHtml}${tailVisual}${blackBadge}`;
          pill.title = this.state.showJianpu
            ? `${item.notes.map(n => this.formatNoteForUI(n)).join(' + ')} (${item.notes.map(formatDisplayNote).join(' + ')})`
            : item.notes.map(formatDisplayNote).join(' + ');
          pill.addEventListener('click', () => this.auditionNotes(item.notes));

          container.appendChild(pill);
          beat += span;
        } else {
          const rest = document.createElement('div');
          rest.className = 'ws-rest-slot h-10 rounded-lg border border-dashed flex items-center justify-center text-[10px] font-mono select-none';
          rest.textContent = '·';
          container.appendChild(rest);
          beat += 1;
        }
      }
    }

    renderAll() {
      if (!this.song) return;
      const { formatDisplayNote, getItemNotes } = PianoStudio.theory;
      const bar = this.song.bars[this.state.barIdx];
      const nextBar = this.song.bars[this.state.barIdx + 1] || null;

      // Header telemetry
      document.getElementById('barCounter').textContent =
        `${String(bar.barNumber || this.state.barIdx + 1).padStart(2, '0')} / ${this.song.bars.length}`;
      document.getElementById('dynamicBadge').textContent = bar.dynamic || 'mf';
      document.getElementById('beatCounter').textContent = BEAT_LABELS[this.state.beatIdx];
      document.getElementById('colorShiftBadge').classList.toggle('hidden', !bar.colorShift);
      document.getElementById('ritBadge').classList.toggle('hidden', !bar.ritFactor);

      // Current Bar Metadata
      document.getElementById('currentBarLabel').textContent = `${bar.section} · Bar ${bar.barNumber || this.state.barIdx + 1}`;
      document.getElementById('currentLyricCue').textContent = bar.cue || '';
      document.getElementById('currentChordBadge').textContent = this.formatChordForUI(bar.chord);
      document.getElementById('lhPatternTag').textContent = bar.lhLabel || (
        bar.isQuietDrop
          ? 'Single Sustained Bass (Hold 4 Beats)'
          : bar.isRolledEnd
            ? 'Warm Rolled Final Chord'
            : bar.lh.length === 4
              ? '4-Note Flowing Arpeggio'
              : '3-Note Arpeggio (1 → 2 → 3)'
      );

      // Mute indicators
      const lhMuted = this.state.practiceMode === 'rh';
      const rhMuted = this.state.practiceMode === 'lh';
      document.getElementById('lhMuteTag').classList.toggle('hidden', !lhMuted);
      document.getElementById('rhMuteTag').classList.toggle('hidden', !rhMuted);

      // Playhead & Beat Headers
      document.getElementById('playheadCursor').style.left = `${this.state.beatIdx * 12.5}%`;
      document.querySelectorAll('.beat-header').forEach(el => {
        const b = parseInt(el.dataset.beat, 10);
        const active = b === this.state.beatIdx;
        el.classList.toggle('bg-amber-400/20', active);
        el.classList.toggle('text-amber-300', active);
      });

      // Render Current Bar Lanes
      this._renderLaneNotes('currentRhLane', bar.rh, { hand: 'rh', isCurrent: true, muted: rhMuted });
      this._renderLaneNotes('currentLhLane', bar.lh, { hand: 'lh', isCurrent: true, muted: lhMuted });

      // Render Pedal Visual
      const pedalBar = document.getElementById('pedalVisualBar');
      const pedalText = document.getElementById('pedalStatusText');
      if (!this.state.sustainPedal) {
        pedalBar.style.opacity = '0.15';
        pedalText.textContent = 'Pedal Off (Dry)';
        pedalText.className = 'text-xs font-medium text-slate-500';
      } else {
        pedalBar.style.opacity = '1';
        pedalText.textContent = bar.pedal === 'hold' ? 'Hold Final Resonance' : 'Lift & Press on Beat 1';
        pedalText.className = 'text-xs font-medium text-emerald-300';
      }

      // Render Next Bar (Lookahead)
      if (nextBar) {
        document.getElementById('nextBarLabel').textContent = `${nextBar.section} · Bar ${nextBar.barNumber || this.state.barIdx + 2}`;
        document.getElementById('nextChordBadge').textContent = this.formatChordForUI(nextBar.chord);
        this._renderLaneNotes('nextRhLane', nextBar.rh, { hand: 'rh', isCurrent: false, muted: rhMuted });
        this._renderLaneNotes('nextLhLane', nextBar.lh, { hand: 'lh', isCurrent: false, muted: lhMuted });
        const firstLhNotes = nextBar.lh[0] ? getItemNotes(nextBar.lh[0]) : [];
        const nextBass = firstLhNotes.length > 0 ? firstLhNotes.map(n => this.formatNoteForUI(n)).join('+') : '';
        document.getElementById('nextTipText').textContent = `Next anchor: ${this.formatChordForUI(nextBar.chord)}${nextBass ? ` (Bass ${nextBass})` : ''}`;
        document.getElementById('jumpNextBtn').classList.remove('hidden');
      } else {
        document.getElementById('nextBarLabel').textContent = 'End of Song';
        document.getElementById('nextChordBadge').textContent = 'Fin';
        document.getElementById('nextRhLane').innerHTML = '<div class="col-span-8 text-center text-xs text-slate-500 italic">Final resonance — well played!</div>';
        document.getElementById('nextLhLane').innerHTML = '';
        document.getElementById('nextTipText').textContent = 'Press Restart or click any section to practice again.';
        document.getElementById('jumpNextBtn').classList.add('hidden');
      }

      this._renderSectionMap();
      this.keyboardView.updateHighlights(this.state.activeLhMidis, this.state.activeRhMidis, !!bar.colorShift, this.state.strikeMidis);
    }

    _getEighthNoteMs(bar) {
      const baseBpm = (this.song && this.song.bpm) || 72;
      const effectiveBpm = baseBpm * (this.state.tempoPct / 100) * (bar.ritFactor || 1);
      return (60000 / effectiveBpm) / 2;
    }

    _triggerCurrentBeatAudio() {
      const { parseNote, getItemNotes } = PianoStudio.theory;
      const bar = this.song.bars[this.state.barIdx];
      const stepSec = this._getEighthNoteMs(bar) / 1000;
      const baseVel = DYNAMIC_VELOCITY[bar.dynamic] || 0.62;

      if (this.state.beatIdx === 0 && this.state.sustainPedal && bar.pedal !== 'hold') {
        this.pianoEngine.liftPedal();
        const pedalBar = document.getElementById('pedalVisualBar');
        pedalBar.classList.remove('pedal-pulse');
        void pedalBar.offsetWidth;
        pedalBar.classList.add('pedal-pulse');
      }

      this.state.activeLhMidis.clear();
      this.state.activeRhMidis.clear();
      this.state.strikeMidis.clear();

      const playLH = this.state.practiceMode === 'both' || this.state.practiceMode === 'lh';
      const playRH = this.state.practiceMode === 'both' || this.state.practiceMode === 'rh';
      const stepMs = stepSec * 1000;

      const scheduleHand = (items, isLH, enabled) => {
        (items || []).forEach(item => {
          const notes = getItemNotes(item);
          const itemBeat = item.beat || 0;
          const dur = item.dur || 1;
          if (this.state.beatIdx >= Math.floor(itemBeat) && this.state.beatIdx < itemBeat + dur) {
            if (enabled) notes.forEach(n => (isLH ? this.state.activeLhMidis : this.state.activeRhMidis).add(parseNote(n).midi));
          }
          if (!enabled) return;

          // Exact integer 8th-note beat OR 16th-note sub-beat (+0.5)
          const delta = itemBeat - this.state.beatIdx;
          if (Math.abs(delta) < 0.05) {
            notes.forEach(n => this.state.strikeMidis.add(parseNote(n).midi));
            this.pianoEngine.playNotes(notes, {
              velocity: isLH ? baseVel * (itemBeat === 0 ? 1.0 : 0.86) : Math.min(0.95, baseVel * 1.08),
              durationSec: Math.max(0.5, dur) * stepSec * (isLH ? 1.15 : 1.1),
              isLH,
            });
          } else if (delta >= 0.25 && delta < 0.95) {
            // Sub-beat 16th-note run / rolled arpeggio note!
            setTimeout(() => {
              if (!this.state.isPlaying) return;
              this.pianoEngine.playNotes(notes, {
                velocity: isLH ? baseVel * 0.82 : Math.min(0.92, baseVel * 1.02),
                durationSec: Math.max(0.5, dur) * stepSec * 1.05,
                isLH,
              });
            }, Math.round(delta * stepMs));
          }
        });
      };

      scheduleHand(bar.lh, true, playLH);
      scheduleHand(bar.rh, false, playRH);

      // Simultaneously trigger independent non-piano instrument stems (native MIDI extras OR live chord-driven backing stems!)
      const nativeStems = new Set(bar.extras ? Object.keys(bar.extras) : []);
      if (bar.extras) {
        Object.entries(bar.extras).forEach(([inst, events]) => {
          (events || []).forEach(ev => {
            const delta = (ev.beat || 0) - this.state.beatIdx;
            const fire = () => {
              if (inst === 'drums' && Array.isArray(ev.drums)) {
                this.pianoEngine.playDrumHits(ev.drums, (ev.vel || 0.7) * baseVel);
              } else {
                const ns = getItemNotes(ev);
                if (ns.length) {
                  this.pianoEngine.playInstrumentNotes(inst, ns, {
                    velocity: baseVel * 0.85,
                    durationSec: Math.max(0.5, ev.dur || 1) * stepSec * 1.15,
                  });
                }
              }
            };
            if (Math.abs(delta) < 0.05) {
              fire();
            } else if (delta >= 0.25 && delta < 0.95) {
              setTimeout(() => { if (this.state.isPlaying) fire(); }, Math.round(delta * stepMs));
            }
          });
        });
      }

      // Real-time chord-driven backing band stems when toggled ON for instruments not in raw MIDI
      const { parseChordSymbol, midiToNote, buildAccompanyPad } = PianoStudio.theory;
      const preferSharps = !!(this.song.keySignature && this.song.keySignature.preferSharps);
      const chordParts = String(bar.chord || 'C').split('|').map(s => s.trim()).filter(Boolean);
      const activeCh = (chordParts.length >= 2 && this.state.beatIdx >= 4) ? chordParts[1] : (chordParts[0] || 'C');
      const parsedCh = parseChordSymbol(activeCh);

      if (!nativeStems.has('bass') && this.pianoEngine.stemEnabled.bass && parsedCh) {
        // Electric Bass: root on beat 0 & 4, fifth on beat 2 & 6
        if (this.state.beatIdx === 0 || this.state.beatIdx === 4) {
          const bassNote = midiToNote(36 + parsedCh.bassSemi, preferSharps);
          this.pianoEngine.playInstrumentNotes('bass', [bassNote], { velocity: baseVel * 0.88, durationSec: stepSec * 2.2 });
        } else if (this.state.beatIdx === 2 || this.state.beatIdx === 6) {
          const fifthNote = midiToNote(36 + ((parsedCh.rootSemi + 7) % 12), preferSharps);
          this.pianoEngine.playInstrumentNotes('bass', [fifthNote], { velocity: baseVel * 0.65, durationSec: stepSec * 1.5 });
        }
      }

      if (!nativeStems.has('guitar') && this.pianoEngine.stemEnabled.guitar && parsedCh) {
        // Acoustic Guitar: crisp plucked chord strum on beats 0, 3, 4, 6
        if (this.state.beatIdx === 0 || this.state.beatIdx === 3 || this.state.beatIdx === 4 || this.state.beatIdx === 6) {
          const gNotes = buildAccompanyPad(activeCh, 67, { preferSharps, minMidi: 52, maxMidi: 71 });
          this.pianoEngine.playInstrumentNotes('guitar', gNotes, { velocity: baseVel * (this.state.beatIdx % 4 === 0 ? 0.78 : 0.56), durationSec: stepSec * 2.0 });
        }
      }

      if (!nativeStems.has('strings') && this.pianoEngine.stemEnabled.strings && parsedCh) {
        // Lush Strings Ensemble pad on beat 0 (and beat 4 if sub-bar chord changes)
        if (this.state.beatIdx === 0 || (chordParts.length >= 2 && this.state.beatIdx === 4)) {
          const sNotes = buildAccompanyPad(activeCh, 74, { preferSharps, minMidi: 60, maxMidi: 79 });
          this.pianoEngine.playInstrumentNotes('strings', sNotes, { velocity: baseVel * 0.52, durationSec: stepSec * (chordParts.length >= 2 ? 4.2 : 8.0) });
        }
      }

      if (!nativeStems.has('drums') && this.pianoEngine.stemEnabled.drums) {
        // Pop / Ballad Drum Groove: Kick on 0 & 3, Snare on 4, Hi-Hat on every 8th
        const hits = [42]; // Closed Hi-Hat
        if (this.state.beatIdx === 0 || this.state.beatIdx === 3) hits.push(36);
        if (this.state.beatIdx === 4) hits.push(38);
        this.pianoEngine.playDrumHits(hits, baseVel * 0.75);
      }
    }

    _renderStemMixer(resetDefaults = false) {
      const barEl = document.getElementById('stemMixerBar');
      const pillsEl = document.getElementById('stemMixerPills');
      if (!barEl || !pillsEl || !this.song) return;

      const nativeFound = new Set();
      (this.song.bars || []).forEach(b => {
        if (b.extras) Object.keys(b.extras).forEach(k => nativeFound.add(k));
      });

      if (resetDefaults) {
        // Native MIDI stems default ON; synthetic backing stems (Guitar, Bass, Drums) start OFF and can be toggled ON anytime!
        this.pianoEngine.setStemEnabled('piano', true);
        ['strings', 'guitar', 'bass', 'drums'].forEach(st => {
          this.pianoEngine.setStemEnabled(st, nativeFound.has(st));
        });
      }

      barEl.classList.remove('hidden');
      pillsEl.innerHTML = '';
      const stems = ['piano', 'strings', 'guitar', 'bass', 'drums'];
      const labels = { piano: 'Piano', strings: 'Strings', guitar: 'Guitar', bass: 'Bass', drums: 'Drums' };

      stems.forEach(stem => {
        const enabled = this.pianoEngine.stemEnabled[stem] !== false;
        const isNative = stem === 'piano' || nativeFound.has(stem);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = enabled
          ? 'ws-pill-active px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer transition'
          : 'ws-elevated ws-text-muted px-2.5 py-0.5 rounded-full text-[11px] font-semibold opacity-70 hover:opacity-100 cursor-pointer transition';
        btn.textContent = labels[stem] + (isNative && stem !== 'piano' ? ' · MIDI' : '');
        btn.title = isNative
          ? `Toggle native ${labels[stem]} track`
          : `Toggle live chord-driven ${labels[stem]} backing stem`;
        btn.addEventListener('click', () => {
          this.pianoEngine.setStemEnabled(stem, !this.pianoEngine.stemEnabled[stem]);
          this._renderStemMixer(false);
        });
        pillsEl.appendChild(btn);
      });
    }

    _advanceBeat(delta = 1) {
      const currentSection = this.sections.find(s => this.state.barIdx >= s.startIdx && this.state.barIdx <= s.endIdx);
      let nextBeat = this.state.beatIdx + delta;
      let nextBar = this.state.barIdx;

      if (nextBeat >= 8) {
        nextBeat = 0;
        nextBar++;
        if (this.state.loopSection && currentSection && nextBar > currentSection.endIdx) {
          nextBar = currentSection.startIdx;
        } else if (nextBar >= this.song.bars.length) {
          this.pausePlayback();
          return false;
        }
      } else if (nextBeat < 0) {
        nextBeat = 7;
        nextBar = Math.max(0, nextBar - 1);
      }

      this.state.barIdx = nextBar;
      this.state.beatIdx = nextBeat;
      return true;
    }

    _scheduleNextTick() {
      if (!this.state.isPlaying) return;
      const bar = this.song.bars[this.state.barIdx];
      const delayMs = this._getEighthNoteMs(bar);

      this.state.timerId = setTimeout(() => {
        if (!this.state.isPlaying) return;
        const ok = this._advanceBeat(1);
        if (!ok) return;
        this._triggerCurrentBeatAudio();
        this.renderAll();
        this._scheduleNextTick();
      }, delayMs);
    }

    startPlayback() {
      this.pianoEngine.init();
      if (this.state.barIdx === this.song.bars.length - 1 && this.state.beatIdx === 7) {
        this.state.barIdx = 0;
        this.state.beatIdx = 0;
      }
      this.state.isPlaying = true;
      this._updatePlayButtonUI();
      this._triggerCurrentBeatAudio();
      this.renderAll();
      this._scheduleNextTick();
    }

    pausePlayback() {
      this.state.isPlaying = false;
      if (this.state.timerId) {
        clearTimeout(this.state.timerId);
        this.state.timerId = null;
      }
      this._updatePlayButtonUI();
    }

    togglePlayback() {
      if (this.state.isPlaying) this.pausePlayback();
      else this.startPlayback();
    }

    jumpToBar(barIndex) {
      const wasPlaying = this.state.isPlaying;
      this.pausePlayback();
      this.pianoEngine.stopAll();
      this.state.barIdx = Math.max(0, Math.min(this.song.bars.length - 1, barIndex));
      this.state.beatIdx = 0;
      this.state.activeLhMidis.clear();
      this.state.activeRhMidis.clear();
      if (wasPlaying) {
        this.startPlayback();
      } else {
        this._triggerCurrentBeatAudio();
        this.renderAll();
      }
    }

    stepManual(delta) {
      this.pausePlayback();
      this.pianoEngine.init();
      const ok = this._advanceBeat(delta);
      if (ok) {
        this._triggerCurrentBeatAudio();
        this.renderAll();
      }
    }

    _updatePlayButtonUI() {
      const playIcon = document.getElementById('playIcon');
      const pauseIcon = document.getElementById('pauseIcon');
      const playText = document.getElementById('playBtnText');
      playIcon.classList.toggle('hidden', this.state.isPlaying);
      pauseIcon.classList.toggle('hidden', !this.state.isPlaying);
      playText.textContent = this.state.isPlaying ? 'Pause' : 'Play';
    }

    _updateTempoReadout() {
      const readout = document.getElementById('tempoReadout');
      if (!readout || !this.song) return;
      const bpm = Math.round((this.song.bpm || 72) * (this.state.tempoPct / 100));
      readout.textContent = `${this.state.tempoPct}% · ${bpm} BPM`;
    }

    _updateJianpuButtonUI() {
      const btn = document.getElementById('jianpuToggleBtn');
      if (btn) {
        btn.className = this.state.showJianpu
          ? 'ws-pill-active px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer'
          : 'ws-elevated px-2.5 py-1 rounded-lg text-[11px] font-semibold ws-text-secondary transition cursor-pointer';
        btn.textContent = this.state.showJianpu ? '1–7 Numbers' : 'C–B Letters';
      }
      const topBtn = document.getElementById('notationModeBtn');
      if (topBtn) {
        topBtn.textContent = this.state.showJianpu ? '1–7' : 'ABC';
        topBtn.title = this.state.showJianpu
          ? 'Numbered Notation (1–7 relative to key) · Click for ABC'
          : 'Letter Notation (A–G) · Click for 1–7 Numbers';
      }
    }

    _initControls() {
      document.getElementById('playPauseBtn').addEventListener('click', () => this.togglePlayback());
      document.getElementById('restartBtn').addEventListener('click', () => this.jumpToBar(0));
      document.getElementById('stepBackBtn').addEventListener('click', () => this.stepManual(-1));
      document.getElementById('stepFwdBtn').addEventListener('click', () => this.stepManual(1));
      document.getElementById('jumpNextBtn').addEventListener('click', () => {
        if (this.state.barIdx + 1 < this.song.bars.length) this.jumpToBar(this.state.barIdx + 1);
      });

      document.querySelectorAll('.practice-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.state.practiceMode = btn.dataset.mode;
          document.querySelectorAll('.practice-mode-btn').forEach(b => {
            b.classList.toggle('is-active', b.dataset.mode === this.state.practiceMode);
          });
          this.renderAll();
        });
      });

      const loopBtn = document.getElementById('loopSectionBtn');
      loopBtn.addEventListener('click', () => {
        this.state.loopSection = !this.state.loopSection;
        loopBtn.className = this.state.loopSection
          ? 'ws-pill-active px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer'
          : 'ws-btn-secondary px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5';
      });

      const pedalBtn = document.getElementById('pedalToggleBtn');
      pedalBtn.addEventListener('click', () => {
        this.state.sustainPedal = !this.state.sustainPedal;
        this.pianoEngine.sustainEnabled = this.state.sustainPedal;
        if (!this.state.sustainPedal) this.pianoEngine.liftPedal();
        pedalBtn.style.background = this.state.sustainPedal ? 'var(--pedal-bg)' : 'var(--bg-elevated)';
        pedalBtn.style.borderColor = this.state.sustainPedal ? 'var(--pedal-border)' : 'var(--border-subtle)';
        pedalBtn.style.color = this.state.sustainPedal ? 'var(--pedal-text)' : 'var(--text-muted)';
        pedalBtn.innerHTML = this.state.sustainPedal
          ? '<span class="w-2 h-2 rounded-full bg-emerald-500"></span><span>Pedal: ON</span>'
          : '<span class="w-2 h-2 rounded-full bg-zinc-400"></span><span>Pedal: OFF</span>';
        this.renderAll();
      });

      const toggleNotationMode = () => {
        this.state.showJianpu = !this.state.showJianpu;
        try { window.localStorage.setItem('pianoStudio.ui.notationMode', this.state.showJianpu ? '1-7' : 'abc'); } catch (e) {}
        this._updateJianpuButtonUI();
        this._applySongMetaToDom();
        this.keyboardView.build(this.song, this.state.showJianpu);
        this.renderAll();
        if (this.workspaceShell) this.workspaceShell.onSongOrVersionChanged();
      };
      const jianpuBtn = document.getElementById('jianpuToggleBtn');
      if (jianpuBtn) jianpuBtn.addEventListener('click', toggleNotationMode);
      const notationModeBtn = document.getElementById('notationModeBtn');
      if (notationModeBtn) notationModeBtn.addEventListener('click', toggleNotationMode);

      document.getElementById('tempoSlider').addEventListener('input', (e) => {
        this.state.tempoPct = parseInt(e.target.value, 10);
        this._updateTempoReadout();
      });

      // Conversation Chatbox + Foldable Sessions + Left/Right Dock controls
      const sidebarEl = document.getElementById('songSidebar');
      const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
      const foldSidebarInsideBtn = document.getElementById('foldSidebarInsideBtn');
      const historyToggleBtn = document.getElementById('historyToggleBtn');
      const historyPanel = document.getElementById('historyPanel');
      const chatDockToggleBtn = document.getElementById('chatDockToggleBtn');

      const applyLayoutPrefs = () => {
        const hasMultiSongs = Object.keys(PianoStudio.songs || {}).length > 1;
        if (sidebarEl) {
          if (!hasMultiSongs || this.state.sidebarFolded) {
            sidebarEl.classList.add('hidden');
            sidebarEl.classList.remove('flex');
          } else {
            sidebarEl.classList.remove('hidden');
            sidebarEl.classList.add('flex');
          }
        }
        if (sidebarToggleBtn) {
          sidebarToggleBtn.classList.toggle('hidden', !hasMultiSongs);
          sidebarToggleBtn.classList.toggle('inline-flex', hasMultiSongs);
          sidebarToggleBtn.classList.toggle('is-active', !this.state.sidebarFolded);
        }
        if (historyPanel) {
          historyPanel.classList.toggle('hidden', !this.state.historyOpen);
          const isRight = this.state.chatDock === 'right';
          historyPanel.style.order = isRight ? '4' : '2';
          historyPanel.classList.toggle('xl:border-l', isRight);
          historyPanel.classList.toggle('xl:border-r', !isRight);
        }
        const stagePane = document.getElementById('studioStagePane');
        if (stagePane) {
          const isRight = this.state.chatDock === 'right';
          stagePane.style.order = isRight ? '2' : '3';
        }
        if (chatDockToggleBtn) {
          chatDockToggleBtn.title = this.state.chatDock === 'right'
            ? 'Move Chat Sidebar to Left (Antigravity style)'
            : 'Move Chat Sidebar to Right (Zed style)';
          chatDockToggleBtn.textContent = this.state.chatDock === 'right' ? '⇤ Left' : 'Right ⇥';
        }
        if (this.workspaceShell) {
          this.workspaceShell._updateSplitterOrder();
          this.workspaceShell._syncSettingsModalState();
        }
      };
      this._applyLayoutPrefs = applyLayoutPrefs;

      try {
        this.state.sidebarFolded = window.localStorage.getItem('pianoStudio.ui.sidebarFolded') === 'true';
        const savedDock = window.localStorage.getItem('pianoStudio.ui.chatDock');
        if (savedDock === 'left' || savedDock === 'right') this.state.chatDock = savedDock;
      } catch (e) {}
      applyLayoutPrefs();

      const toggleSidebarFold = () => {
        this.state.sidebarFolded = !this.state.sidebarFolded;
        try { window.localStorage.setItem('pianoStudio.ui.sidebarFolded', String(this.state.sidebarFolded)); } catch (e) {}
        applyLayoutPrefs();
      };

      if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', toggleSidebarFold);
      if (foldSidebarInsideBtn) foldSidebarInsideBtn.addEventListener('click', toggleSidebarFold);

      if (chatDockToggleBtn) {
        chatDockToggleBtn.addEventListener('click', () => {
          this.state.chatDock = this.state.chatDock === 'left' ? 'right' : 'left';
          try { window.localStorage.setItem('pianoStudio.ui.chatDock', this.state.chatDock); } catch (e) {}
          applyLayoutPrefs();
        });
      }

      if (historyToggleBtn && historyPanel) {
        historyToggleBtn.addEventListener('click', () => {
          this.state.historyOpen = !this.state.historyOpen;
          applyLayoutPrefs();
        });
      }

      // Upload MIDI -> Auto 10 Variants (BYOK DeepSeek if key is set, else instant local 10 variants)
      const uploadBtn = document.getElementById('uploadMidiBtn');
      const midiInput = document.getElementById('midiFileInput');
      if (uploadBtn && midiInput) {
        uploadBtn.addEventListener('click', () => midiInput.click());
        midiInput.addEventListener('change', async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file || !PianoStudio.midiImporter) return;
          const origBtnText = uploadBtn.textContent;
          try {
            const buf = await file.arrayBuffer();
            const useDeepSeek = !!(PianoStudio.byok && PianoStudio.byok.isConfigured());

            if (!useDeepSeek) {
              // Instant local 10-variant fallback when no API key is configured
              const newSong = PianoStudio.midiImporter.buildSongFromMidiBuffer(buf, file.name);
              newSong.isUploaded = true;
              PianoStudio.registerSong(newSong);
              if (PianoStudio.songStore) PianoStudio.songStore.saveSong(newSong);
              this._populateSongSwitcher();
              this.loadSong(newSong.id, false);
              if (this.historyManager) {
                const v1 = this.historyManager.checkout(0);
                this._applyHistoryTurn(v1);
              }
              return;
            }

            // BYOK DeepSeek Auto-Pipeline:
            //   Step 0: AI Musical Form & Modulation Analysis Pass (fixes naive percentage section slicing!)
            //   Step 1: Stream v2..v10 live in parallel using the accurate sections!
            const baseSong = PianoStudio.midiImporter.buildBaseV1FromMidiBuffer(buf, file.name);
            baseSong.isUploaded = true;
            PianoStudio.registerSong(baseSong);
            if (PianoStudio.songStore) PianoStudio.songStore.saveSong(baseSong);
            this._populateSongSwitcher();
            this.loadSong(baseSong.id, false);
            uploadBtn.disabled = true;
            uploadBtn.textContent = '🔍 Step 0: AI 曲式分析...';

            try {
              await PianoStudio.byok.analyzeSongStructureWithDeepSeek(baseSong);
              if (PianoStudio.songStore) PianoStudio.songStore.saveSong(baseSong);
              if (this.song && this.song.id === baseSong.id && this.historyManager) {
                this.song = { ...baseSong, bars: baseSong.bars };
                this.historyManager.turns[0] = JSON.parse(JSON.stringify(baseSong.history[0]));
                this._rebuildSections();
                this.renderAll();
                this._renderHistoryPanel();
              }
            } catch (structErr) {
              console.warn('[Step 0] Structure analysis skipped:', structErr.message);
            }

            uploadBtn.textContent = '✨ DeepSeek 编曲 1/10...';

            await PianoStudio.byok.generate9VariantsWithDeepSeek(
              baseSong,
              (idx, variant) => {
                // Keep strict v2..v10 ordering by recipe index even under parallel completion!
                const versionNum = idx + 2;
                const turnObj = {
                  id: `v${versionNum}`,
                  version: versionNum,
                  timestamp: variant.timestamp,
                  userPrompt: variant.userPrompt,
                  assistantSummary: variant.assistantSummary,
                  tags: variant.tags,
                  ...(variant.trace ? { trace: variant.trace } : {}),
                  snapshot: { bars: variant.bars, bpm: variant.bpm, theme: variant.theme },
                };
                if (variant.chordTones) {
                  baseSong.chordTones = { ...(baseSong.chordTones || {}), ...variant.chordTones };
                }
                baseSong.history.push(turnObj);
                baseSong.history.sort((a, b) => (a.version || 0) - (b.version || 0));
                // Persist every arrived DeepSeek variant immediately so refresh NEVER loses paid tokens!
                if (PianoStudio.songStore) PianoStudio.songStore.saveSong(baseSong);
                if (this.song && this.song.id === baseSong.id && this.historyManager) {
                  const activeTurnId = this.historyManager.getActiveTurn() && this.historyManager.getActiveTurn().id;
                  this.song.chordTones = baseSong.chordTones;
                  this.historyManager.turns.push(turnObj);
                  this.historyManager.turns.sort((a, b) => (a.version || 0) - (b.version || 0));
                  const newActiveIdx = this.historyManager.turns.findIndex(t => t.id === activeTurnId);
                  if (newActiveIdx >= 0) this.historyManager.activeIdx = newActiveIdx;
                  this._renderHistoryPanel();
                  this._renderSongSidebar();
                }
              },
              (done, total) => {
                uploadBtn.textContent = `✨ DeepSeek 编曲 ${done + 1}/${total + 1}...`;
              }
            );
          } catch (err) {
            alert(`MIDI Import Error: ${err.message}`);
          } finally {
            uploadBtn.disabled = false;
            uploadBtn.textContent = origBtnText;
            midiInput.value = '';
          }
        });
      }

      // Observability & Music Linter Report Modal
      const obsBtn = document.getElementById('observabilityBtn');
      const obsModal = document.getElementById('observabilityModal');
      const obsCloseBtn = document.getElementById('obsCloseBtn');
      const obsCopyMdBtn = document.getElementById('obsCopyMdBtn');

      if (obsBtn) {
        obsBtn.addEventListener('click', () => this.openObservabilityModal());
      }
      if (obsCloseBtn && obsModal) {
        obsCloseBtn.addEventListener('click', () => obsModal.classList.add('hidden'));
      }
      if (obsCopyMdBtn) {
        obsCopyMdBtn.addEventListener('click', async () => {
          if (!this._lastObsReport || !PianoStudio.linter) return;
          const md = PianoStudio.linter.formatReportAsMarkdown(this._lastObsReport);
          try {
            await navigator.clipboard.writeText(md);
            const orig = obsCopyMdBtn.textContent;
            obsCopyMdBtn.textContent = 'Copied!';
            setTimeout(() => { obsCopyMdBtn.textContent = orig; }, 1400);
          } catch (e) {
            alert('Copy failed: ' + e.message);
          }
        });
      }

      // BYOK DeepSeek Settings Modal
      const byokBtn = document.getElementById('byokSettingsBtn');
      const byokModal = document.getElementById('byokModal');
      const byokCloseBtn = document.getElementById('byokCloseBtn');
      const byokSaveBtn = document.getElementById('byokSaveBtn');
      const byokClearBtn = document.getElementById('byokClearBtn');
      const keyInput = document.getElementById('byokApiKeyInput');
      const urlInput = document.getElementById('byokBaseUrlInput');
      const modelInput = document.getElementById('byokModelInput');

      const refreshByokBadge = () => {
        if (!byokBtn || !PianoStudio.byok) return;
        const ok = PianoStudio.byok.isConfigured();
        byokBtn.textContent = ok ? '● DeepSeek' : 'Set Key';
        byokBtn.className = ok
          ? 'px-2 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 text-[10px] font-semibold cursor-pointer transition'
          : 'px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-[10px] font-semibold cursor-pointer transition';
      };
      refreshByokBadge();

      if (byokBtn && byokModal) {
        byokBtn.addEventListener('click', () => {
          const cfg = PianoStudio.byok.getConfig();
          if (keyInput) keyInput.value = cfg.apiKey || '';
          if (urlInput) urlInput.value = cfg.baseUrl || 'https://api.deepseek.com/v1';
          if (modelInput) modelInput.value = cfg.model || 'deepseek-chat';
          byokModal.classList.remove('hidden');
        });
      }
      if (byokCloseBtn && byokModal) {
        byokCloseBtn.addEventListener('click', () => byokModal.classList.add('hidden'));
      }
      if (byokSaveBtn && byokModal) {
        byokSaveBtn.addEventListener('click', () => {
          PianoStudio.byok.saveConfig({
            apiKey: keyInput ? keyInput.value : '',
            baseUrl: urlInput ? urlInput.value : '',
            model: modelInput ? modelInput.value : '',
          });
          refreshByokBadge();
          byokModal.classList.add('hidden');
        });
      }
      if (byokClearBtn && byokModal) {
        byokClearBtn.addEventListener('click', () => {
          PianoStudio.byok.saveConfig({ apiKey: '', baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' });
          if (keyInput) keyInput.value = '';
          refreshByokBadge();
          byokModal.classList.add('hidden');
        });
      }

      // Apply initial layout preferences after songs are loaded
      setTimeout(applyLayoutPrefs, 0);

      const chatForm = document.getElementById('songChatForm');
      const chatInput = document.getElementById('historyPromptInput');
      if (chatForm && chatInput) {
        chatForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = chatInput.value.trim();
          if (!val) return;
          this.processChatCommand(val);
          chatInput.value = '';
        });
      }

      const exportSongBtn = document.getElementById('exportSongHistoryBtn');
      if (exportSongBtn) {
        exportSongBtn.addEventListener('click', () => {
          if (!this.historyManager || !this.song) return;
          const code = this.historyManager.exportActiveSongCode(this.song);
          const blob = new Blob([code], { type: 'application/javascript;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${this.song.id}.js`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
      }

      const resetHistoryBtn = document.getElementById('resetLocalHistoryBtn');
      if (resetHistoryBtn) {
        resetHistoryBtn.addEventListener('click', () => {
          if (!this.historyManager || !this.song) return;
          const orig = PianoStudio.songs[this.song.id];
          if (orig) {
            const turn = this.historyManager.clearLocalEdits(orig);
            this._applyHistoryTurn(turn);
          }
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
        if (e.code === 'Space') {
          e.preventDefault();
          this.togglePlayback();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          this.stepManual(1);
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          this.stepManual(-1);
        }
      });
    }
  }

  PianoStudio.App = PianoRollStudioApp;
  PianoStudio.registerSong = function registerSong(songDef) {
    PianoStudio.songs = PianoStudio.songs || {};
    PianoStudio.songs[songDef.id] = songDef;
  };
})(window);
