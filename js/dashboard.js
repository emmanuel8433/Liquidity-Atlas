

import { supabase } from "./supabase.js";

// DOM ELEMENTS
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");

const userName = document.getElementById("user-name");
const currentDate = document.getElementById("current-date");

const snapshot = document.getElementById("market-snapshot");
const assetTable = document.getElementById("asset-table-body");
const cryptoMarketValue = document.getElementById("crypto-market-value");

// API CONFIGURATION
const API_BASE = "https://api.coingecko.com/api/v3";

let marketChart = null;

// DATE
currentDate.textContent = new Date().toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }
);

// USER INFORMATION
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

    userName.textContent = name;
}

// LOGOUT
document.getElementById("logout-button").addEventListener(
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

// MOBILE SIDEBAR
menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

sidebarOverlay.addEventListener("click", closeSidebar);
sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
});

// FORMAT CURRENCY
function formatCurrency(value) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(value);

}

// FORMAT PERCENTAGE
function formatPercentage(value) {

    const number = Number(value);

    const sign = number > 0 ? "+" : "";

    return `${sign}${number.toFixed(2)}%`;

}

// MARKET SNAPSHOT
function displaySnapshot(assets) {

    snapshot.innerHTML = assets.map(asset => {

        const change = asset.price_change_percentage_24h || 0;

        const changeClass = change >= 0 ? "positive" : "negative";

        const symbol = asset.symbol.toUpperCase();

        return `
            <div class="snapshot-item">

                <div class="asset-name">

                    <span class="asset-symbol">
                        ${symbol.slice(0, 1)}
                    </span>

                    <div>
                        <strong>${asset.name}</strong>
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

// MARKET TABLE
function displayAssetTable(assets) {

    assetTable.innerHTML = assets.map(asset => {

        const change = asset.price_change_percentage_24h || 0;

        const changeClass = change >= 0 ? "positive" : "negative";

        return `
            <tr>

                <td class="coin-cell">
                    ${asset.name}
                    <small>${asset.symbol.toUpperCase()}</small>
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

// LOAD CRYPTOCURRENCY MARKET DATA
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

        snapshot.textContent = "Market data temporarily unavailable.";

        assetTable.innerHTML = `
            <tr>
                <td colspan="5">
                    Unable to retrieve market information.
                </td>
            </tr>
        `;

    }

}

// LOAD GLOBAL CRYPTO MARKET CAPITALIZATION
async function loadGlobalMarketData() {

    try {

        const response = await fetch(`${API_BASE}/global`);

        if (!response.ok) {
            throw new Error("Global market data unavailable");
        }

        const data = await response.json();

        const marketCap = data.data.total_market_cap.usd;

        cryptoMarketValue.textContent =
            formatCurrency(marketCap);

    } catch (error) {

        console.error("Global market error:", error);

        cryptoMarketValue.textContent = "Unavailable";

    }

}

// BITCOIN HISTORICAL CHART
async function loadBitcoinChart() {

    try {

        const response = await fetch(
            `${API_BASE}/coins/bitcoin/market_chart?vs_currency=usd&days=7`
        );

        if (!response.ok) {
            throw new Error("Chart data unavailable");
        }

        const data = await response.json();

        const labels = data.prices.map(item => {

            return new Date(item[0]).toLocaleDateString(
                "en-US",
                {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit"
                }
            );

        });

        const prices = data.prices.map(item => item[1]);

        const canvas = document.getElementById("market-chart");

        if (!window.Chart || !canvas) {
            throw new Error("Chart library unavailable");
        }

        if (marketChart) {
            marketChart.destroy();
        }

        marketChart = new Chart(canvas, {

            type: "line",

            data: {
                labels,

                datasets: [{
                    label: "Bitcoin Price (USD)",

                    data: prices,

                    borderColor: "#4caeff",

                    backgroundColor: "rgba(76,174,255,0.10)",

                    borderWidth: 2,

                    fill: true,

                    tension: 0.35,

                    pointRadius: 0,

                    pointHoverRadius: 5
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {
                        callbacks: {
                            label: context =>
                                formatCurrency(context.parsed.y)
                        }
                    }

                },

                scales: {

                    x: {
                        ticks: {
                            color: "#91a3ba",
                            maxTicksLimit: 7
                        },

                        grid: {
                            display: false
                        }
                    },

                    y: {
                        ticks: {
                            color: "#91a3ba",

                            callback: value =>
                                "$" + Number(value).toLocaleString()
                        },

                        grid: {
                            color: "#253750"
                        }
                    }

                }

            }

        });

    } catch (error) {

        console.error("Bitcoin chart error:", error);

        document.querySelector(".chart-container").innerHTML =
            '<p class="muted">Historical chart data is temporarily unavailable.</p>';

    }

}

// INITIALIZE DASHBOARD
async function initializeDashboard() {

    await loadUser();

    await Promise.all([
        loadMarketData(),
        loadGlobalMarketData(),
        loadBitcoinChart()
    ]);

}

// START
initializeDashboard();

// Refresh current market information every 60 seconds
setInterval(() => {

    loadMarketData();
    loadGlobalMarketData();

}, 60000);
