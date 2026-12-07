

import { supabase } from "./supabase.js";

// ==========================================
// 1. MARKET INSTRUMENT DATABASE
// ==========================================

const markets = {
    forex: {
        title: "Foreign Exchange",
        description:
            "Explore currency pairs and understand liquidity in the global OTC foreign exchange market.",

        instruments: [
            "EUR/USD|Euro / US Dollar",
            "GBP/USD|British Pound / US Dollar",
            "USD/JPY|US Dollar / Japanese Yen",
            "USD/CHF|US Dollar / Swiss Franc",
            "AUD/USD|Australian Dollar / US Dollar",
            "USD/CAD|US Dollar / Canadian Dollar",
            "NZD/USD|New Zealand Dollar / US Dollar",
            "EUR/GBP|Euro / British Pound",
            "EUR/JPY|Euro / Japanese Yen",
            "EUR/CHF|Euro / Swiss Franc",
            "EUR/AUD|Euro / Australian Dollar",
            "EUR/CAD|Euro / Canadian Dollar",
            "EUR/NZD|Euro / New Zealand Dollar",
            "GBP/JPY|British Pound / Japanese Yen",
            "GBP/CHF|British Pound / Swiss Franc",
            "GBP/AUD|British Pound / Australian Dollar",
            "GBP/CAD|British Pound / Canadian Dollar",
            "GBP/NZD|British Pound / New Zealand Dollar",
            "AUD/JPY|Australian Dollar / Japanese Yen",
            "AUD/NZD|Australian Dollar / New Zealand Dollar",
            "AUD/CAD|Australian Dollar / Canadian Dollar",
            "AUD/CHF|Australian Dollar / Swiss Franc",
            "CAD/JPY|Canadian Dollar / Japanese Yen",
            "CAD/CHF|Canadian Dollar / Swiss Franc",
            "NZD/JPY|New Zealand Dollar / Japanese Yen",
            "NZD/CHF|New Zealand Dollar / Swiss Franc",
            "EUR/SEK|Euro / Swedish Krona",
            "EUR/NOK|Euro / Norwegian Krone",
            "EUR/DKK|Euro / Danish Krone",
            "EUR/PLN|Euro / Polish Zloty",
            "EUR/CZK|Euro / Czech Koruna",
            "EUR/HUF|Euro / Hungarian Forint",
            "EUR/TRY|Euro / Turkish Lira",
            "EUR/ZAR|Euro / South African Rand",
            "EUR/MXN|Euro / Mexican Peso",
            "EUR/SGD|Euro / Singapore Dollar",
            "EUR/HKD|Euro / Hong Kong Dollar",
            "GBP/SGD|British Pound / Singapore Dollar",
            "GBP/ZAR|British Pound / South African Rand",
            "GBP/MXN|British Pound / Mexican Peso",
            "USD/CNH|US Dollar / Offshore Chinese Yuan",
            "USD/CNY|US Dollar / Chinese Yuan",
            "USD/HKD|US Dollar / Hong Kong Dollar",
            "USD/SGD|US Dollar / Singapore Dollar",
            "USD/INR|US Dollar / Indian Rupee",
            "USD/KRW|US Dollar / South Korean Won",
            "USD/THB|US Dollar / Thai Baht",
            "USD/MXN|US Dollar / Mexican Peso",
            "USD/ZAR|US Dollar / South African Rand",
            "USD/TRY|US Dollar / Turkish Lira",
            "USD/BRL|US Dollar / Brazilian Real",
            "USD/PLN|US Dollar / Polish Zloty",
            "USD/SEK|US Dollar / Swedish Krona",
            "USD/NOK|US Dollar / Norwegian Krone",
            "USD/DKK|US Dollar / Danish Krone",
            "USD/ILS|US Dollar / Israeli Shekel",
            "USD/SAR|US Dollar / Saudi Riyal",
            "USD/AED|US Dollar / UAE Dirham",
            "USD/NGN|US Dollar / Nigerian Naira",
            "USD/EGP|US Dollar / Egyptian Pound"
        ]
    },

    crypto: {
        title: "Cryptocurrency Market",
        description:
            "Explore digital assets and learn how exchange liquidity, order books and trading activity work.",

        instruments: [
            "BTC|Bitcoin", "ETH|Ethereum", "USDT|Tether",
            "BNB|BNB", "XRP|XRP", "SOL|Solana",
            "USDC|USD Coin", "TRX|TRON", "DOGE|Dogecoin",
            "ADA|Cardano", "BCH|Bitcoin Cash", "LINK|Chainlink",
            "AVAX|Avalanche", "XLM|Stellar", "TON|Toncoin",
            "SHIB|Shiba Inu", "DOT|Polkadot", "SUI|Sui",
            "LTC|Litecoin", "DAI|Dai", "UNI|Uniswap",
            "NEAR|NEAR Protocol", "APT|Aptos", "ETC|Ethereum Classic",
            "ICP|Internet Computer", "FIL|Filecoin", "ARB|Arbitrum",
            "OP|Optimism", "INJ|Injective", "AAVE|Aave",
            "ATOM|Cosmos", "VET|VeChain", "MKR|Maker",
            "GRT|The Graph", "ALGO|Algorand", "FTM|Fantom",
            "RENDER|Render", "IMX|Immutable", "THETA|Theta Network",
            "HBAR|Hedera", "MANA|Decentraland", "SAND|The Sandbox",
            "AXS|Axie Infinity", "EGLD|MultiversX", "RUNE|THORChain",
            "KAS|Kaspa", "PEPE|Pepe", "FLOKI|Floki",
            "BONK|Bonk", "WIF|dogwifhat"
        ]
    },

    stocks: {
        title: "Stock Market",
        description:
            "Explore publicly traded companies and understand stock trading activity, spreads and market depth.",

        instruments: [
            "AAPL|Apple Inc.", "MSFT|Microsoft Corporation",
            "NVDA|NVIDIA Corporation", "AMZN|Amazon.com",
            "GOOGL|Alphabet Inc.", "META|Meta Platforms",
            "TSLA|Tesla Inc.", "BRK.B|Berkshire Hathaway",
            "LLY|Eli Lilly", "AVGO|Broadcom",
            "JPM|JPMorgan Chase", "V|Visa Inc.",
            "WMT|Walmart", "XOM|Exxon Mobil",
            "MA|Mastercard", "ORCL|Oracle",
            "COST|Costco", "JNJ|Johnson & Johnson",
            "HD|Home Depot", "PG|Procter & Gamble",
            "NFLX|Netflix", "ABBV|AbbVie",
            "BAC|Bank of America", "KO|Coca-Cola",
            "AMD|Advanced Micro Devices", "CRM|Salesforce",
            "CVX|Chevron", "MRK|Merck",
            "TMUS|T-Mobile US", "PEP|PepsiCo",
            "ADBE|Adobe", "LIN|Linde",
            "CSCO|Cisco Systems", "ACN|Accenture",
            "MCD|McDonald's", "TMO|Thermo Fisher Scientific",
            "ABT|Abbott Laboratories", "DHR|Danaher",
            "WFC|Wells Fargo", "DIS|Walt Disney",
            "INTC|Intel", "QCOM|Qualcomm",
            "IBM|IBM", "GE|GE Aerospace",
            "CAT|Caterpillar", "UBER|Uber Technologies",
            "AMAT|Applied Materials", "TXN|Texas Instruments",
            "NOW|ServiceNow", "GS|Goldman Sachs"
        ]
    },

    commodities: {
        title: "Commodities Market",
        description:
            "Explore energy, metals and agricultural commodities and learn how contract liquidity works.",

        instruments: [
            "XAU/USD|Gold Spot / US Dollar",
            "XAG/USD|Silver Spot / US Dollar",
            "XPT/USD|Platinum Spot / US Dollar",
            "XPD/USD|Palladium Spot / US Dollar",
            "WTI|WTI Crude Oil Futures",
            "BRENT|Brent Crude Oil Futures",
            "NG|Natural Gas Futures",
            "RB|RBOB Gasoline Futures",
            "HO|Heating Oil Futures",
            "HG|Copper Futures",
            "ALI|Aluminium",
            "ZN|Zinc",
            "NI|Nickel",
            "LEAD|Lead",
            "CORN|Corn Futures",
            "WHEAT|Wheat Futures",
            "SOY|Soybean Futures",
            "SUGAR|Sugar Futures",
            "COFFEE|Coffee Futures",
            "COCOA|Cocoa Futures",
            "COTTON|Cotton Futures",
            "RICE|Rough Rice Futures",
            "OATS|Oat Futures",
            "LUMBER|Lumber Futures",
            "CATTLE|Live Cattle Futures"
        ]
    }
};


// ==========================================
// 2. MARKET EDUCATION CONTENT
// ==========================================

const liquidityGuides = {
    forex: {
        overview:
            "Foreign exchange trading involves exchanging one currency for another. A currency pair contains a base currency and a quote currency. The first currency is the base; the second is the quote.",

        drivers: [
            "Trading activity during the London and New York sessions.",
            "Interest-rate decisions and central bank announcements.",
            "Economic reports such as inflation, employment and GDP.",
            "The number of dealers and trading venues quoting the pair.",
            "Market uncertainty and geopolitical events."
        ],

        measurements: [
            "Bid-ask spread: Compare the buying and selling quotes. A narrower spread generally indicates lower immediate trading costs.",
            "Trading activity: Examine available broker or venue activity data. Spot FX has no single consolidated global volume feed.",
            "Market depth: Review executable quotes where your broker provides them. There is no universal global FX order book.",
            "Slippage: Compare the requested execution price with the actual execution price."
        ],

        limitation:
            "Spot forex is an over-the-counter (OTC) market. Liquidity and volume data are fragmented across banks, brokers and electronic venues. A broker's displayed data is not the entire global market."
    },

    crypto: {
        overview:
            "Cryptocurrencies are digital assets traded on centralized exchanges, decentralized exchanges and other trading venues. Each exchange may have its own order book and liquidity conditions.",

        drivers: [
            "Trading activity and participation on each exchange.",
            "The number and size of buy and sell orders.",
            "Market volatility and major crypto news.",
            "Availability of market makers.",
            "The trading pair and quote currency used."
        ],

        measurements: [
            "Bid-ask spread: Compare the highest bid with the lowest ask on a specific exchange.",
            "Trading volume: Examine reported volume over a defined period and check the exchange source.",
            "Market depth: Inspect the order book and the value of orders near the current price.",
            "Slippage: Estimate how much the average execution price changes for a proposed order size."
        ],

        limitation:
            "Crypto liquidity is fragmented. BTC/USDT on one exchange may have different spreads and depth from BTC/USDT on another. Report the exchange and trading pair when comparing liquidity."
    },

    stocks: {
        overview:
            "Stocks represent ownership interests in publicly traded companies. Shares trade on exchanges and other trading venues, with liquidity varying by company, share class and trading session.",

        drivers: [
            "Daily trading volume and investor participation.",
            "Company earnings and corporate announcements.",
            "Institutional investor and market-maker activity.",
            "Index inclusion and broader market conditions.",
            "Trading hours and pre-market or after-hours activity."
        ],

        measurements: [
            "Bid-ask spread: Compare the best available buy and sell quotes.",
            "Trading activity: Examine average daily share volume and dollar turnover.",
            "Market depth: Review displayed bid and ask quantities at different price levels.",
            "Slippage: Estimate the effect of order size relative to available liquidity."
        ],

        limitation:
            "Displayed exchange depth may not include hidden orders or activity on other venues. Check the exchange, data provider and trading session before interpreting stock liquidity."
    },

    commodities: {
        overview:
            "Commodities include physical resources such as energy products, metals and agricultural goods. They can be traded through futures contracts, spot markets, exchange-traded products and broker derivatives.",

        drivers: [
            "Supply and demand conditions.",
            "Production, inventories and transportation constraints.",
            "Seasonality and weather conditions.",
            "Geopolitical events and government policies.",
            "Contract month, delivery terms and trading venue."
        ],

        measurements: [
            "Bid-ask spread: Compare quotes for the same instrument, contract and venue.",
            "Trading volume: Review the number of contracts traded during a period.",
            "Open interest: Examine outstanding futures contracts, remembering that open interest is not the same as daily volume.",
            "Market depth: Review available orders at different price levels.",
            "Slippage: Estimate the price impact of the intended contract order size."
        ],

        limitation:
            "Commodity liquidity depends on the exact instrument and contract. Spot gold, a gold futures contract and a gold ETF are different products. Futures liquidity can also vary significantly by delivery month."
    }
};


// ==========================================
// 3. PAGE ELEMENTS
// ==========================================

const instrumentList = document.getElementById("instrument-list");
const searchInput = document.getElementById("instrument-search");
const marketTitle = document.getElementById("market-title");
const marketDescription = document.getElementById("market-description");
const instrumentCount = document.getElementById("instrument-count");
const detailsContainer = document.getElementById("instrument-details");
const emptyMessage = document.getElementById("empty-message");
const explorerSidebar = document.getElementById("explorer-sidebar");
const explorerMenuToggle = document.getElementById("explorer-menu-toggle");
const explorerSidebarOverlay = document.getElementById("explorer-sidebar-overlay");

let currentMarket = "forex";
let selectedInstrument = null;

function closeExplorerMenu() {
    explorerSidebar.classList.remove("open");
    explorerSidebarOverlay.classList.remove("open");
    explorerMenuToggle.setAttribute("aria-expanded", "false");
    explorerMenuToggle.setAttribute("aria-label", "Open navigation");
}

explorerMenuToggle.addEventListener("click", () => {
    const isOpen = explorerSidebar.classList.toggle("open");
    explorerSidebarOverlay.classList.toggle("open", isOpen);
    explorerMenuToggle.setAttribute("aria-expanded", String(isOpen));
    explorerMenuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

explorerSidebarOverlay.addEventListener("click", closeExplorerMenu);
explorerSidebar.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", closeExplorerMenu);
});


// ==========================================
// 4. FORMAT INSTRUMENT DATA
// ==========================================

function getInstruments(market) {
    return markets[market].instruments.map((item) => {
        const [symbol, name] = item.split("|");

        return { symbol, name };
    });
}


// ==========================================
// 5. DISPLAY MARKET INSTRUMENTS
// ==========================================

function renderInstruments() {
    const instruments = getInstruments(currentMarket);
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filtered = instruments.filter((instrument) =>
        instrument.symbol.toLowerCase().includes(searchTerm) ||
        instrument.name.toLowerCase().includes(searchTerm)
    );

    instrumentList.innerHTML = "";

    instrumentCount.textContent = instruments.length;
    emptyMessage.hidden = filtered.length !== 0;

    filtered.forEach((instrument) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "instrument-card";

        if (
            selectedInstrument &&
            selectedInstrument.symbol === instrument.symbol
        ) {
            card.classList.add("selected");
        }

        const symbol = document.createElement("strong");
        symbol.textContent = instrument.symbol;

        const name = document.createElement("span");
        name.textContent = instrument.name;

        card.append(symbol, name);

        card.addEventListener("click", () => {
            selectInstrument(instrument);
        });

        instrumentList.appendChild(card);
    });
}


// ==========================================
// 6. SELECT A MARKET
// ==========================================

function selectMarket(market) {
    if (!markets[market]) return;

    currentMarket = market;
    selectedInstrument = null;

    marketTitle.textContent = markets[market].title;
    marketDescription.textContent = markets[market].description;

    searchInput.value = "";

    document.querySelectorAll(".market-nav").forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.market === market
        );
    });

    detailsContainer.innerHTML = `
        <div class="details-placeholder">
            <h2>Select an Instrument</h2>
            <p>
                Choose an instrument to explore its characteristics,
                liquidity factors and learning resources.
            </p>
        </div>
    `;

    renderInstruments();

    const url = new URL(window.location.href);
    url.searchParams.set("market", market);
    window.history.replaceState({}, "", url);
}


// ==========================================
// 7. DISPLAY INSTRUMENT EDUCATION
// ==========================================


function selectInstrument(instrument) {
    selectedInstrument = instrument;

    const guide = liquidityGuides[currentMarket];

    const videoSearch = encodeURIComponent(
        `${instrument.name} ${instrument.symbol} market liquidity spread volume order book explained`
    );

    const videoUrl =
        `https://www.youtube.com/results?search_query=${videoSearch}`;

    // Build the instrument-specific workspace URL.
    const workspaceUrl = new URL(
        "instrument.html",
        window.location.href
    );

    workspaceUrl.searchParams.set("market", currentMarket);
    workspaceUrl.searchParams.set("symbol", instrument.symbol);

    const overview = currentMarket === "forex"
        ? `${instrument.name} (${instrument.symbol}) is a foreign exchange currency pair. ${instrument.symbol.split("/")[0]} is the base currency and ${instrument.symbol.split("/")[1]} is the quote currency.`
        : `${instrument.name} (${instrument.symbol}) is an instrument in the ${markets[currentMarket].title.toLowerCase()}. Its liquidity depends on the market, trading venue and current trading conditions.`;

    detailsContainer.innerHTML = "";

    const panel = document.createElement("div");
    panel.className = "details-panel";

    const heading = document.createElement("h2");
    heading.textContent = `${instrument.symbol} — ${instrument.name}`;

    const subheading = document.createElement("p");
    subheading.textContent =
        "Instrument overview and liquidity intelligence";

    const overviewTitle = document.createElement("h3");
    overviewTitle.textContent = "1. Instrument Overview";

    const overviewText = document.createElement("p");
    overviewText.textContent = `${overview} ${guide.overview}`;

    const driversTitle = document.createElement("h3");
    driversTitle.textContent = "2. What Influences Its Liquidity?";

    const driversList = document.createElement("ul");

    guide.drivers.forEach((driver) => {
        const item = document.createElement("li");
        item.textContent = driver;
        driversList.appendChild(item);
    });

    const measurementTitle = document.createElement("h3");
    measurementTitle.textContent =
        "3. How to Assess Its Liquidity";

    const measurementGrid = document.createElement("div");
    measurementGrid.className = "detail-grid";

    guide.measurements.forEach((measurement) => {
        const card = document.createElement("div");
        card.className = "detail-card";

        const cardHeading = document.createElement("h4");
        cardHeading.textContent = measurement.split(":")[0];

        const paragraph = document.createElement("p");
        paragraph.textContent = measurement;

        card.append(cardHeading, paragraph);
        measurementGrid.appendChild(card);
    });

    const limitation = document.createElement("p");
    limitation.className = "data-note";
    limitation.textContent = `Data limitation: ${guide.limitation}`;

    const videoTitle = document.createElement("h3");
    videoTitle.textContent = "4. Video Learning Resources";

    const videoDescription = document.createElement("p");
    videoDescription.textContent =
        `Find lessons about ${instrument.name}, ${instrument.symbol} and its market liquidity.`;

    const videoLink = document.createElement("a");
    videoLink.className = "video-link";
    videoLink.href = videoUrl;
    videoLink.target = "_blank";
    videoLink.rel = "noopener noreferrer";
    videoLink.textContent = "Find YouTube Lessons";

    // Link to the dedicated Instrument Workspace.
    const workspaceSection = document.createElement("div");
    workspaceSection.className = "workspace-link-section";

    const workspaceHeading = document.createElement("h3");
    workspaceHeading.textContent =
        "Explore This Instrument Further";

    const workspaceDescription = document.createElement("p");
    workspaceDescription.textContent =
        "Open the dedicated workspace for structured lessons, trading strategies, live market information and interactive charts.";

    const workspaceLink = document.createElement("a");
    workspaceLink.className = "workspace-link";
    workspaceLink.href = workspaceUrl.href;
    workspaceLink.textContent = "Open Instrument Workspace →";

    workspaceSection.append(
        workspaceHeading,
        workspaceDescription,
        workspaceLink
    );

    panel.append(
        heading,
        subheading,
        overviewTitle,
        overviewText,
        driversTitle,
        driversList,
        measurementTitle,
        measurementGrid,
        limitation,
        videoTitle,
        videoDescription,
        videoLink,
        workspaceSection
    );

    detailsContainer.appendChild(panel);

    renderInstruments();
}



// ==========================================
// 8. NAVIGATION EVENTS
// ==========================================

document.querySelectorAll(".market-nav").forEach((button) => {
    button.addEventListener("click", () => {
        selectMarket(button.dataset.market);
    });
});

searchInput.addEventListener("input", renderInstruments);


// ==========================================
// 9. SUPABASE AUTHENTICATION
// ==========================================

async function protectExplorer() {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.replace("login.html");
        return;
    }

    const user = data.session.user;

    const displayName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email;

    document.getElementById("user-name").textContent = displayName;

    document.body.style.visibility = "visible";

    const params = new URLSearchParams(window.location.search);
    const requestedMarket = params.get("market");

    selectMarket(
        markets[requestedMarket] ? requestedMarket : "forex"
    );
}


// ==========================================
// 10. SIGN OUT
// ==========================================

document.getElementById("sign-out-btn").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        alert("Unable to sign out. Please try again.");
        return;
    }

    window.location.replace("login.html");
});


// ==========================================
// 11. START APPLICATION
// ==========================================

document.body.style.visibility = "hidden";
protectExplorer();
