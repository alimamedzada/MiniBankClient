(function () {
    const FLASH_KEY = "MB_FLASH_TOAST";
    const STYLE_ID = "mb-toast-styles";
    const CONTAINER_ID = "mb-toast-container";

    const ICONS = {
        success: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
        error: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        warning: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        info: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };

    const TITLES = {
        success: "Success",
        error: "Error",
        warning: "Warning",
        info: "Notice"
    };

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) {
            return;
        }
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            #${CONTAINER_ID} {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-width: 380px;
                width: calc(100vw - 32px);
                pointer-events: none;
            }
            .mb-toast {
                pointer-events: auto;
                position: relative;
                display: flex;
                align-items: flex-start;
                gap: 12px;
                padding: 14px 16px;
                border-radius: 12px;
                background: #ffffff;
                color: #1f2937;
                box-shadow: 0 10px 28px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.08);
                border: 1px solid rgba(15, 23, 42, 0.06);
                border-left: 4px solid #3b82f6;
                overflow: hidden;
                opacity: 0;
                transform: translateX(24px);
                transition: opacity 0.25s ease, transform 0.25s ease;
                font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
            }
            .mb-toast.mb-toast-show {
                opacity: 1;
                transform: translateX(0);
            }
            .mb-toast.mb-toast-hide {
                opacity: 0;
                transform: translateX(24px);
            }
            .mb-toast-success { border-left-color: #16a34a; }
            .mb-toast-error { border-left-color: #dc2626; }
            .mb-toast-warning { border-left-color: #d97706; }
            .mb-toast-info { border-left-color: #2563eb; }

            .mb-toast-icon {
                flex-shrink: 0;
                margin-top: 2px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .mb-toast-success .mb-toast-icon { color: #16a34a; }
            .mb-toast-error .mb-toast-icon { color: #dc2626; }
            .mb-toast-warning .mb-toast-icon { color: #d97706; }
            .mb-toast-info .mb-toast-icon { color: #2563eb; }

            .mb-toast-body {
                flex: 1;
                min-width: 0;
            }
            .mb-toast-title {
                font-size: 0.875rem;
                font-weight: 700;
                line-height: 1.3;
                margin-bottom: 2px;
                color: #111827;
            }
            .mb-toast-message {
                font-size: 0.85rem;
                line-height: 1.45;
                color: #4b5563;
                white-space: pre-line;
                word-break: break-word;
            }
            .mb-toast-close {
                background: transparent;
                border: none;
                color: #9ca3af;
                font-size: 1.15rem;
                line-height: 1;
                padding: 0 2px;
                cursor: pointer;
                transition: color 0.15s ease;
            }
            .mb-toast-close:hover {
                color: #111827;
            }
            .mb-toast-progress {
                position: absolute;
                left: 0;
                bottom: 0;
                height: 3px;
                width: 100%;
                transform-origin: left;
                animation: mbToastProgress linear forwards;
            }
            .mb-toast-success .mb-toast-progress { background: #16a34a; }
            .mb-toast-error .mb-toast-progress { background: #dc2626; }
            .mb-toast-warning .mb-toast-progress { background: #d97706; }
            .mb-toast-info .mb-toast-progress { background: #2563eb; }

            @keyframes mbToastProgress {
                from { transform: scaleX(1); }
                to { transform: scaleX(0); }
            }
        `;
        document.head.appendChild(style);
    }

    function getContainer() {
        injectStyles();
        let container = document.getElementById(CONTAINER_ID);
        if (!container) {
            container = document.createElement("div");
            container.id = CONTAINER_ID;
            container.setAttribute("aria-live", "polite");
            container.setAttribute("aria-atomic", "true");
            document.body.appendChild(container);
        }
        return container;
    }

    function showToast(message, type = "info", options = {}) {
        const normalizedType = ICONS[type] ? type : "info";
        const duration = typeof options.duration === "number" ? options.duration : 4000;
        const title = options.title || TITLES[normalizedType];

        const container = getContainer();
        const toast = document.createElement("div");
        toast.className = `mb-toast mb-toast-${normalizedType}`;
        toast.setAttribute("role", normalizedType === "error" ? "alert" : "status");

        const iconWrap = document.createElement("div");
        iconWrap.className = "mb-toast-icon";
        iconWrap.innerHTML = ICONS[normalizedType];

        const body = document.createElement("div");
        body.className = "mb-toast-body";

        const titleEl = document.createElement("div");
        titleEl.className = "mb-toast-title";
        titleEl.textContent = title;

        const msgEl = document.createElement("div");
        msgEl.className = "mb-toast-message";
        msgEl.textContent = message || "";

        body.append(titleEl, msgEl);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "mb-toast-close";
        closeBtn.setAttribute("aria-label", "Close");
        closeBtn.textContent = "\u00D7";

        const progress = document.createElement("div");
        progress.className = "mb-toast-progress";
        progress.style.animationDuration = `${duration}ms`;

        toast.append(iconWrap, body, closeBtn, progress);
        container.appendChild(toast);

        let closed = false;
        let timer = null;

        function dismiss() {
            if (closed) {
                return;
            }
            closed = true;
            if (timer) {
                clearTimeout(timer);
            }
            toast.classList.remove("mb-toast-show");
            toast.classList.add("mb-toast-hide");
            setTimeout(() => toast.remove(), 260);
        }

        closeBtn.addEventListener("click", dismiss);
        toast.addEventListener("mouseenter", () => {
            if (timer) {
                clearTimeout(timer);
            }
            progress.style.animationPlayState = "paused";
        });
        toast.addEventListener("mouseleave", () => {
            progress.style.animationPlayState = "running";
            timer = setTimeout(dismiss, 1800);
        });

        requestAnimationFrame(() => toast.classList.add("mb-toast-show"));
        if (duration > 0) {
            timer = setTimeout(dismiss, duration);
        }
    }

    function flashToast(message, type = "success", title) {
        try {
            sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, type, title }));
        } catch (e) {
            // Ignore storage errors in restricted browsing modes
        }
    }

    function consumeFlashToast() {
        try {
            const raw = sessionStorage.getItem(FLASH_KEY);
            if (!raw) {
                return;
            }
            sessionStorage.removeItem(FLASH_KEY);
            const parsed = JSON.parse(raw);
            if (parsed && parsed.message) {
                showToast(parsed.message, parsed.type || "info", { title: parsed.title });
            }
        } catch (e) {
            // Ignore malformed flash entries
        }
    }

    window.showToast = showToast;
    window.showSuccess = (msg, opts) => showToast(msg, "success", opts);
    window.showError = (msg, opts) => showToast(msg, "error", opts);
    window.showWarning = (msg, opts) => showToast(msg, "warning", opts);
    window.flashToast = flashToast;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", consumeFlashToast);
    } else {
        consumeFlashToast();
    }
})();
