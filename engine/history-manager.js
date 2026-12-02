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

      // Merge any user-created live conversation turns from localStorage
      let savedUserTurns = [];
      try {
        const raw = global.localStorage.getItem(storageKey(song.id));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) savedUserTurns = parsed;
        }
      } catch (e) {}

      this.turns = [...authoredTurns, ...savedUserTurns];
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
   * Browser-native IndexedDB store for user-uploaded MIDI songs & their paid DeepSeek v1..v10 variants.
   * Ensures refreshing the page NEVER loses uploaded songs, generated variants, or observability traces.
   */
  const DB_NAME = 'OpenPianoStudioDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'uploadedSongs';

  function openSongDb() {
    return new Promise((resolve, reject) => {
      if (!global.indexedDB) return resolve(null);
      const req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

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
