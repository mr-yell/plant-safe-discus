/**
 * ==========================================================================
 * Plant Safe Discus — コンポーネント描画モジュール
 * 3ページ構成（TOP / ラインナップ・図鑑 / 法人・業者様）共通描画
 * ==========================================================================
 */

window.PSD_COMPONENTS = (() => {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeImageUrl(path) {
    return encodeURI(path);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /**
   * 0. 水平ディスカス写真リボン（クリックで詳細モーダル）
   */
  function renderDiscusRibbon(items, onSelect) {
    const track = document.getElementById("discus-ribbon");
    if (!track || !items.length) return;

    const tilesHtml = [...items, ...items]
      .map(
        (item, idx) => `
          <button
            class="ribbon-tile"
            type="button"
            data-ribbon-id="${escapeHtml(item.id)}"
            aria-label="${escapeHtml(item.name)} の詳細を見る"
            ${idx >= items.length ? 'tabindex="-1" aria-hidden="true"' : ""}
          >
            <img
              src="${safeImageUrl(item.image)}"
              alt="${escapeHtml(item.name)}"
              loading="lazy"
              decoding="async"
            >
            <span class="ribbon-tile__label">${escapeHtml(item.name)}</span>
          </button>
        `
      )
      .join("");

    track.innerHTML = tilesHtml;

    track.querySelectorAll("[data-ribbon-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ribbon-id");
        const found = items.find((d) => d.id === id);
        if (found) onSelect(found);
      });
    });
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || ""));
  }

  function buildProductUrl(item, shopifyBaseUrl) {
    const fallback = shopifyBaseUrl || "./store.html";
    // 準備中ページ（相対HTMLパス）の場合は ?item=<id> を付けて選択品種を引き継ぐ
    if (!isExternalUrl(fallback) || /\.html(?:[?#]|$)/i.test(fallback)) {
      const sep = fallback.includes("?") ? "&" : "?";
      return `${fallback}${sep}item=${encodeURIComponent(item.id)}`;
    }
    const base = fallback.replace(/\/+$/, "");
    return item.shopifyPath ? `${base}/${item.shopifyPath}` : fallback;
  }

  function buildLinkAttrs(url) {
    return isExternalUrl(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function buildDiscusAlt(item) {
    return `${item.name}のディスカス（${item.categoryLabel}・${item.enName}）`;
  }

  /**
   * カードHTML生成（TOPピックアップ・図鑑ページ共通：1タップ即購入＋詳細導線）
   */
  function buildDiscusCardHtml(item, idx, shopifyBaseUrl, badgeMode = "default", headingTag = "h3") {
    const delay = (idx * 0.05).toFixed(2);
    const productUrl = buildProductUrl(item, shopifyBaseUrl);
    const hTag = headingTag === "h4" ? "h4" : "h3";
    let badgeHtml = "";
    if (badgeMode === "owner" || (badgeMode === "default" && item.ownerPick)) {
      badgeHtml = '<span class="craft-card__pill craft-card__pill--owner">オーナー推し</span>';
    } else if (item.beginner) {
      // 厳選した初心者向け代表品種のみオレンジバッジを表示
      badgeHtml = '<span class="craft-card__pill">初心者おすすめ</span>';
    }

    return `
      <article
        class="craft-card"
        data-discus-id="${escapeHtml(item.id)}"
        data-reveal
        style="--reveal-delay: ${delay}s;"
      >
        ${badgeHtml}
        <div class="craft-card__media" data-open-detail="${escapeHtml(item.id)}">
          <img
            src="${safeImageUrl(item.image)}"
            alt="${escapeHtml(buildDiscusAlt(item))}"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="craft-card__body">
          <div class="craft-card__info" data-open-detail="${escapeHtml(item.id)}">
            <span class="craft-card__no">No.${escapeHtml(item.no)} / ${escapeHtml(item.categoryLabel)}</span>
            <${hTag} class="craft-card__name">${escapeHtml(item.name)}</${hTag}>
            <p class="craft-card__en">${escapeHtml(item.enName)}</p>
            <p class="craft-card__catch">${escapeHtml(item.catch)}</p>
          </div>
          <p class="craft-card__price">${escapeHtml(item.price)} <small class="craft-card__size">/ ${escapeHtml(item.size)}</small></p>
          <div class="craft-card__actions">
            <button class="card-detail-btn" type="button" data-open-detail="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} の詳細を見る">
              <span>詳細</span>
            </button>
            <a class="card-buy-btn" href="${escapeHtml(productUrl)}"${buildLinkAttrs(productUrl)} aria-label="${escapeHtml(item.name)} をオンラインストアで購入する">
              <i data-lucide="shopping-bag" aria-hidden="true"></i>
              <span>購入する</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function bindDiscusCardEvents(container, items, onSelect) {
    container.querySelectorAll("[data-open-detail]").forEach((trigger) => {
      const openHandler = (e) => {
        if (e.target.closest(".card-buy-btn")) return;
        const id = trigger.getAttribute("data-open-detail");
        const found = items.find((d) => d.id === id);
        if (found) onSelect(found);
      };
      trigger.addEventListener("click", openHandler);
    });
  }

  /**
   * 1A. TOPページ用：「初心者おすすめ」2品種 ＋「オーナー推し」2品種
   */
  function renderHomePickup(items, options) {
    const { onSelect, observeElements, shopifyBaseUrl } = options;
    const beginnerEl = document.getElementById("home-beginner-grid");
    const ownerEl = document.getElementById("home-owner-grid");
    if (!beginnerEl && !ownerEl) return;

    const beginnerList = items.filter((d) => d.homeGroup === "beginner").slice(0, 2);
    const ownerList = items.filter((d) => d.homeGroup === "owner").slice(0, 2);

    if (beginnerEl) {
      beginnerEl.innerHTML = beginnerList
        .map((item, idx) => buildDiscusCardHtml(item, idx, shopifyBaseUrl, "beginner", "h4"))
        .join("");
      bindDiscusCardEvents(beginnerEl, beginnerList, onSelect);
      if (typeof observeElements === "function") {
        observeElements(beginnerEl.querySelectorAll("[data-reveal]"));
      }
    }

    if (ownerEl) {
      ownerEl.innerHTML = ownerList
        .map((item, idx) => buildDiscusCardHtml(item, idx, shopifyBaseUrl, "owner", "h4"))
        .join("");
      bindDiscusCardEvents(ownerEl, ownerList, onSelect);
      if (typeof observeElements === "function") {
        observeElements(ownerEl.querySelectorAll("[data-reveal]"));
      }
    }

    refreshIcons();
  }

  /**
   * 1B. ラインナップ・図鑑ページ用：全品種一覧（フィルター連動）
   */
  function renderDiscusCatalog(items, options) {
    const { showFeatured, onSelect, observeElements, shopifyBaseUrl } = options;
    const featuredEl = document.getElementById("discus-featured");
    const gridEl = document.getElementById("discus-grid");
    const countEl = document.getElementById("catalog-count");
    if (!featuredEl || !gridEl) return;

    if (countEl) {
      countEl.textContent = `${items.length} 品種を表示中`;
    }

    if (items.length === 0) {
      featuredEl.innerHTML = "";
      gridEl.innerHTML = `
        <div class="catalog-empty">
          該当する品種が見つかりませんでした。条件をリセットしてご覧ください。
        </div>
      `;
      return;
    }

    let listItems = items;
    if (showFeatured && items.length > 1) {
      const pickup = items.find((d) => d.featured) || items[0];
      const pickupUrl = buildProductUrl(pickup, shopifyBaseUrl);
      listItems = items.filter((d) => d.id !== pickup.id);

      featuredEl.innerHTML = `
        <article class="featured-craft" data-discus-id="${escapeHtml(pickup.id)}" data-reveal>
          <div class="craft-card__media" data-open-detail="${escapeHtml(pickup.id)}">
            <img
              src="${safeImageUrl(pickup.image)}"
              alt="${escapeHtml(buildDiscusAlt(pickup))}"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="featured-craft__body">
            <div class="craft-card__info" data-open-detail="${escapeHtml(pickup.id)}">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="craft-card__no">No.${escapeHtml(pickup.no)}</span>
                <span style="padding:3px 11px;border-radius:999px;background:var(--brand-gold);border:1.5px solid var(--ink-primary);font-size:0.78rem;font-weight:700;">PICK UP / 初心者おすすめ</span>
              </div>
              <h3 class="craft-card__name" style="font-size: 1.48rem;">${escapeHtml(pickup.name)}</h3>
              <p class="craft-card__en">${escapeHtml(pickup.enName)} / ${escapeHtml(pickup.categoryLabel)}</p>
              <p class="craft-card__catch" style="font-size: 0.93rem;">${escapeHtml(pickup.description)}</p>
              <p class="hand-note" style="color: var(--brand-green); margin-top: 8px;">「${escapeHtml(pickup.anacharisNote)}」</p>
            </div>
            <p class="craft-card__price" style="font-size: 1.2rem;">
              ${escapeHtml(pickup.price)} <small class="craft-card__size">/ ${escapeHtml(pickup.size)}</small>
            </p>
            <div class="craft-card__actions craft-card__actions--featured">
              <button class="card-detail-btn" type="button" data-open-detail="${escapeHtml(pickup.id)}">
                <span>詳細を見る</span>
              </button>
              <a class="card-buy-btn" href="${escapeHtml(pickupUrl)}"${buildLinkAttrs(pickupUrl)}>
                <i data-lucide="shopping-bag" aria-hidden="true"></i>
                <span>オンラインストアで購入</span>
                <i data-lucide="arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
      `;
    } else {
      featuredEl.innerHTML = "";
    }

    gridEl.innerHTML = listItems
      .map((item, idx) => buildDiscusCardHtml(item, idx, shopifyBaseUrl))
      .join("");

    const catalogRoot = document.getElementById("discus") || document;
    bindDiscusCardEvents(catalogRoot, items, onSelect);
    refreshIcons();
    if (typeof observeElements === "function") {
      observeElements(catalogRoot.querySelectorAll("[data-reveal]"));
    }
  }

  /**
   * 2. ディスカス詳細モーダルHTML（購入ボタンを明確に配置）
   */
  function buildDiscusModalHtml(item, shopifyBaseUrl) {
    const targetUrl = buildProductUrl(item, shopifyBaseUrl);

    return `
      <div class="modal-detail">
        <div class="modal-detail__media">
          <img
            src="${safeImageUrl(item.image)}"
            alt="${escapeHtml(buildDiscusAlt(item))}"
            decoding="async"
          >
        </div>
        <div class="modal-detail__body">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="craft-card__no">No.${escapeHtml(item.no)}</span>
            <span style="padding:2px 10px;border-radius:999px;background:var(--brand-gold);border:1.5px solid var(--ink-primary);font-size:0.78rem;font-weight:700;">${escapeHtml(item.categoryLabel)}</span>
            ${item.beginner ? '<span style="padding:2px 10px;border-radius:999px;background:var(--bg-water);font-size:0.78rem;font-weight:700;color:var(--brand-green);">初心者おすすめ</span>' : ""}
            ${item.ownerPick ? '<span style="padding:2px 10px;border-radius:999px;background:var(--bg-navy);font-size:0.78rem;font-weight:700;color:var(--brand-gold);">オーナー推し</span>' : ""}
          </div>
          <div>
            <h3 class="craft-card__name" style="font-size: 1.48rem; margin-top: 0;">${escapeHtml(item.name)}</h3>
            <p class="craft-card__en">${escapeHtml(item.enName)}</p>
          </div>
          <p style="font-size: 0.92rem; color: var(--ink-secondary); line-height: 1.85;">
            ${escapeHtml(item.description)}
          </p>

          <div class="modal-specs">
            <div>
              <p class="modal-spec__label">販売価格</p>
              <p class="modal-spec__val">${escapeHtml(item.price)}</p>
            </div>
            <div>
              <p class="modal-spec__label">お届けサイズ目安</p>
              <p class="modal-spec__val">${escapeHtml(item.size)}</p>
            </div>
            <div>
              <p class="modal-spec__label">推奨水温</p>
              <p class="modal-spec__val">${escapeHtml(item.waterTemp)}</p>
            </div>
            <div>
              <p class="modal-spec__label">育成環境</p>
              <p class="modal-spec__val">上部アナカリスろ過 / ベアタンク</p>
            </div>
          </div>

          <div class="modal-anacharis-note">
            特徴メモ：${escapeHtml(item.anacharisNote)}
          </div>

          <div class="modal-cta-stack">
            <a class="wave-btn modal-buy-btn" href="${escapeHtml(targetUrl)}"${buildLinkAttrs(targetUrl)}>
              <i data-lucide="shopping-bag" aria-hidden="true"></i>
              <span>オンラインストアで見る（購入）</span>
              <i data-lucide="arrow-right" class="btn-arrow" aria-hidden="true"></i>
            </a>
            <p class="modal-buy-note">※最新の在庫状況・お届けサイズ・発送予定日はオンラインストアでご確認いただけます。</p>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * 3. YouTube水族館コーナー描画（実動画サムネイル自動取得＋安全フォールバック）
   */
  function renderYouTubeSection(videos, channelUrl, options = {}) {
    const gridEl = document.getElementById("youtube-grid");
    if (!gridEl || !Array.isArray(videos)) return;

    const list = options.limit ? videos.slice(0, options.limit) : videos;

    gridEl.innerHTML = list
      .map((video, idx) => {
        const delay = (idx * 0.08).toFixed(2);
        const primaryThumb = video.videoId
          ? `https://i.ytimg.com/vi/${encodeURIComponent(video.videoId)}/maxresdefault.jpg`
          : safeImageUrl(video.thumbnail);
        const hqThumb = video.videoId
          ? `https://i.ytimg.com/vi/${encodeURIComponent(video.videoId)}/hqdefault.jpg`
          : "";
        const localFallback = safeImageUrl(video.thumbnail);

        return `
          <article class="yt-card" data-reveal style="--reveal-delay: ${delay}s;">
            <div class="yt-thumb" data-yt-card="${escapeHtml(video.id)}" role="button" tabindex="0" aria-label="${escapeHtml(video.title)} を再生・視聴する">
              <img
                src="${primaryThumb}"
                data-yt-hq="${escapeHtml(hqThumb)}"
                data-yt-fallback="${escapeHtml(localFallback)}"
                alt="${escapeHtml(video.title)}"
                loading="lazy"
                decoding="async"
              >
              <div class="yt-play-btn">
                <span class="yt-play-circle">
                  <i data-lucide="play" aria-hidden="true"></i>
                </span>
              </div>
            </div>
            <div class="yt-body">
              <div class="yt-meta-row">
                <p class="yt-meta">${escapeHtml(video.tag)}</p>
                <span class="yt-badge-inline">${escapeHtml(video.duration)}</span>
              </div>
              <h3 class="yt-title">${escapeHtml(video.title)}</h3>
              <p class="yt-summary">${escapeHtml(video.summary)}</p>
            </div>
            <span class="craft-corner" aria-hidden="true">
              <i data-lucide="chevron-right"></i>
            </span>
          </article>
        `;
      })
      .join("");

    // maxresdefault が未生成（404 または 120x90 ダミー画像）の場合は hqdefault → ローカル画像へ自動切替
    gridEl.querySelectorAll(".yt-thumb img").forEach((img) => {
      const switchFallback = () => {
        const stage = img.getAttribute("data-fb-stage") || "0";
        const hq = img.getAttribute("data-yt-hq");
        const local = img.getAttribute("data-yt-fallback");
        if (stage === "0" && hq) {
          img.setAttribute("data-fb-stage", "1");
          img.src = hq;
        } else if (stage !== "2" && local) {
          img.setAttribute("data-fb-stage", "2");
          img.src = local;
        }
      };

      img.addEventListener("error", switchFallback);
      img.addEventListener("load", () => {
        if ((img.getAttribute("data-fb-stage") || "0") === "0" && img.naturalWidth <= 120) {
          switchFallback();
        }
      });
    });

    list.forEach((video) => {
      const thumb = gridEl.querySelector(`[data-yt-card="${video.id}"]`);
      if (!thumb) return;

      const triggerPlay = () => {
        if (video.videoId) {
          thumb.innerHTML = `
            <iframe
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.videoId)}?autoplay=1&rel=0"
              title="${escapeHtml(video.title)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          `;
        } else {
          window.open(channelUrl, "_blank", "noopener,noreferrer");
        }
      };

      thumb.addEventListener("click", triggerPlay);
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerPlay();
        }
      });
    });

    refreshIcons();
  }

  /**
   * 4. よくある質問（FAQ）アコーディオン描画
   */
  function renderFaqSection(faqItems) {
    const listEl = document.getElementById("faq-list");
    if (!listEl || !Array.isArray(faqItems)) return;

    listEl.innerHTML = faqItems
      .map(
        (item, idx) => `
          <details class="faq-item" ${idx === 0 ? "open" : ""}>
            <summary class="faq-question">
              <span class="faq-q-mark" aria-hidden="true">Q</span>
              <span class="faq-q-text">${escapeHtml(item.question)}</span>
              <span class="faq-toggle-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" class="faq-plus-v"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </span>
            </summary>
            <div class="faq-answer">
              <span class="faq-a-mark" aria-hidden="true">A</span>
              <p>${escapeHtml(item.answer)}</p>
            </div>
          </details>
        `
      )
      .join("");
  }

  /**
   * 5. 特商法表記・プライバシーポリシーモーダル
   */
  function buildLegalModalHtml(type, brand) {
    if (type === "tokushoho") {
      return `
        <div class="modal-legal">
          <h3>特定商取引法に基づく表記（準備中）</h3>
          <p><strong>ショップ名：</strong>${escapeHtml(brand.name)}（運営：${escapeHtml(brand.operator)}）</p>
          <p><strong>販売方法：</strong>公式オンラインストアを通じた生体・関連用品の販売を予定しています。</p>
          <p><strong>生体の発送・死着保証について：</strong>正式オープン時に、発送可能エリア・保温梱包・到着時の保証規定・事業者情報を明記いたします。</p>
        </div>
      `;
    }

    return `
      <div class="modal-legal">
        <h3>プライバシーポリシー（準備中）</h3>
        <p>${escapeHtml(brand.name)} は、お問い合わせや今後のオンラインストア運営・関連サービスにおいてお預かりする個人情報を適切に管理し、ご本人の同意なく第三者へ提供いたしません。</p>
        <p>正式公開時には、個人情報の利用目的および取り扱い方針の詳細を掲載いたします。</p>
      </div>
    `;
  }

  /**
   * 6. オンラインストア準備中ページ：選択品種プレビュー描画
   */
  function renderComingSelectedItem(items) {
    const slot = document.getElementById("coming-selected-item");
    if (!slot || !Array.isArray(items)) return;

    const params = new URLSearchParams(window.location.search);
    const itemId = params.get("item");
    if (!itemId) return;

    const found = items.find((d) => d.id === itemId);
    if (!found) return;

    slot.hidden = false;
    slot.innerHTML = `
      <div class="coming-selected-card">
        <img src="${safeImageUrl(found.image)}" alt="${escapeHtml(buildDiscusAlt(found))}" loading="lazy" decoding="async">
        <div class="coming-selected-card__body">
          <span class="coming-selected-card__label">ご検討中の品種（オープン後にお迎えいただけます）</span>
          <p class="coming-selected-card__name">${escapeHtml(found.name)} <small>${escapeHtml(found.enName)}</small></p>
          <p class="coming-selected-card__price">${escapeHtml(found.price)} <span>/ ${escapeHtml(found.size)}</span></p>
        </div>
      </div>
    `;
  }

  return {
    renderDiscusRibbon,
    renderHomePickup,
    renderDiscusCatalog,
    buildDiscusModalHtml,
    renderYouTubeSection,
    renderFaqSection,
    buildLegalModalHtml,
    renderComingSelectedItem,
    refreshIcons
  };
})();
