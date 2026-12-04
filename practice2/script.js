(() => {
  /* ============================================================
     1. Mobile Navigation Drawer
     ============================================================ */
  const hamburger = document.querySelector('.header__hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    const closeMobileNav = () => {
      mobileNav.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'メニューを開く');
    };

    hamburger.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      if (isOpen) {
        closeMobileNav();
      } else {
        mobileNav.hidden = false;
        hamburger.setAttribute('aria-expanded', 'true');
        hamburger.setAttribute('aria-label', 'メニューを閉じる');
      }
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', closeMobileNav);
    });
  }

  /* ============================================================
     2. Interactive Mock Access Map & Copy Address
     ============================================================ */
  const routeGuides = {
    midorigaoka: {
      title: '緑ヶ丘駅 南口からの順路（徒歩4分・平坦ルート）',
      steps: [
        '緑ヶ丘駅・南口改札を出て、正面の「こもれび通り」を右へ進みます。',
        '約200m直進し、緑ヶ丘郵便局のある交差点を左折します。',
        '右手に見える木目調の建物「こもれびテラス」1階が当院です。'
      ]
    },
    aoba: {
      title: 'あおば公園駅 北口からの順路（徒歩8分）',
      steps: [
        'あおば公園駅・北口を出て、駅前通りを西方向へ進みます。',
        'あおば公園沿いの歩道を抜けて、緑ヶ丘商店街の交差点を右折します。',
        'こもれび通りを越えてすぐ左手、「こもれびテラス」1階が当院です。'
      ]
    },
    car: {
      title: 'お車・自転車でお越しの方（提携駐車場4台・駐輪場あり）',
      steps: [
        'こもれび通り西側から進入し、郵便局手前の「緑ヶ丘第2パーキング」をご利用ください。',
        '受付にて駐車証明書をご提示いただくと、90分無料サービス券をお渡しします。',
        '自転車・ベビーカーはクリニック正面の屋根付きスペースにそのままお停めいただけます。'
      ]
    }
  };

  const mapTabs = document.querySelectorAll('.mock-map__tab');
  const mapGuide = document.getElementById('mock-map-guide');

  mapTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const routeKey = tab.dataset.route;
      if (!routeKey || !routeGuides[routeKey]) return;

      mapTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll('.mock-map__route').forEach((path) => {
        path.classList.toggle('is-active', path.id === `route-path-${routeKey}`);
      });

      if (mapGuide) {
        const info = routeGuides[routeKey];
        const stepsHtml = info.steps.map((step) => `<li>${step}</li>`).join('');
        mapGuide.innerHTML = `
          <p class="mock-map__guide-title">${info.title}</p>
          <ol class="mock-map__steps">${stepsHtml}</ol>
        `;
      }
    });
  });

  const copyBtn = document.getElementById('copy-address-btn');
  const copyStatus = document.getElementById('copy-address-status');

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const addressText = '〒000-0000 あおば県こもれび市緑ヶ丘1-2-3 こもれびテラス1F';
      try {
        await navigator.clipboard.writeText(addressText);
        copyStatus.textContent = '住所をコピーしました';
      } catch {
        copyStatus.textContent = 'コピー用住所: ' + addressText;
      }
      window.setTimeout(() => {
        copyStatus.textContent = '';
      }, 3000);
    });
  }

  /* ============================================================
     3. Mock Online Reservation Modal
     ============================================================ */
  const modal = document.getElementById('reservation-modal');
  const formView = document.getElementById('reservation-form-view');
  const completeView = document.getElementById('reservation-complete-view');
  const form = document.getElementById('reservation-form');
  const errorBox = document.getElementById('reservation-error');
  const summaryEl = document.getElementById('reservation-summary');
  const resetBtn = document.getElementById('reservation-reset-btn');
  const dateInput = document.getElementById('res-date');

  const setDefaultDate = () => {
    if (!dateInput) return;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    const formatted = `${yyyy}-${mm}-${dd}`;
    dateInput.min = formatted;
    if (!dateInput.value) {
      dateInput.value = formatted;
    }
  };

  const openModal = () => {
    if (!modal) return;
    setDefaultDate();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const firstField = modal.querySelector('select, input, button');
    if (firstField) firstField.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-reservation]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  document.querySelectorAll('[data-close-reservation]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  if (form && formView && completeView && errorBox && summaryEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      errorBox.hidden = true;

      const formData = new FormData(form);
      const visitType = String(formData.get('visitType') || '').trim();
      const department = String(formData.get('department') || '').trim();
      const date = String(formData.get('date') || '').trim();
      const time = String(formData.get('time') || '').trim();
      const name = String(formData.get('name') || '').trim();
      const tel = String(formData.get('tel') || '').trim();
      const note = String(formData.get('note') || '').trim();

      if (!date || !name || !tel) {
        errorBox.textContent = 'ご希望日・お名前・お電話番号を入力してください。';
        errorBox.hidden = false;
        return;
      }

      const bookingCode = `KMR-${Math.floor(1000 + Math.random() * 9000)}`;
      summaryEl.innerHTML = `
        <div class="reservation-complete__row"><dt>仮予約番号</dt><dd><strong>${bookingCode}</strong></dd></div>
        <div class="reservation-complete__row"><dt>受診区分</dt><dd>${escapeHtml(visitType)}</dd></div>
        <div class="reservation-complete__row"><dt>診療科目</dt><dd>${escapeHtml(department)}</dd></div>
        <div class="reservation-complete__row"><dt>ご希望日時</dt><dd>${escapeHtml(date)} ${escapeHtml(time)}</dd></div>
        <div class="reservation-complete__row"><dt>お名前</dt><dd>${escapeHtml(name)} 様</dd></div>
        <div class="reservation-complete__row"><dt>お電話番号</dt><dd>${escapeHtml(tel)}</dd></div>
        ${note ? `<div class="reservation-complete__row"><dt>ご相談内容</dt><dd>${escapeHtml(note)}</dd></div>` : ''}
      `;

      formView.hidden = true;
      completeView.hidden = false;
    });
  }

  if (resetBtn && form && formView && completeView) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      setDefaultDate();
      completeView.hidden = true;
      formView.hidden = false;
    });
  }
})();
