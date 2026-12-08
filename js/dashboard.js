

import { supabase } from "./supabase.js";

// =========================================
// DOM ELEMENTS
// =========================================

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");

const userName = document.getElementById("user-name");
const currentDate = document.getElementById("current-date");

const snapshot = document.getElementById("market-snapshot");
const assetTable = document.getElementById("asset-table-body");
const cryptoMarketValue = document.getElementById("crypto-market-value");

const chartContainer = document.getElementById("market-chart");

// =========================================
// API CONFIGURATION
// =========================================

const API_BASE = "https://api.coingecko.com/api/v3";

let marketChart = null;
let candleSeries = null;

// =========================================
// DATE
// =========================================

if (currentDate) {
    currentDate.textContent = new Date().toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}

// =========================================
// USER INFORMATION
// =========================================

async function loadUser() {

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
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
}

// =========================================
// LOGOUT
// =========================================

document.getElementById("logout-button")?.addEventListener(
    "click",
    async () => {

        const { error } = await supabase.auth.signOut();

        if (error) {
            alert("Unable to sign out. Please try again.");
            return;
        }

        window.location.replace("login.html");
    }
);

// =========================================
// MOBILE SIDEBAR
// =========================================

menuToggle?.addEventListener("click", () => {

    const isOpen = sidebar.classList.toggle("open");

    sidebarOverlay.classList.toggle("open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});

function closeSidebar() {

    sidebar?.classList.remove("open");

    sidebarOverlay?.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");

    menuToggle?.setAttribute("aria-label", "Open navigation");
}

sidebarOverlay?.addEventListener("click", closeSidebar);

sidebar?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
});

// =========================================
// FORMAT CURRENCY
// =========================================

function formatCurrency(value) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(value);

}

// =========================================
// FORMAT PERCENTAGE
// =========================================

function formatPercentage(value) {

    const number = Number(value) || 0;

    const sign = number > 0 ? "+" : "";

    return `${sign}${number.toFixed(2)}%`;

}

// =========================================
// ESCAPE EXTERNAL TEXT
// =========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}

// =========================================
// MARKET SNAPSHOT
// =========================================

function displaySnapshot(assets) {

    if (!snapshot) return;

    snapshot.innerHTML = assets.map(asset => {

        const change = asset.price_change_percentage_24h || 0;

        const changeClass = change >= 0 ? "positive" : "negative";

        const symbol = escapeHTML(asset.symbol.toUpperCase());

        const name = escapeHTML(asset.name);

        return `
            <div class="snapshot-item">

                <div class="asset-name">

                    <span class="asset-symbol">
                        ${symbol.slice(0, 1)}
                    </span>

                    <div>
                        <strong>${name}</strong>
                        <small>${symbol}</small>
                    </div>

                </div>

                <div class="asset-price">

                    <strong>${formatCurrency(asset.current_price)}</strong>

                    <small class="${changeClass}">
                        ${formatPercentage(change)}
                    </small>

                </div>

            </div>
        `;

    }).join("");

}

// =========================================
// MARKET TABLE
// =========================================

function displayAssetTable(assets) {

    if (!assetTable) return;

    assetTable.innerHTML = assets.map(asset => {

        const change = asset.price_change_percentage_24h || 0;

        const changeClass = change >= 0 ? "positive" : "negative";

        const name = escapeHTML(asset.name);

        const symbol = escapeHTML(asset.symbol.toUpperCase());

        return `
            <tr>

                <td class="coin-cell">
                    ${name}
                    <small>${symbol}</small>
                </td>

                <td>${formatCurrency(asset.current_price)}</td>

                <td class="${changeClass}">
                    ${formatPercentage(change)}
                </td>

                <td>
                    ${formatCurrency(asset.market_cap)}
                </td>

                <td class="positive">
                    Available
                </td>

            </tr>
        `;

    }).join("");

}

// =========================================
// LOAD CRYPTOCURRENCY MARKET DATA
// =========================================

async function loadMarketData() {

    try {

        const response = await fetch(
            `${API_BASE}/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana&order=market_cap_desc&per_page=3&page=1&sparkline=false&price_change_percentage=24h`
        );

        if (!response.ok) {
            throw new Error("Market data unavailable");
        }

        const assets = await response.json();

        if (!Array.isArray(assets) || assets.length === 0) {
            throw new Error("No market data returned");
        }

        displaySnapshot(assets);

        displayAssetTable(assets);

    } catch (error) {

        console.error("Market API error:", error);

        if (snapshot) {
            snapshot.textContent = "Market data temporarily unavailable.";
        }

        if (assetTable) {
            assetTable.innerHTML = `
                <tr>
                    <td colspan="5">
                        Unable to retrieve market information.
                    </td>
                </tr>
            `;
        }

    }

}

// =========================================
// LOAD GLOBAL CRYPTO MARKET CAPITALIZATION
// =========================================

async function loadGlobalMarketData() {

    try {

        const response = await fetch(`${API_BASE}/global`);

        if (!response.ok) {
            throw new Error("Global market data unavailable");
        }

        const data = await response.json();

        const marketCap = data.data.total_market_cap.usd;

        if (cryptoMarketValue) {
            cryptoMarketValue.textContent = formatCurrency(marketCap);
        }

    } catch (error) {

        console.error("Global market error:", error);

        if (cryptoMarketValue) {
            cryptoMarketValue.textContent = "Unavailable";
        }

    }

}

// =========================================
// INITIALIZE BITCOIN CANDLESTICK CHART
// =========================================

function initializeBitcoinChart() {

    if (!chartContainer) {
        throw new Error("Bitcoin chart container not found");
    }

    if (!window.LightweightCharts) {
        throw new Error("Lightweight Charts library unavailable");
    }

    // Create chart

    marketChart = LightweightCharts.createChart(chartContainer, {

        width: chartContainer.clientWidth,

        height: chartContainer.clientHeight || 280,

        layout: {
            background: {
                type: LightweightCharts.ColorType.Solid,
                color: "#142238"
            },

            textColor: "#91a3ba"
        },

        grid: {
            vertLines: {
                color: "#253750"
            },

            horzLines: {
                color: "#253750"
            }
        },

        rightPriceScale: {
            borderColor: "#253750"
        },

        timeScale: {
            borderColor: "#253750",
            timeVisible: true,
            secondsVisible: false
        },

        crosshair: {
            mode: LightweightCharts.CrosshairMode.Normal
        },

        localization: {
            priceFormatter: price =>
                "$" + Number(price).toLocaleString("en-US", {
                    maximumFractionDigits: 0
                })
        }

    });

    // Create candlestick series

    candleSeries = marketChart.addCandlestickSeries({

        upColor: "#20c997",

        downColor: "#f06b78",

        borderUpColor: "#20c997",

        borderDownColor: "#f06b78",

        wickUpColor: "#20c997",

        wickDownColor: "#f06b78"

    });

}

// =========================================
// LOAD BITCOIN OHLC DATA
// =========================================

async function loadBitcoinChart() {

    try {

        if (!marketChart) {
            initializeBitcoinChart();
        }

        const response = await fetch(
            `${API_BASE}/coins/bitcoin/ohlc?vs_currency=usd&days=7`
        );

        if (!response.ok) {
            throw new Error("Bitcoin OHLC data unavailable");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("No Bitcoin candlestick data returned");
        }

        // Convert CoinGecko OHLC data into chart format

        const candles = data.map(item => {

            const [
                timestamp,
                open,
                high,
                low,
                close
            ] = item;

            return {
                time: Math.floor(timestamp / 1000),
                open: Number(open),
                high: Number(high),
                low: Number(low),
                close: Number(close)
            };

        }).filter(candle => {

            return (
                Number.isFinite(candle.time) &&
                Number.isFinite(candle.open) &&
                Number.isFinite(candle.high) &&
                Number.isFinite(candle.low) &&
                Number.isFinite(candle.close)
            );

        }).sort((a, b) => a.time - b.time);

        if (candles.length === 0) {
            throw new Error("No valid candlestick data available");
        }

        // Display candlesticks

        candleSeries.setData(candles);

        // Automatically fit the chart to available data

        marketChart.timeScale().fitContent();

        console.log("Bitcoin candlestick chart loaded successfully.");

    } catch (error) {

        console.error("Bitcoin chart error:", error);

        if (chartContainer) {
            chartContainer.innerHTML = `
                <p class="muted">
                    Historical candlestick data is temporarily unavailable.
                    Please try again later.
                </p>
            `;
        }

    }

}

// =========================================
// RESPONSIVE CHART RESIZING
// =========================================

window.addEventListener("resize", () => {

    if (marketChart && chartContainer) {

        marketChart.applyOptions({
            width: chartContainer.clientWidth
        });

    }

});

// =========================================
// INITIALIZE DASHBOARD
// =========================================

async function initializeDashboard() {

    await loadUser();

    await Promise.all([
        loadMarketData(),
        loadGlobalMarketData(),
        loadBitcoinChart()
    ]);

}

// =========================================
// START DASHBOARD
// =========================================

initializeDashboard();

// Refresh market information every 60 seconds

setInterval(() => {

    loadMarketData();

    loadGlobalMarketData();

}, 60000);
