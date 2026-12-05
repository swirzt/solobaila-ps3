(() => {
  "use strict";

  const state = {
    selectedGame: "all",
    filter: "all",
    query: ""
  };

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
    backToTop: document.getElementById("backToTop")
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

  function buildYoutubeUrl(gameTitle, songTitle, artist, extraTerm) {
    const cleanArtist = artist.split(" ft.")[0].split(" & ")[0].trim();
    const parts = [gameTitle, songTitle, cleanArtist];
    if (extraTerm) parts.push(extraTerm);
    parts.push("gameplay");
    const q = encodeURIComponent(parts.join(" "));
    return `https://www.youtube.com/results?search_query=${q}`;
  }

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
          ⚡ Ver alterna
        </a>`
      : "";

    const isSpecial = hasSpecialOrAlternate(song) ? "is-special" : "";

    return `
      <article class="song-card ${isSpecial}">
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
          <a class="yt-btn" href="${ytMainUrl}" target="_blank" rel="noopener noreferrer" title="Buscar gameplay en YouTube">
            ${PLAY_SVG}
            <span>Ver gameplay</span>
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
    const groups = getFilteredGroups();
    const pool = [];
    groups.forEach(({ game, songs }) => {
      songs.forEach((song) => pool.push({ game, song }));
    });

    if (pool.length === 0) {
      els.randomSpotlight.hidden = true;
      return;
    }

    const pick = pool[Math.floor(Math.random() * pool.length)];
    const ytUrl = buildYoutubeUrl(pick.game.title, pick.song.title, pick.song.artist);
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
        <a class="yt-btn" href="${ytUrl}" target="_blank" rel="noopener noreferrer">
          ${PLAY_SVG}
          <span>Ver gameplay</span>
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
  initTheme();
  initHashRouting();
  initStats();
  renderGameTabs();
  renderCatalog();
  bindEvents();
})();
