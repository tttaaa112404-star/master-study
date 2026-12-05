/* ============================================================
   Villa Séréna — Script
   ============================================================ */

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

const resetScrollToTop = () => {
    if (window.location.hash) {
        try {
            history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (_) {
            // Ignore SecurityError on file:// protocol
        }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
};

window.addEventListener("pageshow", () => {
    resetScrollToTop();
});

document.addEventListener("DOMContentLoaded", () => {
    resetScrollToTop();
    /* --------------------------------------------------------
       Scroll-triggered Fade-in (IntersectionObserver)
       -------------------------------------------------------- */
    const fadeElements = document.querySelectorAll(".fade-in");

    if ("IntersectionObserver" in window) {
        const fadeObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        fadeObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        fadeElements.forEach((el) => fadeObserver.observe(el));
    } else {
        fadeElements.forEach((el) => el.classList.add("is-visible"));
    }

    /* --------------------------------------------------------
       Header Scroll State
       -------------------------------------------------------- */
    const header = document.getElementById("header");

    const updateHeaderState = () => {
        if (window.scrollY > 80) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    };

    window.addEventListener("scroll", updateHeaderState, { passive: true });
    updateHeaderState();

    /* --------------------------------------------------------
       Hero Load Animation
       -------------------------------------------------------- */
    const hero = document.getElementById("hero");
    if (hero) {
        window.addEventListener("load", () => {
            resetScrollToTop();
            updateHeaderState();
            hero.classList.add("is-loaded");
        });
    }

    /* --------------------------------------------------------
       Mobile Navigation
       -------------------------------------------------------- */
    const hamburger = document.getElementById("hamburger");
    const nav = document.getElementById("nav");

    if (hamburger && nav) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("is-active");
            nav.classList.toggle("is-open");
            document.body.style.overflow = nav.classList.contains("is-open")
                ? "hidden"
                : "";
        });

        const navLinks = nav.querySelectorAll(".header__nav-link");
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("is-active");
                nav.classList.remove("is-open");
                document.body.style.overflow = "";
            });
        });
    }

    /* --------------------------------------------------------
       Smooth Scroll Helper & Anchor Links
       -------------------------------------------------------- */
    const scrollToTarget = (selector) => {
        const target = document.querySelector(selector);
        if (!target) return;

        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition =
            target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
        });
    };

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (href === "#") return;
            if (!document.querySelector(href)) return;

            e.preventDefault();
            scrollToTarget(href);
        });
    });

    /* --------------------------------------------------------
       Plan Selection Buttons -> Auto-fill Consultation Form
       -------------------------------------------------------- */
    const planButtons = document.querySelectorAll("[data-select-plan]");
    const planCards = document.querySelectorAll("[data-plan-card]");
    const planSelect = document.getElementById("plan");

    const updateSelectedPlanUI = (selectedPlan) => {
        planCards.forEach((card) => {
            const isMatch = card.getAttribute("data-plan-card") === selectedPlan;
            card.classList.toggle("is-selected", isMatch);

            const btn = card.querySelector("[data-select-plan]");
            if (btn) {
                btn.textContent = isMatch
                    ? "選択中（フォームへ進む）"
                    : "このプランを選択する";
            }
        });
    };

    planButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const planValue = button.getAttribute("data-select-plan");
            if (planSelect && planValue) {
                planSelect.value = planValue;
                updateSelectedPlanUI(planValue);
            }
            scrollToTarget("#consultation");
            if (planSelect) {
                setTimeout(() => planSelect.focus({ preventScroll: true }), 500);
            }
        });
    });

    if (planSelect) {
        planSelect.addEventListener("change", () => {
            updateSelectedPlanUI(planSelect.value);
        });
    }

    /* --------------------------------------------------------
       Fair Reservation Buttons -> Auto-fill Date Select
       -------------------------------------------------------- */
    const fairButtons = document.querySelectorAll("[data-select-fair]");
    const dateSelect = document.getElementById("date");

    fairButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const fairDate = button.getAttribute("data-select-fair");
            if (dateSelect && fairDate) {
                dateSelect.value = fairDate;
            }
            scrollToTarget("#consultation");
            if (dateSelect) {
                setTimeout(() => dateSelect.focus({ preventScroll: true }), 500);
            }
        });
    });

    /* --------------------------------------------------------
       Legal Modals (Privacy Policy & Tokushoho)
       -------------------------------------------------------- */
    const modalTriggers = document.querySelectorAll("[data-modal-open]");
    let activeModal = null;

    const closeModal = () => {
        if (!activeModal) return;
        activeModal.hidden = true;
        activeModal = null;
        document.body.style.overflow = "";
    };

    modalTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const modalId = trigger.getAttribute("data-modal-open");
            const modal = document.getElementById(modalId);
            if (!modal) return;

            activeModal = modal;
            modal.hidden = false;
            document.body.style.overflow = "hidden";
        });
    });

    document.querySelectorAll("[data-modal-close]").forEach((el) => {
        el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && activeModal) {
            closeModal();
        }
    });

    /* --------------------------------------------------------
       Form Interaction
       -------------------------------------------------------- */
    const form = document.getElementById("consultationForm");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = form.querySelector("#name").value.trim();
            const email = form.querySelector("#email").value.trim();
            const date = form.querySelector("#date").value;

            if (!name || !email || !date) {
                alert("必須項目をご入力ください。");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("正しいメールアドレスをご入力ください。");
                return;
            }

            const selectedPlanText = planSelect
                ? planSelect.options[planSelect.selectedIndex].text
                : "";

            alert(
                `Villa Sérénaへのご予約・お問い合わせありがとうございます。\nご希望プラン：${selectedPlanText}\n（※架空のサンプルサイトのため、実際の送信は行われません）`
            );
            form.reset();
            updateSelectedPlanUI("");
        });

        const inputs = form.querySelectorAll(
            ".consultation__input, .consultation__select, .consultation__textarea"
        );

        inputs.forEach((input) => {
            input.addEventListener("focus", () => {
                input.parentElement.classList.add("is-focused");
            });

            input.addEventListener("blur", () => {
                input.parentElement.classList.remove("is-focused");
            });
        });
    }
});
