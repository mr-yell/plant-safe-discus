/**
 * ==========================================================================
 * Plant Safe Discus — メイン制御スクリプト（3ページ共通）
 * - 右上メニュー＆スライドドロワー開閉（PC/モバイル共通）
 * - オレンジ波打つボタン（.wave-btn）の2層液面SVG注入
 * - config.js の外部リンク・品種件数の一括反映
 * - ページごとの動的セクション描画（TOPピックアップ / 図鑑フィルター / YouTube / FAQ）
 * - 詳細モーダル・法務モーダル・軽量スクロール演出
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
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
   * 1. 主要CTAボタン（全面オレンジ統一のため波SVG注入は無効化）
   * ------------------------------------------------------------------------ */
  function hydrateWaveButtons() {
    // 全面オレンジのベタ塗りボタンへ統一済み
  }

  hydrateWaveButtons();

  const config = window.PSD_CONFIG;
  const ui = window.PSD_COMPONENTS;
  if (!config || !ui) return;

  /* 2. config.js の外部リンク＆動的件数を一括反映 */
  function resolveLink(key) {
    return key.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), config.links);
  }

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    const url = resolveLink(key);
    if (!url) return;
    el.setAttribute("href", url);
    if (/^https?:\/\//i.test(url)) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  });

  // 品種数をハードコードせず配列から自動反映
  document.querySelectorAll("[data-discus-count]").forEach((el) => {
    el.textContent = String(config.discusList.length);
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

  /* 5. TOPページ専用：写真リボン＆人気・初心者おすすめピックアップ */
  ui.renderDiscusRibbon(config.discusList, openDiscusModal);
  ui.renderHomePickup(config.discusList, {
    observeElements,
    onSelect: openDiscusModal,
    shopifyBaseUrl: config.links.shopifyStore
  });

  /* 6. 図鑑ページ専用：全品種一覧＆フィルター制御 */
  const catalogGrid = document.getElementById("discus-grid");
  if (catalogGrid) {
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
        onSelect: openDiscusModal,
        shopifyBaseUrl: config.links.shopifyStore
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
  }

  /* 7. YouTube（TOPは代表2本）・FAQ・法務モーダル */
  const ytGrid = document.getElementById("youtube-grid");
  if (ytGrid) {
    const mode = ytGrid.getAttribute("data-yt-mode");
    const ytList =
      mode === "home"
        ? config.youtubeVideos.filter((v) => v.pickupHome).slice(0, 2)
        : config.youtubeVideos;
    ui.renderYouTubeSection(ytList, config.links.youtubeChannel);
  }

  ui.renderFaqSection(config.faqList);
  if (typeof ui.renderComingSelectedItem === "function") {
    ui.renderComingSelectedItem(config.discusList);
  }

  /* 7B. 汎用準備中ページ（coming-soon.html）の種別メッセージ切替 */
  const comingTitleEl = document.getElementById("coming-page-title");
  if (comingTitleEl) {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type") || "";
    const presets = {
      b2b: {
        crumb: "法人・卸売ご相談フォーム（準備中）",
        title: "法人・卸売のご相談フォームは<br>現在準備中です。",
        lead: "アクアショップ・小売店様向けの卸売お問い合わせ窓口を準備しています。公開次第、こちらからそのままご相談いただけます。"
      },
      contact: {
        crumb: "お問い合わせ（準備中）",
        title: "お問い合わせ窓口は<br>現在準備中です。",
        lead: "個人のお客様向けのお問い合わせフォームを準備しています。よくある質問（FAQ）もあわせてご覧ください。"
      },
      x: {
        crumb: "公式X（準備中）",
        title: "公式Xアカウントは<br>現在準備中です。",
        lead: "新着の入荷情報や飼育の日常をお届けする公式Xアカウントを準備しています。最新情報は YouTube水族館 にて発信中です。"
      },
      instagram: {
        crumb: "公式Instagram（準備中）",
        title: "公式Instagramは<br>現在準備中です。",
        lead: "ディスカスの写真や水槽の様子をお届けする公式Instagramを準備しています。公開まで YouTube水族館 をお楽しみください。"
      },
      line: {
        crumb: "公式LINE（準備中）",
        title: "公式LINEは<br>現在準備中です。",
        lead: "入荷のお知らせなどをお届けする公式LINEアカウントを準備しています。整い次第ご案内いたします。"
      }
    };
    const preset = presets[type];
    if (preset) {
      comingTitleEl.innerHTML = preset.title;
      const leadEl = document.getElementById("coming-page-lead");
      const crumbEl = document.getElementById("coming-breadcrumb");
      if (leadEl) leadEl.textContent = preset.lead;
      if (crumbEl) crumbEl.textContent = preset.crumb;
    }
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-legal");
      openModal(ui.buildLegalModalHtml(type, config.brand));
    });
  });

  observeElements(document.querySelectorAll("[data-reveal]"));
  ui.refreshIcons();

  /* 8. ヘッダーのスクロール変化 ＋ 上下スクロール連動「気泡＆水流ゆらぎ」 */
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
    const onLeft = Math.random() > 0.5;
    const xPos = onLeft ? 2 + Math.random() * 11 : 87 + Math.random() * 10;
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

    const clampedTilt = Math.max(-7, Math.min(7, delta * 0.14));
    const clampedWave = Math.max(-18, Math.min(18, delta * 0.35));
    document.documentElement.style.setProperty("--scroll-tilt", `${clampedTilt.toFixed(2)}deg`);
    document.documentElement.style.setProperty("--scroll-wave", `${clampedWave.toFixed(1)}px`);

    const now = performance.now();
    if (now - lastBubbleTime > 90) {
      lastBubbleTime = now;
      spawnScrollBubble(delta > 0 ? 1 : -1);
      if (Math.abs(delta) > 28) {
        spawnScrollBubble(delta > 0 ? 1 : -1);
      }
    }

    if (settleTimer) window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      document.documentElement.style.setProperty("--scroll-tilt", "0deg");
      document.documentElement.style.setProperty("--scroll-wave", "0px");
    }, 180);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 9. 水の波紋マイクロインタラクション（主要ボタン押下時） */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".wave-btn, .btn, .hero-sub-cta").forEach((btn) => {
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

  /* 10. 別制作アプリ埋め込みスロット（config.links.gameEmbedUrl 設定時に iframe 自動表示） */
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
