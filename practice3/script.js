/* ============================================
   CRAFT BEER BOX — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initPlanSelect();
    initFaqAccordion();
    initCounterAnimation();
    initProgressBar();
    initSmoothScrollClose();
    initInfoModal();
});

/* ---------- Mobile Hamburger Menu ---------- */
function initMobileMenu() {
    const menuBtn = document.querySelector('.header__menu-btn');
    const nav = document.querySelector('.header__nav');

    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        menuBtn.classList.toggle('is-active');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when clicking a nav link
    nav.querySelectorAll('.header__nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('is-open');
            menuBtn.classList.remove('is-active');
            menuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (
            nav.classList.contains('is-open') &&
            !nav.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            nav.classList.remove('is-open');
            menuBtn.classList.remove('is-active');
            menuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

/* ---------- Plan Card Select Interaction (Single Select & Toggle) ---------- */
function initPlanSelect() {
    const planCards = document.querySelectorAll('.plan-card');
    const statusBox = document.getElementById('plan-status');
    const statusText = statusBox?.querySelector('.plans__status-text');
    const clearBtn = document.getElementById('plan-clear-btn');

    if (planCards.length === 0) return;

    const DEFAULT_BTN_TEXT = 'このプランを選ぶ';
    const SELECTED_BTN_TEXT = '✓ 選択中（解除）';

    const updateStatus = (selectedCard) => {
        if (!statusBox || !statusText || !clearBtn) return;

        if (selectedCard) {
            const name = selectedCard.dataset.planName || '';
            const summary = (selectedCard.dataset.planSummary || '').replace('（税込）', '');
            statusText.textContent = `選択中：${name}（${summary}）`;
            statusBox.classList.add('is-selected');
            clearBtn.hidden = false;
        } else {
            statusText.textContent = 'お好みのプランを1つ選んでください。';
            statusBox.classList.remove('is-selected');
            clearBtn.hidden = true;
        }
    };

    const clearAllSelections = () => {
        planCards.forEach((card) => {
            card.classList.remove('is-selected');
            const btn = card.querySelector('.plan-card__cta');
            if (btn) {
                btn.textContent = DEFAULT_BTN_TEXT;
                btn.setAttribute('aria-pressed', 'false');
            }
        });
        updateStatus(null);
    };

    planCards.forEach((card) => {
        const ctaBtn = card.querySelector('.plan-card__cta');
        if (!ctaBtn) return;

        ctaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const wasSelected = card.classList.contains('is-selected');

            clearAllSelections();

            if (!wasSelected) {
                card.classList.add('is-selected');
                ctaBtn.textContent = SELECTED_BTN_TEXT;
                ctaBtn.setAttribute('aria-pressed', 'true');
                updateStatus(card);
            }
        });
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllSelections);
    }
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach((item) => {
        const summary = item.querySelector('.faq__question');
        if (!summary) return;

        summary.addEventListener('click', (e) => {
            e.preventDefault();

            // Close other open items
            faqItems.forEach((otherItem) => {
                if (otherItem !== item && otherItem.hasAttribute('open')) {
                    otherItem.removeAttribute('open');
                }
            });

            // Toggle current item
            if (item.hasAttribute('open')) {
                item.removeAttribute('open');
            } else {
                item.setAttribute('open', '');
            }
        });
    });
}

/* ---------- Counter Animation on Scroll ---------- */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.trust__number[data-target]');

    if (counters.length === 0) return;

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 2000;
        const startTime = performance.now();

        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const current = Math.floor(easedProgress * target);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    counters.forEach((counter) => observer.observe(counter));
}

/* ---------- Progress Bar Animation ---------- */
function initProgressBar() {
    const progressFill = document.querySelector('.trust__progress-fill');

    if (!progressFill) return;

    const targetWidth = progressFill.getAttribute('data-width');
    progressFill.style.setProperty('--progress-width', targetWidth + '%');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    progressFill.classList.add('is-animated');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    observer.observe(progressFill);
}

/* ---------- Close Mobile Menu on Smooth Scroll ---------- */
function initSmoothScrollClose() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();

            const headerHeight = document.querySelector('.header')?.offsetHeight || 72;

            window.scrollTo({
                top: targetEl.offsetTop - headerHeight,
                behavior: 'smooth',
            });
        });
    });
}

/* ---------- Info Modal (Mock Footer Pages) ---------- */
function initInfoModal() {
    const modal = document.getElementById('info-modal');
    const modalLabel = document.getElementById('info-modal-label');
    const modalTitle = document.getElementById('info-modal-title');
    const modalBody = document.getElementById('info-modal-body');
    const triggers = document.querySelectorAll('[data-modal]');

    if (!modal || !modalLabel || !modalTitle || !modalBody || triggers.length === 0) return;

    const MOCK_PAGES = {
        company: {
            label: 'COMPANY',
            title: '会社概要',
            html: `
                <span class="info-modal__badge">模擬ページ</span>
                <p class="info-modal__lead">各地の個性豊かなクラフトビールを、<br class="br-sp">もっと身近に楽しめる定期便を運営しています。</p>
                <table class="info-modal__table">
                    <tr><th>会社名</th><td>株式会社クラフトビアボックス（架空）</td></tr>
                    <tr><th>設立</th><td>2022年4月</td></tr>
                    <tr><th>代表取締役</th><td>星野 健太</td></tr>
                    <tr><th>所在地</th><td>〒100-0000<br>蒼空県星見市ホップ町1-2-3 ビアビル4F</td></tr>
                    <tr><th>事業内容</th><td>クラフトビールの選定および定期配送サービスの運営</td></tr>
                    <tr><th>酒類販売免許</th><td>星見酒第0000号（架空の通信販売酒類小売業免許）</td></tr>
                </table>
            `,
        },
        careers: {
            label: 'CAREERS',
            title: '採用情報',
            html: `
                <span class="info-modal__badge">模擬ページ</span>
                <p class="info-modal__lead">クラフトビールの魅力を全国へ届ける仲間を募集し、<br class="br-sp">柔軟な働き方にも対応しています。</p>
                <div class="info-modal__card">
                    <p class="info-modal__card-meta">正社員 / 星見本社・リモート可</p>
                    <h3 class="info-modal__card-title">ビールテイスター</h3>
                    <p>各地の醸造所開拓や毎月のビール選定、<br class="br-sp">テイスティングノートの執筆まで担当します。</p>
                </div>
                <div class="info-modal__card">
                    <p class="info-modal__card-meta">正社員 / フルリモート</p>
                    <h3 class="info-modal__card-title">フロントエンドエンジニア</h3>
                    <p>定期便マイページや味覚診断UIの設計・開発を通じ、<br class="br-sp">使い心地の改善に取り組みます。</p>
                </div>
                <div class="info-modal__card">
                    <p class="info-modal__card-meta">正社員 / 星見本社・ハイブリッド</p>
                    <h3 class="info-modal__card-title">カスタマーサクセス</h3>
                    <p>会員様からのお問い合わせ対応や、<br class="br-sp">毎月の配送体験をより良くする改善を推進します。</p>
                </div>
                <div class="info-modal__actions">
                    <button type="button" class="info-modal__submit" id="mock-apply-btn">カジュアル面談を申し込む（模擬）</button>
                    <div class="info-modal__feedback" id="mock-apply-feedback" hidden></div>
                </div>
            `,
        },
        contact: {
            label: 'CONTACT',
            title: 'お問い合わせ',
            html: `
                <span class="info-modal__badge">模擬フォーム</span>
                <p class="info-modal__lead">配送やプランに関するご質問などは、<br class="br-sp">以下のフォームよりお気軽にお問い合わせください。</p>
                <form class="info-modal__form" id="mock-contact-form">
                    <div class="info-modal__field">
                        <label for="contact-name">お名前</label>
                        <input type="text" id="contact-name" required placeholder="例：星野 花子">
                    </div>
                    <div class="info-modal__field">
                        <label for="contact-email">メールアドレス</label>
                        <input type="email" id="contact-email" required placeholder="例：sample@example.com">
                    </div>
                    <div class="info-modal__field">
                        <label for="contact-message">お問い合わせ内容</label>
                        <textarea id="contact-message" rows="4" required placeholder="ご質問内容をご入力ください"></textarea>
                    </div>
                    <button type="submit" class="info-modal__submit">送信する（模擬）</button>
                    <div class="info-modal__feedback" id="mock-contact-feedback" hidden></div>
                </form>
            `,
        },
        blog: {
            label: 'BLOG',
            title: 'ブログ',
            html: `
                <span class="info-modal__badge">模擬記事一覧</span>
                <p class="info-modal__lead">ビアスタイルの解説や醸造所訪問記など、<br class="br-sp">ビールがもっと楽しくなる記事をお届けします。</p>
                <article class="info-modal__card">
                    <p class="info-modal__card-meta">2026.04.05 / FEATURE</p>
                    <h3 class="info-modal__card-title">Hazy IPAが愛される理由</h3>
                    <p>柑橘やトロピカルな香りが広がる、<br class="br-sp">まろやかな人気スタイルの魅力を解説します。</p>
                </article>
                <article class="info-modal__card">
                    <p class="info-modal__card-meta">2026.03.22 / PAIRING</p>
                    <h3 class="info-modal__card-title">ビールとチーズのペアリング</h3>
                    <p>ヴァイツェンやアンバーエールなど、<br class="br-sp">スタイル別に合う定番チーズをご紹介します。</p>
                </article>
                <article class="info-modal__card">
                    <p class="info-modal__card-meta">2026.03.10 / GUIDE</p>
                    <h3 class="info-modal__card-title">ビアグラスの選び方入門</h3>
                    <p>パイントやチューリップ型など、<br class="br-sp">香りの広がりが変わるグラス選びを解説します。</p>
                </article>
            `,
        },
        terms: {
            label: 'LEGAL',
            title: '利用規約',
            html: `
                <span class="info-modal__badge">模擬規約</span>
                <p class="info-modal__lead">当定期便サービスを安心してご利用いただく、<br class="br-sp">基本的なルールをまとめています。</p>
                <div class="info-modal__section">
                    <h3>第1条（適用）</h3>
                    <p>本規約は、当クラフトビアボックスが提供する<br class="br-sp">定期便サービスの利用条件を定めます。</p>
                </div>
                <div class="info-modal__section">
                    <h3>第2条（年齢確認）</h3>
                    <p>本サービスは酒類を取り扱うため、<br class="br-sp">20歳未満の方のお申し込みはできません。</p>
                </div>
                <div class="info-modal__section">
                    <h3>第3条（料金および支払い）</h3>
                    <p>選択されたプランの月額料金を、<br class="br-sp">指定の決済方法で毎月お支払いいただきます。</p>
                </div>
                <div class="info-modal__section">
                    <h3>第4条（解約・変更）</h3>
                    <p>プランの変更や解約のお手続きは、<br class="br-sp">次回配送の7日前までマイページで行えます。</p>
                </div>
            `,
        },
        privacy: {
            label: 'LEGAL',
            title: 'プライバシーポリシー',
            html: `
                <span class="info-modal__badge">模擬ポリシー</span>
                <p class="info-modal__lead">お預かりする個人情報の取り扱い方針と、<br class="br-sp">管理体制についてご案内します。</p>
                <div class="info-modal__section">
                    <h3>1. 個人情報の収集</h3>
                    <p>商品の配送や年齢確認のため、<br class="br-sp">氏名・住所・生年月日等を適正に取得します。</p>
                </div>
                <div class="info-modal__section">
                    <h3>2. 利用目的</h3>
                    <p>取得した情報は、商品発送や決済処理、<br class="br-sp">お問い合わせ対応とサービス改善に利用します。</p>
                </div>
                <div class="info-modal__section">
                    <h3>3. 第三者提供</h3>
                    <p>法令に基づく場合や配送の委託先を除き、<br class="br-sp">ご本人の同意なく第三者へ提供いたしません。</p>
                </div>
            `,
        },
        tokushoho: {
            label: 'LEGAL',
            title: '特定商取引法に基づく表記',
            html: `
                <span class="info-modal__badge">模擬表記</span>
                <p class="info-modal__lead">特定商取引法に基づき、販売業者や<br class="br-sp">配送・返品の基本情報をご案内しています。</p>
                <table class="info-modal__table">
                    <tr><th>販売業者</th><td>株式会社クラフトビアボックス（架空）</td></tr>
                    <tr><th>運営責任者</th><td>星野 健太</td></tr>
                    <tr><th>所在地</th><td>〒100-0000<br>蒼空県星見市ホップ町1-2-3 ビアビル4F</td></tr>
                    <tr><th>連絡先</th><td>support@craftbeerbox.example.com<br>（平日 10:00〜18:00）</td></tr>
                    <tr><th>販売価格</th><td>各プランに税込価格を表示（送料無料）</td></tr>
                    <tr><th>支払方法</th><td>各種クレジットカード・オンライン決済</td></tr>
                    <tr><th>引渡時期</th><td>毎月15日前後に専用クール便にて発送</td></tr>
                    <tr><th>返品・交換</th><td>破損・不良品は到着後7日以内に交換対応</td></tr>
                </table>
            `,
        },
        'cancel-policy': {
            label: 'LEGAL',
            title: '解約ポリシー',
            html: `
                <span class="info-modal__badge">模擬ポリシー</span>
                <p class="info-modal__lead">定期便の解約手続きや締切日、<br class="br-sp">解約後の再開に関する取り扱いをご案内します。</p>
                <div class="info-modal__section">
                    <h3>解約手続きと締切</h3>
                    <p>マイページの「定期便管理」から手続きでき、<br class="br-sp">次回配送7日前まで当月停止できます。</p>
                </div>
                <div class="info-modal__section">
                    <h3>違約金・最低利用期間</h3>
                    <p>最低利用期間の縛りや違約金は一切なく、<br class="br-sp">初めてでも安心してお試しいただけます。</p>
                </div>
                <div class="info-modal__section">
                    <h3>解約後の配送と再開</h3>
                    <p>お支払い済み分は通常通り届き、<br class="br-sp">アカウント保持でいつでも再開いただけます。</p>
                </div>
            `,
        },
    };

    let lastTrigger = null;

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastTrigger) {
            lastTrigger.focus();
            lastTrigger = null;
        }
    };

    const openModal = (key, triggerEl) => {
        const page = MOCK_PAGES[key];
        if (!page) return;

        lastTrigger = triggerEl;
        modalLabel.textContent = page.label;
        modalTitle.textContent = page.title;
        modalBody.innerHTML = page.html;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        const closeBtn = modal.querySelector('.info-modal__close');
        if (closeBtn) closeBtn.focus();

        // Bind mock contact form
        const contactForm = document.getElementById('mock-contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const feedback = document.getElementById('mock-contact-feedback');
                if (feedback) {
                    feedback.textContent = 'お問い合わせを模擬送信しました。実際のご連絡は送信されていません。';
                    feedback.hidden = false;
                }
                contactForm.reset();
            });
        }

        // Bind mock careers button
        const applyBtn = document.getElementById('mock-apply-btn');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                const feedback = document.getElementById('mock-apply-feedback');
                if (feedback) {
                    feedback.textContent = 'カジュアル面談の模擬申し込みを受け付けました。';
                    feedback.hidden = false;
                }
            });
        }
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
            openModal(trigger.dataset.modal, trigger);
        });
    });

    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}