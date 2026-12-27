/**
 * ==========================================================================
 * Plant Safe Discus — メイン制御スクリプト
 * - 右上メニューの確実な開閉（PC/モバイル共通スライドドロワー＋背景クリック＋Esc）
 * - オレンジ波打つボタンの2層液面SVG生成（ホバーで躍動的に波打つ）
 * - 上下スクロール連動の気泡ブクブク＆水流ゆらぎ演出（軽量GPU transform/opacity）
 * - IntersectionObserver 軽量フェードイン（unobserve対応）
 * - 品種フィルター・詳細モーダル・別制作アプリ iframe 埋め込み
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  /* iframe内（mobile-preview.html等）では左下切替ボタンを自動で隠す */
  const viewSwitchFab = document.getElementById("view-switch-fab");
  if (viewSwitchFab && window.self !== window.top) {
    viewSwitchFab.classList.add("is-hidden");
  }

  /* ------------------------------------------------------------------------
   * 0. 右上メニュー＆スライドドロワー（最優先で確実にバインド）
   * ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");

  function setDrawerOpen(open) {
    if (!drawer || !menuOpen) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    if (drawerBackdrop) {
      drawerBackdrop.classList.toggle("is-open", open);
      drawerBackdrop.setAttribute("aria-hidden", String(!open));
    }
    menuOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && menuClose) menuClose.focus();
  }

  if (menuOpen) {
    menuOpen.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDrawerOpen(!(drawer && drawer.classList.contains("is-open")));
    });
  }
  if (menuClose) menuClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  if (drawer) {
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
   * 1. オレンジ波打つボタン（.wave-btn）へ2層スライディング波SVGを注入
   * ------------------------------------------------------------------------ */
  function hydrateWaveButtons(root = document) {
    root.querySelectorAll(".wave-btn").forEach((btn) => {
      if (btn.querySelector(".wave-btn__liquid")) return;
      const liquid = document.createElement("span");
      liquid.className = "wave-btn__liquid";
      liquid.setAttribute("aria-hidden", "true");
      liquid.innerHTML = `
        <svg class="wave-btn__svg wave-btn__svg--back" viewBox="0 0 600 72" preserveAspectRatio="none">
          <path d="M0,26 Q75,8 150,26 T300,26 T450,26 T600,26 L600,72 L0,72 Z" fill="#F9B86B"></path>
        </svg>
        <svg class="wave-btn__svg wave-btn__svg--front" viewBox="0 0 600 72" preserveAspectRatio="none">
          <path d="M0,22 Q75,38 150,22 T300,22 T450,22 T600,22 L600,72 L0,72 Z" fill="#F19E3E"></path>
        </svg>
      `;
      btn.insertBefore(liquid, btn.firstChild);
    });
  }

  hydrateWaveButtons();

  const config = window.PSD_CONFIG;
  const ui = window.PSD_COMPONENTS;
  if (!config || !ui) return;

  /* 2. config.js の外部リンクを data-link 属性へ一括反映 */
  function resolveLink(key) {
    return key.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), config.links);
  }

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    const url = resolveLink(key);
    if (url) el.setAttribute("href", url);
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 3. 軽量スクロール連動フェードイン（IntersectionObserver + unobserve） */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }

  function observeElements(nodeList) {
    nodeList.forEach((el) => {
      if (prefersReducedMotion || !revealObserver) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* 4. モーダル制御 */
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalContent = document.getElementById("modal-content");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedEl = null;

  function openModal(html) {
    if (!modalBackdrop || !modalContent) return;
    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = html;
    hydrateWaveButtons(modalContent);
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    ui.refreshIcons();
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (modalBackdrop && modalBackdrop.classList.contains("is-open")) {
      closeModal();
    } else if (drawer && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  const openDiscusModal = (discus) => {
    openModal(ui.buildDiscusModalHtml(discus, config.links.shopifyStore));
  };

  /* 5. 水平ディスカス写真リボン＆図鑑フィルター */
  ui.renderDiscusRibbon(config.discusList, openDiscusModal);

  let activeCategory = "all";
  let beginnerOnly = false;

  function updateDiscusView() {
    const filtered = config.discusList.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const beginnerMatch = !beginnerOnly || item.beginner;
      return catMatch && beginnerMatch;
    });

    ui.renderDiscusCatalog(filtered, {
      showFeatured: activeCategory === "all" && !beginnerOnly,
      observeElements,
      onSelect: openDiscusModal
    });
  }

  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.getAttribute("data-filter") || "all";
      filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });
      updateDiscusView();
    });
  });

  const beginnerToggle = document.getElementById("beginner-toggle");
  if (beginnerToggle) {
    beginnerToggle.addEventListener("click", () => {
      beginnerOnly = !beginnerOnly;
      beginnerToggle.setAttribute("aria-pressed", String(beginnerOnly));
      updateDiscusView();
    });
  }

  updateDiscusView();

  /* 6. YouTube・読み物・コミュニティ＆法務モーダル */
  ui.renderYouTubeSection(config.youtubeVideos, config.links.youtubeChannel);
  ui.renderCommunitySection(config.journalPosts, config.communitySnapshots);

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-legal");
      openModal(ui.buildLegalModalHtml(type, config.brand));
    });
  });

  observeElements(document.querySelectorAll("[data-reveal]"));
  ui.refreshIcons();

  /* 7. ヘッダーのスクロール変化 ＋ 上下スクロール連動「気泡ブクブク＆水流ゆらぎ」 */
  const header = document.getElementById("site-header");
  let lastScrollY = window.scrollY;
  let lastBubbleTime = 0;
  let activeBubbles = 0;
  let settleTimer = null;

  function spawnScrollBubble(direction) {
    if (prefersReducedMotion || activeBubbles >= 12) return;

    const bubble = document.createElement("span");
    bubble.className = "scroll-bubble";

    const size = 6 + Math.random() * 11;
    // 左右の画面端（3%〜14% または 86%〜96%）から湧き上がるため本文の邪魔にならない
    const onLeft = Math.random() > 0.5;
    const xPos = onLeft ? 2 + Math.random() * 11 : 87 + Math.random() * 10;
    // 下スクロール時は画面下部から、上スクロール時は画面中上部からふわりと上昇
    const yPos = direction > 0 ? 64 + Math.random() * 28 : 26 + Math.random() * 44;
    const drift = (Math.random() - 0.5) * 34;
    const rise = -(95 + Math.random() * 105);
    const dur = 1.35 + Math.random() * 0.9;

    bubble.style.width = `${size.toFixed(1)}px`;
    bubble.style.height = `${size.toFixed(1)}px`;
    bubble.style.left = `${xPos.toFixed(1)}vw`;
    bubble.style.top = `${yPos.toFixed(1)}vh`;
    bubble.style.setProperty("--sb-drift", `${drift.toFixed(1)}px`);
    bubble.style.setProperty("--sb-rise", `${rise.toFixed(1)}px`);
    bubble.style.setProperty("--sb-dur", `${dur.toFixed(2)}s`);

    document.body.appendChild(bubble);
    activeBubbles += 1;

    window.setTimeout(() => {
      bubble.remove();
      activeBubbles = Math.max(0, activeBubbles - 1);
    }, dur * 1000 + 80);
  }

  function onScroll() {
    const currentY = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", currentY > 40);

    if (prefersReducedMotion) return;

    const delta = currentY - lastScrollY;
    lastScrollY = currentY;
    if (Math.abs(delta) < 3) return;

    // 水草と波線に水流のしなり（穏やかな角度・横揺れ）を与える
    const clampedTilt = Math.max(-7, Math.min(7, delta * 0.14));
    const clampedWave = Math.max(-18, Math.min(18, delta * 0.35));
    document.documentElement.style.setProperty("--scroll-tilt", `${clampedTilt.toFixed(2)}deg`);
    document.documentElement.style.setProperty("--scroll-wave", `${clampedWave.toFixed(1)}px`);

    // 90ms間隔でブクブク気泡を1〜2粒生成
    const now = performance.now();
    if (now - lastBubbleTime > 90) {
      lastBubbleTime = now;
      spawnScrollBubble(delta > 0 ? 1 : -1);
      if (Math.abs(delta) > 28) {
        spawnScrollBubble(delta > 0 ? 1 : -1);
      }
    }

    // スクロール停止後に水流の傾きを自然に0へ戻す
    if (settleTimer) window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      document.documentElement.style.setProperty("--scroll-tilt", "0deg");
      document.documentElement.style.setProperty("--scroll-wave", "0px");
    }, 180);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 8. 水の波紋マイクロインタラクション（主要ボタン押下時） */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".wave-btn, .btn, .hero-tile-btn").forEach((btn) => {
      btn.style.position = "relative";
      btn.style.overflow = "hidden";
      btn.addEventListener("pointerdown", (e) => {
        const rect = btn.getBoundingClientRect();
        const dot = document.createElement("span");
        dot.className = "ripple-dot";
        dot.style.left = `${e.clientX - rect.left}px`;
        dot.style.top = `${e.clientY - rect.top}px`;
        btn.appendChild(dot);
        window.setTimeout(() => dot.remove(), 680);
      });
    });
  }

  /* 9. 別制作アプリ埋め込みスロット（config.links.gameEmbedUrl 設定時に iframe 自動表示） */
  const gameEmbedSlot = document.getElementById("game-embed-slot");
  const embedUrl = config.links && config.links.gameEmbedUrl ? config.links.gameEmbedUrl.trim() : "";

  if (gameEmbedSlot && embedUrl) {
    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.title = "ディスカス飼育体験アプリ";
    iframe.loading = "lazy";
    iframe.allow = "fullscreen";
    gameEmbedSlot.innerHTML = "";
    gameEmbedSlot.appendChild(iframe);
  }
});
