/**
 * ==========================================================================
 * Plant Safe Discus — コンポーネント描画モジュール
 * すみだ水族館（写真リボン）× よなよなの里（2px枠・イエロータグ・右下>角カード）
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
   * 0. すみだ水族館風「わたしたちの想い」下部の水平ディスカス写真リボン
   * 12品種を2セット並べてシームレスに緩やかスクロール（クリックで詳細モーダル）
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

  /**
   * 1. ディスカス図鑑（よなよなの里風 2px黒枠＋右上イエロータグ＋右下四分円>）
   */
  function renderDiscusCatalog(items, options) {
    const { showFeatured, onSelect, observeElements } = options;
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
      listItems = items.filter((d) => d.id !== pickup.id);

      featuredEl.innerHTML = `
        <article class="featured-craft" tabindex="0" role="button" data-discus-id="${escapeHtml(pickup.id)}" data-reveal>
          <div class="craft-card__media">
            <img
              src="${safeImageUrl(pickup.image)}"
              alt="${escapeHtml(pickup.name)}（${escapeHtml(pickup.enName)}）"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="featured-craft__body">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="craft-card__no">No.${escapeHtml(pickup.no)}</span>
              <span style="padding:3px 11px;border-radius:999px;background:var(--brand-gold);border:1.5px solid var(--ink-primary);font-size:0.78rem;font-weight:700;">PICK UP / 初心者おすすめ</span>
            </div>
            <div>
              <h3 class="craft-card__name" style="font-size: 1.48rem;">${escapeHtml(pickup.name)}</h3>
              <p class="craft-card__en">${escapeHtml(pickup.enName)} / ${escapeHtml(pickup.categoryLabel)}</p>
            </div>
            <p class="craft-card__catch" style="font-size: 0.93rem;">${escapeHtml(pickup.description)}</p>
            <p class="hand-note" style="color: var(--brand-green);">「${escapeHtml(pickup.anacharisNote)}」</p>
            <p class="craft-card__price" style="font-size: 1.2rem;">
              ${escapeHtml(pickup.price)} <small style="font-size:0.82rem;font-weight:500;color:var(--ink-muted);">/ ${escapeHtml(pickup.size)}</small>
            </p>
          </div>
          <span class="craft-corner" aria-hidden="true">
            <i data-lucide="chevron-right"></i>
          </span>
        </article>
      `;
    } else {
      featuredEl.innerHTML = "";
    }

    gridEl.innerHTML = listItems
      .map((item, idx) => {
        const delay = (idx * 0.06).toFixed(2);
        // 右上オレンジバッジは「初心者おすすめ」の個体だけに表示（本文カテゴリー表記との重複を解消）
        const beginnerBadgeHtml = item.beginner
          ? '<span class="craft-card__pill">初心者おすすめ</span>'
          : "";
        return `
          <article
            class="craft-card"
            tabindex="0"
            role="button"
            data-discus-id="${escapeHtml(item.id)}"
            data-reveal
            style="--reveal-delay: ${delay}s;"
          >
            ${beginnerBadgeHtml}
            <div class="craft-card__media">
              <img
                src="${safeImageUrl(item.image)}"
                alt="${escapeHtml(item.name)}（${escapeHtml(item.enName)}）"
                loading="lazy"
                decoding="async"
              >
            </div>
            <div class="craft-card__body">
              <span class="craft-card__no">No.${escapeHtml(item.no)} / ${escapeHtml(item.categoryLabel)}</span>
              <h3 class="craft-card__name">${escapeHtml(item.name)}</h3>
              <p class="craft-card__en">${escapeHtml(item.enName)}</p>
              <p class="craft-card__catch">${escapeHtml(item.catch)}</p>
              <p class="craft-card__price">${escapeHtml(item.price)}</p>
            </div>
            <span class="craft-corner" aria-hidden="true">
              <i data-lucide="chevron-right"></i>
            </span>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll("[data-discus-id]").forEach((card) => {
      const openHandler = () => {
        const id = card.getAttribute("data-discus-id");
        const found = items.find((d) => d.id === id);
        if (found) onSelect(found);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });

    refreshIcons();
    if (typeof observeElements === "function") {
      observeElements(document.querySelectorAll("#discus [data-reveal]"));
    }
  }

  /**
   * 2. ディスカス詳細モーダルHTML
   */
  function buildDiscusModalHtml(item, shopifyBaseUrl) {
    const base = shopifyBaseUrl.replace(/\/+$/, "");
    const targetUrl = item.shopifyPath ? `${base}/${item.shopifyPath}` : shopifyBaseUrl;

    return `
      <div class="modal-detail">
        <div class="modal-detail__media">
          <img
            src="${safeImageUrl(item.image)}"
            alt="${escapeHtml(item.name)}"
            decoding="async"
          >
        </div>
        <div class="modal-detail__body">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="craft-card__no">No.${escapeHtml(item.no)}</span>
            <span style="padding:2px 10px;border-radius:999px;background:var(--brand-gold);border:1.5px solid var(--ink-primary);font-size:0.78rem;font-weight:700;">${escapeHtml(item.categoryLabel)}</span>
            ${item.beginner ? '<span style="padding:2px 10px;border-radius:999px;background:var(--bg-water);font-size:0.78rem;font-weight:700;color:var(--brand-green);">初心者おすすめ</span>' : ""}
          </div>
          <div>
            <h3 class="craft-card__name" style="font-size: 1.5rem; margin-top: 0;">${escapeHtml(item.name)}</h3>
            <p class="craft-card__en">${escapeHtml(item.enName)}</p>
          </div>
          <p style="font-size: 0.92rem; color: var(--ink-secondary); line-height: 1.85;">
            ${escapeHtml(item.description)}
          </p>

          <div class="modal-specs">
            <div>
              <p class="modal-spec__label">参考価格</p>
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
              <p class="modal-spec__val">植物濾過システムで育成</p>
            </div>
          </div>

          <div class="modal-anacharis-note">
            特徴メモ：${escapeHtml(item.anacharisNote)}
          </div>

          <div style="margin-top: 6px; display: flex; flex-direction: column; gap: 8px;">
            <a class="wave-btn" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">
              <i data-lucide="shopping-bag" aria-hidden="true"></i>
              <span>オンラインストアでこの品種を見る</span>
              <i data-lucide="arrow-right" class="btn-arrow" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * 3. YouTube水族館コーナー描画
   */
  function renderYouTubeSection(videos, channelUrl) {
    const gridEl = document.getElementById("youtube-grid");
    if (!gridEl) return;

    gridEl.innerHTML = videos
      .map((video, idx) => {
        const delay = (idx * 0.08).toFixed(2);
        return `
          <article class="yt-card" data-reveal style="--reveal-delay: ${delay}s;">
            <div class="yt-thumb" data-yt-card="${escapeHtml(video.id)}" role="button" tabindex="0" aria-label="${escapeHtml(video.title)} を再生・視聴する">
              <img
                src="${safeImageUrl(video.thumbnail)}"
                alt="${escapeHtml(video.title)}"
                loading="lazy"
                decoding="async"
              >
              <div class="yt-play-btn">
                <span class="yt-play-circle">
                  <i data-lucide="play" aria-hidden="true"></i>
                </span>
              </div>
              <span class="yt-duration">${escapeHtml(video.duration)}</span>
            </div>
            <div class="yt-body">
              <p class="yt-meta">${escapeHtml(video.tag)}</p>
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

    videos.forEach((video) => {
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
   * 4. コミュニティ・読み物セクション描画
   */
  function renderCommunitySection(posts, snapshots) {
    const journalEl = document.getElementById("journal-list");
    const galleryEl = document.getElementById("community-gallery");

    if (journalEl) {
      journalEl.innerHTML = posts
        .map(
          (post) => `
            <article class="journal-card journal-card--upcoming" aria-disabled="true">
              <div class="journal-card__meta">
                <span class="journal-card__cat">${escapeHtml(post.category)}</span>
                <span class="journal-card__date">${escapeHtml(post.date)}</span>
              </div>
              <h4 class="journal-card__title">${escapeHtml(post.title)}</h4>
              <p class="journal-card__excerpt">${escapeHtml(post.excerpt)}</p>
            </article>
          `
        )
        .join("");
    }

    if (galleryEl) {
      galleryEl.innerHTML = snapshots
        .map(
          (snap) => `
            <figure class="polaroid-card">
              <div class="polaroid-photo">
                <img
                  src="${safeImageUrl(snap.image)}"
                  alt="${escapeHtml(snap.tag)}の投稿サンプル"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <figcaption class="polaroid-caption">
                「${escapeHtml(snap.handwritten)}」
              </figcaption>
              <div class="polaroid-author">
                <span>${escapeHtml(snap.author)}</span>
                <span>#${escapeHtml(snap.tag)}</span>
              </div>
            </figure>
          `
        )
        .join("");
    }

    refreshIcons();
  }

  /**
   * 5. よくある質問（FAQ）アコーディオン描画
   * ※config.js の faqList から自動生成（後から文言・項目の追加差し替えが容易）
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
   * 6. 特商法表記・プライバシーポリシーモーダル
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
        <p>${escapeHtml(brand.name)} は、お問い合わせや今後のコミュニティ機能・ストア運営においてお預かりする個人情報を適切に管理し、ご本人の同意なく第三者へ提供いたしません。</p>
        <p>正式公開時には、利用目的および Cloudflare / Shopify 利用に伴うデータ取り扱い方針を掲載いたします。</p>
      </div>
    `;
  }

  return {
    renderDiscusRibbon,
    renderDiscusCatalog,
    buildDiscusModalHtml,
    renderYouTubeSection,
    renderCommunitySection,
    renderFaqSection,
    buildLegalModalHtml,
    refreshIcons
  };
})();
