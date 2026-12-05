(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function storageKey(songId) {
    return `pianoStudio.history.v2.${songId}`;
  }

  /**
   * Conversation-Style Revision Manager for Songs.
   * Each song maintains a chat-like history of turns:
   *   { id, version, timestamp, userPrompt, assistantSummary, tags, snapshot: { bars, bpm, theme } }
   */
  class SongHistoryManager {
    constructor() {
      this.songId = null;
      this.turns = [];
      this.activeIdx = 0;
    }

    loadForSong(song) {
      this.songId = song.id;

      // Seed base turns from song.history (if authored) or auto-create v1
      const authoredTurns = Array.isArray(song.history) && song.history.length > 0
        ? deepClone(song.history)
        : [{
            id: 'v1',
            version: 1,
            timestamp: 'Initial',
            userPrompt: `Load "${song.title}"`,
            assistantSummary: `Base arrangement (${song.bars.length} bars · ${song.bpm} BPM).`,
            tags: ['base', `${song.bars.length} bars`],
            snapshot: { bars: deepClone(song.bars), bpm: song.bpm, theme: song.theme || 'studio-dark' },
          }];

      // Ensure the final authored turn always has a snapshot matching the latest song file
      authoredTurns.forEach((t, idx) => {
        if (!t.snapshot) {
          t.snapshot = { bars: deepClone(song.bars), bpm: song.bpm, theme: song.theme || 'studio-dark' };
        }
        if (!t.version) t.version = idx + 1;
        if (!t.id) t.id = `v${t.version}`;
      });

      // Merge any user-created live conversation turns from localStorage (deduplicated by turn id)
      let savedUserTurns = [];
      try {
        const raw = global.localStorage.getItem(storageKey(song.id));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) savedUserTurns = parsed;
        }
      } catch (e) {}

      const seenIds = new Set(authoredTurns.map(t => t.id));
      const uniqueLocalTurns = savedUserTurns.filter(t => t && t.id && !seenIds.has(t.id));

      this.turns = [...authoredTurns, ...uniqueLocalTurns];
      this.activeIdx = 0; // Always default to v1 (Original MIDI)
      return this.getActiveTurn();
    }

    getTurns() {
      return this.turns;
    }

    getActiveTurn() {
      return this.turns[this.activeIdx] || null;
    }

    checkout(index) {
      if (index < 0 || index >= this.turns.length) return null;
      this.activeIdx = index;
      return this.turns[this.activeIdx];
    }

    commit({ userPrompt, assistantSummary, tags = [], bars, bpm, theme, trace = null }) {
      const nextVersion = this.turns.length + 1;
      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 5);
      const turn = {
        id: `v${nextVersion}`,
        version: nextVersion,
        timestamp: `Today ${timeStr}`,
        isLocalEdit: true,
        userPrompt: userPrompt || 'Custom piano roll edit',
        assistantSummary: assistantSummary || 'Updated arrangement snapshot.',
        tags,
        ...(trace ? { trace } : {}),
        snapshot: {
          bars: deepClone(bars),
          bpm,
          theme: theme || 'studio-dark',
        },
      };

      // If user branched off an older turn, keep full linear history and tag the parent
      if (this.activeIdx < this.turns.length - 1) {
        turn.tags = [`forked from v${this.turns[this.activeIdx].version}`, ...turn.tags];
      }

      this.turns.push(turn);
      this.activeIdx = this.turns.length - 1;
      this._persistLocalTurns();
      return turn;
    }

    deleteTurn(index) {
      const target = this.turns[index];
      if (!target || !target.isLocalEdit) return null;
      this.turns.splice(index, 1);
      // Renumber local versions cleanly
      this.turns.forEach((t, idx) => {
        t.version = idx + 1;
        t.id = `v${idx + 1}`;
      });
      this.activeIdx = Math.min(this.activeIdx, this.turns.length - 1);
      this._persistLocalTurns();
      return this.getActiveTurn();
    }

    clearLocalEdits(song) {
      try {
        global.localStorage.removeItem(storageKey(song.id));
      } catch (e) {}
      return this.loadForSong(song);
    }

    _persistLocalTurns() {
      if (!this.songId) return;
      try {
        const localOnly = this.turns.filter(t => t.isLocalEdit);
        global.localStorage.setItem(storageKey(this.songId), JSON.stringify(localOnly));
      } catch (e) {}
    }

    exportActiveSongCode(song) {
      const active = this.getActiveTurn();
      const exported = {
        ...song,
        bpm: active.snapshot.bpm,
        theme: active.snapshot.theme,
        bars: active.snapshot.bars,
        history: this.turns.map(t => ({
          id: t.id,
          version: t.version,
          timestamp: t.timestamp,
          userPrompt: t.userPrompt,
          assistantSummary: t.assistantSummary,
          tags: t.tags,
          snapshot: t.snapshot,
        })),
      };
      return `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(exported, null, 2)});\n})(window);\n`;
    }
  }

  PianoStudio.SongHistoryManager = SongHistoryManager;

  /**
   * Browser-native IndexedDB store for:
   *  1. `uploadedSongs`: user-uploaded MIDI songs & built-in songs with paid DeepSeek variants.
   *  2. `chatThreads`: per-song persistent DeepSeek AI conversation transcripts, tool call traces,
   *     and token usage stats so refreshing or switching versions NEVER loses paid responses.
   */
  const DB_NAME = 'OpenPianoStudioDB';
  const DB_VERSION = 2;
  const STORE_NAME = 'uploadedSongs';
  const CHAT_STORE_NAME = 'chatThreads';

  function openSongDb() {
    return new Promise((resolve) => {
      if (!global.indexedDB) return resolve(null);
      let settled = false;
      const done = (val) => {
        if (!settled) { settled = true; resolve(val); }
      };
      const timer = setTimeout(() => done(null), 1500);
      try {
        const req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(CHAT_STORE_NAME)) {
            db.createObjectStore(CHAT_STORE_NAME, { keyPath: 'songId' });
          }
        };
        req.onblocked = () => { clearTimeout(timer); done(null); };
        req.onsuccess = () => { clearTimeout(timer); done(req.result); };
        req.onerror = () => { clearTimeout(timer); done(null); };
      } catch (e) {
        clearTimeout(timer);
        done(null);
      }
    });
  }

  function chatFallbackKey(songId) {
    return `pianoStudio.chatThread.v1.${songId}`;
  }

  PianoStudio.chatStore = {
    loadThreadSync(songId) {
      if (!songId) return [];
      try {
        const raw = global.localStorage.getItem(chatFallbackKey(songId));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
      return [];
    },

    async loadThread(songId) {
      if (!songId) return [];
      const localMsgs = this.loadThreadSync(songId);
      try {
        const db = await openSongDb();
        if (db && db.objectStoreNames.contains(CHAT_STORE_NAME)) {
          const rec = await new Promise((resolve, reject) => {
            const tx = db.transaction(CHAT_STORE_NAME, 'readonly');
            const req = tx.objectStore(CHAT_STORE_NAME).get(songId);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
          });
          if (rec && Array.isArray(rec.messages) && rec.messages.length >= localMsgs.length) {
            return rec.messages;
          }
        }
      } catch (e) {
        console.warn('[chatStore] IndexedDB loadThread failed:', e);
      }
      return localMsgs;
    },

    async saveThread(songId, messages) {
      if (!songId) return false;
      const clean = Array.isArray(messages) ? deepClone(messages) : [];
      // 1. Synchronous instant write to localStorage (survives immediate mobile refresh!)
      let savedLocal = false;
      try {
        global.localStorage.setItem(chatFallbackKey(songId), JSON.stringify(clean.slice(-40)));
        savedLocal = true;
      } catch (e) {}
      // 2. Full unlimited-capacity write to IndexedDB
      try {
        const db = await openSongDb();
        if (db && db.objectStoreNames.contains(CHAT_STORE_NAME)) {
          await new Promise((resolve, reject) => {
            const tx = db.transaction(CHAT_STORE_NAME, 'readwrite');
            tx.objectStore(CHAT_STORE_NAME).put({
              songId,
              messages: clean,
              updatedAt: Date.now(),
            });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
          return true;
        }
      } catch (e) {
        console.warn('[chatStore] IndexedDB saveThread failed:', e);
      }
      return savedLocal;
    },

    async appendMessage(songId, message) {
      if (!songId || !message) return [];
      const current = await this.loadThread(songId);
      const entry = {
        id: message.id || `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ts: message.ts || Date.now(),
        ...message,
      };
      current.push(entry);
      await this.saveThread(songId, current);
      return current;
    },

    async clearThread(songId) {
      if (!songId) return;
      try {
        const db = await openSongDb();
        if (db) {
          await new Promise((resolve, reject) => {
            const tx = db.transaction(CHAT_STORE_NAME, 'readwrite');
            tx.objectStore(CHAT_STORE_NAME).delete(songId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
        }
      } catch (e) {
        console.warn('[chatStore] clearThread failed:', e);
      }
      try { global.localStorage.removeItem(chatFallbackKey(songId)); } catch (e) {}
    },

    async loadAllThreads() {
      try {
        const db = await openSongDb();
        if (!db) return [];
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(CHAT_STORE_NAME, 'readonly');
          const req = tx.objectStore(CHAT_STORE_NAME).getAll();
          req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
          req.onerror = () => reject(req.error);
        });
      } catch (e) {
        console.warn('[chatStore] loadAllThreads failed:', e);
        return [];
      }
    },
  };

  PianoStudio.songStore = {
    async saveSong(song) {
      if (!song || !song.id) return;
      try {
        const db = await openSongDb();
        if (!db) return;
        const copy = deepClone({ ...song, isUploaded: true, savedAt: Date.now() });
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(copy);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (e) {
        console.warn('[songStore] saveSong failed:', e);
      }
    },

    async loadAllSongs() {
      try {
        const db = await openSongDb();
        if (!db) return [];
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).getAll();
          req.onsuccess = () => {
            const list = Array.isArray(req.result) ? req.result : [];
            list.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
            resolve(list);
          };
          req.onerror = () => reject(req.error);
        });
      } catch (e) {
        console.warn('[songStore] loadAllSongs failed:', e);
        return [];
      }
    },

    async deleteSong(songId) {
      if (!songId) return;
      try {
        const db = await openSongDb();
        if (!db) return;
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(songId);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (e) {
        console.warn('[songStore] deleteSong failed:', e);
      }
    },
  };
})(window);
