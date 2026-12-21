

import { supabase } from "./supabase.js";

// =========================================
// ELEMENTS
// =========================================

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");

const userName = document.getElementById("user-name");
const topbarUserName = document.getElementById("topbar-user-name");
const currentDate = document.getElementById("current-date");

const chartContainer = document.getElementById("market-chart");
const chartTitle = document.getElementById("chart-instrument-title");
const symbolSelect = document.getElementById("chart-symbol");

const timeframeButtons = [
    ...document.querySelectorAll(".timeframe-button")
];

const focusButtons = [
    ...document.querySelectorAll(".focus-item")
];

// =========================================
// CHART SETTINGS
// =========================================

let selectedSymbol = "OANDA:XAUUSD";
let selectedInterval = "240";

const instrumentNames = {
    "OANDA:XAUUSD": "Gold / US Dollar",
    "OANDA:EURUSD": "Euro / US Dollar",
    "SP:SPX": "S&P 500"
};

let chartRequest = 0;

// =========================================
// DATE
// =========================================

if (currentDate) {
    currentDate.textContent = new Intl.DateTimeFormat("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(new Date());
}

// =========================================
// USER SESSION
// =========================================

async function loadUser() {
    try {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data?.user) {
            return;
        }

        const user = data.user;

        const name =
            user.user_metadata?.full_name ||
            user.user_metadata?.name ||
            user.email?.split("@")[0] ||
            "User";

        if (userName) {
            userName.textContent = name;
        }

        if (topbarUserName) {
            topbarUserName.textContent = name;
        }

    } catch (error) {
        console.error("Unable to load account information:", error);
    }
}

// =========================================
// SIGN OUT
// =========================================

document.getElementById("logout-button")?.addEventListener(
    "click",
    async () => {
        const button = document.getElementById("logout-button");

        if (button) {
            button.disabled = true;
        }

        try {
            const { error } = await supabase.auth.signOut();

            if (error) {
                throw error;
            }

            window.location.replace("login.html");

        } catch (error) {
            console.error("Sign out failed:", error);

            alert("Unable to sign out. Please try again.");

            if (button) {
                button.disabled = false;
            }
        }
    }
);

// =========================================
// MOBILE SIDEBAR
// =========================================

function openSidebar() {
    if (!sidebar) return;

    sidebar.classList.add("open");
    sidebarOverlay?.classList.add("open");

    menuToggle?.setAttribute("aria-expanded", "true");
    menuToggle?.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("sidebar-open");
}

function closeSidebar() {
    sidebar?.classList.remove("open");
    sidebarOverlay?.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("sidebar-open");
}

menuToggle?.addEventListener("click", () => {
    const isOpen = sidebar?.classList.contains("open");

    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
});

sidebarOverlay?.addEventListener("click", closeSidebar);

sidebar?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeSidebar);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeSidebar();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
        closeSidebar();
    }
});

// =========================================
// LOAD TRADINGVIEW LIBRARY
// =========================================

function loadTradingViewLibrary() {
    if (window.TradingView?.widget) {
        return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(
            'script[data-tradingview-loader="true"]'
        );

        if (existingScript) {
            existingScript.addEventListener("load", resolve, {
                once: true
            });

            existingScript.addEventListener("error", reject, {
                once: true
            });

            return;
        }

        const script = document.createElement("script");

        script.src = "https://s3.tradingview.com/tv.js";
        script.async = true;
        script.dataset.tradingviewLoader = "true";

        script.onload = resolve;

        script.onerror = () => {
            reject(
                new Error("TradingView library could not be loaded.")
            );
        };

        document.head.appendChild(script);
    });
}

// =========================================
// RENDER MARKET CHART
// =========================================

async function renderMarketChart() {
    if (!chartContainer) return;

    const requestNumber = ++chartRequest;

    chartContainer.innerHTML = `
        <div class="chart-loading">
            Loading ${instrumentNames[selectedSymbol]} chart...
        </div>
    `;

    try {
        await loadTradingViewLibrary();

        if (requestNumber !== chartRequest) return;

        if (!window.TradingView?.widget) {
            throw new Error("TradingView chart library is unavailable.");
        }

        chartContainer.innerHTML = "";

        new window.TradingView.widget({
            autosize: true,
            symbol: selectedSymbol,
            interval: selectedInterval,
            timezone: "Etc/UTC",
            theme: "dark",
            style: "1",
            locale: "en",
            enable_publishing: false,
            allow_symbol_change: false,
            hide_top_toolbar: false,
            hide_legend: false,
            hide_side_toolbar: false,
            save_image: false,
            calendar: false,
            withdateranges: true,
            details: false,
            hotlist: false,
            studies: [
                "Volume@tv-basicstudies"
            ],
            support_host: "https://www.tradingview.com",
            container_id: "market-chart"
        });

        if (chartTitle) {
            chartTitle.textContent =
                instrumentNames[selectedSymbol] || selectedSymbol;
        }

    } catch (error) {
        console.error("Market chart error:", error);

        if (requestNumber !== chartRequest) return;

        chartContainer.innerHTML = `
            <div class="chart-loading">
                Chart unavailable. Check your internet connection and reload the page.
            </div>
        `;
    }
}

// =========================================
// SELECT MARKET
// =========================================

function setSelectedInstrument(symbol) {
    if (!instrumentNames[symbol]) return;

    selectedSymbol = symbol;

    if (symbolSelect) {
        symbolSelect.value = symbol;
    }

    focusButtons.forEach(button => {
        const active = button.dataset.symbol === symbol;

        button.classList.toggle("is-selected", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });

    renderMarketChart();
}

symbolSelect?.addEventListener("change", event => {
    setSelectedInstrument(event.target.value);
});

focusButtons.forEach(button => {
    button.addEventListener("click", () => {
        setSelectedInstrument(button.dataset.symbol);
    });
});

// =========================================
// TIMEFRAME SELECTION
// =========================================

timeframeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const interval = button.dataset.interval;

        if (!interval || interval === selectedInterval) return;

        selectedInterval = interval;

        timeframeButtons.forEach(item => {
            const active = item === button;

            item.classList.toggle("is-active", active);

            item.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        renderMarketChart();
    });
});

// =========================================
// INITIALIZE DASHBOARD
// =========================================

async function initializeDashboard() {
    await loadUser();
    await renderMarketChart();
}

initializeDashboard();

// =========================================
// INITIALIZE ICONS
// =========================================

if (window.lucide?.createIcons) {
    window.lucide.createIcons();
}
