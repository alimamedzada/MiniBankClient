(function () {
    const STYLE_ID = "mb-datepicker-styles";
    const MONTHS = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const SHORT_MONTHS = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) {
            return;
        }
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            .mb-dp-wrapper {
                position: relative;
            }
            .mb-dp-display {
                cursor: pointer;
                background-color: #fff !important;
            }
            .mb-dp-popup {
                position: fixed;
                top: 0;
                left: 0;
                z-index: 9990;
                width: 288px;
                background: #ffffff;
                border: 1px solid rgba(15, 23, 42, 0.12);
                border-radius: 12px;
                box-shadow: 0 14px 34px rgba(15, 23, 42, 0.18);
                padding: 12px;
                display: none;
                user-select: none;
            }
            .mb-dp-popup.open {
                display: block;
            }
            .mb-dp-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                margin-bottom: 10px;
            }
            .mb-dp-nav {
                width: 30px;
                height: 30px;
                border: none;
                border-radius: 8px;
                background: #f3f4f6;
                color: #374151;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                font-weight: 700;
                transition: background 0.15s ease;
            }
            .mb-dp-nav:hover {
                background: #e5e7eb;
            }
            .mb-dp-selectors {
                display: flex;
                gap: 4px;
                flex: 1;
                justify-content: center;
            }
            .mb-dp-select {
                border: 1px solid #e5e7eb;
                border-radius: 6px;
                padding: 3px 6px;
                font-size: 0.82rem;
                font-weight: 600;
                color: #111827;
                background: #fff;
                cursor: pointer;
            }
            .mb-dp-grid {
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                gap: 2px;
                text-align: center;
            }
            .mb-dp-weekday {
                font-size: 0.72rem;
                font-weight: 700;
                color: #6b7280;
                padding: 4px 0;
            }
            .mb-dp-day {
                height: 34px;
                border: none;
                border-radius: 8px;
                background: transparent;
                font-size: 0.84rem;
                color: #1f2937;
                cursor: pointer;
                transition: background 0.15s ease, color 0.15s ease;
            }
            .mb-dp-day:hover {
                background: #eff6ff;
                color: #0d6efd;
            }
            .mb-dp-day.today {
                border: 1px solid #0d6efd;
                font-weight: 700;
            }
            .mb-dp-day.selected {
                background: #0d6efd;
                color: #ffffff;
                font-weight: 700;
            }
            .mb-dp-footer {
                display: flex;
                justify-content: space-between;
                margin-top: 10px;
                padding-top: 8px;
                border-top: 1px solid #f3f4f6;
            }
            .mb-dp-action {
                border: none;
                background: transparent;
                font-size: 0.8rem;
                font-weight: 600;
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 6px;
            }
            .mb-dp-action.today-btn {
                color: #0d6efd;
            }
            .mb-dp-action.today-btn:hover {
                background: #eff6ff;
            }
            .mb-dp-action.clear-btn {
                color: #dc2626;
            }
            .mb-dp-action.clear-btn:hover {
                background: #fef2f2;
            }
        `;
        document.head.appendChild(style);
    }

    function pad(num) {
        return String(num).padStart(2, "0");
    }

    function toIsoDate(year, month, day) {
        return `${year}-${pad(month + 1)}-${pad(day)}`;
    }

    function toDisplayDate(year, month, day) {
        return `${SHORT_MONTHS[month]} ${pad(day)}, ${year}`;
    }

    function initEnglishDatePicker(containerId, hiddenInputName) {
        injectStyles();
        const container = document.getElementById(containerId);
        if (!container) {
            return;
        }
        container.classList.add("mb-dp-wrapper");
        container.replaceChildren();

        const hiddenInput = document.createElement("input");
        hiddenInput.type = "hidden";
        hiddenInput.name = hiddenInputName;

        const inputGroup = document.createElement("div");
        inputGroup.className = "input-group";

        const displayInput = document.createElement("input");
        displayInput.type = "text";
        displayInput.readOnly = true;
        displayInput.className = "form-control border-2 mb-dp-display";
        displayInput.placeholder = "Select date...";
        displayInput.setAttribute("aria-label", "Filter by date");

        const iconBtn = document.createElement("button");
        iconBtn.type = "button";
        iconBtn.className = "btn btn-outline-secondary border-2";
        iconBtn.setAttribute("aria-label", "Open calendar");
        const calIcon = document.createElement("i");
        calIcon.className = "bi bi-calendar3";
        iconBtn.appendChild(calIcon);

        inputGroup.append(displayInput, iconBtn);

        const popup = document.createElement("div");
        popup.className = "mb-dp-popup";

        const header = document.createElement("div");
        header.className = "mb-dp-header";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "mb-dp-nav";
        prevBtn.textContent = "\u2039";
        prevBtn.setAttribute("aria-label", "Previous month");

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "mb-dp-nav";
        nextBtn.textContent = "\u203A";
        nextBtn.setAttribute("aria-label", "Next month");

        const selectors = document.createElement("div");
        selectors.className = "mb-dp-selectors";

        const monthSelect = document.createElement("select");
        monthSelect.className = "mb-dp-select";
        monthSelect.setAttribute("aria-label", "Month");
        MONTHS.forEach((m, idx) => {
            const opt = document.createElement("option");
            opt.value = String(idx);
            opt.textContent = m;
            monthSelect.appendChild(opt);
        });

        const yearSelect = document.createElement("select");
        yearSelect.className = "mb-dp-select";
        yearSelect.setAttribute("aria-label", "Year");
        const currentYear = new Date().getFullYear();
        for (let y = currentYear - 10; y <= currentYear + 5; y++) {
            const opt = document.createElement("option");
            opt.value = String(y);
            opt.textContent = String(y);
            yearSelect.appendChild(opt);
        }

        selectors.append(monthSelect, yearSelect);
        header.append(prevBtn, selectors, nextBtn);

        const weekdayGrid = document.createElement("div");
        weekdayGrid.className = "mb-dp-grid";
        WEEKDAYS.forEach(wd => {
            const cell = document.createElement("div");
            cell.className = "mb-dp-weekday";
            cell.textContent = wd;
            weekdayGrid.appendChild(cell);
        });

        const daysGrid = document.createElement("div");
        daysGrid.className = "mb-dp-grid";

        const footer = document.createElement("div");
        footer.className = "mb-dp-footer";

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "mb-dp-action clear-btn";
        clearBtn.textContent = "Clear";

        const todayBtn = document.createElement("button");
        todayBtn.type = "button";
        todayBtn.className = "mb-dp-action today-btn";
        todayBtn.textContent = "Today";

        footer.append(clearBtn, todayBtn);
        popup.append(header, weekdayGrid, daysGrid, footer);
        container.append(hiddenInput, inputGroup);
        document.body.appendChild(popup);

        const today = new Date();
        let viewYear = today.getFullYear();
        let viewMonth = today.getMonth();
        let selectedIso = "";

        function positionPopup() {
            const rect = inputGroup.getBoundingClientRect();
            const popupWidth = 288;
            const left = Math.min(
                Math.max(8, rect.left),
                window.innerWidth - popupWidth - 8
            );
            popup.style.top = `${rect.bottom + 6}px`;
            popup.style.left = `${left}px`;
        }

        function renderDays() {
            monthSelect.value = String(viewMonth);
            yearSelect.value = String(viewYear);
            daysGrid.replaceChildren();

            const firstDayJs = new Date(viewYear, viewMonth, 1).getDay();
            const startOffset = (firstDayJs + 6) % 7; // Monday = 0
            const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
            const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());

            for (let i = 0; i < startOffset; i++) {
                daysGrid.appendChild(document.createElement("div"));
            }

            for (let day = 1; day <= daysInMonth; day++) {
                const iso = toIsoDate(viewYear, viewMonth, day);
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "mb-dp-day";
                btn.textContent = String(day);

                if (iso === todayIso) {
                    btn.classList.add("today");
                }
                if (iso === selectedIso) {
                    btn.classList.add("selected");
                }

                btn.addEventListener("click", () => {
                    selectedIso = iso;
                    hiddenInput.value = iso;
                    displayInput.value = toDisplayDate(viewYear, viewMonth, day);
                    popup.classList.remove("open");
                });
                daysGrid.appendChild(btn);
            }
        }

        function togglePopup(event) {
            event.stopPropagation();
            const isOpen = popup.classList.contains("open");
            if (!isOpen) {
                renderDays();
                positionPopup();
                popup.classList.add("open");
            } else {
                popup.classList.remove("open");
            }
        }

        popup.addEventListener("click", (event) => event.stopPropagation());
        displayInput.addEventListener("click", togglePopup);
        iconBtn.addEventListener("click", togglePopup);

        window.addEventListener("scroll", () => {
            if (popup.classList.contains("open")) {
                positionPopup();
            }
        }, true);

        window.addEventListener("resize", () => {
            if (popup.classList.contains("open")) {
                positionPopup();
            }
        });

        prevBtn.addEventListener("click", () => {
            viewMonth--;
            if (viewMonth < 0) {
                viewMonth = 11;
                viewYear--;
            }
            renderDays();
        });

        nextBtn.addEventListener("click", () => {
            viewMonth++;
            if (viewMonth > 11) {
                viewMonth = 0;
                viewYear++;
            }
            renderDays();
        });

        monthSelect.addEventListener("change", () => {
            viewMonth = Number(monthSelect.value);
            renderDays();
        });

        yearSelect.addEventListener("change", () => {
            viewYear = Number(yearSelect.value);
            renderDays();
        });

        todayBtn.addEventListener("click", () => {
            viewYear = today.getFullYear();
            viewMonth = today.getMonth();
            selectedIso = toIsoDate(viewYear, viewMonth, today.getDate());
            hiddenInput.value = selectedIso;
            displayInput.value = toDisplayDate(viewYear, viewMonth, today.getDate());
            popup.classList.remove("open");
        });

        clearBtn.addEventListener("click", () => {
            selectedIso = "";
            hiddenInput.value = "";
            displayInput.value = "";
            popup.classList.remove("open");
        });

        document.addEventListener("click", (event) => {
            if (!container.contains(event.target) && !popup.contains(event.target)) {
                popup.classList.remove("open");
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                popup.classList.remove("open");
            }
        });
    }

    window.initEnglishDatePicker = initEnglishDatePicker;
})();
