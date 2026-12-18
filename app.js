(() => {
  "use strict";

  const MEMORY_STORAGE_KEY = "solobaila-memory-v1";
  const PLAYLIST_SORT_KEY = "solobaila-playlist-sort";
  const CANONICAL_SITE_URL = "https://justdance.wirzt.com.ar/";
  const SHARE_PARAM = "lista";
  const SHARE_BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const SHARE_CODE_SPACE = Math.pow(62, 5);

  const state = {
    selectedGame: "all",
    filter: "all",
    query: "",
    spotlightKey: null,
    playlistSort: "game", // "game" | "count"
    drawerOpen: false,
    memoryModalOpen: false,
    sharedModalOpen: false,
    pendingSharedKeys: []
  };

  const memory = {
    favorites: new Set(),
    played: new Set(),
    hidden: new Set(),
    playlist: []
  };

  const audioState = {
    audio: new Audio(),
    activeKey: null,
    activeGame: null,
    activeSong: null,
    isLoading: false,
    isPlaying: false,
    requestToken: 0,
    lastVolume: 0.85,
    cache: new Map()
  };

  let lastUndoSnapshot = null;
  let toastTimer = null;

  const songLookup = new Map();
  const songCodeToKey = new Map();
  const songKeyToCode = new Map();

  const els = {
    statGames: document.getElementById("statGames"),
    statSongs: document.getElementById("statSongs"),
    gameTabs: document.getElementById("gameTabs"),
    searchInput: document.getElementById("searchInput"),
    clearSearch: document.getElementById("clearSearch"),
    filterGroup: document.getElementById("filterGroup"),
    playlistBtn: document.getElementById("playlistBtn"),
    playlistCount: document.getElementById("playlistCount"),
    playlistFab: document.getElementById("playlistFab"),
    playlistFabCount: document.getElementById("playlistFabCount"),
    randomBtn: document.getElementById("randomBtn"),
    randomSpotlight: document.getElementById("randomSpotlight"),
    resultsMeta: document.getElementById("resultsMeta"),
    catalog: document.getElementById("catalog"),
    themeToggle: document.getElementById("themeToggle"),
    memoryBtn: document.getElementById("memoryBtn"),
    backToTop: document.getElementById("backToTop"),

    // Audio player elements
    audioPlayer: document.getElementById("audioPlayer"),
    playerCover: document.getElementById("playerCover"),
    playerCoverFallback: document.getElementById("playerCoverFallback"),
    playerTitle: document.getElementById("playerTitle"),
    playerGameBadge: document.getElementById("playerGameBadge"),
    playerArtist: document.getElementById("playerArtist"),
    playerStatus: document.getElementById("playerStatus"),
    playerPlayPause: document.getElementById("playerPlayPause"),
    playerCurrentTime: document.getElementById("playerCurrentTime"),
    playerSeek: document.getElementById("playerSeek"),
    playerDuration: document.getElementById("playerDuration"),
    playerMute: document.getElementById("playerMute"),
    playerVolume: document.getElementById("playerVolume"),
    playerCartBtn: document.getElementById("playerCartBtn"),
    playerFavBtn: document.getElementById("playerFavBtn"),
    playerNextRandom: document.getElementById("playerNextRandom"),
    playerYoutubeLink: document.getElementById("playerYoutubeLink"),
    playerClose: document.getElementById("playerClose"),

    // Playlist drawer elements
    playlistBackdrop: document.getElementById("playlistBackdrop"),
    playlistDrawer: document.getElementById("playlistDrawer"),
    playlistSubtitle: document.getElementById("playlistSubtitle"),
    playlistClose: document.getElementById("playlistClose"),
    playlistTools: document.getElementById("playlistTools"),
    playlistSortBtn: document.getElementById("playlistSortBtn"),
    playlistCopyBtn: document.getElementById("playlistCopyBtn"),
    playlistClearBtn: document.getElementById("playlistClearBtn"),
    playlistShareBar: document.getElementById("playlistShareBar"),
    playlistWhatsappBtn: document.getElementById("playlistWhatsappBtn"),
    playlistShareLinkBtn: document.getElementById("playlistShareLinkBtn"),
    playlistExportBtn: document.getElementById("playlistExportBtn"),
    playlistImportBtn: document.getElementById("playlistImportBtn"),
    playlistImportInput: document.getElementById("playlistImportInput"),
    playlistBody: document.getElementById("playlistBody"),

    // Shared playlist modal elements
    sharedPlaylistModal: document.getElementById("sharedPlaylistModal"),
    sharedPlaylistTitle: document.getElementById("sharedPlaylistTitle"),
    sharedPlaylistSubtitle: document.getElementById("sharedPlaylistSubtitle"),
    sharedPlaylistClose: document.getElementById("sharedPlaylistClose"),
    sharedPlaylistNote: document.getElementById("sharedPlaylistNote"),
    sharedPlaylistPreview: document.getElementById("sharedPlaylistPreview"),
    sharedPlaylistMergeBtn: document.getElementById("sharedPlaylistMergeBtn"),
    sharedPlaylistReplaceBtn: document.getElementById("sharedPlaylistReplaceBtn"),
    sharedPlaylistCancelBtn: document.getElementById("sharedPlaylistCancelBtn"),

    // Memory modal elements
    memoryModal: document.getElementById("memoryModal"),
    memoryClose: document.getElementById("memoryClose"),
    memoryStats: document.getElementById("memoryStats"),
    memoryExportBtn: document.getElementById("memoryExportBtn"),
    memoryImportBtn: document.getElementById("memoryImportBtn"),
    memoryImportInput: document.getElementById("memoryImportInput"),

    // Toast elements
    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toastMessage"),
    toastUndo: document.getElementById("toastUndo")
  };

  const UNLOCK_BADGES = {
    mojo: { label: "Desbloqueable con Mojo", className: "badge-mojo" },
    uplay: { label: "Uplay / Ubisoft Club", className: "badge-uplay" },
    "ps3-bonus": { label: "Bonus PS3", className: "badge-ps3-bonus" },
    regional: { label: "Regional (PAL / NTSC)", className: "badge-regional" },
    dlc: { label: "DLC gratuito", className: "badge-dlc" }
  };

  // Rutinas del MOD distintas de la clásica: etiqueta y término extra para YouTube
  const VARIANTS = {
    Alternativa: { label: "Versión alternativa", search: "alternate" },
    Mashup: { label: "Mashup", search: "mashup" },
    Fan: { label: "Versión Fan", search: "fanmade" },
    VIP: { label: "Versión VIP", search: "vip" },
    "Double Rumble": { label: "Double Rumble" },
    "Flying Steps": { label: "Coreografía Flying Steps", search: "flying steps" }
  };

  const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  const ICONS = {
    play: icon("M8 5v14l11-7z"),
    pause: icon("M6 5h4v14H6zm8 0h4v14h-4z"),
    sound: icon("M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"),
    muted: icon("M3 9v6h4l5 5V4L7 9zm12.4 0L14 10.4l1.6 1.6-1.6 1.6 1.4 1.4 1.6-1.6 1.6 1.6 1.4-1.4-1.6-1.6 1.6-1.6L18.6 9 17 10.6z"),
    cartAdd: icon("M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM3 16h7v-2H3v2z"),
    cartCheck: icon("M14 10H3v2h11v-2zm0-4H3v2h11V6zM3 16h7v-2H3v2zm18.5-4.5L23 13l-6.99 7-4.51-4.5L13 14l3.01 3 5.49-5.5z"),
    starFilled: icon("m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"),
    starOutline: icon("m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"),
    check: icon("M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"),
    eye: icon("M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),
    eyeOff: icon("M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"),
    video: icon("M10 8v8l6-4-6-4zm11-3H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 12H3V7h18v10z"),
    spinner: '<span class="spinner" aria-hidden="true"></span>'
  };

  const EQ_HTML =
    '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>';

  // Colores de las "tapas": [fondo, figura]
  const TILE_COLORS = [
    ["#d1005f", "#ff4f9e"],
    ["#6a14c4", "#a24bf0"],
    ["#005fb8", "#009be0"],
    ["#c93d00", "#f57a00"],
    ["#006d6a", "#00a58e"],
    ["#a3126f", "#e0309c"],
    ["#3524a8", "#6552e8"],
    ["#b8002e", "#ee3a52"]
  ];

  function tileStyle(title) {
    let hash = 0;
    for (const ch of title) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
    const [base, shape] = TILE_COLORS[hash % TILE_COLORS.length];
    return { style: `--tile:${base};--tile-2:${shape}`, shape: `shape-${(hash >>> 3) % 4}` };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${String(rem).padStart(2, "0")}`;
  }

  function makeSongKey(gameId, song) {
    const key = `${gameId}::${normalizeText(song.title)}::${normalizeText(song.artist)}`;
    return song.variant ? `${key}::${normalizeText(song.variant)}` : key;
  }

  function makeSongShortCode(key) {
    let h = 0x811c9dc5;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    let n = (h >>> 0) % SHARE_CODE_SPACE;
    let code = "";
    for (let i = 0; i < 5; i++) {
      code = SHARE_BASE62[n % 62] + code;
      n = Math.floor(n / 62);
    }
    return code;
  }

  function variantLabel(song) {
    if (!song.variant) return "";
    return VARIANTS[song.variant] ? VARIANTS[song.variant].label : song.variant;
  }

  function artistLine(song) {
    return [song.artist, variantLabel(song)].filter(Boolean).join(" · ");
  }

  function yearLabel(song) {
    return song.year || "Año desconocido";
  }

  function youtubeUrlFor(game, song, extraTerm) {
    const variant = VARIANTS[song.variant];
    return buildYoutubeUrl(
      game.ytTitle || game.title,
      song.title,
      song.artist,
      extraTerm || (variant && variant.search)
    );
  }

  function indexAllSongs() {
    GAMES_DATA.forEach((game, gameIdx) => {
      game._order = gameIdx;
      game.songs.forEach((song, idx) => {
        song._index = idx;
        song._key = makeSongKey(game.id, song);
        songLookup.set(song._key, { game, song });
        const code = makeSongShortCode(song._key);
        songKeyToCode.set(song._key, code);
        if (!songCodeToKey.has(code)) {
          songCodeToKey.set(code, song._key);
        }
      });
    });
    markSharedSongs();
  }

  // Identifica un mismo tema aunque cada juego escriba distinto el título o los invitados
  function sameSongId(song) {
    const clean = (str) => normalizeText(str).replace(/[^a-z0-9]/g, "");
    const mainArtist = normalizeText(song.artist)
      .split(/\s+(?:ft\.?|feat\.?|x|and|vs\.?)\s+|\s*[&,]\s*/)[0]
      .replace(/^the\s+/, "");
    return `${clean(song.title.replace(/\([^)]*\)/g, ""))}::${clean(mainArtist)}`;
  }

  // Anota en cada canción en qué otros juegos aparece (y con qué versión, si no es la clásica)
  function markSharedSongs() {
    const byId = new Map();
    songLookup.forEach((entry) => {
      const id = sameSongId(entry.song);
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id).push(entry);
    });

    byId.forEach((entries) => {
      entries.forEach(({ game, song }) => {
        const others = new Map();
        entries.forEach((other) => {
          if (other.game === game) return;
          if (!others.has(other.game)) others.set(other.game, []);
          others.get(other.game).push(variantLabel(other.song));
        });
        song._alsoIn = Array.from(others, ([otherGame, variants]) =>
          variants.every(Boolean) ? `${otherGame.shortName} (${variants.join(", ")})` : otherGame.shortName
        ).join(", ");
      });
    });
  }

  function buildYoutubeUrl(gameTitle, songTitle, artist, extraTerm) {
    const cleanArtist = artist.split(" ft.")[0].split(" & ")[0].trim();
    const parts = [gameTitle, songTitle, cleanArtist];
    if (extraTerm) parts.push(extraTerm);
    parts.push("gameplay");
    const q = encodeURIComponent(parts.join(" "));
    return `https://www.youtube.com/results?search_query=${q}`;
  }

  /* ========================================================================
     MEMORIA LOCAL DEL DISPOSITIVO (localStorage)
     ======================================================================== */

  function safeGetStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      // Modo privado o almacenamiento lleno
    }
  }

  function sanitizeKeyList(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      if (typeof item === "string" && songLookup.has(item) && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
    return out;
  }

  function loadMemory() {
    const raw = safeGetStorage(MEMORY_STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        memory.favorites = new Set(sanitizeKeyList(parsed.favorites));
        memory.played = new Set(sanitizeKeyList(parsed.played));
        memory.hidden = new Set(sanitizeKeyList(parsed.hidden));
        memory.playlist = sanitizeKeyList(parsed.playlist);
      } catch (_) {
        // Ignorar datos corruptos
      }
    }

    const savedSort = safeGetStorage(PLAYLIST_SORT_KEY);
    if (savedSort === "game" || savedSort === "count") {
      state.playlistSort = savedSort;
    }
  }

  function saveMemory() {
    const payload = {
      version: 1,
      favorites: Array.from(memory.favorites),
      played: Array.from(memory.played),
      hidden: Array.from(memory.hidden),
      playlist: memory.playlist
    };
    safeSetStorage(MEMORY_STORAGE_KEY, JSON.stringify(payload));
  }

  function snapshotMemory() {
    return {
      favorites: Array.from(memory.favorites),
      played: Array.from(memory.played),
      hidden: Array.from(memory.hidden),
      playlist: memory.playlist.slice()
    };
  }

  function restoreSnapshot(snap) {
    if (!snap) return;
    memory.favorites = new Set(snap.favorites);
    memory.played = new Set(snap.played);
    memory.hidden = new Set(snap.hidden);
    memory.playlist = snap.playlist.slice();
    saveMemory();
    refreshAllMemoryUI(true);
  }

  function isInPlaylist(key) {
    return memory.playlist.includes(key);
  }

  function showToast(message, allowUndo = false) {
    clearTimeout(toastTimer);
    els.toastMessage.textContent = message;
    els.toastUndo.hidden = !allowUndo || !lastUndoSnapshot;
    els.toast.hidden = false;
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 5200);
  }

  function countVisibleFavorites() {
    let count = 0;
    memory.favorites.forEach((key) => {
      if (!memory.hidden.has(key)) count++;
    });
    return count;
  }

  function countVisiblePlayed() {
    let count = 0;
    memory.played.forEach((key) => {
      if (!memory.hidden.has(key)) count++;
    });
    return count;
  }

  function syncMemoryCountersUI() {
    const favCount = countVisibleFavorites();
    const playedCount = countVisiblePlayed();
    const hiddenCount = memory.hidden.size;
    const cartCount = memory.playlist.length;

    const counts = {
      favorites: favCount,
      played: playedCount,
      hidden: hiddenCount
    };

    els.filterGroup.querySelectorAll(".chip-count[data-count-for]").forEach((el) => {
      const k = el.dataset.countFor;
      const val = counts[k] || 0;
      el.textContent = val > 0 ? `(${val})` : "";
      el.hidden = val === 0;
    });

    els.playlistCount.textContent = String(cartCount);
    els.playlistFabCount.textContent = String(cartCount);
    updateFloatingButtons();

    if (state.memoryModalOpen) {
      renderMemoryModalStats();
    }
  }

  function updateFloatingButtons() {
    const scrolled = window.scrollY >= 360;
    els.backToTop.hidden = window.scrollY < 450;
    els.playlistFab.hidden = !(scrolled && memory.playlist.length > 0);
  }

  function buildCoverBadgesHtml(song) {
    const parts = [`<span class="song-index">${String(song._index + 1).padStart(2, "0")}</span>`];
    if (isInPlaylist(song._key)) {
      parts.push('<span class="cover-pill cover-pill-cart">En lista</span>');
    }
    if (memory.favorites.has(song._key)) {
      parts.push('<span class="cover-pill cover-pill-fav" aria-label="Favorita">★</span>');
    }
    if (memory.played.has(song._key) && !memory.hidden.has(song._key)) {
      parts.push('<span class="cover-pill cover-pill-played">Jugada</span>');
    }
    if (memory.hidden.has(song._key)) {
      parts.push('<span class="cover-pill cover-pill-hidden">Oculta</span>');
    }
    return parts.join("");
  }

  function buildSongActionsHtml(song) {
    const key = escapeHtml(song._key);
    const inCart = isInPlaylist(song._key);
    const isFav = memory.favorites.has(song._key);
    const isPlayed = memory.played.has(song._key);
    const isHidden = memory.hidden.has(song._key);

    return `
      <div class="song-actions" role="group" aria-label="Acciones para ${escapeHtml(song.title)}">
        <button
          type="button"
          class="action-btn action-cart ${inCart ? "is-active" : ""}"
          data-action="cart"
          data-song-key="${key}"
          aria-pressed="${inCart}"
          title="${inCart ? "Quitar de mi lista para jugar" : "Sumar a mi lista para jugar"}"
        >
          ${inCart ? ICONS.cartCheck : ICONS.cartAdd}
          <span>${inCart ? "En lista" : "Sumar"}</span>
        </button>
        <button
          type="button"
          class="action-btn action-icon-only action-fav ${isFav ? "is-active" : ""}"
          data-action="favorite"
          data-song-key="${key}"
          aria-pressed="${isFav}"
          aria-label="${isFav ? "Quitar de favoritas" : "Marcar como favorita"}"
          title="${isFav ? "Quitar de favoritas" : "Marcar como favorita"}"
        >
          ${isFav ? ICONS.starFilled : ICONS.starOutline}
        </button>
        <button
          type="button"
          class="action-btn action-icon-only action-played ${isPlayed ? "is-active" : ""}"
          data-action="played"
          data-song-key="${key}"
          aria-pressed="${isPlayed}"
          aria-label="${isPlayed ? "Desmarcar ya jugada" : "Marcar como ya jugada"}"
          title="${isPlayed ? "Desmarcar ya jugada" : "Marcar como ya jugada"}"
        >
          ${ICONS.check}
        </button>
        <button
          type="button"
          class="action-btn action-icon-only action-hide ${isHidden ? "is-active" : ""}"
          data-action="hidden"
          data-song-key="${key}"
          aria-pressed="${isHidden}"
          aria-label="${isHidden ? "Volver a mostrar canción" : "Ocultar canción"}"
          title="${isHidden ? "Volver a mostrar canción" : "Ocultar canción"}"
        >
          ${isHidden ? ICONS.eye : ICONS.eyeOff}
        </button>
      </div>
    `;
  }

  function syncSingleCardInDOM(key) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const { song } = entry;
    const escapedKey =
      typeof CSS !== "undefined" && typeof CSS.escape === "function"
        ? CSS.escape(key)
        : key.replace(/["\\]/g, "\\$&");
    const card = els.catalog.querySelector(`.song-card[data-song-key="${escapedKey}"]`);
    if (!card) return;

    const badgesEl = card.querySelector(".cover-badges");
    if (badgesEl) {
      badgesEl.innerHTML = buildCoverBadgesHtml(song);
    }

    const actionsEl = card.querySelector(".song-actions");
    if (actionsEl) {
      actionsEl.outerHTML = buildSongActionsHtml(song);
    }

    const isMuted = memory.played.has(key) || memory.hidden.has(key);
    card.classList.toggle("is-muted-card", isMuted);
  }

  function syncPlayerMemoryButtons() {
    const key = audioState.activeKey;
    const inCart = key ? isInPlaylist(key) : false;
    const isFav = key ? memory.favorites.has(key) : false;

    els.playerCartBtn.classList.toggle("is-active", inCart);
    els.playerCartBtn.setAttribute("aria-pressed", String(inCart));
    els.playerCartBtn.title = inCart ? "Quitar de mi lista" : "Sumar a mi lista";
    els.playerCartBtn.setAttribute("aria-label", els.playerCartBtn.title);
    els.playerCartBtn.innerHTML = inCart ? ICONS.cartCheck : ICONS.cartAdd;

    els.playerFavBtn.classList.toggle("is-fav-active", isFav);
    els.playerFavBtn.setAttribute("aria-pressed", String(isFav));
    els.playerFavBtn.title = isFav ? "Quitar de favoritas" : "Marcar como favorita";
    els.playerFavBtn.setAttribute("aria-label", els.playerFavBtn.title);
    els.playerFavBtn.innerHTML = isFav ? ICONS.starFilled : ICONS.starOutline;
  }

  function syncSpotlightUI() {
    if (els.randomSpotlight.hidden || !state.spotlightKey) return;
    const entry = songLookup.get(state.spotlightKey);
    if (!entry || !matchesFilter(entry.song)) {
      els.randomSpotlight.hidden = true;
      state.spotlightKey = null;
      return;
    }
    renderRandomSpotlight(entry);
  }

  function refreshAllMemoryUI(rerenderCatalog = false, touchedKey = null) {
    syncMemoryCountersUI();
    renderGameTabs();
    syncPlayerMemoryButtons();

    if (rerenderCatalog) {
      renderCatalog();
    } else if (touchedKey) {
      syncSingleCardInDOM(touchedKey);
    }

    syncSpotlightUI();

    if (state.drawerOpen) {
      renderPlaylistDrawer();
    }
  }

  function togglePlaylist(key) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const idx = memory.playlist.indexOf(key);
    let rerender = false;

    if (idx !== -1) {
      lastUndoSnapshot = snapshotMemory();
      memory.playlist.splice(idx, 1);
      saveMemory();
      refreshAllMemoryUI(false, key);
      showToast(`«${entry.song.title}» quitada de tu lista`, true);
    } else {
      lastUndoSnapshot = snapshotMemory();
      if (memory.hidden.has(key)) {
        memory.hidden.delete(key);
        rerender = true;
      }
      memory.playlist.push(key);
      saveMemory();
      refreshAllMemoryUI(rerender, key);
      showToast(`«${entry.song.title}» sumada a tu lista (${entry.game.shortName})`);
    }
  }

  function toggleFavorite(key) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const wasFav = memory.favorites.has(key);

    if (wasFav) {
      lastUndoSnapshot = snapshotMemory();
      memory.favorites.delete(key);
      saveMemory();
      const shouldRerender = state.filter === "favorites";
      refreshAllMemoryUI(shouldRerender, key);
      if (shouldRerender) {
        showToast(`«${entry.song.title}» quitada de favoritas`, true);
      }
    } else {
      memory.favorites.add(key);
      saveMemory();
      refreshAllMemoryUI(false, key);
      showToast(`«${entry.song.title}» guardada en favoritas`);
    }
  }

  function togglePlayed(key, options = {}) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const { forcePlayed = null } = options;
    const wasPlayed = memory.played.has(key);
    const nextPlayed = forcePlayed === null ? !wasPlayed : forcePlayed;
    const inCart = isInPlaylist(key);
    if (nextPlayed === wasPlayed && !(nextPlayed && inCart)) return;

    lastUndoSnapshot = snapshotMemory();
    const wasVisible = matchesFilter(entry.song);

    if (nextPlayed) {
      memory.played.add(key);
      const cartIdx = memory.playlist.indexOf(key);
      if (cartIdx !== -1) {
        memory.playlist.splice(cartIdx, 1);
      }
    } else {
      memory.played.delete(key);
    }

    saveMemory();
    const nowVisible = matchesFilter(entry.song);
    const shouldRerender = wasVisible !== nowVisible;
    refreshAllMemoryUI(shouldRerender, key);

    if (nextPlayed) {
      showToast(`«${entry.song.title}» marcada como ya jugada`, true);
    } else {
      showToast(`«${entry.song.title}» volvió al catálogo`, true);
    }
  }

  function toggleHidden(key) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const wasHidden = memory.hidden.has(key);
    lastUndoSnapshot = snapshotMemory();

    if (wasHidden) {
      memory.hidden.delete(key);
    } else {
      memory.hidden.add(key);
      const cartIdx = memory.playlist.indexOf(key);
      if (cartIdx !== -1) {
        memory.playlist.splice(cartIdx, 1);
      }
    }

    saveMemory();
    refreshAllMemoryUI(true, key);

    if (wasHidden) {
      showToast(`Volviste a mostrar «${entry.song.title}»`, true);
    } else {
      showToast(`Ocultaste «${entry.song.title}»`, true);
    }
  }

  function markGameGroupPlayed(gameId) {
    const game = GAMES_DATA.find((g) => g.id === gameId);
    if (!game) return;
    const keysInGame = memory.playlist.filter((k) => {
      const entry = songLookup.get(k);
      return entry && entry.game.id === gameId;
    });
    if (keysInGame.length === 0) return;

    lastUndoSnapshot = snapshotMemory();
    keysInGame.forEach((k) => memory.played.add(k));
    memory.playlist = memory.playlist.filter((k) => !keysInGame.includes(k));
    saveMemory();
    refreshAllMemoryUI(true);

    const label = keysInGame.length === 1 ? "1 canción" : `${keysInGame.length} canciones`;
    showToast(`${label} de ${game.shortName} marcadas como jugadas`, true);
  }

  function loadFavoritesIntoPlaylist() {
    const toAdd = [];
    memory.favorites.forEach((key) => {
      if (!memory.hidden.has(key) && !memory.played.has(key) && !isInPlaylist(key)) {
        toAdd.push(key);
      }
    });
    if (toAdd.length === 0) return;

    lastUndoSnapshot = snapshotMemory();
    toAdd.forEach((k) => memory.playlist.push(k));
    saveMemory();
    refreshAllMemoryUI(false);
    // Sync cards currently visible
    toAdd.forEach((k) => syncSingleCardInDOM(k));
    showToast(
      toAdd.length === 1
        ? "1 favorita sumada a tu lista"
        : `${toAdd.length} favoritas sumadas a tu lista`,
      true
    );
  }

  function clearMemoryCategory(category) {
    lastUndoSnapshot = snapshotMemory();
    let msg = "";

    if (category === "playlist") {
      if (memory.playlist.length === 0) return;
      memory.playlist = [];
      msg = "Vaciaste tu lista para jugar";
    } else if (category === "played") {
      if (memory.played.size === 0) return;
      memory.played.clear();
      msg = "Se desmarcaron todas las canciones ya jugadas";
    } else if (category === "hidden") {
      if (memory.hidden.size === 0) return;
      memory.hidden.clear();
      msg = "Volvieron a mostrarse todas las canciones ocultas";
    } else if (category === "favorites") {
      if (memory.favorites.size === 0) return;
      memory.favorites.clear();
      msg = "Se quitaron todas las favoritas";
    } else if (category === "all") {
      memory.playlist = [];
      memory.played.clear();
      memory.hidden.clear();
      memory.favorites.clear();
      msg = "Se borró toda la memoria local";
    }

    saveMemory();
    refreshAllMemoryUI(true);
    if (msg) showToast(msg, true);
  }

  /* ========================================================================
     CARRITO / PLAYLIST AGRUPADA POR JUEGO
     ======================================================================== */

  function getPlaylistGroupsForKeys(keys, sortMode = state.playlistSort) {
    const byGame = new Map();
    keys.forEach((key) => {
      const entry = songLookup.get(key);
      if (!entry) return;
      const gameId = entry.game.id;
      if (!byGame.has(gameId)) {
        byGame.set(gameId, { game: entry.game, songs: [] });
      }
      byGame.get(gameId).songs.push(entry.song);
    });

    const groups = Array.from(byGame.values());
    if (sortMode === "count") {
      groups.sort((a, b) => b.songs.length - a.songs.length || a.game._order - b.game._order);
    } else {
      groups.sort((a, b) => a.game._order - b.game._order);
    }
    return groups;
  }

  function getPlaylistGroups() {
    return getPlaylistGroupsForKeys(memory.playlist, state.playlistSort);
  }

  function encodePlaylistToParam(keys) {
    const codes = [];
    const seen = new Set();
    keys.forEach((key) => {
      const code = songKeyToCode.get(key);
      if (code && !seen.has(key)) {
        seen.add(key);
        codes.push(code);
      }
    });
    return codes.length > 0 ? `1${codes.join("")}` : "";
  }

  function decodePlaylistFromParam(param) {
    const raw = String(param || "").trim();
    if (!raw || raw[0] !== "1") return [];
    const body = raw.slice(1);
    if (body.length === 0 || body.length % 5 !== 0) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < body.length; i += 5) {
      const code = body.slice(i, i + 5);
      const key = songCodeToKey.get(code);
      if (key && !seen.has(key)) {
        seen.add(key);
        out.push(key);
      }
    }
    return out;
  }

  function buildSharePlaylistUrl(keys = memory.playlist) {
    const encoded = encodePlaylistToParam(keys);
    if (!encoded) return "";
    const base =
      window.location.protocol === "file:"
        ? CANONICAL_SITE_URL
        : `${window.location.origin}${window.location.pathname}`;
    const url = new URL(base);
    url.searchParams.set(SHARE_PARAM, encoded);
    return url.toString();
  }

  function syncBodyModalLock() {
    const anyOpen = state.drawerOpen || state.memoryModalOpen || state.sharedModalOpen;
    document.body.classList.toggle("modal-open", anyOpen);
  }

  function renderPlaylistDrawer() {
    const groups = getPlaylistGroups();
    const totalSongs = memory.playlist.length;
    const totalGames = groups.length;

    els.playlistSortBtn.textContent =
      state.playlistSort === "count" ? "Orden: Más temas primero" : "Orden: por catálogo";

    if (totalSongs === 0) {
      els.playlistSubtitle.textContent = "Armá tu sesión agrupada por juego";
      els.playlistTools.hidden = true;
      els.playlistShareBar.hidden = true;

      let availableFavs = 0;
      memory.favorites.forEach((k) => {
        if (!memory.hidden.has(k) && !memory.played.has(k)) availableFavs++;
      });

      const favShortcutHtml =
        availableFavs > 0
          ? `<button type="button" class="reset-btn" id="loadFavsToCartBtn">Cargar mis favoritas (${availableFavs})</button>`
          : "";

      els.playlistBody.innerHTML = `
        <div class="drawer-empty">
          <h3>Tu lista está vacía</h3>
          <p>
            Tocá <strong>Sumar</strong> en las canciones que quieras bailar. Acá se agrupan automáticamente por juego
            para que no tengas que cambiar de Just Dance todo el tiempo en la PS3.
          </p>
          <div class="drawer-empty-actions">
            ${favShortcutHtml}
            <button type="button" class="drawer-empty-secondary" id="emptyImportPlaylistBtn">Importar lista (.json)</button>
          </div>
        </div>
      `;

      const loadFavBtn = document.getElementById("loadFavsToCartBtn");
      if (loadFavBtn) {
        loadFavBtn.addEventListener("click", loadFavoritesIntoPlaylist);
      }
      const emptyImportBtn = document.getElementById("emptyImportPlaylistBtn");
      if (emptyImportBtn) {
        emptyImportBtn.addEventListener("click", () => {
          els.playlistImportInput.value = "";
          els.playlistImportInput.click();
        });
      }
      return;
    }

    const songWord = totalSongs === 1 ? "canción" : "canciones";
    const gameWord = totalGames === 1 ? "juego" : "juegos";
    els.playlistSubtitle.textContent = `${totalSongs} ${songWord} en ${totalGames} ${gameWord} · agrupadas por disco`;
    els.playlistTools.hidden = false;
    els.playlistShareBar.hidden = false;

    els.playlistBody.innerHTML = groups
      .map(({ game, songs }) => {
        const groupCountLabel = songs.length === 1 ? "1 tema" : `${songs.length} temas`;
        const itemsHtml = songs
          .map((song) => {
            const key = escapeHtml(song._key);
            const tile = tileStyle(song.title);
            const ytUrl = youtubeUrlFor(game, song);
            const isCurrent = audioState.activeKey === song._key;
            const isPlaying = isCurrent && audioState.isPlaying;
            const isLoading = isCurrent && audioState.isLoading;
            const playIcon = isLoading ? ICONS.spinner : isPlaying ? EQ_HTML : ICONS.play;
            const thumbHtml = song.cover
              ? `<img src="${escapeHtml(song.cover)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
              : `<span>${escapeHtml(game.shortName)}</span>`;

            return `
              <li class="cart-item ${isCurrent ? "is-playing" : ""}" data-song-key="${key}">
                <div class="cart-thumb" style="${tile.style}">
                  ${thumbHtml}
                </div>
                <div class="cart-info">
                  <div class="cart-song-title">${escapeHtml(song.title)}</div>
                  <div class="cart-song-sub">${escapeHtml(artistLine(song))} · ${escapeHtml(yearLabel(song))}</div>
                  ${song._alsoIn ? `<div class="cart-song-sub">También en: ${escapeHtml(song._alsoIn)}</div>` : ""}
                </div>
                <div class="cart-item-actions">
                  <button
                    type="button"
                    class="cart-icon-btn listen-btn ${isCurrent ? "is-active" : ""} ${isLoading ? "is-loading" : ""}"
                    data-song-key="${key}"
                    data-cart-play="true"
                    title="Escuchar adelanto de 30s"
                    aria-label="Escuchar ${escapeHtml(song.title)}"
                  >
                    ${playIcon}
                  </button>
                  <a
                    class="cart-icon-btn"
                    href="${ytUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Ver gameplay en YouTube"
                    aria-label="Ver gameplay de ${escapeHtml(song.title)} en YouTube"
                  >
                    ${ICONS.video}
                  </a>
                  <button
                    type="button"
                    class="cart-icon-btn is-done"
                    data-cart-action="mark-played"
                    data-song-key="${key}"
                    title="Marcar como ya jugada y quitar de la lista"
                    aria-label="Marcar ${escapeHtml(song.title)} como ya jugada"
                  >
                    ${ICONS.check}
                  </button>
                  <button
                    type="button"
                    class="cart-icon-btn is-remove"
                    data-cart-action="remove"
                    data-song-key="${key}"
                    title="Quitar de la lista"
                    aria-label="Quitar ${escapeHtml(song.title)} de la lista"
                  >
                    ×
                  </button>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <section class="cart-group" style="--game-accent:${game.accent};--game-accent-2:${game.accent2}">
            <div class="cart-group-header">
              <div class="cart-group-title-wrap">
                <h3 class="cart-group-title">${escapeHtml(game.title)}</h3>
                <span class="cart-group-count">${escapeHtml(groupCountLabel)}</span>
              </div>
              <button
                type="button"
                class="cart-group-done-btn"
                data-cart-group-done="${escapeHtml(game.id)}"
                title="Marcar todas las canciones de ${escapeHtml(game.shortName)} como ya jugadas"
              >
                Marcar juego jugado
              </button>
            </div>
            <ul class="cart-list">${itemsHtml}</ul>
          </section>
        `;
      })
      .join("");
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (__) {
        showToast("No se pudo copiar automáticamente");
      }
      document.body.removeChild(ta);
    }
  }

  async function copyPlaylistToClipboard() {
    const groups = getPlaylistGroups();
    if (groups.length === 0) return;

    const totalSongs = memory.playlist.length;
    const lines = [
      `Solo Baila PS3 — Mi lista para jugar (${totalSongs} ${totalSongs === 1 ? "canción" : "canciones"} en ${groups.length} ${groups.length === 1 ? "juego" : "juegos"})`,
      ""
    ];

    groups.forEach(({ game, songs }) => {
      lines.push(`=== ${game.title} (${songs.length}) ===`);
      songs.forEach((song) => {
        lines.push(`- ${song.title} — ${artistLine(song)}`);
      });
      lines.push("");
    });

    await copyText(lines.join("\n").trim(), "Lista copiada al portapapeles");
  }

  async function copyPlaylistShareLink() {
    const url = buildSharePlaylistUrl();
    if (!url) return;
    await copyText(url, "Link de la lista copiado");
  }

  function buildWhatsappShareUrl() {
    const groups = getPlaylistGroups();
    if (groups.length === 0) return "";

    const totalSongs = memory.playlist.length;
    const songWord = totalSongs === 1 ? "canción" : "canciones";
    const gameWord = groups.length === 1 ? "juego" : "juegos";
    const shareUrl = buildSharePlaylistUrl();
    const header = `*Solo Baila PS3* — Mi lista para jugar (${totalSongs} ${songWord} en ${groups.length} ${gameWord})`;
    const footer = `Abrí este link para cargar la lista en tu dispositivo:\n${shareUrl}`;

    const fullLines = [header, ""];
    groups.forEach(({ game, songs }) => {
      fullLines.push(`*${game.title} (${songs.length})*`);
      songs.forEach((song) => {
        fullLines.push(`• ${song.title} — ${artistLine(song)}`);
      });
      fullLines.push("");
    });
    fullLines.push(footer);

    const makeWaUrl = (msg) => `https://wa.me/?text=${encodeURIComponent(msg)}`;
    const fullUrl = makeWaUrl(fullLines.join("\n"));
    if (fullUrl.length <= 1900) return fullUrl;

    const compactLines = [header, ""];
    groups.forEach(({ game, songs }) => {
      const countLabel = songs.length === 1 ? "1 tema" : `${songs.length} temas`;
      compactLines.push(`• ${game.title} (${countLabel})`);
    });
    compactLines.push("", footer);

    const compactUrl = makeWaUrl(compactLines.join("\n"));
    if (compactUrl.length <= 1900) return compactUrl;

    return makeWaUrl(`${header}\n\n${footer}`);
  }

  function sharePlaylistViaWhatsapp() {
    const waUrl = buildWhatsappShareUrl();
    if (!waUrl) return;
    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = waUrl;
    }
  }

  function downloadJsonFile(payload, filename) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportPlaylistJson() {
    if (memory.playlist.length === 0) return;
    const payload = {
      app: "solobaila-ps3",
      type: "playlist",
      version: 1,
      exportedAt: new Date().toISOString(),
      playlist: memory.playlist
    };
    downloadJsonFile(payload, "solobaila-ps3-lista.json");
    showToast("Lista exportada (.json)");
  }

  function importPlaylistJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.playlist)) {
          showToast("El archivo no contiene una lista válida");
          return;
        }
        const keys = sanitizeKeyList(parsed.playlist);
        if (keys.length === 0) {
          showToast("La lista del archivo está vacía o no coincide con el catálogo");
          return;
        }
        handleIncomingPlaylist(keys, "file");
      } catch (_) {
        showToast("No se pudo leer el archivo JSON");
      }
    };
    reader.readAsText(file);
  }

  function openSharedPlaylistModal(keys, source) {
    const groups = getPlaylistGroupsForKeys(keys, "game");
    const totalSongs = keys.length;
    const totalGames = groups.length;
    const songWord = totalSongs === 1 ? "canción" : "canciones";
    const gameWord = totalGames === 1 ? "juego" : "juegos";
    const newKeysCount = keys.filter((k) => !isInPlaylist(k)).length;

    state.pendingSharedKeys = keys.slice();
    state.sharedModalOpen = true;

    els.sharedPlaylistTitle.textContent = source === "file" ? "Importar lista" : "Lista compartida";
    els.sharedPlaylistSubtitle.textContent = `${totalSongs} ${songWord} en ${totalGames} ${gameWord}`;

    if (newKeysCount === 0) {
      els.sharedPlaylistNote.textContent =
        "Todas estas canciones ya están en tu lista actual. Podés reemplazar tu lista por esta o cancelar.";
      els.sharedPlaylistMergeBtn.hidden = true;
    } else {
      const newWord = newKeysCount === 1 ? "canción nueva" : "canciones nuevas";
      els.sharedPlaylistNote.textContent =
        `Ya tenés ${memory.playlist.length} ${memory.playlist.length === 1 ? "canción" : "canciones"} en tu lista. ` +
        `Esta lista trae ${newKeysCount} ${newWord}. ¿Qué querés hacer?`;
      els.sharedPlaylistMergeBtn.hidden = false;
      els.sharedPlaylistMergeBtn.textContent =
        newKeysCount === totalSongs ? "Sumar a mi lista" : `Sumar ${newKeysCount} nuevas`;
    }

    els.sharedPlaylistPreview.innerHTML = groups
      .map(({ game, songs }) => {
        const countLabel = songs.length === 1 ? "1 tema" : `${songs.length} temas`;
        const itemsHtml = songs
          .map(
            (song) => `
              <li>
                <span class="shared-preview-song">${escapeHtml(song.title)}</span>
                <span class="shared-preview-artist">${escapeHtml(artistLine(song))}</span>
              </li>
            `
          )
          .join("");
        return `
          <div class="shared-preview-group" style="--game-accent:${game.accent}">
            <div class="shared-preview-group-head">
              <span>${escapeHtml(game.title)}</span>
              <span class="shared-preview-group-count">${escapeHtml(countLabel)}</span>
            </div>
            <ul class="shared-preview-list">${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");

    els.sharedPlaylistModal.hidden = false;
    syncBodyModalLock();
    els.sharedPlaylistClose.focus();
  }

  function closeSharedPlaylistModal() {
    state.sharedModalOpen = false;
    state.pendingSharedKeys = [];
    els.sharedPlaylistModal.hidden = true;
    syncBodyModalLock();
  }

  function applySharedPlaylist(mode) {
    const incoming = state.pendingSharedKeys.slice();
    if (incoming.length === 0) {
      closeSharedPlaylistModal();
      return;
    }

    lastUndoSnapshot = snapshotMemory();
    let msg = "";

    if (mode === "merge") {
      const added = incoming.filter((k) => !isInPlaylist(k));
      added.forEach((k) => memory.playlist.push(k));
      msg =
        added.length === 1
          ? "1 canción sumada a tu lista"
          : `${added.length} canciones sumadas a tu lista`;
    } else {
      memory.playlist = incoming;
      msg =
        incoming.length === 1
          ? "Lista reemplazada (1 canción)"
          : `Lista reemplazada (${incoming.length} canciones)`;
    }

    saveMemory();
    closeSharedPlaylistModal();
    refreshAllMemoryUI(true);
    openPlaylistDrawer();
    showToast(msg, true);
  }

  function handleIncomingPlaylist(keys, source) {
    if (!keys || keys.length === 0) {
      showToast("El link de la lista no es válido o está vacío");
      return;
    }

    const isSameList =
      memory.playlist.length === keys.length && keys.every((k) => isInPlaylist(k));
    if (isSameList) {
      openPlaylistDrawer();
      showToast("Ya tenías esta misma lista cargada");
      return;
    }

    if (memory.playlist.length === 0) {
      lastUndoSnapshot = snapshotMemory();
      memory.playlist = keys.slice();
      saveMemory();
      refreshAllMemoryUI(true);
      openPlaylistDrawer();
      const songWord = keys.length === 1 ? "canción" : "canciones";
      const prefix = source === "file" ? "Lista importada" : "Lista compartida cargada";
      showToast(`${prefix} (${keys.length} ${songWord})`, true);
      return;
    }

    openSharedPlaylistModal(keys, source);
  }

  function initSharedPlaylistFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (!params.has(SHARE_PARAM)) return;

    const raw = params.get(SHARE_PARAM);
    params.delete(SHARE_PARAM);
    const cleanQuery = params.toString();
    const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}${window.location.hash}`;
    try {
      history.replaceState(null, "", cleanUrl);
    } catch (_) {
      // Ignorar si replaceState no está permitido (ej. file:// en algunos navegadores)
    }

    const keys = decodePlaylistFromParam(raw);
    handleIncomingPlaylist(keys, "link");
  }

  function openPlaylistDrawer() {
    state.drawerOpen = true;
    renderPlaylistDrawer();
    els.playlistBackdrop.hidden = false;
    els.playlistDrawer.hidden = false;
    syncBodyModalLock();
    els.playlistClose.focus();
  }

  function closePlaylistDrawer() {
    state.drawerOpen = false;
    els.playlistBackdrop.hidden = true;
    els.playlistDrawer.hidden = true;
    syncBodyModalLock();
  }

  /* ========================================================================
     MODAL DE MEMORIA LOCAL (RESUMEN, LIMPIEZA Y RESPALDO JSON)
     ======================================================================== */

  function renderMemoryModalStats() {
    const items = [
      { label: "En mi lista", value: memory.playlist.length, key: "playlist" },
      { label: "Favoritas", value: memory.favorites.size, key: "favorites" },
      { label: "Ya jugadas", value: memory.played.size, key: "played" },
      { label: "Ocultas", value: memory.hidden.size, key: "hidden" }
    ];

    els.memoryStats.innerHTML = items
      .map(
        (it) => `
        <div class="memory-stat-box">
          <span class="memory-stat-value">${it.value}</span>
          <span class="memory-stat-label">${it.label}</span>
        </div>
      `
      )
      .join("");

    const total = memory.playlist.length + memory.favorites.size + memory.played.size + memory.hidden.size;
    els.memoryModal.querySelectorAll("[data-memory-clear]").forEach((btn) => {
      const cat = btn.dataset.memoryClear;
      if (cat === "all") btn.disabled = total === 0;
      else if (cat === "playlist") btn.disabled = memory.playlist.length === 0;
      else btn.disabled = memory[cat].size === 0;
    });
  }

  function openMemoryModal() {
    state.memoryModalOpen = true;
    renderMemoryModalStats();
    els.memoryModal.hidden = false;
    syncBodyModalLock();
    els.memoryClose.focus();
  }

  function closeMemoryModal() {
    state.memoryModalOpen = false;
    els.memoryModal.hidden = true;
    syncBodyModalLock();
  }

  function exportMemoryJson() {
    const payload = {
      app: "solobaila-ps3",
      version: 1,
      exportedAt: new Date().toISOString(),
      favorites: Array.from(memory.favorites),
      played: Array.from(memory.played),
      hidden: Array.from(memory.hidden),
      playlist: memory.playlist
    };

    downloadJsonFile(payload, "solobaila-ps3-memoria.json");
    showToast("Respaldo descargado");
  }

  function importMemoryJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || typeof parsed !== "object") {
          showToast("El archivo no es un respaldo válido");
          return;
        }
        if (parsed.type === "playlist" && Array.isArray(parsed.playlist)) {
          const keys = sanitizeKeyList(parsed.playlist);
          closeMemoryModal();
          handleIncomingPlaylist(keys, "file");
          return;
        }
        lastUndoSnapshot = snapshotMemory();
        memory.favorites = new Set(sanitizeKeyList(parsed.favorites));
        memory.played = new Set(sanitizeKeyList(parsed.played));
        memory.hidden = new Set(sanitizeKeyList(parsed.hidden));
        memory.playlist = sanitizeKeyList(parsed.playlist);
        saveMemory();
        refreshAllMemoryUI(true);
        showToast("Memoria importada correctamente", true);
      } catch (_) {
        showToast("No se pudo leer el archivo JSON");
      }
    };
    reader.readAsText(file);
  }

  /* ========================================================================
     AUDIO PREVIEW RESOLVER (iTunes Search API + Deezer JSONP Fallback)
     ======================================================================== */

  const GENERIC_ARTIST_TOKENS = new Set([
    "the", "and", "feat", "ft", "featuring", "with", "by", "of", "from", "movie",
    "dj", "mc", "band", "kids", "just", "dance", "orchestra", "orquesta", "studio",
    "allstars", "crew", "club", "group", "music", "project", "sound", "cast", "choir",
    "reggaeton", "latin", "latino"
  ]);

  const STOP_TITLE_ARTICLES = new Set(["the", "a", "an", "el", "la", "los", "las", "le", "les"]);

  const BAD_VERSION_RE =
    /\b(karaoke|tribute|lullaby|ringtone|made famous|made popular|originally performed|in the style of|music box|8-?bit|piano version|peaceful piano|acoustic cover|instrumental cover|vocal tribute|workout|slowed|sped up|nightcore|chipmunks|male version|female version|version salsa|cover version|a covering|string quartet|tabata|countdown kids|lo-?fi)\b/i;

  function normalizeMatchText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ł/g, "l")
      .replace(/ø/g, "o")
      .replace(/đ/g, "d")
      .replace(/ß/g, "ss")
      .replace(/æ/g, "ae")
      .replace(/œ/g, "oe")
      .replace(/\$/g, "s")
      .replace(/([a-z])!([a-z])/g, "$1i$2")
      .replace(/[\u2019\u2018`]/g, "'");
  }

  function stripTitleSuffix(str) {
    return String(str || "")
      .replace(/\s*[(\[][^)\]]*[)\]]\s*/g, " ")
      .replace(
        /\s+-\s+(?:remaster|radio|single|album|edit|version|original|explicit|clean|from\b|mono|stereo|live|remix|bonus|deluxe|acoustic|instrumental|feat\.?|ft\.?).*$/i,
        ""
      )
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractTitleFeat(str) {
    const match = String(str || "").match(/(?:[(\[]\s*|\s+)(?:feat\.?|ft\.?|featuring|with)\s+([^)\]]+)/i);
    return match ? match[1] : "";
  }

  function matchTokens(str) {
    return normalizeMatchText(str)
      .replace(/'/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function compactMatchText(str) {
    return normalizeMatchText(str).replace(/[^\p{L}\p{N}]/gu, "");
  }

  function editDistanceAtMostOne(a, b) {
    if (a === b) return true;
    if (a.length < 5 || b.length < 5) return false;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    let j = 0;
    let diffs = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) {
        i++;
        j++;
        continue;
      }
      diffs++;
      if (diffs > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
    return diffs + (a.length - i) + (b.length - j) <= 1;
  }

  function tokenMatchesList(tok, list) {
    for (let i = 0; i < list.length; i++) {
      if (tok === list[i] || editDistanceAtMostOne(tok, list[i])) return true;
    }
    return false;
  }

  function getArtistParts(rawArtist) {
    const cleaned = String(rawArtist || "")
      .replace(/^Disney(?:'s|•Pixar's)\s+/i, "")
      .replace(/\bby\s+Just Dance.*$/i, "")
      .trim();
    const parts = cleaned
      .split(/\s+(?:ft\.?|feat\.?|featuring|with|vs\.?|x|and)\s+|\s*[,/&]\s*/i)
      .map((p) => p.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : [cleaned];
  }

  function buildSearchQueries(song) {
    const targetTitle = song.previewTitle || song.title;
    const targetArtist = song.previewArtist || song.coverOf || song.artist;
    const primaryArtist = getArtistParts(targetArtist)[0] || targetArtist;
    const shortTitle = stripTitleSuffix(targetTitle) || targetTitle;
    const queries = [];

    queries.push(`${shortTitle} ${primaryArtist}`.trim());
    if (targetTitle !== shortTitle) {
      queries.push(`${targetTitle} ${primaryArtist}`.trim());
    }
    if ((song.coverOf || song.previewArtist) && song.artist !== targetArtist) {
      const ownArtist = getArtistParts(song.artist)[0] || song.artist;
      queries.push(`${shortTitle} ${ownArtist}`.trim());
    }
    if (shortTitle.length >= 4) {
      queries.push(shortTitle);
    }

    return [...new Set(queries.filter(Boolean))];
  }

  function evaluateArtistMatch(candArtistText, targetArtist) {
    const candCompact = compactMatchText(candArtistText);
    const targetFullCompact = compactMatchText(targetArtist);

    // Coincidencia exacta del artista completo (incluye bandas con palabras genéricas como "The Just Dance Band")
    if (targetFullCompact.length >= 4 && candCompact === targetFullCompact) {
      return { matched: true, strong: true, score: 50 };
    }

    const candTokensAll = matchTokens(candArtistText);
    const candTokens = candTokensAll.filter((t) => !GENERIC_ARTIST_TOKENS.has(t));
    const candCheck = candTokens.length > 0 ? candTokens : candTokensAll;

    const parts = getArtistParts(targetArtist);
    const candidatesToCheck = [targetArtist, ...parts];
    let bestScore = 0;
    let matched = false;
    let strong = false;

    for (let i = 0; i < candidatesToCheck.length; i++) {
      const part = candidatesToCheck[i];
      const pAll = matchTokens(part);
      const pMean = pAll.filter((t) => !GENERIC_ARTIST_TOKENS.has(t));
      if (pMean.length === 0) continue;

      const pCompact = compactMatchText(part);
      const exactSub = pCompact.length >= 3 && candCompact.includes(pCompact);
      const hits = pMean.filter((t) => tokenMatchesList(t, candCheck)).length;
      const candHits = candCheck.filter((t) => tokenMatchesList(t, pMean)).length;
      const recall = hits / pMean.length;
      const candPrecision = candCheck.length > 0 ? candHits / candCheck.length : 0;

      // Evita confundir artistas distintos que solo comparten apellido/prefijo (ej. Tommy Sparks vs Jordin Sparks)
      if (!exactSub && pMean.length >= 2 && candCheck.length >= 2 && hits === 1 && candHits === 1) {
        continue;
      }

      const isPrimary = i <= 1;
      if (exactSub || recall === 1) {
        matched = true;
        strong = strong || isPrimary;
        bestScore = Math.max(bestScore, isPrimary ? 50 : 38);
      } else if (candPrecision === 1 && candHits >= 1) {
        matched = true;
        strong = strong || isPrimary;
        bestScore = Math.max(bestScore, isPrimary ? 46 : 34);
      } else if (recall >= 0.5 && candPrecision >= 0.5) {
        matched = true;
        bestScore = Math.max(bestScore, isPrimary ? 32 : 24);
      }
    }

    return { matched, strong, score: bestScore };
  }

  function evaluatePreviewMatch(candidateTitle, candidateArtist, song) {
    const targetTitle = song.previewTitle || song.title;
    const targetArtist = song.previewArtist || song.coverOf || song.artist;
    const targetShort = stripTitleSuffix(targetTitle) || targetTitle;
    const candShort = stripTitleSuffix(candidateTitle) || candidateTitle;

    const targetTitleTokens = matchTokens(targetShort);
    const targetTitleSig = targetTitleTokens.filter((t) => t.length > 1);
    const tt = targetTitleSig.length > 0 ? targetTitleSig : targetTitleTokens;

    const candFullTokens = matchTokens(candidateTitle);
    const candShortTokens = matchTokens(candShort);

    const targetCompact = compactMatchText(targetShort);
    const candCompact = compactMatchText(candShort);
    const exactTitle =
      (targetCompact.length > 0 && candCompact === targetCompact) ||
      compactMatchText(candidateTitle) === compactMatchText(targetTitle);

    const titleHits = tt.filter((t) => tokenMatchesList(t, candFullTokens)).length;
    const titleRatio = exactTitle ? 1 : tt.length > 0 ? titleHits / tt.length : 0;

    // El artista se compara solo contra candidateArtist y créditos "feat." del título (no contra palabras del título)
    const candArtistText = `${candidateArtist} ${extractTitleFeat(candidateTitle)}`.trim();
    const artistEval = evaluateArtistMatch(candArtistText, targetArtist);

    const hasTitleMatch = exactTitle || titleRatio >= 0.65;

    let score = exactTitle ? 70 : titleRatio === 1 ? 58 : Math.round(titleRatio * 45);
    score += artistEval.score;

    // Penalizar medleys (/) en el título principal o palabras sobrantes cuando el título buscado es corto
    if (candShort.includes("/") && !targetTitle.includes("/")) {
      score -= 45;
    }

    const extraCandWords = candShortTokens.filter(
      (w) => !STOP_TITLE_ARTICLES.has(w) && !tokenMatchesList(w, targetTitleTokens)
    );
    if (!exactTitle && targetTitleTokens.length <= 2 && extraCandWords.length >= 1) {
      score -= 28;
    } else if (!exactTitle && extraCandWords.length >= 3) {
      score -= 22;
    }

    const targetMeta = `${targetTitle} ${targetArtist}`;
    const candMeta = `${candidateTitle} ${candidateArtist}`;
    let hasPenalty = false;

    if (BAD_VERSION_RE.test(candMeta) && !BAD_VERSION_RE.test(targetMeta)) {
      score -= 80;
      hasPenalty = true;
    }
    if (/\b(live|en vivo)\b/i.test(candidateTitle) && !/\b(live|en vivo)\b/i.test(targetTitle)) {
      score -= 22;
      hasPenalty = true;
    }
    if (/\bremix\b/i.test(candidateTitle) && !/\bremix\b/i.test(targetTitle)) {
      score -= 20;
      hasPenalty = true;
    }
    if (
      /\b(club mix|extended mix|dub mix|dj\s+\w+|radio edit)\b/i.test(candidateTitle) &&
      !/\b(club|extended|dub|dj|radio edit)\b/i.test(targetTitle)
    ) {
      score -= 10;
    }
    if (/\binstrumental\b/i.test(candidateTitle) && !/\binstrumental\b/i.test(targetTitle)) {
      score -= 40;
      hasPenalty = true;
    }
    if (compactMatchText(candidateTitle) === compactMatchText(targetTitle)) {
      score += 4;
    }

    const valid = hasTitleMatch && artistEval.matched && score >= 65;
    const confident = valid && !hasPenalty && titleRatio >= 0.8 && artistEval.strong && score >= 95;
    return { valid, confident, score };
  }

  function pickBestPreviewCandidate(items, song, source, extract) {
    let bestHit = null;
    for (const item of items) {
      const info = extract(item);
      if (!info || !info.previewUrl) continue;
      const ev = evaluatePreviewMatch(info.title, info.artist, song);
      if (!ev.valid) continue;
      if (!bestHit || ev.score > bestHit.score) {
        bestHit = {
          previewUrl: info.previewUrl,
          artwork: info.artwork || "",
          source,
          matchedTitle: info.title || song.title,
          matchedArtist: info.artist || song.artist,
          score: ev.score,
          confident: ev.confident
        };
      }
    }
    return bestHit;
  }

  async function searchItunes(query, song) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=10`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !Array.isArray(data.results)) return null;

    return pickBestPreviewCandidate(data.results, song, "iTunes", (item) => ({
      previewUrl: item && item.previewUrl,
      artwork: (item && (item.artworkUrl100 || item.artworkUrl60)) || "",
      title: (item && item.trackName) || "",
      artist: (item && item.artistName) || ""
    }));
  }

  function searchDeezerJsonp(query, song) {
    return new Promise((resolve) => {
      const cbName = `__dzCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const script = document.createElement("script");
      let settled = false;

      const cleanup = () => {
        if (script.parentNode) script.parentNode.removeChild(script);
        try {
          delete window[cbName];
        } catch (_) {
          window[cbName] = undefined;
        }
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(null);
      }, 6000);

      window[cbName] = (data) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();

        if (!data || !Array.isArray(data.data)) {
          resolve(null);
          return;
        }

        resolve(
          pickBestPreviewCandidate(data.data, song, "Deezer", (item) => ({
            previewUrl: item && item.preview,
            artwork: (item && item.album && (item.album.cover_medium || item.album.cover_small)) || "",
            title: (item && item.title) || "",
            artist: (item && item.artist && item.artist.name) || ""
          }))
        );
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        resolve(null);
      };

      script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=8&output=jsonp&callback=${cbName}`;
      document.head.appendChild(script);
    });
  }

  async function resolveSongPreview(song) {
    if (audioState.cache.has(song._key)) {
      return audioState.cache.get(song._key);
    }

    const queries = buildSearchQueries(song);
    let bestHit = null;

    const consider = (hit) => {
      if (hit && (!bestHit || hit.score > bestHit.score)) {
        bestHit = hit;
      }
      return Boolean(bestHit && bestHit.confident);
    };

    // 1. Consulta principal en iTunes (rápida, CORS abierto)
    if (queries[0]) {
      try {
        if (consider(await searchItunes(queries[0], song))) {
          audioState.cache.set(song._key, bestHit);
          return bestHit;
        }
      } catch (_) {
        // Fallback abajo
      }
    }

    // 2. Fallback inmediato a Deezer JSONP si iTunes no dio coincidencia segura (ej. Tusa, temas latinos/europeos)
    if (queries[0]) {
      if (consider(await searchDeezerJsonp(queries[0], song))) {
        audioState.cache.set(song._key, bestHit);
        return bestHit;
      }
    }

    // 3. Consultas alternativas (título sin paréntesis, artista de cover o título solo) en Deezer e iTunes
    for (let i = 1; i < queries.length; i++) {
      if (consider(await searchDeezerJsonp(queries[i], song))) {
        audioState.cache.set(song._key, bestHit);
        return bestHit;
      }
      try {
        if (consider(await searchItunes(queries[i], song))) {
          audioState.cache.set(song._key, bestHit);
          return bestHit;
        }
      } catch (_) {
        // Ignorar
      }
    }

    audioState.cache.set(song._key, bestHit);
    return bestHit;
  }

  /* ========================================================================
     CONTROL DEL REPRODUCTOR FLOTANTE Y ESTADO EN TARJETAS
     ======================================================================== */

  function syncPlayerUI() {
    const { activeGame, activeSong, isLoading, isPlaying } = audioState;

    if (!activeSong || !activeGame) {
      els.audioPlayer.hidden = true;
      document.body.classList.remove("has-player");
      syncCardButtons();
      return;
    }

    els.audioPlayer.hidden = false;
    document.body.classList.add("has-player");

    els.playerTitle.textContent = activeSong.title;
    els.playerGameBadge.textContent = activeGame.shortName;
    els.playerArtist.textContent = artistLine(activeSong);
    els.playerYoutubeLink.href = youtubeUrlFor(activeGame, activeSong);

    if (isLoading) {
      els.playerPlayPause.innerHTML = ICONS.spinner;
      els.playerPlayPause.disabled = true;
    } else if (isPlaying) {
      els.playerPlayPause.innerHTML = ICONS.pause;
      els.playerPlayPause.disabled = false;
    } else {
      els.playerPlayPause.innerHTML = ICONS.play;
      els.playerPlayPause.disabled = !audioState.audio.src;
    }

    syncPlayerMemoryButtons();
    syncCardButtons();
  }

  function getListenBtnContent(key) {
    const isCurrent = audioState.activeKey === key;
    const content = (iconHtml, label) => `${iconHtml}<span class="listen-label">${label}</span>`;

    if (isCurrent && audioState.isLoading) {
      return { html: content(ICONS.spinner, "Buscando"), cls: "listen-btn is-loading is-active" };
    }
    if (isCurrent && audioState.isPlaying) {
      return { html: content(EQ_HTML, "Pausar"), cls: "listen-btn is-active" };
    }
    if (isCurrent && audioState.audio.src) {
      return { html: content(ICONS.play, "Reanudar"), cls: "listen-btn is-active" };
    }
    return { html: content(ICONS.play, "Escuchar"), cls: "listen-btn" };
  }

  function syncCardButtons() {
    document.querySelectorAll(".listen-btn[data-song-key]").forEach((btn) => {
      const key = btn.dataset.songKey;
      if (btn.dataset.cartPlay === "true") {
        const isCurrent = audioState.activeKey === key;
        const isLoading = isCurrent && audioState.isLoading;
        const isPlaying = isCurrent && audioState.isPlaying;
        btn.className = `cart-icon-btn listen-btn ${isCurrent ? "is-active" : ""} ${isLoading ? "is-loading" : ""}`;
        btn.innerHTML = isLoading ? ICONS.spinner : isPlaying ? EQ_HTML : ICONS.play;
        return;
      }
      const { html, cls } = getListenBtnContent(key);
      btn.className = cls;
      btn.innerHTML = html;
    });

    document.querySelectorAll(".song-card[data-song-key], .cart-item[data-song-key]").forEach((card) => {
      const isCurrentPlaying =
        audioState.activeKey === card.dataset.songKey && (audioState.isPlaying || audioState.isLoading);
      card.classList.toggle("is-playing", isCurrentPlaying);
    });
  }

  function setPlayerCover(artworkUrl) {
    if (artworkUrl) {
      els.playerCover.src = artworkUrl;
      els.playerCover.alt = audioState.activeSong ? `Portada de ${audioState.activeSong.title}` : "";
      els.playerCover.hidden = false;
      els.playerCoverFallback.hidden = true;
    } else {
      els.playerCover.hidden = true;
      els.playerCover.src = "";
      els.playerCoverFallback.hidden = false;
    }
  }

  async function togglePlaySongByKey(key) {
    const entry = songLookup.get(key);
    if (!entry) return;
    const { game, song } = entry;

    // Si ya es la canción activa y no está cargando: alternar play/pausa
    if (audioState.activeKey === key && !audioState.isLoading && audioState.audio.src) {
      if (audioState.isPlaying) {
        audioState.audio.pause();
      } else {
        try {
          await audioState.audio.play();
        } catch (_) {
          els.playerStatus.textContent = "· Tocá play para iniciar";
        }
      }
      return;
    }

    // Cargar nueva canción
    const token = ++audioState.requestToken;
    audioState.audio.pause();
    audioState.audio.removeAttribute("src");
    audioState.audio.load();

    audioState.activeKey = key;
    audioState.activeGame = game;
    audioState.activeSong = song;
    audioState.isLoading = true;
    audioState.isPlaying = false;

    setPlayerCover(song.cover || "");
    els.playerStatus.textContent = "· Buscando adelanto...";
    els.playerCurrentTime.textContent = "0:00";
    els.playerDuration.textContent = "0:30";
    els.playerSeek.value = "0";
    syncPlayerUI();

    const preview = await resolveSongPreview(song);
    if (token !== audioState.requestToken) return;

    if (!preview || !preview.previewUrl) {
      audioState.isLoading = false;
      audioState.isPlaying = false;
      els.playerStatus.textContent = "· Sin adelanto, probá el gameplay";
      syncPlayerUI();
      return;
    }

    if (!song.cover && preview.artwork) {
      setPlayerCover(preview.artwork);
    }
    audioState.audio.src = preview.previewUrl;
    audioState.audio.currentTime = 0;

    try {
      await audioState.audio.play();
      if (token !== audioState.requestToken) return;
      audioState.isLoading = false;
      audioState.isPlaying = true;
      els.playerStatus.textContent = `· Adelanto 30s (${preview.source})`;
      syncPlayerUI();
    } catch (_) {
      if (token !== audioState.requestToken) return;
      audioState.isLoading = false;
      audioState.isPlaying = false;
      els.playerStatus.textContent = "· No se pudo reproducir, probá el gameplay";
      syncPlayerUI();
    }
  }

  function closeAudioPlayer() {
    audioState.requestToken++;
    audioState.audio.pause();
    audioState.audio.removeAttribute("src");
    audioState.audio.load();
    audioState.activeKey = null;
    audioState.activeGame = null;
    audioState.activeSong = null;
    audioState.isLoading = false;
    audioState.isPlaying = false;
    syncPlayerUI();
  }

  function initAudioPlayerEvents() {
    const audio = audioState.audio;
    const savedVol = parseFloat(safeGetStorage("solobaila-volume"));
    const initialVol = Number.isFinite(savedVol) ? Math.min(1, Math.max(0, savedVol)) : 0.85;
    audio.volume = initialVol;
    audioState.lastVolume = initialVol > 0 ? initialVol : 0.85;
    els.playerVolume.value = String(initialVol);
    els.playerMute.innerHTML = initialVol === 0 ? ICONS.muted : ICONS.sound;

    audio.addEventListener("play", () => {
      audioState.isPlaying = true;
      audioState.isLoading = false;
      syncPlayerUI();
    });

    audio.addEventListener("pause", () => {
      audioState.isPlaying = false;
      syncPlayerUI();
    });

    audio.addEventListener("ended", () => {
      audioState.isPlaying = false;
      els.playerSeek.value = "0";
      els.playerCurrentTime.textContent = "0:00";
      syncPlayerUI();
    });

    audio.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        els.playerSeek.max = String(audio.duration);
        els.playerDuration.textContent = formatTime(audio.duration);
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (Number.isFinite(audio.currentTime)) {
        els.playerSeek.value = String(audio.currentTime);
        els.playerCurrentTime.textContent = formatTime(audio.currentTime);
      }
    });

    audio.addEventListener("error", () => {
      if (!audioState.activeSong) return;
      audioState.isLoading = false;
      audioState.isPlaying = false;
      els.playerStatus.textContent = "· Error de audio, probá el gameplay";
      syncPlayerUI();
    });

    els.playerPlayPause.addEventListener("click", () => {
      if (!audioState.activeKey) return;
      togglePlaySongByKey(audioState.activeKey);
    });

    els.playerSeek.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (Number.isFinite(val) && audio.src) {
        audio.currentTime = val;
        els.playerCurrentTime.textContent = formatTime(val);
      }
    });

    els.playerVolume.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (!Number.isFinite(val)) return;
      audio.volume = val;
      if (val > 0) audioState.lastVolume = val;
      els.playerMute.innerHTML = val === 0 ? ICONS.muted : ICONS.sound;
      safeSetStorage("solobaila-volume", String(val));
    });

    els.playerMute.addEventListener("click", () => {
      if (audio.volume > 0) {
        audioState.lastVolume = audio.volume;
        audio.volume = 0;
        els.playerVolume.value = "0";
        els.playerMute.innerHTML = ICONS.muted;
      } else {
        audio.volume = audioState.lastVolume || 0.85;
        els.playerVolume.value = String(audio.volume);
        els.playerMute.innerHTML = ICONS.sound;
      }
      safeSetStorage("solobaila-volume", String(audio.volume));
    });

    els.playerCartBtn.addEventListener("click", () => {
      if (!audioState.activeKey) return;
      togglePlaylist(audioState.activeKey);
    });

    els.playerFavBtn.addEventListener("click", () => {
      if (!audioState.activeKey) return;
      toggleFavorite(audioState.activeKey);
    });

    els.playerNextRandom.addEventListener("click", () => {
      const pool = getFilteredPool();
      if (pool.length === 0) return;
      const candidates = pool.length > 1 ? pool.filter((p) => p.song._key !== audioState.activeKey) : pool;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      togglePlaySongByKey(pick.song._key);
    });

    els.playerClose.addEventListener("click", closeAudioPlayer);
  }

  /* ========================================================================
     FILTRADO Y RENDER DEL CATÁLOGO
     ======================================================================== */

  function isUnlockableSong(song) {
    return song.unlockType === "mojo" || song.unlockType === "uplay" || song.unlockType === "dlc";
  }

  function isSpecialDistribution(song) {
    return song.unlockType === "ps3-bonus" || song.unlockType === "regional";
  }

  function matchesFilter(song, filterOverride = null) {
    const activeFilter = filterOverride || state.filter;
    const isHidden = memory.hidden.has(song._key);
    const isPlayed = memory.played.has(song._key);

    switch (activeFilter) {
      case "hidden":
        return isHidden;
      case "played":
        return isPlayed && !isHidden;
      case "favorites":
        return memory.favorites.has(song._key) && !isHidden;
      case "unlockable":
        return !isHidden && !isPlayed && (isUnlockableSong(song) || Boolean(song.alternate));
      case "alternate":
        return !isHidden && !isPlayed && Boolean(song.alternate);
      case "special":
        return !isHidden && !isPlayed && (isSpecialDistribution(song) || song.unlockType === "dlc");
      default:
        return !isHidden && !isPlayed;
    }
  }

  function matchesQuery(song, game, normalizedQuery) {
    if (!normalizedQuery) return true;
    const haystack = normalizeText(
      [
        song.title,
        song.artist,
        song.coverOf || "",
        song.year || "",
        variantLabel(song),
        song.unlockInfo || "",
        song.alternate ? `${song.alternate.name} ${song.alternate.howTo}` : "",
        game.title,
        game.shortName
      ].join(" ")
    );
    return haystack.includes(normalizedQuery);
  }

  function initStats() {
    els.statGames.textContent = String(GAMES_DATA.length);
    els.statSongs.textContent = String(GAMES_DATA.reduce((acc, g) => acc + g.songs.length, 0));
  }

  function renderGameTabs() {
    let totalMatching = 0;
    const perGameCounts = GAMES_DATA.map((game) => {
      const count = game.songs.reduce((acc, song) => acc + (matchesFilter(song) ? 1 : 0), 0);
      totalMatching += count;
      return count;
    });

    const tabsHtml = [
      `<button type="button" class="game-tab ${state.selectedGame === "all" ? "active" : ""}" data-game="all" style="--tab-accent:var(--ink)">
        <span>Todos</span>
        <span class="game-tab-count">${totalMatching}</span>
      </button>`
    ];

    GAMES_DATA.forEach((game, idx) => {
      const active = state.selectedGame === game.id ? "active" : "";
      tabsHtml.push(
        `<button type="button" class="game-tab ${active}" data-game="${escapeHtml(game.id)}" style="--tab-accent:${game.accent}">
          <span>${escapeHtml(game.shortName)}</span>
          <span class="game-tab-count">${perGameCounts[idx]}</span>
        </button>`
      );
    });

    els.gameTabs.innerHTML = tabsHtml.join("");
  }

  function getGamesInScope() {
    return state.selectedGame === "all"
      ? GAMES_DATA
      : GAMES_DATA.filter((g) => g.id === state.selectedGame);
  }

  function getFilteredGroups() {
    const normalizedQuery = normalizeText(state.query.trim());
    const gamesToCheck = getGamesInScope();

    return gamesToCheck
      .map((game) => {
        const filteredSongs = game.songs.filter(
          (song) => matchesFilter(song) && matchesQuery(song, game, normalizedQuery)
        );
        return { game, songs: filteredSongs };
      })
      .filter((group) => group.songs.length > 0);
  }

  function getFilteredPool() {
    const groups = getFilteredGroups();
    const pool = [];
    groups.forEach(({ game, songs }) => {
      songs.forEach((song) => pool.push({ game, song }));
    });
    return pool;
  }

  function countMatchesInOtherViews(normalizedQuery) {
    const gamesToCheck = getGamesInScope();
    let playedMatches = 0;
    let hiddenMatches = 0;

    gamesToCheck.forEach((game) => {
      game.songs.forEach((song) => {
        if (!matchesQuery(song, game, normalizedQuery)) return;
        if (memory.hidden.has(song._key)) hiddenMatches++;
        else if (memory.played.has(song._key)) playedMatches++;
      });
    });

    return { playedMatches, hiddenMatches };
  }

  function renderSongCard(song, game) {
    const tags = [];
    const unlockEntries = [];

    if (song.unlockType !== "base" && UNLOCK_BADGES[song.unlockType]) {
      const badge = UNLOCK_BADGES[song.unlockType];
      tags.push(`<span class="${badge.className}">${badge.label}</span>`);
    }

    if (song.variant) {
      tags.push(`<span class="badge-alt">${escapeHtml(variantLabel(song))}</span>`);
    }

    if (song.noVideo) {
      tags.push('<span class="badge-dlc">Sin video</span>');
    }

    if (song.repeated) {
      unlockEntries.push('<p class="unlock-entry">Figura dos veces en esta lista.</p>');
    }

    if (song.note) {
      unlockEntries.push(`<p class="unlock-entry">${escapeHtml(song.note)}</p>`);
    }

    if (song._alsoIn) {
      unlockEntries.push(
        `<p class="unlock-entry"><strong>También está en:</strong> ${escapeHtml(song._alsoIn)}</p>`
      );
    }

    if (song.unlockInfo) {
      unlockEntries.push(
        `<p class="unlock-entry"><strong>Cómo obtenerla:</strong> ${escapeHtml(song.unlockInfo)}</p>`
      );
    }

    if (song.alternate) {
      tags.push(`<span class="badge-alt">${escapeHtml(song.alternate.name)}</span>`);
      unlockEntries.push(
        `<p class="unlock-entry"><strong>${escapeHtml(song.alternate.name)}:</strong> ${escapeHtml(song.alternate.howTo)}</p>`
      );
    }

    const ytMainUrl = youtubeUrlFor(game, song);
    const ytAltUrl = song.alternate
      ? youtubeUrlFor(game, song, song.alternate.name.replace(/^Versión\s+/i, ""))
      : null;

    const coverOfHtml = song.coverOf
      ? ` <span class="song-cover-of">(original de ${escapeHtml(song.coverOf)})</span>`
      : "";
    const tagsHtml = tags.length ? `<p class="song-tags">${tags.join("")}</p>` : "";
    const altLinkHtml = ytAltUrl
      ? `<a class="yt-link" href="${ytAltUrl}" target="_blank" rel="noopener noreferrer">Ver alterna</a>`
      : "";

    const isPlayingCard =
      audioState.activeKey === song._key && (audioState.isPlaying || audioState.isLoading)
        ? "is-playing"
        : "";
    const isMutedCard = memory.played.has(song._key) || memory.hidden.has(song._key) ? "is-muted-card" : "";
    const listenBtn = getListenBtnContent(song._key);
    const tile = tileStyle(song.title);
    const key = escapeHtml(song._key);
    const coverImgHtml = song.cover
      ? `<img class="cover-img" src="${escapeHtml(song.cover)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
      : "";
    const hasImgClass = song.cover ? "has-img" : "";

    return `
      <article class="song-card ${isPlayingCard} ${isMutedCard}" data-song-key="${key}">
        <div class="cover ${tile.shape} ${hasImgClass}" style="${tile.style}" data-song-key="${key}">
          ${coverImgHtml}
          <div class="cover-badges">${buildCoverBadgesHtml(song)}</div>
          <h3 class="song-title">${escapeHtml(song.title)}</h3>
          <button type="button" class="${listenBtn.cls}" data-song-key="${key}" title="Escuchar adelanto de 30s">
            ${listenBtn.html}
          </button>
        </div>
        ${buildSongActionsHtml(song)}
        <div class="song-body">
          <p class="song-artist">${escapeHtml(song.artist)} <span class="song-year">· ${escapeHtml(yearLabel(song))}</span>${coverOfHtml}</p>
          ${tagsHtml}
          ${unlockEntries.join("")}
          <div class="song-links">
            <a class="yt-link" href="${ytMainUrl}" target="_blank" rel="noopener noreferrer">Ver gameplay</a>
            ${altLinkHtml}
          </div>
        </div>
      </article>
    `;
  }

  function renderResultsMeta(groups, totalShown) {
    const normalizedQuery = normalizeText(state.query.trim());
    let summaryText = "";

    if (state.selectedGame === "all") {
      summaryText = `Mostrando ${totalShown} ${totalShown === 1 ? "canción" : "canciones"} en ${groups.length} ${groups.length === 1 ? "juego" : "juegos"}.`;
    } else {
      const currentGame = GAMES_DATA.find((g) => g.id === state.selectedGame);
      summaryText = `Mostrando ${totalShown} de ${currentGame ? currentGame.songs.length : totalShown} canciones en ${currentGame ? currentGame.title : ""}.`;
    }

    const actions = [];
    const { playedMatches, hiddenMatches } = countMatchesInOtherViews(normalizedQuery);

    if (state.filter === "played" && memory.played.size > 0) {
      actions.push(
        `<button type="button" class="meta-link-btn" data-meta-action="clear-played">Desmarcar todas las jugadas</button>`
      );
    } else if (state.filter === "hidden" && memory.hidden.size > 0) {
      actions.push(
        `<button type="button" class="meta-link-btn" data-meta-action="clear-hidden">Mostrar todas las ocultas</button>`
      );
    } else if (state.filter !== "played" && state.filter !== "hidden") {
      if (playedMatches > 0 && state.filter !== "favorites") {
        const label = normalizedQuery
          ? `${playedMatches} en ya jugadas`
          : `${playedMatches} ya ${playedMatches === 1 ? "jugada" : "jugadas"}`;
        actions.push(
          `<button type="button" class="meta-link-btn" data-meta-filter="played">${label}</button>`
        );
      }
      if (hiddenMatches > 0) {
        const label = normalizedQuery
          ? `${hiddenMatches} en ocultas`
          : `${hiddenMatches} ${hiddenMatches === 1 ? "oculta" : "ocultas"}`;
        actions.push(
          `<button type="button" class="meta-link-btn" data-meta-filter="hidden">${label}</button>`
        );
      }
    }

    const actionsHtml = actions.length ? `<span class="meta-actions">${actions.join("")}</span>` : "";
    els.resultsMeta.innerHTML = `<span>${escapeHtml(summaryText)}</span>${actionsHtml}`;
  }

  function renderCatalog() {
    const groups = getFilteredGroups();
    const totalShown = groups.reduce((acc, g) => acc + g.songs.length, 0);

    renderResultsMeta(groups, totalShown);

    if (groups.length === 0) {
      let heading = "No hay canciones con ese filtro";
      let desc = "Probá con otro término de búsqueda o volvé a mostrar todas las canciones.";

      if (!state.query.trim()) {
        if (state.filter === "favorites") {
          heading = "Todavía no marcaste favoritas";
          desc = "Tocá la estrella en cualquier canción para guardarla acá en tu dispositivo.";
        } else if (state.filter === "played") {
          heading = "No tenés canciones marcadas como ya jugadas";
          desc = "Cuando marques una canción como ya jugada va a salir del catálogo principal y quedar acá.";
        } else if (state.filter === "hidden") {
          heading = "No tenés canciones ocultas";
          desc = "Si ocultás canciones que no te interesen van a aparecer acá por si después querés recuperarlas.";
        }
      }

      els.catalog.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(heading)}</h3>
          <p>${escapeHtml(desc)}</p>
          <button type="button" class="reset-btn" id="resetFiltersBtn">Volver a todas</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetFilters);
      }
      return;
    }

    const html = groups
      .map(({ game, songs }) => {
        const cardsHtml = songs.map((song) => renderSongCard(song, game)).join("");
        const countLabel =
          songs.length === game.songs.length
            ? `${game.songs.length} canciones`
            : `${songs.length} de ${game.songs.length} canciones`;

        let metaText = `${game.releaseDate} · ${countLabel}`;
        if (game.listName) {
          metaText = `Instalá la lista «${game.listName}» desde el disco de soporte · ${countLabel}`;
        } else if (game.mod) {
          metaText = `Mod para PS3 · ${countLabel}`;
        }
        const guideTitle = game.mod ? "Para tener en cuenta" : "Desbloqueables";

        return `
          <section class="game-section" id="${escapeHtml(game.id)}" style="--game-accent:${game.accent};--game-accent-2:${game.accent2}">
            <div class="game-heading">
              <h2 class="game-title">${escapeHtml(game.title)}</h2>
              <p class="game-meta">${escapeHtml(metaText)}</p>
            </div>
            <div class="game-info">
              <p><strong>${escapeHtml(game.releaseNote)}</strong>${escapeHtml(game.ps3Summary)}</p>
              <p><strong>${guideTitle}</strong>${escapeHtml(game.unlockGuide)}</p>
            </div>

            <div class="songs-grid">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    els.catalog.innerHTML = html;
  }

  function renderRandomSpotlight(pick) {
    const ytUrl = youtubeUrlFor(pick.game, pick.song);
    const listenBtn = getListenBtnContent(pick.song._key);
    const key = escapeHtml(pick.song._key);
    const inCart = isInPlaylist(pick.song._key);
    const isFav = memory.favorites.has(pick.song._key);
    const extraNote = pick.song.unlockInfo
      ? ` · ${pick.song.unlockInfo}`
      : pick.song.alternate
      ? ` · Incluye ${pick.song.alternate.name}`
      : "";

    const spotlightImgHtml = pick.song.cover
      ? `<img class="spotlight-cover" src="${escapeHtml(pick.song.cover)}" alt="" decoding="async" referrerpolicy="no-referrer" />`
      : "";

    els.randomSpotlight.innerHTML = `
      <div class="spotlight-main">
        ${spotlightImgHtml}
        <div class="spotlight-info">
          <span class="spotlight-kicker">Te tocó, de ${escapeHtml(pick.game.title)}</span>
          <span class="spotlight-title">${escapeHtml(pick.song.title)}</span>
          <span class="spotlight-sub">${escapeHtml(artistLine(pick.song))} (${escapeHtml(yearLabel(pick.song))})${escapeHtml(extraNote)}</span>
        </div>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="${listenBtn.cls}" data-song-key="${key}">
          ${listenBtn.html}
        </button>
        <button type="button" class="spotlight-mini-btn ${inCart ? "is-active" : ""}" data-action="cart" data-song-key="${key}">
          ${inCart ? ICONS.cartCheck : ICONS.cartAdd}
          <span>${inCart ? "En lista" : "Sumar"}</span>
        </button>
        <button type="button" class="spotlight-mini-btn ${isFav ? "is-active" : ""}" data-action="favorite" data-song-key="${key}" title="Favorita">
          ${isFav ? ICONS.starFilled : ICONS.starOutline}
        </button>
        <button type="button" class="spotlight-mini-btn" data-action="played" data-song-key="${key}" title="Marcar como ya jugada">
          ${ICONS.check}
        </button>
        <button type="button" class="spotlight-mini-btn" data-action="hidden" data-song-key="${key}" title="Ocultar canción">
          ${ICONS.eyeOff}
        </button>
        <a class="yt-link" href="${ytUrl}" target="_blank" rel="noopener noreferrer">Ver gameplay</a>
        <button type="button" class="spotlight-close" id="closeSpotlight" aria-label="Cerrar sugerencia">×</button>
      </div>
    `;
    els.randomSpotlight.hidden = false;

    const closeBtn = document.getElementById("closeSpotlight");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        els.randomSpotlight.hidden = true;
        state.spotlightKey = null;
      });
    }
  }

  function pickRandomSong() {
    const pool = getFilteredPool();

    if (pool.length === 0) {
      els.randomSpotlight.hidden = true;
      state.spotlightKey = null;
      return;
    }

    const candidates =
      pool.length > 1 && state.spotlightKey
        ? pool.filter((p) => p.song._key !== state.spotlightKey)
        : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    state.spotlightKey = pick.song._key;
    renderRandomSpotlight(pick);
  }

  function resetFilters() {
    state.selectedGame = "all";
    state.filter = "all";
    state.query = "";
    state.spotlightKey = null;
    els.searchInput.value = "";
    els.clearSearch.hidden = true;
    els.randomSpotlight.hidden = true;
    updateFilterChipsUI();
    renderGameTabs();
    renderCatalog();
    history.replaceState(null, "", window.location.pathname);
  }

  function updateFilterChipsUI() {
    els.filterGroup.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.filter);
    });
  }

  function applyTheme(isLight) {
    document.body.classList.toggle("light", isLight);
    els.themeToggle.textContent = isLight ? "Tema oscuro" : "Tema claro";
  }

  function initTheme() {
    applyTheme(safeGetStorage("solobaila-theme") === "light");

    els.themeToggle.addEventListener("click", () => {
      const nextLight = !document.body.classList.contains("light");
      applyTheme(nextLight);
      safeSetStorage("solobaila-theme", nextLight ? "light" : "dark");
    });
  }

  function initHashRouting() {
    const hash = window.location.hash.replace("#", "").trim();
    if (hash && GAMES_DATA.some((g) => g.id === hash)) {
      state.selectedGame = hash;
    }
  }

  function handleActionClick(e) {
    const actionBtn = e.target.closest("[data-action][data-song-key]");
    if (!actionBtn) return false;
    const { action, songKey } = actionBtn.dataset;
    if (action === "cart") togglePlaylist(songKey);
    else if (action === "favorite") toggleFavorite(songKey);
    else if (action === "played") togglePlayed(songKey);
    else if (action === "hidden") toggleHidden(songKey);
    return true;
  }

  function bindEvents() {
    els.gameTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".game-tab");
      if (!btn) return;
      state.selectedGame = btn.dataset.game;
      els.randomSpotlight.hidden = true;
      state.spotlightKey = null;
      renderGameTabs();
      renderCatalog();
      if (state.selectedGame === "all") {
        history.replaceState(null, "", window.location.pathname);
      } else {
        history.replaceState(null, "", `#${state.selectedGame}`);
      }
      window.scrollTo({ top: document.querySelector(".controls-bar").offsetTop - 4, behavior: "smooth" });
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      els.clearSearch.hidden = state.query.length === 0;
      renderCatalog();
    });

    els.clearSearch.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      els.clearSearch.hidden = true;
      els.searchInput.focus();
      renderCatalog();
    });

    els.filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      els.randomSpotlight.hidden = true;
      state.spotlightKey = null;
      updateFilterChipsUI();
      renderGameTabs();
      renderCatalog();
    });

    els.resultsMeta.addEventListener("click", (e) => {
      const filterJump = e.target.closest("[data-meta-filter]");
      if (filterJump) {
        state.filter = filterJump.dataset.metaFilter;
        updateFilterChipsUI();
        renderGameTabs();
        renderCatalog();
        return;
      }
      const actionBtn = e.target.closest("[data-meta-action]");
      if (actionBtn) {
        if (actionBtn.dataset.metaAction === "clear-played") clearMemoryCategory("played");
        else if (actionBtn.dataset.metaAction === "clear-hidden") clearMemoryCategory("hidden");
      }
    });

    els.randomBtn.addEventListener("click", pickRandomSong);
    els.playlistBtn.addEventListener("click", openPlaylistDrawer);
    els.playlistFab.addEventListener("click", openPlaylistDrawer);
    els.playlistClose.addEventListener("click", closePlaylistDrawer);
    els.playlistBackdrop.addEventListener("click", closePlaylistDrawer);

    els.playlistSortBtn.addEventListener("click", () => {
      state.playlistSort = state.playlistSort === "game" ? "count" : "game";
      safeSetStorage(PLAYLIST_SORT_KEY, state.playlistSort);
      renderPlaylistDrawer();
    });

    els.playlistCopyBtn.addEventListener("click", copyPlaylistToClipboard);
    els.playlistClearBtn.addEventListener("click", () => clearMemoryCategory("playlist"));
    els.playlistWhatsappBtn.addEventListener("click", sharePlaylistViaWhatsapp);
    els.playlistShareLinkBtn.addEventListener("click", copyPlaylistShareLink);
    els.playlistExportBtn.addEventListener("click", exportPlaylistJson);
    els.playlistImportBtn.addEventListener("click", () => {
      els.playlistImportInput.value = "";
      els.playlistImportInput.click();
    });
    els.playlistImportInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importPlaylistJson(file);
    });

    // Modal de lista compartida / importada
    els.sharedPlaylistClose.addEventListener("click", closeSharedPlaylistModal);
    els.sharedPlaylistCancelBtn.addEventListener("click", closeSharedPlaylistModal);
    els.sharedPlaylistMergeBtn.addEventListener("click", () => applySharedPlaylist("merge"));
    els.sharedPlaylistReplaceBtn.addEventListener("click", () => applySharedPlaylist("replace"));
    els.sharedPlaylistModal.addEventListener("click", (e) => {
      if (e.target === els.sharedPlaylistModal) closeSharedPlaylistModal();
    });

    els.playlistBody.addEventListener("click", (e) => {
      const groupDoneBtn = e.target.closest("[data-cart-group-done]");
      if (groupDoneBtn) {
        markGameGroupPlayed(groupDoneBtn.dataset.cartGroupDone);
        return;
      }

      const playBtn = e.target.closest(".listen-btn[data-song-key]");
      if (playBtn) {
        togglePlaySongByKey(playBtn.dataset.songKey);
        return;
      }

      const itemAction = e.target.closest("[data-cart-action][data-song-key]");
      if (itemAction) {
        const { cartAction, songKey } = itemAction.dataset;
        if (cartAction === "remove") {
          togglePlaylist(songKey);
        } else if (cartAction === "mark-played") {
          togglePlayed(songKey, { forcePlayed: true });
        }
      }
    });

    // Modal de memoria local
    els.memoryBtn.addEventListener("click", openMemoryModal);
    els.memoryClose.addEventListener("click", closeMemoryModal);
    els.memoryModal.addEventListener("click", (e) => {
      if (e.target === els.memoryModal) closeMemoryModal();
      const clearBtn = e.target.closest("[data-memory-clear]");
      if (clearBtn && !clearBtn.disabled) {
        clearMemoryCategory(clearBtn.dataset.memoryClear);
      }
    });

    els.memoryExportBtn.addEventListener("click", exportMemoryJson);
    els.memoryImportBtn.addEventListener("click", () => {
      els.memoryImportInput.value = "";
      els.memoryImportInput.click();
    });
    els.memoryImportInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importMemoryJson(file);
    });

    // Toast Deshacer
    els.toastUndo.addEventListener("click", () => {
      if (!lastUndoSnapshot) return;
      const snap = lastUndoSnapshot;
      lastUndoSnapshot = null;
      restoreSnapshot(snap);
      els.toast.hidden = true;
    });

    // Tecla Escape para cerrar panel o modal
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (state.sharedModalOpen) {
        closeSharedPlaylistModal();
      } else if (state.memoryModalOpen) {
        closeMemoryModal();
      } else if (state.drawerOpen) {
        closePlaylistDrawer();
      }
    });

    // Delegación para acciones y botones "Escuchar" en el catálogo y spotlight
    const handleCatalogOrSpotlightClick = (e) => {
      if (handleActionClick(e)) return;
      const btn = e.target.closest(".listen-btn[data-song-key], .cover[data-song-key]");
      if (!btn) return;
      togglePlaySongByKey(btn.dataset.songKey);
    };

    els.catalog.addEventListener("click", handleCatalogOrSpotlightClick);
    els.randomSpotlight.addEventListener("click", handleCatalogOrSpotlightClick);

    // Si falla alguna portada del CDN, ocultamos la imagen y queda la tapa de color plano
    const handleCoverError = (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (img.classList.contains("cover-img")) {
        const cover = img.closest(".cover");
        if (cover) cover.classList.remove("has-img");
        img.remove();
      } else if (img.classList.contains("spotlight-cover") || img.closest(".cart-thumb")) {
        img.remove();
      }
    };
    els.catalog.addEventListener("error", handleCoverError, true);
    els.randomSpotlight.addEventListener("error", handleCoverError, true);
    els.playlistBody.addEventListener("error", handleCoverError, true);

    window.addEventListener("scroll", updateFloatingButtons, { passive: true });

    els.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Inicialización
  indexAllSongs();
  loadMemory();
  initTheme();
  initAudioPlayerEvents();
  initHashRouting();
  initStats();
  syncMemoryCountersUI();
  renderGameTabs();
  renderCatalog();
  bindEvents();
  initSharedPlaylistFromUrl();
})();
