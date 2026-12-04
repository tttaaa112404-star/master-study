/**
 * ARCHI JOURNAL — Interactive Script
 * Tabs, Category Filtering, Virtual Pages (Modal), Live Search,
 * Newsletter Form, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
    // ============================
    // 1. Tab Switching (新着 / 人気)
    // ============================
    const tabButtons = document.querySelectorAll('.tabs__btn');
    const tabIndicator = document.querySelector('.tabs__indicator');
    const tabLatest = document.getElementById('tab-latest');
    const tabPopular = document.getElementById('tab-popular');

    const updateIndicator = (activeBtn) => {
        if (!tabIndicator || !activeBtn) return;
        tabIndicator.style.width = `${activeBtn.offsetWidth}px`;
        tabIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    };

    const switchTab = (target) => {
        tabButtons.forEach((btn) => {
            const isTarget = btn.getAttribute('data-tab') === target;
            btn.classList.toggle('tabs__btn--active', isTarget);
            btn.setAttribute('aria-selected', String(isTarget));
            if (isTarget) updateIndicator(btn);
        });

        if (tabLatest && tabPopular) {
            tabLatest.style.display = target === 'latest' ? '' : 'none';
            tabPopular.style.display = target === 'popular' ? '' : 'none';
        }
    };

    updateIndicator(document.querySelector('.tabs__btn--active'));

    window.addEventListener('resize', () => {
        updateIndicator(document.querySelector('.tabs__btn--active'));
    });

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            switchTab(btn.getAttribute('data-tab'));
        });
    });

    // ============================
    // 2. Category Filtering & Navigation
    //    (Architecture / Interior / Urban / Object / Essay)
    // ============================
    const categoryPills = document.querySelectorAll('.category-pill');
    const headerNavLinks = document.querySelectorAll('.header__nav-link[data-category]');
    const allCategoryLinks = document.querySelectorAll('[data-category]');
    const categorySections = document.querySelectorAll('#tab-latest .category-section');
    const latestCards = document.querySelectorAll('#tab-latest .article-card');

    const applyCategoryFilter = (category) => {
        switchTab('latest');

        categoryPills.forEach((pill) => {
            pill.classList.toggle('category-pill--active', pill.getAttribute('data-filter') === category);
        });

        headerNavLinks.forEach((link) => {
            link.classList.toggle('header__nav-link--active', link.getAttribute('data-category') === category);
        });

        if (category === 'all') {
            categorySections.forEach((sec) => {
                sec.style.display = '';
            });
            latestCards.forEach((card) => {
                card.style.display = '';
            });
            return;
        }

        categorySections.forEach((sec) => {
            const cats = (sec.getAttribute('data-section-cats') || '').split(' ');
            const hasMatch = cats.includes(category);
            sec.style.display = hasMatch ? '' : 'none';
        });

        latestCards.forEach((card) => {
            const cardCat = card.getAttribute('data-cat');
            card.style.display = cardCat === category ? '' : 'none';
        });
    };

    categoryPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            applyCategoryFilter(pill.getAttribute('data-filter'));
        });
    });

    allCategoryLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-category');
            applyCategoryFilter(cat);
            const articlesSection = document.getElementById('articles');
            if (articlesSection) {
                articlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    const logoHome = document.getElementById('js-logo-home');
    if (logoHome) {
        logoHome.addEventListener('click', (e) => {
            e.preventDefault();
            applyCategoryFilter('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================
    // 3. Mobile Hamburger Menu
    // ============================
    const hamburger = document.getElementById('js-hamburger');
    const nav = document.getElementById('js-nav');

    const closeMenu = () => {
        if (!hamburger || !nav) return;
        hamburger.classList.remove('header__hamburger--open');
        nav.classList.remove('header__nav--open');
        document.body.classList.remove('no-scroll');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'メニューを開く');
    };

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('header__hamburger--open');
            nav.classList.toggle('header__nav--open');
            hamburger.setAttribute('aria-expanded', String(isOpen));
            hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
            document.body.classList.toggle('no-scroll', isOpen);
        });

        nav.querySelectorAll('.header__nav-link').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    // ============================
    // 4. Virtual Page & Article Modal
    //    (編集部について / 寄稿・取材依頼 / プライバシーポリシー / お問い合わせ / 記事)
    // ============================
    const modal = document.getElementById('js-page-modal');
    const modalBackdrop = document.getElementById('js-modal-backdrop');
    const modalClose = document.getElementById('js-modal-close');
    const modalKicker = document.getElementById('js-modal-kicker');
    const modalTitle = document.getElementById('js-modal-title');
    const modalMeta = document.getElementById('js-modal-meta');
    const modalContent = document.getElementById('js-modal-content');

    const VIRTUAL_PAGES = {
        about: {
            kicker: 'ABOUT US',
            title: '編集部について — ARCHI JOURNAL',
            meta: 'MONTHLY PV 1,000,000+ / FOUNDED 2019 / TOKYO・ZURICH・COPENHAGEN',
            html: `
                <p><strong>ARCHI JOURNAL</strong>は、現代建築・空間デザイン・都市テクノロジー・プロダクトクラフトの交差点を探求する、月間100万PV規模の独立系デジタルメディアです。</p>
                <p>単なる作品紹介にとどまらず、生成AIによる設計変革、脱炭素木造建築、歩く都市のデータ設計など、社会インフラとカルチャーをアップデートする一次取材記事を毎日配信しています。</p>
                <div class="modal-info-grid">
                    <div class="modal-info-card">
                        <strong>編集長 / EDITOR-IN-CHIEF</strong>
                        佐伯 悠真（建築ジャーナリスト・一級建築士）
                    </div>
                    <div class="modal-info-card">
                        <strong>都市・テック担当デスク</strong>
                        藤井 健介（シビックテック・スマートシティ専門）
                    </div>
                    <div class="modal-info-card">
                        <strong>発行元</strong>
                        株式会社ARCHI JOURNAL Media（東京都港区南青山）
                    </div>
                    <div class="modal-info-card">
                        <strong>月間読者規模</strong>
                        1,040,000 PV / ユニーク読者 42万人（2026年11月時点）
                    </div>
                </div>
            `,
        },
        contribute: {
            kicker: 'CONTRIBUTE & PRESS',
            title: '寄稿・取材依頼のご案内',
            meta: 'PRESS RELEASES / PROJECT SUBMISSIONS / EDITORIAL PITCHES',
            html: `
                <p>ARCHI JOURNAL編集部では、新作建築プロジェクトの竣工情報、空間デザイン・プロダクトのプレスリリース、専門家によるエッセイ・論考の寄稿を随時受け付けています。</p>
                <ul>
                    <li>建築・インテリア作品の掲載相談（竣工写真・図面・設計概要をご用意ください）</li>
                    <li>都市開発・建築テック・スタートアップの取材依頼</li>
                    <li>建築家・研究者・デザイナーによる寄稿企画のご提案</li>
                </ul>
                <form class="modal-form" id="js-virtual-form">
                    <div>
                        <label class="modal-form__label" for="contrib-name">お名前 / 所属</label>
                        <input class="modal-form__input" id="contrib-name" type="text" placeholder="例：山田 太郎（〇〇建築設計事務所）" required>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contrib-email">メールアドレス</label>
                        <input class="modal-form__input" id="contrib-email" type="email" placeholder="name@studio.example.com" required>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contrib-type">ご依頼種別</label>
                        <select class="modal-form__select" id="contrib-type">
                            <option>作品掲載・竣工取材のご依頼</option>
                            <option>エッセイ・論考の寄稿提案</option>
                            <option>展覧会・イベントのプレスリリース</option>
                        </select>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contrib-body">企画概要・詳細</label>
                        <textarea class="modal-form__textarea" id="contrib-body" placeholder="プロジェクトの概要や公開予定時期をご記入ください。" required></textarea>
                    </div>
                    <button class="modal-form__submit" type="submit">編集デスクへ送信する</button>
                    <div id="js-virtual-form-result"></div>
                </form>
            `,
        },
        privacy: {
            kicker: 'LEGAL / PRIVACY POLICY',
            title: 'プライバシーポリシー',
            meta: 'LAST UPDATED: NOVEMBER 1, 2026',
            html: `
                <p>株式会社ARCHI JOURNAL Media（以下「当社」）は、本メディアをご利用いただく読者の個人情報を適切に保護するため、以下のとおりプライバシーポリシーを定めます。</p>
                <h3>1. 取得する情報</h3>
                <p>ニュースレター登録、お問い合わせ、寄稿・取材依頼フォームの送信時にご入力いただく氏名、メールアドレス、所属情報およびアクセス解析に伴うCookie情報を取得します。</p>
                <h3>2. 利用目的</h3>
                <ul>
                    <li>週刊ニュースレターおよび編集部からのお知らせの配信</li>
                    <li>取材依頼・お問い合わせへの回答および連絡業務</li>
                    <li>記事コンテンツおよびUI/UX品質改善のための統計的分析</li>
                </ul>
                <h3>3. 第三者提供および安全管理</h3>
                <p>法令に基づく場合を除き、ご本人の同意なく個人情報を第三者へ提供することはありません。また、不正アクセス・漏えい防止のため適切な技術的安全管理措置を講じます。</p>
                <h3>4. お問い合わせ窓口</h3>
                <p>個人情報の開示・訂正・削除に関するご請求は、フッターの「お問い合わせ」窓口よりご連絡ください。</p>
            `,
        },
        contact: {
            kicker: 'CONTACT',
            title: 'お問い合わせ',
            meta: 'EDITORIAL / ADVERTISING / SYNDICATION / SUPPORT',
            html: `
                <p>記事内容に関するご質問、タイアップ広告・イベント共催のご相談、転載・著作権に関するお問い合わせは下記フォームよりご連絡ください。通常2営業日以内に担当より返信いたします。</p>
                <form class="modal-form" id="js-virtual-form">
                    <div>
                        <label class="modal-form__label" for="contact-category">お問い合わせ種別</label>
                        <select class="modal-form__select" id="contact-category">
                            <option>記事内容・誤記のご連絡</option>
                            <option>広告・タイアップ企画のご相談</option>
                            <option>記事・写真の転載許諾について</option>
                            <option>その他のお問い合わせ</option>
                        </select>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contact-name">お名前</label>
                        <input class="modal-form__input" id="contact-name" type="text" placeholder="お名前をご入力ください" required>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contact-email">メールアドレス</label>
                        <input class="modal-form__input" id="contact-email" type="email" placeholder="name@example.com" required>
                    </div>
                    <div>
                        <label class="modal-form__label" for="contact-msg">お問い合わせ内容</label>
                        <textarea class="modal-form__textarea" id="contact-msg" placeholder="詳細をご記入ください。" required></textarea>
                    </div>
                    <button class="modal-form__submit" type="submit">送信する</button>
                    <div id="js-virtual-form-result"></div>
                </form>
            `,
        },
        'category-architecture': {
            kicker: 'CATEGORY ARCHIVE / 01',
            title: 'Architecture & Interior アーカイブ',
            meta: '342 ARTICLES PUBLISHED / UPDATED DAILY',
            html: `
                <p>国内外の最新建築プロジェクト、CLT木造構造、生成AI×BIMによる設計ワークフロー、そして静謐なインテリア空間までを網羅するコアセクションです。</p>
                <p>画面上部のカテゴリフィルター「Architecture」「Interior」から、掲載中の最新記事を一覧で絞り込み閲覧できます。</p>
            `,
        },
        'category-urban': {
            kicker: 'CATEGORY ARCHIVE / 02',
            title: 'Urban & Civic Tech アーカイブ',
            meta: '218 ARTICLES PUBLISHED / SMART CITY & REGENERATION',
            html: `
                <p>15分圏内都市、工業建築のコンバージョン、湾岸再開発、脱炭素モジュラー住宅など、都市とテクノロジーの未来を読み解く特集アーカイブです。</p>
                <p>カテゴリフィルター「Urban」を選択すると、都市・シビックテック関連の記事のみを一覧表示できます。</p>
            `,
        },
        'category-object': {
            kicker: 'CATEGORY ARCHIVE / 03',
            title: 'Object & Essay アーカイブ',
            meta: '194 ARTICLES PUBLISHED / PRODUCT DESIGN & CRITICISM',
            html: `
                <p>空間の佇まいを決定づける名作チェア、陰影を設計する建築照明、そしてデジタル時代の身体性を問う気鋭のエッセイを収録しています。</p>
                <p>カテゴリフィルター「Object」「Essay」から各ジャンルへ直接アクセスできます。</p>
            `,
        },
    };

    const openModal = ({ kicker, title, meta, html }) => {
        if (!modal) return;
        modalKicker.textContent = kicker || 'ARCHI JOURNAL';
        modalTitle.textContent = title || '';
        modalMeta.textContent = meta || '';
        modalContent.innerHTML = html || '';

        const virtualForm = modalContent.querySelector('#js-virtual-form');
        if (virtualForm) {
            virtualForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const result = modalContent.querySelector('#js-virtual-form-result');
                if (result) {
                    result.innerHTML =
                        '<div class="modal-form__done">送信を受け付けました（デモ環境）。担当デスクより折り返しご連絡いたします。</div>';
                }
                virtualForm.reset();
            });
        }

        modal.classList.add('page-modal--open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
    };

    const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('page-modal--open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    };

    document.querySelectorAll('[data-page-modal]').forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const key = trigger.getAttribute('data-page-modal');
            if (VIRTUAL_PAGES[key]) {
                openModal(VIRTUAL_PAGES[key]);
            }
        });
    });

    // 記事クリック時の架空記事リーダー表示
    document.querySelectorAll('[data-article-modal]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const titleEl = link.querySelector('h1, h2, h3');
            const tagEl = link.querySelector('.featured__tag, .featured__sub-tag, .article-card__tag, .ranking-sidebar__tag');
            const excerptEl = link.querySelector('p');
            const authorEl = link.querySelector('.featured__hero-author, .featured__sub-author, .article-card__author');
            const timeEl = link.querySelector('time');

            const title = titleEl ? titleEl.textContent.trim() : '特集記事';
            const kicker = tagEl ? tagEl.textContent.trim() : 'ARTICLE';
            const excerpt = excerptEl
                ? excerptEl.textContent.trim()
                : 'ARCHI JOURNAL編集部が現地取材とデータ分析をもとに最新トレンドを掘り下げる特集記事です。';
            const metaParts = [];
            if (authorEl) metaParts.push(authorEl.textContent.trim());
            if (timeEl) metaParts.push(timeEl.textContent.trim());
            metaParts.push('ARCHI JOURNAL FEATURE');

            openModal({
                kicker,
                title,
                meta: metaParts.join(' / '),
                html: `
                    <p><strong>${excerpt}</strong></p>
                    <p>本記事では、設計プロセスにおけるデジタルツールの導入背景から、素材選定・環境性能シミュレーション・利用者体験の検証結果までを多角的にレポートしています。</p>
                    <p>従来の建築メディアの枠を超え、エンジニアリングと美学が交差する現場の一次情報を図面・インタビューとともに収録しました。（※これは架空記事のプレビュー表示です）</p>
                `,
            });
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    // ============================
    // 5. Search Overlay & Live Filtering
    // ============================
    const searchToggle = document.getElementById('js-search-toggle');
    const searchOverlay = document.getElementById('js-search-overlay');
    const searchClose = document.getElementById('js-search-close');
    const searchInput = document.getElementById('js-search-input');
    const searchResults = document.getElementById('js-search-results');

    const searchableArticles = Array.from(document.querySelectorAll('#featured article, #tab-latest .article-card')).map(
        (el) => {
            const title = (el.querySelector('h1, h2, h3')?.textContent || '').trim();
            const tag = (el.querySelector('.featured__tag, .featured__sub-tag, .article-card__tag')?.textContent || '').trim();
            const excerpt = (el.querySelector('p')?.textContent || '').trim();
            const link = el.querySelector('a');
            return { title, tag, excerpt, link };
        }
    );

    const closeSearch = () => {
        if (!searchOverlay) return;
        searchOverlay.classList.remove('header__search-overlay--open');
        searchOverlay.setAttribute('aria-hidden', 'true');
        if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    };

    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', () => {
            const isOpen = searchOverlay.classList.toggle('header__search-overlay--open');
            searchOverlay.setAttribute('aria-hidden', String(!isOpen));
            searchToggle.setAttribute('aria-expanded', String(isOpen));
            if (isOpen && searchInput) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });
    }

    if (searchClose) searchClose.addEventListener('click', closeSearch);

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();
            if (!q) {
                searchResults.innerHTML = '';
                return;
            }

            const hits = searchableArticles.filter(
                (item) =>
                    item.title.toLowerCase().includes(q) ||
                    item.tag.toLowerCase().includes(q) ||
                    item.excerpt.toLowerCase().includes(q)
            );

            if (hits.length === 0) {
                searchResults.innerHTML = `<p class="search-result-empty">「${searchInput.value.trim()}」に一致する記事は見つかりませんでした。</p>`;
                return;
            }

            const listHtml = hits
                .slice(0, 6)
                .map(
                    (item, idx) => `
                    <a href="#" class="search-result-item" data-search-idx="${idx}">
                        <span class="search-result-item__tag">${item.tag}</span>
                        <span class="search-result-item__title">${item.title}</span>
                    </a>
                `
                )
                .join('');

            searchResults.innerHTML = `<div class="search-result-list">${listHtml}</div>`;

            searchResults.querySelectorAll('.search-result-item').forEach((el) => {
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    const idx = Number(el.getAttribute('data-search-idx'));
                    const hit = hits[idx];
                    closeSearch();
                    if (hit && hit.link) hit.link.click();
                });
            });
        });
    }

    // ============================
    // 6. Newsletter Form
    // ============================
    const newsletterForm = document.getElementById('js-newsletter-form');
    const newsletterEmail = document.getElementById('js-newsletter-email');
    const newsletterStatus = document.getElementById('js-newsletter-status');

    if (newsletterForm && newsletterEmail && newsletterStatus) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterEmail.value.trim();
            if (!email) return;
            newsletterStatus.textContent = `${email} を週刊ニュースレターに登録しました。`;
            newsletterEmail.value = '';
        });
    }

    // ============================
    // 7. Global Escape Handler
    // ============================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearch();
            closeModal();
            closeMenu();
        }
    });
});
