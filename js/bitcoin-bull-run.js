
/* =====================================================
   LIQUIDITY ATLAS
   BITCOIN BULL RUN INTELLIGENCE
   Visual Market Intelligence Engine
===================================================== */

const API = "https://api.coingecko.com/api/v3";
const BINANCE_API = "https://api.binance.com/api/v3";
const MEMPOOL_API = "https://mempool.space/api";

const HALVING_BLOCK = 1050000;
const HALVING_SECONDS_PER_BLOCK = 600;

let cycleChart = null;
let liquidityChart = null;
let extraVolumeChart = null;

let bitcoinHistory = [];
let marketData = null;
let globalMarketData = null;
let altcoinData = [];
let stablecoinMarketCap = null;
let estimatedHalvingDate = null;
let predictionData = null;
let marketAlerts = [];

let countdownInterval = null;
let blockRefreshInterval = null;
let notificationPermission = "default";

const $ = id => document.getElementById(id);

function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
}

function formatUSD(value) {
    if (!Number.isFinite(Number(value))) return "--";

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(Number(value));
}

function formatCompactUSD(value) {
    if (!Number.isFinite(Number(value))) return "--";

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        notation: "compact",
        maximumFractionDigits: 2
    }).format(Number(value));
}

function formatPercentage(value) {
    if (!Number.isFinite(Number(value))) return "--";

    const number = Number(value);

    return `${number > 0 ? "+" : ""}${number.toFixed(2)}%`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// =====================================================
// VISUAL DESIGN SYSTEM
// Adds styling for the intelligence components.
// =====================================================

function injectIntelligenceStyles() {
    if ($("la-visual-styles")) return;

    const style = document.createElement("style");
    style.id = "la-visual-styles";

    style.textContent = `
        .la-dashboard-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
            margin-top: 18px;
        }

        .la-dashboard-grid.four {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .la-panel {
            min-width: 0;
            padding: 20px;
            background: #0A1B2E;
            border: 1px solid #203A56;
            border-radius: 9px;
        }

        .la-panel-title {
            color: #8FA6C0;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .la-panel-value {
            display: block;
            margin-top: 12px;
            color: #F1F6FC;
            font-size: 24px;
            font-weight: 700;
            overflow-wrap: anywhere;
        }

        .la-panel-subtitle {
            margin-top: 8px;
            color: #8298B1;
            font-size: 11px;
            line-height: 1.6;
        }

        .la-positive {
            color: #35D6A3 !important;
        }

        .la-negative {
            color: #F07884 !important;
        }

        .la-neutral {
            color: #91B9E5 !important;
        }

        .la-score-layout {
            display: grid;
            grid-template-columns: minmax(150px, .8fr) 1.2fr;
            align-items: center;
            gap: 25px;
        }

        .la-score-gauge {
            width: 165px;
            height: 165px;
            margin: 10px auto;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background:
                radial-gradient(circle, #0A1B2E 60%, transparent 61%),
                conic-gradient(
                    #3997E8 var(--score, 0%),
                    #203A56 0
                );
            position: relative;
        }

        .la-score-gauge-inner {
            text-align: center;
        }

        .la-score-gauge strong {
            display: block;
            color: #F3F8FF;
            font-size: 34px;
            line-height: 1.2;
        }

        .la-score-gauge span {
            color: #91A7C0;
            font-size: 10px;
        }

        .la-score-phase {
            color: #EAF3FF;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.4;
        }

        .la-score-description {
            margin-top: 12px;
            color: #8FA5BD;
            font-size: 12px;
            line-height: 1.8;
        }

        .la-score-meter {
            height: 7px;
            margin-top: 17px;
            overflow: hidden;
            background: #1B3047;
            border-radius: 20px;
        }

        .la-score-meter span {
            display: block;
            width: 0;
            height: 100%;
            background: linear-gradient(90deg, #2768A7, #58B1FF);
            border-radius: inherit;
            transition: width .5s ease;
        }

        .la-indicator-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
            margin: 18px 0;
        }

        .la-indicator-card {
            padding: 18px;
            min-width: 0;
            background: #0A1B2E;
            border: 1px solid #203A56;
            border-radius: 8px;
        }

        .la-indicator-card label {
            display: block;
            color: #8298B1;
            font-size: 10px;
            letter-spacing: .7px;
        }

        .la-indicator-card strong {
            display: block;
            margin-top: 10px;
            color: #EDF5FF;
            font-size: 20px;
            overflow-wrap: anywhere;
        }

        .la-indicator-card small {
            display: block;
            margin-top: 8px;
            color: #8298B1;
            font-size: 10px;
        }

        .la-meter {
            height: 6px;
            margin-top: 13px;
            background: #203A56;
            border-radius: 20px;
            overflow: hidden;
        }

        .la-meter span {
            display: block;
            height: 100%;
            width: 0;
            background: #4A9DE7;
            border-radius: inherit;
            transition: width .4s ease;
        }

        .la-workspace-note {
            margin-top: 17px;
            color: #758BA4;
            font-size: 11px;
            line-height: 1.7;
        }

        .la-table-shell {
            width: 100%;
            overflow-x: auto;
            margin-top: 15px;
            background: #0A1B2E;
            border: 1px solid #203A56;
            border-radius: 8px;
        }

        .la-table {
            width: 100%;
            min-width: 650px;
            border-collapse: collapse;
            text-align: left;
        }

        .la-table th {
            padding: 15px;
            background: #10263F;
            color: #8299B4;
            font-size: 10px;
            letter-spacing: .8px;
            white-space: nowrap;
        }

        .la-table td {
            padding: 15px;
            color: #B8C7D9;
            font-size: 12px;
            border-top: 1px solid #203A56;
            white-space: nowrap;
        }

        .la-table tbody tr:hover {
            background: rgba(47, 104, 157, .12);
        }

        .la-table strong {
            color: #EDF4FC;
        }

        .la-score-cell {
            min-width: 90px;
        }

        .la-score-cell strong {
            display: block;
            margin-bottom: 7px;
        }

        .la-score-cell .la-meter {
            margin-top: 0;
            width: 75px;
        }

        .la-asset-name {
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .la-asset-name small {
            color: #8298B1;
            font-size: 10px;
        }

        .la-tag {
            display: inline-block;
            padding: 5px 8px;
            border-radius: 4px;
            background: #193B60;
            color: #A8D2FF;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: .5px;
        }

        .la-tag.positive {
            background: rgba(40, 201, 151, .12);
            color: #40D6A5;
        }

        .la-tag.negative {
            background: rgba(239, 100, 117, .12);
            color: #F07884;
        }

        .la-alert-controls {
            display: flex;
            align-items: center;
            gap: 15px;
            flex-wrap: wrap;
            margin-bottom: 18px;
        }

        .la-action-button {
            padding: 11px 15px;
            background: #1C568A;
            border: 1px solid #347AB5;
            border-radius: 6px;
            color: white;
            font-size: 11px;
            cursor: pointer;
        }

        .la-action-button:hover {
            background: #276DA9;
        }

        .la-alert-list {
            display: grid;
            gap: 10px;
        }

        .la-alert-item {
            display: grid;
            grid-template-columns: 4px 1fr;
            gap: 14px;
            padding: 15px;
            background: #10263F;
            border: 1px solid #254361;
            border-radius: 7px;
        }

        .la-alert-indicator {
            background: #E5A344;
            border-radius: 5px;
        }

        .la-alert-item.positive .la-alert-indicator {
            background: #28C997;
        }

        .la-alert-item.negative .la-alert-indicator {
            background: #EF6475;
        }

        .la-alert-item strong {
            color: #EDF4FC;
            font-size: 12px;
        }

        .la-alert-item p {
            margin: 7px 0;
            color: #A5B7CA;
            font-size: 11px;
            line-height: 1.6;
        }

        .la-alert-item small {
            color: #7188A2;
            font-size: 10px;
        }

        .la-empty-state {
            padding: 22px;
            color: #8298B1;
            font-size: 12px;
            text-align: center;
        }

        .la-chart-box {
            min-width: 0;
            margin-top: 16px;
            padding: 17px;
            background: #091827;
            border: 1px solid #203A56;
            border-radius: 8px;
        }

        .la-chart-heading {
            color: #AFC5DD;
            font-size: 11px;
            font-weight: 700;
        }

        .la-chart-container {
            height: 260px;
            width: 100%;
            margin-top: 15px;
        }

        @media(max-width: 1050px) {
            .la-dashboard-grid.four {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media(max-width: 760px) {
            .la-score-layout {
                grid-template-columns: 1fr;
            }

            .la-indicator-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media(max-width: 480px) {
            .la-dashboard-grid,
            .la-dashboard-grid.four,
            .la-indicator-grid {
                grid-template-columns: 1fr;
            }

            .la-panel {
                padding: 16px;
            }
        }
    `;

    document.head.appendChild(style);
}

// =====================================================
// API REQUESTS
// =====================================================

async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}

async function fetchCoinGecko(endpoint) {
    return fetchJSON(`${API}${endpoint}`);
}

// =====================================================
// INTERNAL NAVIGATION
// =====================================================

function initializeInternalNavigation() {
    const buttons = document.querySelectorAll(".intel-nav-btn");
    const views = document.querySelectorAll(".intel-view");

    if (!buttons.length || !views.length) return;

    function activateView(name) {
        views.forEach(view => {
            const active = view.id === `view-${name}`;
            view.classList.toggle("active", active);
            view.hidden = !active;
        });

        buttons.forEach(button => {
            const active = button.dataset.view === name;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        requestAnimationFrame(() => {
            resizeCharts();

            if (name === "liquidity") {
                displayExtraVolumeChart();
            }
        });
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            activateView(button.dataset.view);
        });
    });

    activateView("overview");
}

// =====================================================
// BUILD WORKSPACES
// =====================================================

function initializeIntelligenceSections() {
    renderPredictorSection();
    renderLiquiditySection();
    renderCycleComparisonSection();
    renderAltcoinSection();
    renderAlertsSection();

    $("la-enable-notifications")?.addEventListener(
        "click",
        enableBrowserNotifications
    );
}

function renderPredictorSection() {
    const container = $("la-predictor-section");
    if (!container) return;

    container.innerHTML = `
        <div class="la-panel">

            <div class="la-score-layout">

                <div>
                    <div class="la-panel-title">Bull Market Condition Score</div>

                    <div class="la-score-gauge" id="la-score-gauge"
                         style="--score: 0%">
                        <div class="la-score-gauge-inner">
                            <strong id="la-bull-score">--</strong>
                            <span>OUT OF 100</span>
                        </div>
                    </div>
                </div>

                <div>
                    <div class="la-panel-title">CURRENT MARKET PHASE</div>

                    <div class="la-score-phase" id="la-bull-phase">
                        Awaiting market data
                    </div>

                    <p class="la-score-description" id="la-bull-explanation">
                        Market indicators will appear here when data is available.
                    </p>

                    <div class="la-score-meter">
                        <span id="la-bull-progress"></span>
                    </div>

                    <div class="la-panel-subtitle">
                        Condition score: 0–100
                    </div>
                </div>

            </div>
        </div>

        <div class="la-dashboard-grid">

            <div class="la-panel">
                <div class="la-panel-title">Post-halving Scenario Window</div>
                <strong class="la-panel-value" id="la-bull-window">--</strong>
                <p class="la-panel-subtitle">
                    An illustrative 6–18 month post-halving period, not a forecast.
                </p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Evidence Confidence</div>
                <strong class="la-panel-value" id="la-bull-confidence">--</strong>
                <p class="la-panel-subtitle" id="la-bull-confidence-note">
                    Based on the availability of selected market indicators.
                </p>
            </div>

        </div>

        <div class="la-panel" style="margin-top:16px">
            <div class="la-panel-title">MODEL COMPONENTS</div>
            <div id="la-predictor-components" class="la-indicator-grid">
                <div class="la-empty-state">Waiting for market data.</div>
            </div>
        </div>

        <p class="la-workspace-note">
            This is a transparent rule-based market-condition model.
            Its score is not a probability, guaranteed forecast or trading signal.
        </p>
    `;
}

function renderLiquiditySection() {
    const container = $("la-liquidity-section");
    if (!container) return;

    container.innerHTML = `
        <div class="la-dashboard-grid four">

            <div class="la-panel">
                <div class="la-panel-title">30-Day Average Volume</div>
                <strong class="la-panel-value" id="la-average-volume">--</strong>
                <p class="la-panel-subtitle">Daily BTC/USDT quote volume</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Stablecoin Market Cap</div>
                <strong class="la-panel-value" id="la-stablecoin-cap">--</strong>
                <p class="la-panel-subtitle">Selected major stablecoins</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">7-Day Volume Trend</div>
                <strong class="la-panel-value" id="la-volume-trend">--</strong>
                <p class="la-panel-subtitle">Compared with 30-day average</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Exchange Net Flows</div>
                <strong class="la-panel-value" style="font-size:17px">
                    Not connected
                </strong>
                <p class="la-panel-subtitle">Requires an on-chain data provider</p>
            </div>

        </div>

        <div class="la-chart-box">
            <div class="la-chart-heading">BITCOIN DAILY TRADING VOLUME</div>
            <div id="la-volume-history-chart" class="la-chart-container"></div>
        </div>

        <div class="la-panel" style="margin-top:16px">
            <div class="la-panel-title">Volume Analysis</div>
            <p id="la-capital-interpretation" class="la-panel-subtitle">
                Waiting for market data.
            </p>
        </div>

        <p class="la-workspace-note">
            Trading volume measures reported exchange activity. It does not directly
            measure global financial liquidity, order-book depth or net capital inflows.
        </p>
    `;
}

function renderCycleComparisonSection() {
    const container = $("la-cycle-comparison-section");
    if (!container) return;

    container.innerHTML = `
        <div class="la-dashboard-grid four" id="la-cycle-summary">

            <div class="la-panel">
                <div class="la-panel-title">First Halving</div>
                <strong class="la-panel-value">2012</strong>
                <p class="la-panel-subtitle">Historical cycle</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Second Halving</div>
                <strong class="la-panel-value">2016</strong>
                <p class="la-panel-subtitle">Historical cycle</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Third Halving</div>
                <strong class="la-panel-value">2020</strong>
                <p class="la-panel-subtitle">Historical cycle</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Fourth Halving</div>
                <strong class="la-panel-value">2024</strong>
                <p class="la-panel-subtitle">Most recent halving</p>
            </div>

        </div>

        <div class="la-table-shell">
            <table class="la-table">
                <thead>
                    <tr>
                        <th>CYCLE</th>
                        <th>HALVING DATE</th>
                        <th>BTC PRICE</th>
                        <th>180-DAY RETURN</th>
                        <th>365-DAY RETURN</th>
                    </tr>
                </thead>
                <tbody id="la-cycle-table">
                    <tr>
                        <td colspan="5">Loading historical comparisons...</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <p class="la-workspace-note">
            Historical returns are measured from the first available daily candle
            on or after the halving date. Past performance does not establish future results.
        </p>
    `;
}

function renderAltcoinSection() {
    const container = $("la-altcoin-section");
    if (!container) return;

    container.innerHTML = `
        <div class="la-dashboard-grid four">

            <div class="la-panel">
                <div class="la-panel-title">Assets Screened</div>
                <strong class="la-panel-value" id="la-assets-screened">--</strong>
                <p class="la-panel-subtitle">Retrieved market assets</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Top Momentum Score</div>
                <strong class="la-panel-value" id="la-top-score">--</strong>
                <p class="la-panel-subtitle">Highest screening score</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Positive 7-Day Assets</div>
                <strong class="la-panel-value" id="la-positive-assets">--</strong>
                <p class="la-panel-subtitle">Among displayed assets</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Scanner Status</div>
                <strong class="la-panel-value" id="la-scanner-status"
                        style="font-size:17px">Loading</strong>
                <p class="la-panel-subtitle">Market data connection</p>
            </div>

        </div>

        <div class="la-table-shell">
            <table class="la-table">
                <thead>
                    <tr>
                        <th>ASSET</th>
                        <th>PRICE</th>
                        <th>24H CHANGE</th>
                        <th>7D CHANGE</th>
                        <th>VOLUME</th>
                        <th>MOMENTUM SCORE</th>
                    </tr>
                </thead>
                <tbody id="la-altcoin-table">
                    <tr>
                        <td colspan="6">Loading altcoin market data...</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <p class="la-workspace-note">
            Scores rank selected momentum and activity conditions.
            They are not buy recommendations or predictions of future returns.
        </p>
    `;
}

function renderAlertsSection() {
    const container = $("la-alerts-section");
    if (!container) return;

    container.innerHTML = `
        <div class="la-dashboard-grid">

            <div class="la-panel">
                <div class="la-panel-title">Alert Monitoring</div>
                <strong class="la-panel-value" id="la-alert-count">0</strong>
                <p class="la-panel-subtitle">Conditions detected during this session</p>
            </div>

            <div class="la-panel">
                <div class="la-panel-title">Notification Permission</div>
                <strong class="la-panel-value" id="la-notification-status"
                        style="font-size:17px">Not enabled</strong>
                <p class="la-panel-subtitle">Optional browser notifications</p>
            </div>

        </div>

        <div class="la-panel" style="margin-top:16px">

            <div class="la-alert-controls">
                <button class="la-action-button"
                        id="la-enable-notifications" type="button">
                    Enable Browser Notifications
                </button>
                <span class="la-panel-subtitle">
                    Notifications require browser permission.
                </span>
            </div>

            <div class="la-panel-title">RECENT MARKET ALERTS</div>

            <div id="la-alert-list" class="la-alert-list">
                <div class="la-empty-state">
                    Waiting for market analysis.
                </div>
            </div>

        </div>

        <p class="la-workspace-note">
            Alerts are evaluated while this page is open. This is not a
            continuous background monitoring service.
        </p>
    `;

    $("la-enable-notifications")?.addEventListener(
        "click",
        enableBrowserNotifications
    );
}

// =====================================================
// MARKET OVERVIEW
// =====================================================

async function loadBitcoinOverview() {
    const assets = await fetchCoinGecko(
        "/coins/markets?vs_currency=usd&ids=bitcoin&price_change_percentage=24h"
    );

    if (!Array.isArray(assets) || !assets.length) {
        throw new Error("Bitcoin market data unavailable.");
    }

    marketData = assets[0];

    setText("btc-price", formatUSD(marketData.current_price));
    setText("btc-market-cap", formatCompactUSD(marketData.market_cap));
    setText("btc-volume", formatCompactUSD(marketData.total_volume));

    const change = Number(marketData.price_change_percentage_24h);
    const changeElement = $("btc-price-change");

    if (changeElement) {
        changeElement.textContent = `${formatPercentage(change)} over 24 hours`;
        changeElement.style.color = change >= 0 ? "#28C997" : "#EF6475";
    }

    console.log("Bitcoin overview loaded.");
}

async function loadGlobalMarketData() {
    const result = await fetchCoinGecko("/global");

    globalMarketData = result.data;

    if (!globalMarketData) {
        throw new Error("Global market data unavailable.");
    }

    const dominance = Number(globalMarketData.market_cap_percentage?.btc);

    if (Number.isFinite(dominance)) {
        setText("btc-dominance", `${dominance.toFixed(2)}%`);
    }
}

// =====================================================
// BITCOIN HISTORICAL DATA
// =====================================================

async function loadBitcoinHistory() {
    const startDate = Date.UTC(2017, 7, 17);
    const oneDay = 86400000;
    let startTime = startDate;

    const collected = [];

    for (let page = 0; page < 8; page++) {
        const url =
            `${BINANCE_API}/klines` +
            `?symbol=BTCUSDT&interval=1d&limit=1000&startTime=${startTime}`;

        const candles = await fetchJSON(url);

        if (!Array.isArray(candles) || !candles.length) break;

        collected.push(...candles);

        startTime = Number(candles[candles.length - 1][0]) + oneDay;

        if (candles.length < 1000 || startTime > Date.now()) break;
    }

    bitcoinHistory = [
        ...new Map(
            collected.map(candle => {
                const timestamp = Number(candle[0]);

                return [
                    Math.floor(timestamp / 1000),
                    {
                        time: Math.floor(timestamp / 1000),
                        price: Number(candle[4]),
                        volume: Number(candle[7]),
                        date: new Date(timestamp).toISOString().slice(0, 10)
                    }
                ];
            })
        ).values()
    ]
        .sort((a, b) => a.time - b.time)
        .filter(item =>
            Number.isFinite(item.price) &&
            Number.isFinite(item.volume) &&
            item.price > 0
        );

    if (bitcoinHistory.length < 220) {
        throw new Error("Insufficient daily history for technical analysis.");
    }

    console.log(`Loaded ${bitcoinHistory.length} BTC daily candles.`);
}

// =====================================================
// CHART ENGINE
// =====================================================

function createChart(containerId, height = 300) {
    const container = $(containerId);

    if (!container || !window.LightweightCharts) {
        throw new Error(`Chart unavailable: ${containerId}`);
    }

    return LightweightCharts.createChart(container, {
        width: Math.max(container.clientWidth, 300),
        height,

        layout: {
            background: {
                type: LightweightCharts.ColorType.Solid,
                color: "#091827"
            },
            textColor: "#91A7C0"
        },

        grid: {
            vertLines: { color: "#1B344E" },
            horzLines: { color: "#1B344E" }
        },

        rightPriceScale: {
            borderColor: "#29435E"
        },

        timeScale: {
            borderColor: "#29435E",
            timeVisible: false
        },

        crosshair: {
            mode: LightweightCharts.CrosshairMode.Normal
        }
    });
}

// =====================================================
// TECHNICAL INDICATORS
// =====================================================

function calculateMovingAverage(data, period = 200) {
    if (data.length < period) return null;

    const recent = data.slice(-period);

    return recent.reduce((sum, item) => sum + item.price, 0) / period;
}

function calculateMovingAverageSeries(data, period = 200) {
    if (data.length < period) return [];

    const output = [];
    let total = 0;

    for (let i = 0; i < data.length; i++) {
        total += data[i].price;

        if (i >= period) {
            total -= data[i - period].price;
        }

        if (i >= period - 1) {
            output.push({
                time: data[i].time,
                value: total / period
            });
        }
    }

    return output;
}

function calculateRSI(data, period = 14) {
    if (data.length <= period) return null;

    let averageGain = 0;
    let averageLoss = 0;

    for (let i = 1; i <= period; i++) {
        const change = data[i].price - data[i - 1].price;

        averageGain += Math.max(change, 0);
        averageLoss += Math.max(-change, 0);
    }

    averageGain /= period;
    averageLoss /= period;

    for (let i = period + 1; i < data.length; i++) {
        const change = data[i].price - data[i - 1].price;

        averageGain =
            (averageGain * (period - 1) + Math.max(change, 0)) / period;

        averageLoss =
            (averageLoss * (period - 1) + Math.max(-change, 0)) / period;
    }

    if (averageLoss === 0) {
        return averageGain === 0 ? 50 : 100;
    }

    const rs = averageGain / averageLoss;

    return 100 - (100 / (1 + rs));
}

// =====================================================
// OVERVIEW CYCLE CHART
// =====================================================

function displayCycleChart() {
    if (!bitcoinHistory.length || !$("btc-cycle-chart")) return;

    if (cycleChart) cycleChart.remove();

    cycleChart = createChart("btc-cycle-chart", 340);

    const priceSeries = cycleChart.addAreaSeries({
        lineColor: "#64A5EA",
        topColor: "rgba(100,165,234,0.30)",
        bottomColor: "rgba(100,165,234,0.02)",
        lineWidth: 2,

        priceFormat: {
            type: "custom",
            formatter: price => formatCompactUSD(price)
        }
    });

    priceSeries.setData(
        bitcoinHistory.map(item => ({
            time: item.time,
            value: item.price
        }))
    );

    const averageSeries = cycleChart.addLineSeries({
        color: "#E6A23C",
        lineWidth: 2,
        title: "200 DMA",
        priceLineVisible: false
    });

    averageSeries.setData(
        calculateMovingAverageSeries(bitcoinHistory, 200)
    );

    cycleChart.timeScale().fitContent();
}

// =====================================================
// TECHNICAL INDICATOR DASHBOARD
// =====================================================

function initializeIndicatorVisuals() {
    const section = document.querySelector("#view-indicators .signals-section");

    if (!section || $("la-indicator-visuals")) return;

    const visual = document.createElement("div");
    visual.id = "la-indicator-visuals";

    visual.innerHTML = `
        <div class="la-indicator-grid">

            <div class="la-indicator-card">
                <label>RSI (14)</label>
                <strong id="la-indicator-rsi">--</strong>
                <div class="la-meter">
                    <span id="la-rsi-meter"></span>
                </div>
                <small id="la-rsi-label">Waiting for data</small>
            </div>

            <div class="la-indicator-card">
                <label>200-DAY MOVING AVERAGE</label>
                <strong id="la-indicator-ma">--</strong>
                <small id="la-ma-label">Waiting for data</small>
            </div>

            <div class="la-indicator-card">
                <label>30-DAY PRICE RETURN</label>
                <strong id="la-indicator-return">--</strong>
                <small>Recent price performance</small>
            </div>

        </div>
    `;

    const table = section.querySelector(".table-wrapper");
    section.insertBefore(visual, table || null);
}

function displayMarketSignals() {
    if (!marketData || !bitcoinHistory.length) return null;

    const current = bitcoinHistory.at(-1);
    const movingAverage = calculateMovingAverage(bitcoinHistory, 200);
    const rsi = calculateRSI(bitcoinHistory, 14);

    const dominance = Number(globalMarketData?.market_cap_percentage?.btc);

    const price30DaysAgo = bitcoinHistory.at(-31)?.price;

    const return30 = price30DaysAgo
        ? ((current.price - price30DaysAgo) / price30DaysAgo) * 100
        : null;

    const aboveMA = movingAverage !== null && current.price > movingAverage;

    const rsiCondition = rsi === null
        ? "Unavailable"
        : rsi >= 70
            ? "Overbought"
            : rsi <= 30
                ? "Oversold"
                : "Neutral";

    const signals = [
        {
            name: "200-Day Moving Average",
            value: movingAverage === null ? "--" : formatUSD(movingAverage),
            condition: movingAverage === null
                ? "Unavailable"
                : aboveMA ? "Above average" : "Below average"
        },
        {
            name: "RSI (14)",
            value: rsi === null ? "--" : rsi.toFixed(2),
            condition: rsiCondition
        },
        {
            name: "Bitcoin Dominance",
            value: Number.isFinite(dominance)
                ? `${dominance.toFixed(2)}%`
                : "--",
            condition: Number.isFinite(dominance) ? "Measured" : "Unavailable"
        },
        {
            name: "24H Trading Volume",
            value: formatCompactUSD(marketData.total_volume),
            condition: "Reported volume"
        }
    ];

    const tbody = $("bull-signals-body");

    if (tbody) {
        tbody.innerHTML = signals.map(signal => `
            <tr>
                <td>${escapeHTML(signal.name)}</td>
                <td>${escapeHTML(signal.value)}</td>
                <td>${escapeHTML(signal.condition)}</td>
            </tr>
        `).join("");
    }

    setText("la-indicator-rsi", rsi === null ? "--" : rsi.toFixed(2));
    setText("la-indicator-ma", formatUSD(movingAverage));
    setText("la-indicator-return", formatPercentage(return30));

    setText(
        "la-rsi-label",
        rsiCondition
    );

    setText(
        "la-ma-label",
        movingAverage === null
            ? "Insufficient data"
            : aboveMA
                ? "Price above 200 DMA"
                : "Price below 200 DMA"
    );

    const rsiMeter = $("la-rsi-meter");

    if (rsiMeter && rsi !== null) {
        rsiMeter.style.width = `${Math.min(100, Math.max(0, rsi))}%`;
        rsiMeter.style.background =
            rsi >= 70 ? "#E6A23C" :
            rsi <= 30 ? "#EF6475" : "#3997E8";
    }

    return {
        currentPrice: current.price,
        movingAverage,
        rsi,
        dominance,
        return30,
        aboveMA
    };
}

// =====================================================
// OVERVIEW VOLUME CHART
// =====================================================

function displayVolumeChart() {
    if (!$("btc-liquidity-chart") || !bitcoinHistory.length) return;

    if (liquidityChart) liquidityChart.remove();

    liquidityChart = createChart("btc-liquidity-chart", 250);

    const series = liquidityChart.addAreaSeries({
        lineColor: "#4B9DCE",
        topColor: "rgba(75,157,206,0.35)",
        bottomColor: "rgba(75,157,206,0.02)",
        lineWidth: 2,

        priceFormat: {
            type: "custom",
            formatter: value => formatCompactUSD(value)
        }
    });

    series.setData(
        bitcoinHistory.slice(-30).map(item => ({
            time: item.time,
            value: item.volume
        }))
    );

    liquidityChart.timeScale().fitContent();

    setText(
        "liquidity-insight",
        "Daily BTC/USDT trading volume over the last 30 days. This measures reported exchange activity, not global financial liquidity or net capital inflows."
    );
}

// =====================================================
// HALVING COUNTDOWN
// =====================================================

async function initializeCountdown() {
    async function updateBlockHeight() {
        try {
            const response = await fetch(`${MEMPOOL_API}/blocks/tip/height`);

            if (!response.ok) throw new Error("Block height unavailable.");

            const height = Number(await response.text());

            if (!Number.isFinite(height) || height <= 0) {
                throw new Error("Invalid Bitcoin block height.");
            }

            const remainingBlocks = HALVING_BLOCK - height;

            if (remainingBlocks <= 0) {
                estimatedHalvingDate = new Date();

                setText("countdown-title", "Halving block reached");
                setText(
                    "countdown-description",
                    "Bitcoin has reached its scheduled halving block."
                );

                return;
            }

            const remainingSeconds = remainingBlocks * HALVING_SECONDS_PER_BLOCK;

            estimatedHalvingDate = new Date(
                Date.now() + remainingSeconds * 1000
            );

            setText("countdown-title", "Next Bitcoin Halving");

            setText(
                "countdown-description",
                `${remainingBlocks.toLocaleString()} blocks remaining.`
            );

            setText(
                "target-date",
                `${estimatedHalvingDate.toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                })} | Block ${height.toLocaleString()}`
            );

            if (predictionData) updateBullMarketWindow();

        } catch (error) {
            console.error("Countdown error:", error);

            estimatedHalvingDate = null;

            setText("countdown-title", "Countdown unavailable");
            setText("countdown-description", "Unable to retrieve Bitcoin block height.");
            setText("target-date", "Unavailable");
        }
    }

    function updateTimer() {
        if (!estimatedHalvingDate) {
            [
                "countdown-days",
                "countdown-hours",
                "countdown-minutes",
                "countdown-seconds"
            ].forEach(id => setText(id, "--"));

            return;
        }

        let seconds = Math.max(
            0,
            Math.floor((estimatedHalvingDate.getTime() - Date.now()) / 1000)
        );

        const days = Math.floor(seconds / 86400);
        seconds %= 86400;

        const hours = Math.floor(seconds / 3600);
        seconds %= 3600;

        const minutes = Math.floor(seconds / 60);
        seconds %= 60;

        setText("countdown-days", String(days));
        setText("countdown-hours", String(hours).padStart(2, "0"));
        setText("countdown-minutes", String(minutes).padStart(2, "0"));
        setText("countdown-seconds", String(seconds).padStart(2, "0"));
    }

    await updateBlockHeight();
    updateTimer();

    clearInterval(countdownInterval);
    clearInterval(blockRefreshInterval);

    countdownInterval = setInterval(updateTimer, 1000);

    blockRefreshInterval = setInterval(async () => {
        await updateBlockHeight();
        updateTimer();
    }, 60000);
}

// =====================================================
// LIQUIDITY INTELLIGENCE
// =====================================================

async function loadLiquidityIntelligence() {
    if (!bitcoinHistory.length) {
        throw new Error("Bitcoin volume history unavailable.");
    }

    const last30 = bitcoinHistory.slice(-30);
    const last7 = bitcoinHistory.slice(-7);

    const average30 =
        last30.reduce((sum, item) => sum + item.volume, 0) / last30.length;

    const average7 =
        last7.reduce((sum, item) => sum + item.volume, 0) / last7.length;

    const volumeChange = average30 > 0
        ? ((average7 - average30) / average30) * 100
        : null;

    setText("la-average-volume", formatCompactUSD(average30));

    setText(
        "la-volume-trend",
        volumeChange === null ? "--" : formatPercentage(volumeChange)
    );

    const trendElement = $("la-volume-trend");

    if (trendElement && volumeChange !== null) {
        trendElement.classList.toggle("la-positive", volumeChange >= 0);
        trendElement.classList.toggle("la-negative", volumeChange < 0);
    }

    try {
        const stablecoins = await fetchCoinGecko(
            "/coins/markets?vs_currency=usd&ids=tether,usd-coin,dai,ethena-usde,usds"
        );

        stablecoinMarketCap = stablecoins.reduce(
            (sum, coin) => sum + Number(coin.market_cap || 0),
            0
        );

        setText("la-stablecoin-cap", formatCompactUSD(stablecoinMarketCap));

    } catch (error) {
        console.error("Stablecoin data unavailable:", error);
        setText("la-stablecoin-cap", "Unavailable");
    }

    let interpretation =
        "Trading volume is available, but exchange net-flow data is not connected.";

    if (volumeChange !== null) {
        if (volumeChange > 15) {
            interpretation =
                "Recent Bitcoin trading activity is above its 30-day average. This indicates increased activity, but does not establish net capital inflows.";
        } else if (volumeChange < -15) {
            interpretation =
                "Recent Bitcoin trading activity is below its 30-day average. Reported exchange activity has slowed.";
        } else {
            interpretation =
                "Recent Bitcoin trading activity is relatively close to its 30-day average.";
        }
    }

    setText("la-capital-interpretation", interpretation);
}

// =====================================================
// BULL MARKET CONDITION MODEL
// =====================================================

function calculateBullMarketPrediction() {
    if (bitcoinHistory.length < 220 || !marketData) {
        throw new Error("Insufficient data for the market model.");
    }

    const current = bitcoinHistory.at(-1);
    const movingAverage = calculateMovingAverage(bitcoinHistory, 200);
    const rsi = calculateRSI(bitcoinHistory, 14);

    const oldAverage = calculateMovingAverage(
        bitcoinHistory.slice(0, -30),
        200
    );

    const price30DaysAgo = bitcoinHistory.at(-31)?.price;

    const return30 = price30DaysAgo
        ? ((current.price - price30DaysAgo) / price30DaysAgo) * 100
        : null;

    const aboveMA = movingAverage !== null && current.price > movingAverage;
    const risingMA = oldAverage !== null && movingAverage > oldAverage;

    const averageVolume30 = bitcoinHistory
        .slice(-30)
        .reduce((sum, item) => sum + item.volume, 0) / 30;

    const averageVolume7 = bitcoinHistory
        .slice(-7)
        .reduce((sum, item) => sum + item.volume, 0) / 7;

    const dominance = Number(globalMarketData?.market_cap_percentage?.btc);

    let score = 0;
    const reasons = [];

    if (aboveMA) {
        score += 25;
        reasons.push("Price is above its 200-day moving average.");
    } else {
        reasons.push("Price is below its 200-day moving average.");
    }

    if (risingMA) {
        score += 15;
        reasons.push("The 200-day moving average is rising.");
    } else {
        reasons.push("The 200-day moving average is not rising.");
    }

    if (rsi >= 50 && rsi < 70) {
        score += 15;
        reasons.push("RSI shows positive but not extreme momentum.");
    } else if (rsi >= 40 && rsi < 50) {
        score += 8;
        reasons.push("RSI indicates recovering momentum.");
    } else if (rsi >= 70) {
        score += 5;
        reasons.push("Momentum is strong but potentially overheated.");
    } else {
        reasons.push("RSI does not confirm strong momentum.");
    }

    if (return30 !== null && return30 > 0) {
        score += 15;
        reasons.push("The 30-day price return is positive.");
    } else {
        reasons.push("The 30-day price return is not positive.");
    }

    if (averageVolume7 > averageVolume30) {
        score += 10;
        reasons.push("Recent trading activity is above its 30-day average.");
    }

    if (Number.isFinite(dominance)) {
        score += 10;
        reasons.push("Bitcoin dominance data is available.");
    }

    if (Number(marketData.price_change_percentage_24h) > 0) {
        score += 10;
        reasons.push("Bitcoin's 24-hour price change is positive.");
    }

    score = Math.min(100, score);

    let phase;

    if (score <= 25) {
        phase = "Weak / Bearish Conditions";
    } else if (score <= 45) {
        phase = "Accumulation / Recovery";
    } else if (score <= 65) {
        phase = "Constructive Conditions";
    } else if (score <= 85) {
        phase = "Bullish Expansion Conditions";
    } else {
        phase = "Strong Momentum Conditions";
    }

    const evidenceCount = [
        movingAverage !== null,
        rsi !== null,
        return30 !== null,
        Number.isFinite(dominance),
        averageVolume30 > 0
    ].filter(Boolean).length;

    const confidence = evidenceCount >= 5
        ? "Moderate"
        : evidenceCount >= 3
            ? "Low"
            : "Insufficient";

    predictionData = {
        score,
        phase,
        confidence,
        reasons,
        rsi,
        movingAverage,
        return30,
        aboveMA,
        risingMA,
        averageVolume7,
        averageVolume30
    };

    setText("la-bull-score", score);
    setText("la-bull-phase", phase);
    setText("la-bull-explanation", reasons.join(" "));
    setText("la-bull-confidence", confidence);

    const gauge = $("la-score-gauge");

    if (gauge) {
        gauge.style.setProperty("--score", `${score}%`);
    }

    const progress = $("la-bull-progress");

    if (progress) {
        progress.style.width = `${score}%`;
    }

    renderPredictorComponents(predictionData);
    updateBullMarketWindow();

    return predictionData;
}

function renderPredictorComponents(data) {
    const container = $("la-predictor-components");
    if (!container) return;

    const components = [
        {
            label: "Price vs 200 DMA",
            value: data.aboveMA ? "Above" : "Below",
            positive: data.aboveMA
        },
        {
            label: "200 DMA Trend",
            value: data.risingMA ? "Rising" : "Not rising",
            positive: data.risingMA
        },
        {
            label: "RSI Momentum",
            value: data.rsi.toFixed(1),
            positive: data.rsi >= 50 && data.rsi < 70
        },
        {
            label: "30-Day Return",
            value: formatPercentage(data.return30),
            positive: data.return30 > 0
        },
        {
            label: "7-Day Volume",
            value: data.averageVolume7 > data.averageVolume30
                ? "Above average"
                : "Below average",
            positive: data.averageVolume7 > data.averageVolume30
        }
    ];

    container.innerHTML = components.map(item => `
        <div class="la-indicator-card">
            <label>${escapeHTML(item.label)}</label>
            <strong class="${item.positive ? "la-positive" : "la-negative"}"
                style="font-size:16px">
                ${escapeHTML(item.value)}
            </strong>
        </div>
    `).join("");
}

// =====================================================
// POST-HALVING SCENARIO WINDOW
// =====================================================

function updateBullMarketWindow() {
    const output = $("la-bull-window");

    if (!output) return;

    if (!estimatedHalvingDate || !predictionData) {
        output.textContent = "Awaiting cycle data";
        return;
    }

    const start = new Date(estimatedHalvingDate);
    const end = new Date(estimatedHalvingDate);

    start.setDate(start.getDate() + 180);
    end.setDate(end.getDate() + 540);

    output.textContent =
        `${start.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric"
        })} – ${end.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric"
        })}`;

    setText(
        "la-bull-confidence-note",
        `Illustrative 6–18 month post-halving scenario. Current market condition score: ${predictionData.score}/100. Not a validated prediction.`
    );
}

// =====================================================
// CYCLE COMPARISON
// =====================================================

function findPriceNearDate(targetDate) {
    if (!bitcoinHistory.length) return null;

    const target = Date.UTC(
        targetDate.getUTCFullYear(),
        targetDate.getUTCMonth(),
        targetDate.getUTCDate()
    ) / 1000;

    return bitcoinHistory.find(item => item.time >= target) || null;
}

function calculateReturnFromDate(baseDate, days) {
    const base = findPriceNearDate(baseDate);

    if (!base) return null;

    const futureDate = new Date(baseDate);
    futureDate.setUTCDate(futureDate.getUTCDate() + days);

    const future = findPriceNearDate(futureDate);

    if (!future) return null;

    return ((future.price - base.price) / base.price) * 100;
}

function displayCycleComparison() {
    const tbody = $("la-cycle-table");
    if (!tbody) return;

    const cycles = [
        { name: "First", date: new Date("2012-11-28T00:00:00Z") },
        { name: "Second", date: new Date("2016-07-09T00:00:00Z") },
        { name: "Third", date: new Date("2020-05-11T00:00:00Z") },
        { name: "Fourth", date: new Date("2024-04-20T00:00:00Z") }
    ];

    tbody.innerHTML = cycles.map(cycle => {
        const base = findPriceNearDate(cycle.date);
        const return180 = calculateReturnFromDate(cycle.date, 180);
        const return365 = calculateReturnFromDate(cycle.date, 365);

        const displayReturn = value =>
            value === null ? "Unavailable" : formatPercentage(value);

        return `
            <tr>
                <td><strong>${cycle.name} Cycle</strong></td>
                <td>${cycle.date.toISOString().slice(0, 10)}</td>
                <td>${base ? formatUSD(base.price) : "Unavailable"}</td>
                <td class="${return180 >= 0 ? "la-positive" : "la-negative"}">
                    ${displayReturn(return180)}
                </td>
                <td class="${return365 >= 0 ? "la-positive" : "la-negative"}">
                    ${displayReturn(return365)}
                </td>
            </tr>
        `;
    }).join("");
}

// =====================================================
// ALTCOIN SCANNER
// =====================================================

async function loadAltcoinScanner() {
    const tbody = $("la-altcoin-table");
    if (!tbody) return;

    const assets = await fetchCoinGecko(
        "/coins/markets?vs_currency=usd&order=volume_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h%2C7d"
    );

    if (!Array.isArray(assets)) {
        throw new Error("Altcoin data unavailable.");
    }

    const excluded = new Set([
        "bitcoin",
        "tether",
        "usd-coin",
        "dai",
        "ethena-usde",
        "usds",
        "wrapped-bitcoin"
    ]);

    altcoinData = assets
        .filter(coin =>
            !excluded.has(coin.id) &&
            Number.isFinite(Number(coin.current_price)) &&
            Number.isFinite(Number(coin.total_volume))
        )
        .map(coin => {
            const change7 = Number(coin.price_change_percentage_7d_in_currency);
            const change24 = Number(coin.price_change_percentage_24h);

            const volumeRatio = coin.market_cap > 0
                ? coin.total_volume / coin.market_cap
                : 0;

            let score = 0;

            if (change7 > 0) score += 40;
            if (change7 > 5) score += 15;
            if (change24 > 0) score += 15;
            if (volumeRatio > 0.05) score += 15;
            if (volumeRatio > 0.15) score += 15;

            return {
                id: coin.id,
                name: coin.name,
                symbol: coin.symbol.toUpperCase(),
                price: coin.current_price,
                change24,
                change7,
                volume: coin.total_volume,
                score
            };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

    setText("la-assets-screened", String(assets.length));
    setText(
        "la-top-score",
        altcoinData.length ? `${altcoinData[0].score}/100` : "--"
    );

    setText(
        "la-positive-assets",
        String(altcoinData.filter(coin => coin.change7 > 0).length)
    );

    setText("la-scanner-status", "Connected");

    if (!altcoinData.length) {
        tbody.innerHTML = `
            <tr><td colspan="6">No eligible altcoins found.</td></tr>
        `;
        return;
    }

    tbody.innerHTML = altcoinData.map(coin => `
        <tr>
            <td>
                <div class="la-asset-name">
                    <strong>${escapeHTML(coin.name)}</strong>
                    <small>${escapeHTML(coin.symbol)}</small>
                </div>
            </td>

            <td>${formatUSD(coin.price)}</td>

            <td class="${coin.change24 >= 0 ? "la-positive" : "la-negative"}">
                ${formatPercentage(coin.change24)}
            </td>

            <td class="${coin.change7 >= 0 ? "la-positive" : "la-negative"}">
                ${formatPercentage(coin.change7)}
            </td>

            <td>${formatCompactUSD(coin.volume)}</td>

            <td class="la-score-cell">
                <strong>${coin.score}/100</strong>
                <div class="la-meter">
                    <span style="width:${coin.score}%"></span>
                </div>
            </td>
        </tr>
    `).join("");

    console.log("Altcoin scanner loaded.");
}

// =====================================================
// MARKET ALERT ENGINE
// =====================================================

function addMarketAlert(title, message, severity = "warning") {
    const key = `${title}:${message}`;

    if (marketAlerts.some(alert => alert.key === key)) return;

    const alert = {
        key,
        title,
        message,
        severity,
        time: new Date()
    };

    marketAlerts.unshift(alert);
    marketAlerts = marketAlerts.slice(0, 15);

    renderMarketAlerts();

    if (
        notificationPermission === "granted" &&
        document.visibilityState === "visible"
    ) {
        try {
            new Notification(title, { body: message });
        } catch (error) {
            console.warn("Notification could not be displayed.", error);
        }
    }
}

function renderMarketAlerts() {
    const list = $("la-alert-list");
    if (!list) return;

    setText("la-alert-count", String(marketAlerts.length));

    if (!marketAlerts.length) {
        list.innerHTML = `
            <div class="la-empty-state">
                No market alerts detected yet.
            </div>
        `;
        return;
    }

    list.innerHTML = marketAlerts.map(item => `
        <div class="la-alert-item ${escapeHTML(item.severity)}">
            <div class="la-alert-indicator"></div>

            <div>
                <strong>${escapeHTML(item.title)}</strong>

                <p>${escapeHTML(item.message)}</p>

                <small>
                    ${item.time.toLocaleDateString()} ·
                    ${item.time.toLocaleTimeString()}
                </small>
            </div>
        </div>
    `).join("");
}

function evaluateMarketAlerts() {
    if (!bitcoinHistory.length || !marketData) return;

    const current = bitcoinHistory.at(-1);
    const previous = bitcoinHistory.at(-2);

    const movingAverage = calculateMovingAverage(bitcoinHistory, 200);

    const previousMovingAverage = calculateMovingAverage(
        bitcoinHistory.slice(0, -1),
        200
    );

    const rsi = calculateRSI(bitcoinHistory, 14);

    if (rsi !== null && rsi >= 70) {
        addMarketAlert(
            "Bitcoin RSI is overbought",
            `Current RSI is ${rsi.toFixed(2)}. Momentum is elevated.`,
            "warning"
        );
    }

    if (rsi !== null && rsi <= 30) {
        addMarketAlert(
            "Bitcoin RSI is oversold",
            `Current RSI is ${rsi.toFixed(2)}. Momentum is weak.`,
            "negative"
        );
    }

    if (movingAverage !== null && previous && previousMovingAverage !== null) {
        if (
            previous.price <= previousMovingAverage &&
            current.price > movingAverage
        ) {
            addMarketAlert(
                "Bitcoin moved above its 200 DMA",
                "The daily closing price crossed above its 200-day moving average.",
                "positive"
            );
        }

        if (
            previous.price >= previousMovingAverage &&
            current.price < movingAverage
        ) {
            addMarketAlert(
                "Bitcoin moved below its 200 DMA",
                "The daily closing price crossed below its 200-day moving average.",
                "negative"
            );
        }
    }

    const change = Number(marketData.price_change_percentage_24h);

    if (change >= 5) {
        addMarketAlert(
            "Strong Bitcoin daily movement",
            `Bitcoin is up ${change.toFixed(2)}% over 24 hours.`,
            "positive"
        );
    }

    if (change <= -5) {
        addMarketAlert(
            "Significant Bitcoin daily decline",
            `Bitcoin is down ${Math.abs(change).toFixed(2)}% over 24 hours.`,
            "negative"
        );
    }

    renderMarketAlerts();
}

// =====================================================
// BROWSER NOTIFICATIONS
// =====================================================

async function enableBrowserNotifications() {
    if (!("Notification" in window)) {
        setText(
            "la-notification-status",
            "Not supported by this browser"
        );
        return;
    }

    try {
        notificationPermission = await Notification.requestPermission();

        setText(
            "la-notification-status",
            notificationPermission === "granted"
                ? "Enabled"
                : notificationPermission === "denied"
                    ? "Permission denied"
                    : "Not enabled"
        );

    } catch (error) {
        console.error("Notification permission error:", error);
        setText("la-notification-status", "Could not enable notifications");
    }
}

// =====================================================
// LIQUIDITY VOLUME CHART
// =====================================================

function displayExtraVolumeChart() {
    const container = $("la-volume-history-chart");

    if (!container || !bitcoinHistory.length || !window.LightweightCharts) {
        return;
    }

    if (container.clientWidth === 0) return;

    if (extraVolumeChart) extraVolumeChart.remove();

    extraVolumeChart = createChart("la-volume-history-chart", 260);

    const series = extraVolumeChart.addAreaSeries({
        lineColor: "#20B8A6",
        topColor: "rgba(32,184,166,0.28)",
        bottomColor: "rgba(32,184,166,0.02)",
        lineWidth: 2,

        priceFormat: {
            type: "custom",
            formatter: value => formatCompactUSD(value)
        }
    });

    series.setData(
        bitcoinHistory.slice(-90).map(item => ({
            time: item.time,
            value: item.volume
        }))
    );

    extraVolumeChart.timeScale().fitContent();
}

// =====================================================
// CHART RESIZING
// =====================================================

function resizeCharts() {
    const charts = [
        [cycleChart, "btc-cycle-chart"],
        [liquidityChart, "btc-liquidity-chart"],
        [extraVolumeChart, "la-volume-history-chart"]
    ];

    charts.forEach(([chart, id]) => {
        const container = $(id);

        if (chart && container && container.clientWidth > 0) {
            chart.applyOptions({
                width: container.clientWidth
            });
        }
    });
}

window.addEventListener("resize", resizeCharts);

// =====================================================
// CONNECTION STATUS
// =====================================================

function updateConnectionStatus(successful, total) {
    const status = $("data-status");
    if (!status) return;

    status.textContent = `${successful}/${total} core data services connected`;

    status.style.color = successful === total
        ? "#35D6A3"
        : successful > 0
            ? "#E6A23C"
            : "#EF6475";
}

// =====================================================
// MAIN INITIALIZATION
// =====================================================

async function initializeBitcoinIntelligence() {
    setText("data-status", "Connecting to market data...");

    injectIntelligenceStyles();
    initializeInternalNavigation();
    initializeIntelligenceSections();
    initializeIndicatorVisuals();

    const services = await Promise.allSettled([
        loadBitcoinOverview(),
        loadGlobalMarketData(),
        loadBitcoinHistory()
    ]);

    const labels = [
        "Bitcoin overview",
        "Global market data",
        "Bitcoin historical data"
    ];

    services.forEach((result, index) => {
        if (result.status === "rejected") {
            console.error(`${labels[index]} failed:`, result.reason);
        }
    });

    const successful = services.filter(
        result => result.status === "fulfilled"
    ).length;

    updateConnectionStatus(successful, 3);

    if (bitcoinHistory.length > 0) {
        try {
            displayCycleChart();
            displayVolumeChart();
            displayCycleComparison();

            await loadLiquidityIntelligence();

        } catch (error) {
            console.error("Chart or liquidity error:", error);
        }
    } else {
        setText("la-average-volume", "Unavailable");
        setText("la-volume-trend", "Unavailable");
        setText("la-stablecoin-cap", "Unavailable");

        const table = $("la-cycle-table");

        if (table) {
            table.innerHTML = `
                <tr><td colspan="5">Historical market data unavailable.</td></tr>
            `;
        }
    }

    if (marketData && bitcoinHistory.length >= 220) {
        try {
            displayMarketSignals();
            calculateBullMarketPrediction();
            evaluateMarketAlerts();
        } catch (error) {
            console.error("Market intelligence error:", error);
        }
    } else {
        setText("la-bull-phase", "Insufficient market data");
        setText("la-bull-confidence", "Unavailable");
        setText("la-bull-explanation", "The market model could not obtain enough data.");
    }

    try {
        await loadAltcoinScanner();
    } catch (error) {
        console.error("Altcoin scanner failed:", error);

        setText("la-scanner-status", "Unavailable");

        const tbody = $("la-altcoin-table");

        if (tbody) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6">
                        Altcoin market data is currently unavailable.
                    </td>
                </tr>
            `;
        }
    }

    requestAnimationFrame(() => {
        resizeCharts();
    });

    console.log("Bitcoin Bull Run Intelligence initialized.");
}

// =====================================================
// START ENGINE
// =====================================================

initializeCountdown();
initializeBitcoinIntelligence();

// Black theme
const blackStyle = document.createElement("style");
blackStyle.textContent = `
  .la-panel, .la-indicator-card, .la-table-shell, .la-chart-box, .la-alert-item {
    background:#0d0f12; border-color:#23262d;
  }
  .la-table th { background:#15171c; color:#9aa2ad; }
  .la-table td { border-color:#23262d; }
  .la-table tbody tr:hover { background:#15171c; }
  .la-score-gauge {
    background: radial-gradient(circle,#0d0f12 60%,transparent 61%),
                conic-gradient(#f7931a var(--score,0%),#23262d 0);
  }
  .la-score-meter, .la-meter { background:#23262d; }
  .la-score-meter span { background:#f7931a; }
  .la-meter span { background:#f7931a; }
  .la-tag { background:#15171c; color:#f7931a; }
  .la-action-button, .la-action-button:hover { background:#f7931a; border-color:#f7931a; color:#000; }
`;
document.head.appendChild(blackStyle);

const originalCreateChart = createChart;
createChart = function (containerId, height) {
  const chart = originalCreateChart(containerId, height);
  chart.applyOptions({
    layout: { background: { type: "solid", color: "#000000" }, textColor: "#9aa2ad" },
    grid: { vertLines: { color: "#15171c" }, horzLines: { color: "#15171c" } },
    rightPriceScale: { borderColor: "#23262d" },
    timeScale: { borderColor: "#23262d" }
  });
  const addArea = chart.addAreaSeries.bind(chart);
  chart.addAreaSeries = options => addArea({
    ...options,
    lineColor: "#0ecb81",
    topColor: "rgba(14,203,129,0.22)",
    bottomColor: "rgba(14,203,129,0)"
  });
  return chart;
};