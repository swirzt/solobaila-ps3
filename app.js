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
    statSpecial: document.getElementById("statSpecial"),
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
    mojo: { label: "🔓 Desbloqueable (Mojo)", className: "badge-mojo" },
    uplay: { label: "🏆 Uplay / Ubisoft Club", className: "badge-uplay" },
    "ps3-bonus": { label: "💿 Bonus PS3", className: "badge-ps3-bonus" },
    regional: { label: "🌍 Regional (PAL / NTSC)", className: "badge-regional" },
    dlc: { label: "⬇️ DLC gratuito", className: "badge-dlc" }
  };

  const PLAY_SVG =
    '<svg class="yt-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.2-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';

  const EQ_HTML =
    '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>';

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
      els.playerPlayPause.textContent = "⏳";
      els.playerPlayPause.disabled = true;
    } else if (isPlaying) {
      els.playerPlayPause.textContent = "⏸";
      els.playerPlayPause.disabled = false;
    } else {
      els.playerPlayPause.textContent = "▶";
      els.playerPlayPause.disabled = !audioState.audio.src;
    }

    syncCardButtons();
  }

  function getListenBtnContent(key) {
    const isCurrent = audioState.activeKey === key;
    if (isCurrent && audioState.isLoading) {
      return { html: "<span>⏳ Buscando...</span>", cls: "listen-btn is-loading is-active" };
    }
    if (isCurrent && audioState.isPlaying) {
      return { html: `${EQ_HTML}<span>Pausar</span>`, cls: "listen-btn is-active" };
    }
    if (isCurrent && !audioState.isPlaying && audioState.audio.src) {
      return { html: `${PLAY_SVG}<span>Reanudar</span>`, cls: "listen-btn is-active" };
    }
    return { html: `${PLAY_SVG}<span>Escuchar</span>`, cls: "listen-btn" };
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
          els.playerStatus.textContent = "· Tocá ▶ para iniciar";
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

    setPlayerCover("");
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
      els.playerStatus.textContent = "· Sin adelanto disponible (usá 🎬 Gameplay)";
      syncPlayerUI();
      return;
    }

    setPlayerCover(preview.artwork);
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
      els.playerStatus.textContent = "· No se pudo reproducir (probá 🎬 Gameplay)";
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
    els.playerMute.textContent = initialVol === 0 ? "🔇" : "🔊";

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
      els.playerStatus.textContent = "· Error de audio (probá 🎬 Gameplay)";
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
      els.playerMute.textContent = val === 0 ? "🔇" : "🔊";
      localStorage.setItem("solobaila-volume", String(val));
    });

    els.playerMute.addEventListener("click", () => {
      if (audio.volume > 0) {
        audioState.lastVolume = audio.volume;
        audio.volume = 0;
        els.playerVolume.value = "0";
        els.playerMute.textContent = "🔇";
      } else {
        audio.volume = audioState.lastVolume || 0.85;
        els.playerVolume.value = String(audio.volume);
        els.playerMute.textContent = "🔊";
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
    let totalSongs = 0;
    let totalSpecial = 0;
    GAMES_DATA.forEach((game) => {
      totalSongs += game.songs.length;
      game.songs.forEach((song) => {
        if (hasSpecialOrAlternate(song)) totalSpecial += 1;
      });
    });

    els.statGames.textContent = String(GAMES_DATA.length);
    els.statSongs.textContent = String(totalSongs);
    els.statSpecial.textContent = String(totalSpecial);
  }

  function renderGameTabs() {
    const totalSongs = GAMES_DATA.reduce((acc, g) => acc + g.songs.length, 0);

    const tabsHtml = [
      `<button type="button" class="game-tab ${state.selectedGame === "all" ? "active" : ""}" data-game="all" style="--tab-accent:#ff007f;--tab-accent-2:#6d28ff">
        <span>Todos</span>
        <span class="game-tab-count">${totalSongs}</span>
      </button>`
    ];

    GAMES_DATA.forEach((game) => {
      const active = state.selectedGame === game.id ? "active" : "";
      tabsHtml.push(
        `<button type="button" class="game-tab ${active}" data-game="${escapeHtml(game.id)}" style="--tab-accent:${game.accent};--tab-accent-2:${game.accent2}">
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
    const badges = [];
    const unlockEntries = [];

    if (song.unlockType !== "base" && UNLOCK_BADGES[song.unlockType]) {
      const badge = UNLOCK_BADGES[song.unlockType];
      badges.push(`<span class="badge ${badge.className}">${badge.label}</span>`);
    }

    if (song.alternate) {
      badges.push(`<span class="badge badge-alt">🔥 ${escapeHtml(song.alternate.name)}</span>`);
    }

    if (song.unlockInfo) {
      unlockEntries.push(
        `<p class="unlock-entry"><strong>Cómo obtenerla en PS3:</strong> ${escapeHtml(song.unlockInfo)}</p>`
      );
    }

    if (song.alternate) {
      unlockEntries.push(
        `<p class="unlock-entry"><strong>${escapeHtml(song.alternate.name)}:</strong> ${escapeHtml(song.alternate.howTo)}</p>`
      );
    }

    const ytMainUrl = buildYoutubeUrl(game.title, song.title, song.artist);
    const ytAltUrl = song.alternate
      ? buildYoutubeUrl(game.title, song.title, song.artist, song.alternate.name.replace(/^Versión\s+/i, ""))
      : null;

    const coverHtml = song.coverOf
      ? `<span class="song-cover">(original de ${escapeHtml(song.coverOf)})</span>`
      : "";

    const badgesHtml = badges.length ? `<div class="badges-row">${badges.join("")}</div>` : "";
    const unlockHtml = unlockEntries.length
      ? `<div class="unlock-box">${unlockEntries.join("")}</div>`
      : "";

    const altBtnHtml = ytAltUrl
      ? `<a class="yt-btn yt-btn-alt" href="${ytAltUrl}" target="_blank" rel="noopener noreferrer" title="Buscar gameplay de la versión alterna en YouTube">
          ⚡ Alterna
        </a>`
      : "";

    const isSpecial = hasSpecialOrAlternate(song) ? "is-special" : "";
    const isPlayingCard =
      audioState.activeKey === song._key && (audioState.isPlaying || audioState.isLoading)
        ? "is-playing"
        : "";
    const listenBtn = getListenBtnContent(song._key);

    return `
      <article class="song-card ${isSpecial} ${isPlayingCard}" data-song-key="${escapeHtml(song._key)}">
        <div class="song-top">
          <div class="song-meta-row">
            <span class="song-index">#${String(index + 1).padStart(2, "0")} · ${escapeHtml(game.shortName)}</span>
            <span class="song-year">${escapeHtml(song.year)}</span>
          </div>
          <h3 class="song-title">${escapeHtml(song.title)}</h3>
          <p class="song-artist">${escapeHtml(song.artist)}${coverHtml}</p>
          ${badgesHtml}
          ${unlockHtml}
        </div>
        <div class="song-actions">
          <button type="button" class="${listenBtn.cls}" data-song-key="${escapeHtml(song._key)}" title="Escuchar adelanto de 30s aquí">
            ${listenBtn.html}
          </button>
          <a class="yt-btn" href="${ytMainUrl}" target="_blank" rel="noopener noreferrer" title="Buscar gameplay en YouTube">
            <span>🎬 Gameplay</span>
          </a>
          ${altBtnHtml}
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
          <div class="empty-emoji" aria-hidden="true">🪩</div>
          <h3>No se encontraron canciones con ese filtro</h3>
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
        const cardsHtml = songs.map((song, idx) => renderSongCard(song, game, idx)).join("");
        const countLabel =
          songs.length === game.songs.length
            ? `${game.songs.length} canciones`
            : `${songs.length} de ${game.songs.length} canciones`;

        return `
          <section class="game-section" id="${escapeHtml(game.id)}" style="--game-accent:${game.accent};--game-accent-2:${game.accent2}">
            <div class="game-banner">
              <div class="game-banner-top">
                <div class="game-heading-wrap">
                  <div class="game-release-row">
                    <span class="game-date-pill">${escapeHtml(game.releaseDate)}</span>
                    <span class="game-note-pill">${escapeHtml(game.releaseNote)}</span>
                  </div>
                  <h2 class="game-title">${escapeHtml(game.title)}</h2>
                </div>
                <div class="game-count-badge">${escapeHtml(countLabel)}</div>
              </div>
              <div class="game-info-grid">
                <div class="game-info-box">
                  <strong>Edición PlayStation 3</strong>
                  <p>${escapeHtml(game.ps3Summary)}</p>
                </div>
                <div class="game-info-box">
                  <strong>Desbloqueables en este juego</strong>
                  <p>${escapeHtml(game.unlockGuide)}</p>
                </div>
              </div>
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

    els.randomSpotlight.innerHTML = `
      <div class="spotlight-info">
        <span class="spotlight-kicker">🎲 Sugerencia para bailar ahora (${escapeHtml(pick.game.title)})</span>
        <span class="spotlight-title">${escapeHtml(pick.song.title)}</span>
        <span class="spotlight-sub">${escapeHtml(pick.song.artist)} (${escapeHtml(pick.song.year)})${escapeHtml(extraNote)}</span>
      </div>
      <div class="spotlight-actions">
        <button type="button" class="${listenBtn.cls}" data-song-key="${escapeHtml(pick.song._key)}">
          ${listenBtn.html}
        </button>
        <a class="yt-btn" href="${ytUrl}" target="_blank" rel="noopener noreferrer">
          <span>🎬 Gameplay</span>
        </a>
        <button type="button" class="spotlight-close" id="closeSpotlight" aria-label="Cerrar sugerencia">✕</button>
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

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    const icon = els.themeToggle.querySelector(".theme-icon");
    const label = els.themeToggle.querySelector(".theme-label");
    if (isDark) {
      icon.textContent = "☀️";
      label.textContent = "Modo JD 2018";
    } else {
      icon.textContent = "🌙";
      label.textContent = "Modo Club";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("solobaila-theme");
    if (saved === "dark") {
      applyTheme(true);
    } else {
      applyTheme(false);
    }

    els.themeToggle.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextDark);
      localStorage.setItem("solobaila-theme", nextDark ? "dark" : "light");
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
      const btn = e.target.closest(".listen-btn[data-song-key]");
      if (!btn) return;
      togglePlaySongByKey(btn.dataset.songKey);
    };

    els.catalog.addEventListener("click", handleListenClick);
    els.randomSpotlight.addEventListener("click", handleListenClick);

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
