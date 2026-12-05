/* ================================================================
   NULL//03 — Interactive Modals, Fictional Access & Telemetry Logic
   ================================================================ */

(function () {
    "use strict";

    /* ---------- Always Start at Top (Hero Header) on Load / Reload ---------- */
    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    function scrollToTopInstant() {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }

    scrollToTopInstant();

    window.addEventListener("load", function () {
        scrollToTopInstant();
        requestAnimationFrame(scrollToTopInstant);
    });

    window.addEventListener("pageshow", function () {
        scrollToTopInstant();
    });

    window.addEventListener("beforeunload", function () {
        window.scrollTo(0, 0);
    });

    var allCards = Array.prototype.slice.call(document.querySelectorAll(".work-card"));
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
    var worksGrid = document.getElementById("works-grid");

    /* Work Detail Modal Elements */
    var modal = document.getElementById("work-modal");
    var modalCloseBtn = document.getElementById("modal-close");
    var modalOverlay = modal.querySelector("[data-close-modal]");
    var modalPrevBtn = document.getElementById("modal-prev");
    var modalNextBtn = document.getElementById("modal-next");
    var modalLaunchBtn = document.getElementById("modal-launch-btn");
    var modalCopyBtn = document.getElementById("modal-copy-btn");
    var modalTerminal = document.getElementById("modal-terminal");

    var modalId = document.getElementById("modal-id");
    var modalCategory = document.getElementById("modal-category");
    var modalImage = document.getElementById("modal-image");
    var modalMetrics = document.getElementById("modal-metrics");
    var modalTitle = document.getElementById("modal-title");
    var modalClient = document.getElementById("modal-client");
    var modalYear = document.getElementById("modal-year");
    var modalRole = document.getElementById("modal-role");
    var modalSummary = document.getElementById("modal-summary");
    var modalDetail = document.getElementById("modal-detail");
    var modalTags = document.getElementById("modal-tags");
    var modalCounter = document.getElementById("modal-counter");
    var modalBody = modal.querySelector(".modal__body");

    /* Channel Modal Elements */
    var channelModal = document.getElementById("channel-modal");
    var channelCloseBtn = document.getElementById("channel-modal-close");
    var channelOverlay = channelModal.querySelector("[data-close-channel]");
    var channelStats = document.getElementById("channel-modal-stats");
    var channelTitle = document.getElementById("channel-modal-title");
    var channelHandle = document.getElementById("channel-modal-handle");
    var channelBio = document.getElementById("channel-modal-bio");
    var channelFeed = document.getElementById("channel-modal-feed");
    var channelUrlEl = document.getElementById("channel-modal-url");
    var channelCopyBtn = document.getElementById("channel-copy-btn");
    var channelButtons = Array.prototype.slice.call(document.querySelectorAll(".footer__link-btn"));

    /* Contact & Toast Elements */
    var copyEmailBtn = document.getElementById("copy-email-btn");
    var transmitForm = document.getElementById("transmit-form");
    var transmitStatus = document.getElementById("transmit-status");
    var toastEl = document.getElementById("sys-toast");

    var activeCards = allCards.slice();
    var currentIndex = 0;
    var currentProjectUrl = "";
    var currentChannelUrl = "";
    var lastFocusedEl = null;
    var toastTimer = null;

    /* ---------- System Toast & Clipboard Helper ---------- */
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("is-visible");
        toastEl.setAttribute("aria-hidden", "false");

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove("is-visible");
            toastEl.setAttribute("aria-hidden", "true");
        }, 2800);
    }

    function copyText(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showToast(successMsg);
            }).catch(function () {
                fallbackCopy(text, successMsg);
            });
        } else {
            fallbackCopy(text, successMsg);
        }
    }

    function fallbackCopy(text, successMsg) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand("copy");
            showToast(successMsg);
        } catch (err) {
            showToast("URL // " + text);
        }
        document.body.removeChild(ta);
    }

    function slugify(str) {
        return String(str || "node")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    /* ---------- Populate Work Modal ---------- */
    function renderModal(card) {
        var data = card.dataset;
        var slug = slugify(data.title);
        currentProjectUrl = "https://archive.null03.tokyo/works/" + (data.id || "00") + "-" + slug;

        modalId.textContent = "FILE // " + (data.id || "00");
        modalCategory.textContent = data.categoryLabel || data.category || "";
        modalImage.src = data.image || "";
        modalImage.alt = data.title || "";
        modalMetrics.textContent = data.metrics || "";
        modalTitle.textContent = data.title || "";
        modalClient.textContent = data.client || "";
        modalYear.textContent = data.year || "";
        modalRole.textContent = data.role || "";
        modalSummary.textContent = data.summary || "";
        modalDetail.textContent = data.detail || "";

        modalTags.innerHTML = "";
        if (data.tags) {
            data.tags.split(",").forEach(function (tagText) {
                var trimmed = tagText.trim();
                if (!trimmed) return;
                var span = document.createElement("span");
                span.className = "modal__tag";
                span.textContent = "#" + trimmed;
                modalTags.appendChild(span);
            });
        }

        if (modalTerminal) {
            modalTerminal.classList.remove("is-visible");
            modalTerminal.textContent = "";
        }

        var idxStr = String(currentIndex + 1).padStart(2, "0");
        var totalStr = String(activeCards.length).padStart(2, "0");
        modalCounter.textContent = idxStr + " / " + totalStr;

        if (modalBody) {
            modalBody.scrollTop = 0;
        }
    }

    /* ---------- Open / Close Work Modal ---------- */
    function openWorkModal(card) {
        activeCards = allCards.filter(function (c) {
            return !c.classList.contains("is-hidden");
        });
        currentIndex = activeCards.indexOf(card);
        if (currentIndex < 0) currentIndex = 0;

        lastFocusedEl = document.activeElement;
        renderModal(activeCards[currentIndex]);

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("is-modal-open");

        modalCloseBtn.focus();
    }

    function closeWorkModal() {
        if (!modal.classList.contains("is-open")) return;

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("is-modal-open");

        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    function navigateModal(delta) {
        if (!activeCards.length) return;
        currentIndex = (currentIndex + delta + activeCards.length) % activeCards.length;
        renderModal(activeCards[currentIndex]);
    }

    /* Simulated Fictional Project Node Access */
    if (modalLaunchBtn) {
        modalLaunchBtn.addEventListener("click", function () {
            var card = activeCards[currentIndex];
            var id = card ? card.dataset.id : "00";
            var hash = "N03-" + id + "X" + Math.floor(1000 + Math.random() * 9000);

            modalTerminal.textContent =
                "> CONNECTING TO " + currentProjectUrl + "\n" +
                "> HANDSHAKE: 200 OK [TLS 1.3 / 18ms] // BUILD " + hash + "\n" +
                "> STATUS: ARCHIVE NODE ONLINE (架空プロジェクト・デモ接続完了)";
            modalTerminal.classList.add("is-visible");
            showToast("NODE CONNECTED // FILE " + id + " [200 OK]");
        });
    }

    if (modalCopyBtn) {
        modalCopyBtn.addEventListener("click", function () {
            copyText(currentProjectUrl, "COPIED // " + currentProjectUrl);
        });
    }

    /* ---------- Fictional Channel Modal (X / IG / ARE.NA) ---------- */
    function openChannelModal(btn) {
        var data = btn.dataset;
        currentChannelUrl = data.channelUrl || "";

        lastFocusedEl = document.activeElement;
        channelStats.textContent = data.channelStats || "";
        channelTitle.textContent = data.channelName || "";
        channelHandle.textContent = data.channelHandle || "";
        channelBio.textContent = data.channelBio || "";
        channelUrlEl.textContent = currentChannelUrl;

        channelFeed.innerHTML = "";
        if (data.channelFeed) {
            data.channelFeed.split("||").forEach(function (entry) {
                var parts = entry.split("|");
                var num = parts[0] || "--";
                var text = parts[1] || entry;

                var row = document.createElement("div");
                row.className = "channel-modal__post";

                var numEl = document.createElement("span");
                numEl.className = "channel-modal__post-num";
                numEl.textContent = "[" + num + "]";

                var textEl = document.createElement("span");
                textEl.textContent = text;

                row.appendChild(numEl);
                row.appendChild(textEl);
                channelFeed.appendChild(row);
            });
        }

        channelModal.classList.add("is-open");
        channelModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("is-modal-open");

        channelCloseBtn.focus();
    }

    function closeChannelModal() {
        if (!channelModal.classList.contains("is-open")) return;

        channelModal.classList.remove("is-open");
        channelModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("is-modal-open");

        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    channelButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            openChannelModal(btn);
        });
    });

    channelCloseBtn.addEventListener("click", closeChannelModal);
    channelOverlay.addEventListener("click", closeChannelModal);
    channelCopyBtn.addEventListener("click", function () {
        copyText(currentChannelUrl, "COPIED // " + currentChannelUrl);
    });

    /* ---------- Card Click & Keyboard Activation ---------- */
    allCards.forEach(function (card) {
        card.addEventListener("click", function () {
            openWorkModal(card);
        });

        card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openWorkModal(card);
            }
        });
    });

    /* ---------- Work Modal Controls & Global Keyboard ---------- */
    modalCloseBtn.addEventListener("click", closeWorkModal);
    modalOverlay.addEventListener("click", closeWorkModal);
    modalPrevBtn.addEventListener("click", function () {
        navigateModal(-1);
    });
    modalNextBtn.addEventListener("click", function () {
        navigateModal(1);
    });

    document.addEventListener("keydown", function (e) {
        if (channelModal.classList.contains("is-open")) {
            if (e.key === "Escape") {
                e.preventDefault();
                closeChannelModal();
            }
            return;
        }

        if (!modal.classList.contains("is-open")) return;

        if (e.key === "Escape") {
            e.preventDefault();
            closeWorkModal();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            navigateModal(-1);
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            navigateModal(1);
        }
    });

    /* ---------- Category Filter ---------- */
    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var target = btn.dataset.filter;

            filterButtons.forEach(function (b) {
                b.classList.toggle("is-active", b === btn);
            });

            if (worksGrid) {
                worksGrid.classList.toggle("is-filtered", target !== "all");
            }

            allCards.forEach(function (card) {
                var match = target === "all" || card.dataset.category === target;
                card.classList.toggle("is-hidden", !match);
            });
        });
    });

    /* ---------- Profile Press Kit Button (Fictional) ---------- */
    var presskitBtn = document.getElementById("presskit-btn");
    var presskitLog = document.getElementById("presskit-log");

    if (presskitBtn && presskitLog) {
        presskitBtn.addEventListener("click", function () {
            presskitLog.textContent =
                "> FETCHING NULL03_PRESS_KIT_YR03.PDF [14.8 MB / SHA-256 VERIFIED]\n" +
                "> CONTENTS: STUDIO BIO / HIGH-RES PORTRAITS / 12 WORKS CREDITS (架空ファイル取得完了)";
            presskitLog.classList.add("is-visible");
            showToast("PRESS KIT READY // NULL03_YR03.PDF");
        });
    }

    /* ---------- Contact Copy & Fictional Transmission Form ---------- */
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", function () {
            var addr = copyEmailBtn.dataset.copy || "signal@null03.tokyo";
            copyText(addr, "COPIED // " + addr.toUpperCase());
        });
    }

    if (transmitForm) {
        transmitForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var nameVal = transmitForm.elements.name.value.trim();
            var emailVal = transmitForm.elements.email.value.trim();
            var briefVal = transmitForm.elements.brief.value.trim();

            if (!nameVal || !emailVal || !briefVal || emailVal.indexOf("@") === -1) {
                transmitStatus.textContent = "ERR // 必須項目（名前・メール・概要）を入力してください";
                transmitStatus.classList.add("is-error");
                showToast("ERR // REQUIRED FIELDS MISSING");
                return;
            }

            var refCode = "N03-" + Math.floor(1000 + Math.random() * 9000);
            transmitStatus.classList.remove("is-error");
            transmitStatus.textContent = "ACK // REF #" + refCode + " 送信完了（架空テスト受付）";
            showToast("SIGNAL RECEIVED // REF #" + refCode);
            transmitForm.reset();
        });
    }

    /* ---------- Live Tokyo Clock ---------- */
    var clockEl = document.getElementById("live-clock");

    function updateClock() {
        if (!clockEl) return;
        var now = new Date();
        try {
            var formatted = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Tokyo",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }).format(now);
            clockEl.textContent = "TKO " + formatted;
        } catch (err) {
            var h = String(now.getHours()).padStart(2, "0");
            var m = String(now.getMinutes()).padStart(2, "0");
            var s = String(now.getSeconds()).padStart(2, "0");
            clockEl.textContent = "TKO " + h + ":" + m + ":" + s;
        }
    }

    updateClock();
    setInterval(updateClock, 1000);
})();
