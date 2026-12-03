/**
 * Atelier Vera — Interactive Lookbook Behavior
 * Handles category filtering, search, saved looks (localStorage),
 * accessible modal dialogs, mobile drawer, and seasonal capsule tabs.
 */

(function () {
  "use strict";

  const DATA = window.ATELIER_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "atelier-vera-saved-looks";

  const state = {
    category: "all",
    season: "all",
    search: "",
    savedIds: loadSavedIds(),
    activeModalId: null,
    lastFocusedElement: null
  };

  // DOM References
  const categoryGrid = document.getElementById("category-cards");
  const outfitGrid = document.getElementById("outfit-grid");
  const emptyState = document.getElementById("empty-state");
  const resultsCountEl = document.getElementById("results-count");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const searchInput = document.getElementById("lookbook-search");
  const seasonSelect = document.getElementById("season-select");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const headerSavedBtn = document.getElementById("header-saved-btn");
  const savedCountBadge = document.getElementById("saved-count-badge");
  const filterSavedCount = document.getElementById("filter-saved-count");
  const statTotalLooks = document.getElementById("stat-total-looks");

  // Mobile Menu
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));

  // Hero Inspect Button
  const heroInspectBtn = document.getElementById("hero-inspect-btn");

  // Capsule Tabs
  const capsuleTabs = Array.from(document.querySelectorAll(".capsule-tab"));
  const capsulePanel = document.getElementById("panel-capsule");
  const capsuleTitle = document.getElementById("capsule-title");
  const capsuleDesc = document.getElementById("capsule-desc");
  const capsuleFormula = document.getElementById("capsule-formula");
  const capsuleImage = document.getElementById("capsule-image");
  const capsuleQuote = document.getElementById("capsule-quote");

  // Modal Elements
  const modal = document.getElementById("outfit-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalSeason = document.getElementById("modal-season");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-description");
  const modalPieces = document.getElementById("modal-pieces");
  const modalPalette = document.getElementById("modal-palette");
  const modalTip = document.getElementById("modal-tip");
  const modalSaveBtn = document.getElementById("modal-save-btn");
  const modalPrevBtn = document.getElementById("modal-prev-btn");
  const modalNextBtn = document.getElementById("modal-next-btn");

  // Footer Category Shortcuts
  const footerCatLinks = Array.from(document.querySelectorAll("[data-footer-cat]"));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function isSaved(id) {
    return state.savedIds.includes(id);
  }

  function toggleSaved(id) {
    if (isSaved(id)) {
      state.savedIds = state.savedIds.filter((item) => item !== id);
    } else {
      state.savedIds = [...state.savedIds, id];
    }
    persistSavedIds();
    updateSavedBadges();
    renderOutfits();
    if (state.activeModalId === id) {
      updateModalSaveButton(id);
    }
  }

  function updateSavedBadges() {
    const count = state.savedIds.length;
    if (savedCountBadge) savedCountBadge.textContent = String(count);
    if (filterSavedCount) filterSavedCount.textContent = String(count);
    if (headerSavedBtn) {
      headerSavedBtn.setAttribute("aria-pressed", state.category === "saved" ? "true" : "false");
    }
  }

  function renderCategories() {
    if (!categoryGrid) return;
    categoryGrid.innerHTML = "";

    DATA.categories.forEach((cat) => {
      const count = DATA.outfits.filter((look) => look.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-card" + (state.category === cat.id ? " is-selected" : "");
      btn.dataset.categoryCard = cat.id;
      btn.setAttribute("aria-pressed", state.category === cat.id ? "true" : "false");

      btn.innerHTML = `
        <div>
          <div class="category-top">
            <span class="category-index">${escapeHtml(cat.index)}</span>
            <span class="category-count">${count} ${count === 1 ? "Look" : "Looks"}</span>
          </div>
          <h3 class="category-name">${escapeHtml(cat.name)}</h3>
          <p class="category-summary">${escapeHtml(cat.summary)}</p>
        </div>
        <span class="category-cta">Explore ${escapeHtml(cat.name)} &rarr;</span>
      `;

      btn.addEventListener("click", () => {
        setCategoryFilter(cat.id);
        scrollToSection("lookbook");
      });

      categoryGrid.appendChild(btn);
    });
  }

  function getFilteredOutfits() {
    const query = state.search.trim().toLowerCase();

    return DATA.outfits.filter((look) => {
      if (state.category === "saved" && !isSaved(look.id)) return false;
      if (state.category !== "all" && state.category !== "saved" && look.category !== state.category) {
        return false;
      }

      if (state.season !== "all" && look.season !== state.season) {
        return false;
      }

      if (query) {
        const haystack = [
          look.title,
          look.categoryLabel,
          look.season,
          look.description,
          ...look.pieces,
          ...look.palette.map((c) => c.name)
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  function createOutfitCard(look) {
    const saved = isSaved(look.id);
    const article = document.createElement("article");
    article.className = "outfit-card";

    const swatchesHtml = look.palette
      .map(
        (swatch) =>
          `<span class="swatch-dot" style="background-color: ${escapeHtml(swatch.hex)}" title="${escapeHtml(swatch.name)}"></span>`
      )
      .join("");

    article.innerHTML = `
      <div class="outfit-media">
        <img src="${escapeHtml(look.image)}" alt="${escapeHtml(look.alt)}" loading="lazy" width="600" height="800" />
        <div class="outfit-media-overlay">
          <span class="badge">${escapeHtml(look.categoryLabel)}</span>
          <button
            type="button"
            class="save-btn"
            aria-pressed="${saved ? "true" : "false"}"
            aria-label="${saved ? "Remove from saved looks" : "Save look"}: ${escapeHtml(look.title)}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>
      </div>

      <div class="outfit-body">
        <div class="outfit-meta">
          <span>${escapeHtml(look.season)}</span>
          <span>${look.pieces.length} Pieces</span>
        </div>
        <h3 class="outfit-title">${escapeHtml(look.title)}</h3>
        <p class="outfit-desc">${escapeHtml(look.description)}</p>
        <div class="outfit-footer">
          <div class="swatches" aria-label="Color palette">${swatchesHtml}</div>
          <button type="button" class="view-look-btn">
            View Look &rarr;
          </button>
        </div>
      </div>
    `;

    const saveBtn = article.querySelector(".save-btn");
    saveBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleSaved(look.id);
    });

    const viewBtn = article.querySelector(".view-look-btn");
    viewBtn.addEventListener("click", () => openModal(look.id, viewBtn));

    const imgEl = article.querySelector("img");
    imgEl.style.cursor = "pointer";
    imgEl.addEventListener("click", () => openModal(look.id, viewBtn));

    return article;
  }

  function renderOutfits() {
    if (!outfitGrid) return;

    const filtered = getFilteredOutfits();
    outfitGrid.innerHTML = "";

    if (resultsCountEl) {
      const label = filtered.length === 1 ? "curated outfit" : "curated outfits";
      resultsCountEl.textContent = `Showing ${filtered.length} ${label}`;
    }

    if (filtered.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    filtered.forEach((look) => {
      outfitGrid.appendChild(createOutfitCard(look));
    });
  }

  function setCategoryFilter(category) {
    state.category = category;

    filterPills.forEach((pill) => {
      const active = pill.dataset.category === category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-category-card]").forEach((card) => {
      const selected = card.dataset.categoryCard === category;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    updateSavedBadges();
    renderOutfits();
  }

  function resetAllFilters() {
    state.category = "all";
    state.season = "all";
    state.search = "";
    if (searchInput) searchInput.value = "";
    if (seasonSelect) seasonSelect.value = "all";
    setCategoryFilter("all");
  }

  // Modal Functions
  function findLookById(id) {
    if (id === DATA.heroFeaturedLook.id) return DATA.heroFeaturedLook;
    return DATA.outfits.find((item) => item.id === id) || null;
  }

  function updateModalSaveButton(id) {
    if (!modalSaveBtn) return;
    const saved = isSaved(id);
    modalSaveBtn.textContent = saved ? "Saved to Board" : "Save Look";
    modalSaveBtn.setAttribute("aria-pressed", saved ? "true" : "false");
  }

  function populateModal(look) {
    state.activeModalId = look.id;
    modalImage.src = look.image;
    modalImage.alt = look.alt;
    modalCategory.textContent = look.categoryLabel;
    modalSeason.textContent = look.season;
    modalTitle.textContent = look.title;
    modalDesc.textContent = look.description;
    modalTip.textContent = look.stylingTip;

    modalPieces.innerHTML = look.pieces.map((piece) => `<li>${escapeHtml(piece)}</li>`).join("");
    modalPalette.innerHTML = look.palette
      .map(
        (color) => `
        <span class="palette-chip">
          <span class="palette-chip-swatch" style="background-color: ${escapeHtml(color.hex)}"></span>
          <span>${escapeHtml(color.name)}</span>
        </span>`
      )
      .join("");

    const isHero = look.id === DATA.heroFeaturedLook.id;
    modalPrevBtn.hidden = isHero;
    modalNextBtn.hidden = isHero;

    updateModalSaveButton(look.id);
  }

  function openModal(id, triggerEl) {
    const look = findLookById(id);
    if (!look || !modal) return;

    state.lastFocusedElement = triggerEl || document.activeElement;
    populateModal(look);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeModalId = null;

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function stepModal(direction) {
    const list = getFilteredOutfits();
    const pool = list.length > 0 ? list : DATA.outfits;
    const currentIndex = pool.findIndex((item) => item.id === state.activeModalId);
    if (currentIndex === -1) return;

    const nextIndex = (currentIndex + direction + pool.length) % pool.length;
    populateModal(pool[nextIndex]);
  }

  function trapModalFocus(event) {
    if (modal.hidden || event.key !== "Tab") return;

    const focusables = modal.querySelectorAll(
      'button:not([hidden]):not([disabled]), [href], input, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // Seasonal Capsule Tabs
  function setCapsuleScenario(key) {
    const scenario = DATA.capsuleScenarios[key];
    if (!scenario) return;

    capsuleTabs.forEach((tab) => {
      const selected = tab.dataset.scenario === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", selected ? "true" : "false");
    });

    if (capsulePanel) capsulePanel.setAttribute("aria-labelledby", scenario.tabId);
    if (capsuleTitle) capsuleTitle.textContent = scenario.title;
    if (capsuleDesc) capsuleDesc.textContent = scenario.description;
    if (capsuleFormula) {
      capsuleFormula.innerHTML = scenario.formula.map((item) => `<li>${item}</li>`).join("");
    }
    if (capsuleImage) {
      capsuleImage.src = scenario.image;
      capsuleImage.alt = scenario.alt;
    }
    if (capsuleQuote) capsuleQuote.textContent = scenario.quote;
  }

  // Mobile Navigation
  function toggleMobileMenu(forceState) {
    if (!menuToggle || !mobileDrawer) return;
    const expanded =
      typeof forceState === "boolean"
        ? forceState
        : menuToggle.getAttribute("aria-expanded") !== "true";

    menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    menuToggle.setAttribute("aria-label", expanded ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !expanded;
  }

  // Event Wiring
  function initEvents() {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        setCategoryFilter(pill.dataset.category || "all");
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.search = event.target.value;
        renderOutfits();
      });
    }

    if (seasonSelect) {
      seasonSelect.addEventListener("change", (event) => {
        state.season = event.target.value;
        renderOutfits();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", resetAllFilters);
    }

    if (headerSavedBtn) {
      headerSavedBtn.addEventListener("click", () => {
        const nextCategory = state.category === "saved" ? "all" : "saved";
        setCategoryFilter(nextCategory);
        scrollToSection("lookbook");
      });
    }

    if (heroInspectBtn) {
      heroInspectBtn.addEventListener("click", () => {
        openModal(DATA.heroFeaturedLook.id, heroInspectBtn);
      });
    }

    capsuleTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setCapsuleScenario(tab.dataset.scenario);
      });
    });

    if (menuToggle) {
      menuToggle.addEventListener("click", () => toggleMobileMenu());
    }

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(false));
    });

    footerCatLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.dataset.footerCat;
        if (cat) setCategoryFilter(cat);
      });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });
    }

    if (modalSaveBtn) {
      modalSaveBtn.addEventListener("click", () => {
        if (state.activeModalId) toggleSaved(state.activeModalId);
      });
    }

    if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepModal(-1));
    if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepModal(1));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (modal && !modal.hidden) closeModal();
        if (mobileDrawer && !mobileDrawer.hidden) toggleMobileMenu(false);
      } else if (!modal.hidden && event.key === "ArrowLeft") {
        if (!modalPrevBtn.hidden) stepModal(-1);
      } else if (!modal.hidden && event.key === "ArrowRight") {
        if (!modalNextBtn.hidden) stepModal(1);
      } else {
        trapModalFocus(event);
      }
    });
  }

  function init() {
    if (statTotalLooks) {
      statTotalLooks.textContent = `${DATA.outfits.length} Outfits`;
    }
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    updateSavedBadges();
    renderCategories();
    renderOutfits();
    initEvents();
  }

  init();
})();
