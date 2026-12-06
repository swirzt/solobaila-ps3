(() => {
  "use strict";

  const state = {
    selectedGame: "all",
    filter: "all",
    query: ""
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

  const songLookup = new Map();

  const els = {
    statGames: document.getElementById("statGames"),
    statSongs: document.getElementById("statSongs"),
    gameTabs: document.getElementById("gameTabs"),
    searchInput: document.getElementById("searchInput"),
    clearSearch: document.getElementById("clearSearch"),
    filterGroup: document.getElementById("filterGroup"),
    randomBtn: document.getElementById("randomBtn"),
    randomSpotlight: document.getElementById("randomSpotlight"),
    resultsMeta: document.getElementById("resultsMeta"),
    catalog: document.getElementById("catalog"),
    themeToggle: document.getElementById("themeToggle"),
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
    playerNextRandom: document.getElementById("playerNextRandom"),
    playerYoutubeLink: document.getElementById("playerYoutubeLink"),
    playerClose: document.getElementById("playerClose")
  };

  const UNLOCK_BADGES = {
    mojo: { label: "Desbloqueable con Mojo", className: "badge-mojo" },
    uplay: { label: "Uplay / Ubisoft Club", className: "badge-uplay" },
    "ps3-bonus": { label: "Bonus PS3", className: "badge-ps3-bonus" },
    regional: { label: "Regional (PAL / NTSC)", className: "badge-regional" },
    dlc: { label: "DLC gratuito", className: "badge-dlc" }
  };

  const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  const ICONS = {
    play: icon("M8 5v14l11-7z"),
    pause: icon("M6 5h4v14H6zm8 0h4v14h-4z"),
    sound: icon("M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"),
    muted: icon("M3 9v6h4l5 5V4L7 9zm12.4 0L14 10.4l1.6 1.6-1.6 1.6 1.4 1.4 1.6-1.6 1.6 1.6 1.4-1.4-1.6-1.6 1.6-1.6L18.6 9 17 10.6z"),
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

  function cleanTokens(str) {
    return normalizeText(str)
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 1);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${String(rem).padStart(2, "0")}`;
  }

  function makeSongKey(gameId, songIndex) {
    return `${gameId}::${songIndex}`;
  }

  function indexAllSongs() {
    GAMES_DATA.forEach((game) => {
      game.songs.forEach((song, idx) => {
        song._index = idx;
        song._key = makeSongKey(game.id, idx);
        songLookup.set(song._key, { game, song });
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
     AUDIO PREVIEW RESOLVER (iTunes Search API + Deezer JSONP Fallback)
     ======================================================================== */

  function buildSearchQueries(song) {
    const rawArtist = song.coverOf || song.artist;
    const primaryArtist = rawArtist
      .replace(/^Disney's\s+/i, "")
      .replace(/\bby\s+Just Dance.*$/i, "")
      .split(/\s+ft\.|\s+feat\.|\s*\/\s*|\s*,\s*/i)[0]
      .trim();

    const shortTitle = song.title.replace(/\s*\([^)]*\)\s*/g, " ").trim();
    const queries = [];

    queries.push(`${song.title} ${primaryArtist}`.trim());
    if (shortTitle && shortTitle !== song.title) {
      queries.push(`${shortTitle} ${primaryArtist}`.trim());
    }
    if (song.coverOf && song.artist !== song.coverOf) {
      queries.push(`${shortTitle || song.title} ${song.artist}`.trim());
    }
    if (shortTitle.length >= 4) {
      queries.push(shortTitle);
    }

    return [...new Set(queries)];
  }

  function scoreMatch(candidateTitle, candidateArtist, song) {
    const targetTitleTokens = cleanTokens(song.title);
    const targetArtistTokens = cleanTokens(song.coverOf || song.artist);
    const candTitleNorm = normalizeText(candidateTitle);
    const candArtistNorm = normalizeText(candidateArtist);

    let score = 0;

    if (candTitleNorm === normalizeText(song.title)) score += 60;
    else if (candTitleNorm.includes(normalizeText(song.title.replace(/\([^)]*\)/g, "").trim()))) score += 35;

    targetTitleTokens.forEach((t) => {
      if (candTitleNorm.includes(t)) score += 10;
    });

    targetArtistTokens.forEach((t) => {
      if (candArtistNorm.includes(t)) score += 14;
    });

    if (/(karaoke|tribute|lullaby|ringtone|instrumental cover)/i.test(candidateTitle + " " + candidateArtist)) {
      score -= 40;
    }

    return score;
  }

  async function searchItunes(query, song) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=6`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !Array.isArray(data.results)) return null;

    const candidates = data.results.filter((r) => r && r.previewUrl);
    if (candidates.length === 0) return null;

    let best = candidates[0];
    let bestScore = -Infinity;
    for (const item of candidates) {
      const s = scoreMatch(item.trackName || "", item.artistName || "", song);
      if (s > bestScore) {
        bestScore = s;
        best = item;
      }
    }

    return {
      previewUrl: best.previewUrl,
      artwork: best.artworkUrl100 || best.artworkUrl60 || "",
      source: "iTunes",
      matchedTitle: best.trackName || song.title,
      matchedArtist: best.artistName || song.artist
    };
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
        const candidates = data.data.filter((r) => r && r.preview);
        if (candidates.length === 0) {
          resolve(null);
          return;
        }

        let best = candidates[0];
        let bestScore = -Infinity;
        for (const item of candidates) {
          const s = scoreMatch(item.title || "", (item.artist && item.artist.name) || "", song);
          if (s > bestScore) {
            bestScore = s;
            best = item;
          }
        }

        resolve({
          previewUrl: best.preview,
          artwork: (best.album && (best.album.cover_medium || best.album.cover_small)) || "",
          source: "Deezer",
          matchedTitle: best.title || song.title,
          matchedArtist: (best.artist && best.artist.name) || song.artist
        });
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        resolve(null);
      };

      script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=5&output=jsonp&callback=${cbName}`;
      document.head.appendChild(script);
    });
  }

  async function resolveSongPreview(song) {
    if (audioState.cache.has(song._key)) {
      return audioState.cache.get(song._key);
    }

    const queries = buildSearchQueries(song);

    // 1. Intentar con iTunes (rápido, HTTPS, CORS abierto)
    for (let i = 0; i < Math.min(queries.length, 2); i++) {
      try {
        const hit = await searchItunes(queries[i], song);
        if (hit) {
          audioState.cache.set(song._key, hit);
          return hit;
        }
      } catch (_) {
        // Fallback abajo
      }
    }

    // 2. Fallback automático a Deezer JSONP
    for (let i = 0; i < Math.min(queries.length, 2); i++) {
      const hit = await searchDeezerJsonp(queries[i], song);
      if (hit) {
        audioState.cache.set(song._key, hit);
        return hit;
      }
    }

    // 3. Último intento en iTunes con el título corto si quedaban queries
    for (let i = 2; i < queries.length; i++) {
      try {
        const hit = await searchItunes(queries[i], song);
        if (hit) {
          audioState.cache.set(song._key, hit);
          return hit;
        }
      } catch (_) {
        // Ignorar
      }
    }

    audioState.cache.set(song._key, null);
    return null;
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
    els.playerArtist.textContent = activeSong.artist;
    els.playerYoutubeLink.href = buildYoutubeUrl(activeGame.title, activeSong.title, activeSong.artist);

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
      const { html, cls } = getListenBtnContent(key);
      btn.className = cls;
      btn.innerHTML = html;
    });

    document.querySelectorAll(".song-card[data-song-key]").forEach((card) => {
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
    const savedVol = parseFloat(localStorage.getItem("solobaila-volume"));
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
      localStorage.setItem("solobaila-volume", String(val));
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
      localStorage.setItem("solobaila-volume", String(audio.volume));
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

  function hasSpecialOrAlternate(song) {
    return song.unlockType !== "base" || Boolean(song.alternate);
  }

  function matchesFilter(song) {
    switch (state.filter) {
      case "unlockable":
        return isUnlockableSong(song) || Boolean(song.alternate);
      case "alternate":
        return Boolean(song.alternate);
      case "special":
        return isSpecialDistribution(song) || song.unlockType === "dlc";
      default:
        return true;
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
    const totalSongs = GAMES_DATA.reduce((acc, g) => acc + g.songs.length, 0);

    const tabsHtml = [
      `<button type="button" class="game-tab ${state.selectedGame === "all" ? "active" : ""}" data-game="all" style="--tab-accent:var(--ink)">
        <span>Todos</span>
        <span class="game-tab-count">${totalSongs}</span>
      </button>`
    ];

    GAMES_DATA.forEach((game) => {
      const active = state.selectedGame === game.id ? "active" : "";
      tabsHtml.push(
        `<button type="button" class="game-tab ${active}" data-game="${escapeHtml(game.id)}" style="--tab-accent:${game.accent}">
          <span>${escapeHtml(game.shortName)}</span>
          <span class="game-tab-count">${game.songs.length}</span>
        </button>`
      );
    });

    els.gameTabs.innerHTML = tabsHtml.join("");
  }

  function getFilteredGroups() {
    const normalizedQuery = normalizeText(state.query.trim());
    const gamesToCheck =
      state.selectedGame === "all"
        ? GAMES_DATA
        : GAMES_DATA.filter((g) => g.id === state.selectedGame);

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

  function renderSongCard(song, game, index) {
    const tags = [];
    const unlockEntries = [];

    if (song.unlockType !== "base" && UNLOCK_BADGES[song.unlockType]) {
      const badge = UNLOCK_BADGES[song.unlockType];
      tags.push(`<span class="${badge.className}">${badge.label}</span>`);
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

    const ytMainUrl = buildYoutubeUrl(game.title, song.title, song.artist);
    const ytAltUrl = song.alternate
      ? buildYoutubeUrl(game.title, song.title, song.artist, song.alternate.name.replace(/^Versión\s+/i, ""))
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
    const listenBtn = getListenBtnContent(song._key);
    const tile = tileStyle(song.title);
    const key = escapeHtml(song._key);
    const coverImgHtml = song.cover
      ? `<img class="cover-img" src="${escapeHtml(song.cover)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
      : "";
    const hasImgClass = song.cover ? "has-img" : "";

    return `
      <article class="song-card ${isPlayingCard}" data-song-key="${key}">
        <div class="cover ${tile.shape} ${hasImgClass}" style="${tile.style}" data-song-key="${key}">
          ${coverImgHtml}
          <span class="song-index">${String(index + 1).padStart(2, "0")}</span>
          <h3 class="song-title">${escapeHtml(song.title)}</h3>
          <button type="button" class="${listenBtn.cls}" data-song-key="${key}" title="Escuchar adelanto de 30s">
            ${listenBtn.html}
          </button>
        </div>
        <div class="song-body">
          <p class="song-artist">${escapeHtml(song.artist)} <span class="song-year">· ${escapeHtml(song.year)}</span>${coverOfHtml}</p>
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

  function renderCatalog() {
    const groups = getFilteredGroups();
    const totalShown = groups.reduce((acc, g) => acc + g.songs.length, 0);

    if (state.selectedGame === "all") {
      els.resultsMeta.textContent = `Mostrando ${totalShown} canciones en ${groups.length} ${groups.length === 1 ? "juego" : "juegos"}.`;
    } else {
      const currentGame = GAMES_DATA.find((g) => g.id === state.selectedGame);
      els.resultsMeta.textContent = `Mostrando ${totalShown} de ${currentGame ? currentGame.songs.length : totalShown} canciones en ${currentGame ? currentGame.title : ""}.`;
    }

    if (groups.length === 0) {
      els.catalog.innerHTML = `
        <div class="empty-state">
          <h3>No hay canciones con ese filtro</h3>
          <p>Probá con otro término de búsqueda o volvé a mostrar todas las canciones.</p>
          <button type="button" class="reset-btn" id="resetFiltersBtn">Reiniciar filtros</button>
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
        const cardsHtml = songs.map((song) => renderSongCard(song, game, song._index)).join("");
        const countLabel =
          songs.length === game.songs.length
            ? `${game.songs.length} canciones`
            : `${songs.length} de ${game.songs.length} canciones`;

        return `
          <section class="game-section" id="${escapeHtml(game.id)}" style="--game-accent:${game.accent};--game-accent-2:${game.accent2}">
            <div class="game-heading">
              <h2 class="game-title">${escapeHtml(game.title)}</h2>
              <p class="game-meta">${escapeHtml(game.releaseDate)} · ${escapeHtml(countLabel)}</p>
            </div>
            <div class="game-info">
              <p><strong>${escapeHtml(game.releaseNote)}</strong>${escapeHtml(game.ps3Summary)}</p>
              <p><strong>Desbloqueables</strong>${escapeHtml(game.unlockGuide)}</p>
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

  function pickRandomSong() {
    const pool = getFilteredPool();

    if (pool.length === 0) {
      els.randomSpotlight.hidden = true;
      return;
    }

    const pick = pool[Math.floor(Math.random() * pool.length)];
    const ytUrl = buildYoutubeUrl(pick.game.title, pick.song.title, pick.song.artist);
    const listenBtn = getListenBtnContent(pick.song._key);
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
          <span class="spotlight-sub">${escapeHtml(pick.song.artist)} (${escapeHtml(pick.song.year)})${escapeHtml(extraNote)}</span>
        </div>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="${listenBtn.cls}" data-song-key="${escapeHtml(pick.song._key)}">
          ${listenBtn.html}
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
      });
    }
  }

  function resetFilters() {
    state.selectedGame = "all";
    state.filter = "all";
    state.query = "";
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
    applyTheme(localStorage.getItem("solobaila-theme") === "light");

    els.themeToggle.addEventListener("click", () => {
      const nextLight = !document.body.classList.contains("light");
      applyTheme(nextLight);
      localStorage.setItem("solobaila-theme", nextLight ? "light" : "dark");
    });
  }

  function initHashRouting() {
    const hash = window.location.hash.replace("#", "").trim();
    if (hash && GAMES_DATA.some((g) => g.id === hash)) {
      state.selectedGame = hash;
    }
  }

  function bindEvents() {
    els.gameTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".game-tab");
      if (!btn) return;
      state.selectedGame = btn.dataset.game;
      els.randomSpotlight.hidden = true;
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
      updateFilterChipsUI();
      renderCatalog();
    });

    els.randomBtn.addEventListener("click", pickRandomSong);

    // Delegación para botones "Escuchar" en el catálogo y en el spotlight aleatorio
    const handleListenClick = (e) => {
      const btn = e.target.closest(".listen-btn[data-song-key], .cover[data-song-key]");
      if (!btn) return;
      togglePlaySongByKey(btn.dataset.songKey);
    };

    els.catalog.addEventListener("click", handleListenClick);
    els.randomSpotlight.addEventListener("click", handleListenClick);

    // Si falla alguna portada del CDN, ocultamos la imagen y queda la tapa de color plano
    const handleCoverError = (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (img.classList.contains("cover-img")) {
        const cover = img.closest(".cover");
        if (cover) cover.classList.remove("has-img");
        img.remove();
      } else if (img.classList.contains("spotlight-cover")) {
        img.remove();
      }
    };
    els.catalog.addEventListener("error", handleCoverError, true);
    els.randomSpotlight.addEventListener("error", handleCoverError, true);

    window.addEventListener(
      "scroll",
      () => {
        els.backToTop.hidden = window.scrollY < 450;
      },
      { passive: true }
    );

    els.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Inicialización
  indexAllSongs();
  initTheme();
  initAudioPlayerEvents();
  initHashRouting();
  initStats();
  renderGameTabs();
  renderCatalog();
  bindEvents();
})();
