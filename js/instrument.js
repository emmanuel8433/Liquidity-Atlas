
import { getMarketQuote } from "./market-data.js";
const instruments = {
    forex: {
        category: "FOREX MARKET",
        name: "EUR/USD",
        description: "Euro against the US Dollar",
        lessons: [
            ["What is EUR/USD?", "EUR/USD represents the exchange rate between the Euro and US Dollar. The first currency is the base currency; the second is the quote currency."],
            ["How does the pair work?", "If EUR/USD rises, the Euro is strengthening relative to the US Dollar. If it falls, the Euro is weakening relative to the Dollar."],
            ["What moves its price?", "Interest rates, inflation, employment reports, central bank decisions and economic expectations can influence the exchange rate."],
            ["What influences its liquidity?", "Trading activity, market participants, available counterparties and trading sessions influence liquidity. Spot Forex is an over-the-counter market."],
            ["Understanding pips and lots", "A pip is a standard unit of price movement. A lot describes the size of a Forex position. Position size affects potential gains and losses."],
            ["Trading sessions", "The Asian, London and New York sessions have different levels of activity. London and New York are particularly important for EUR/USD."],
            ["Understanding volatility", "Volatility measures how much and how quickly the exchange rate moves. Economic announcements can cause sudden price changes."],
            ["Common beginner mistakes", "Common mistakes include excessive leverage, ignoring spreads, trading without a plan and risking too much on one position."],
            ["Risk management", "Learn position sizing, stop-loss placement, risk-to-reward calculations and how transaction costs affect a trading plan."],
            ["Understanding market structure", "Study trends, swing highs, swing lows, support, resistance and how price behaves around important levels."]
        ],
        strategies: [
            ["Trend Following", "Identify an established trend and study opportunities in the direction of that trend.", "Trend"],
            ["Support and Resistance", "Study historical price levels where buying or selling pressure has appeared.", "Price Action"],
            ["Breakout Trading", "Study price movement beyond a defined range or important price level.", "Momentum"],
            ["Pullback Trading", "Study temporary retracements within an established trend.", "Trend"],
            ["Liquidity Sweep", "Observe price moving beyond previous highs or lows and whether it reclaims those levels.", "Liquidity"],
            ["Fair Value Gap", "Study three-candle price imbalances and possible retracements into the gap.", "Price Action"],
            ["Moving Average Crossover", "Use two moving averages to study possible changes in trend direction.", "Indicators"],
            ["RSI Divergence", "Compare price swings with RSI swings to identify possible momentum divergence.", "Indicators"],
            ["Session-Based Trading", "Study price behaviour during London and New York trading sessions.", "Sessions"],
            ["Range Trading", "Study price movement between established support and resistance boundaries.", "Price Action"]
        ]
    },

    crypto: {
        category: "CRYPTOCURRENCY MARKET",
        name: "BTC/USD",
        description: "Bitcoin against the US Dollar",
        lessons: [
            ["What is this cryptocurrency?", "Understand the digital asset, its purpose, supply model and role in the cryptocurrency ecosystem."],
            ["How does its market work?", "Cryptocurrency trading takes place across different exchanges, each with its own order book and trading conditions."],
            ["What moves its price?", "Supply and demand, market sentiment, regulation, adoption, macroeconomic conditions and major industry events can affect prices."],
            ["What influences its liquidity?", "Exchange activity, order-book depth, trading volume, spreads and the number of active participants influence liquidity."],
            ["Understanding trading pairs", "Learn how base and quote assets work, and the differences between USD, USDT and other quote currencies."],
            ["Trading sessions", "Crypto markets trade around the clock, but activity and liquidity can still vary throughout the day."],
            ["Understanding volatility", "Crypto assets can experience significant price movements. Learn about volatility, gaps in liquidity and sudden market events."],
            ["Common beginner mistakes", "Avoid excessive leverage, chasing sudden price movements, ignoring exchange differences and trading without risk controls."],
            ["Risk management", "Study position sizing, exposure limits, stop-loss planning and the risks of holding volatile assets."],
            ["Understanding crypto market structure", "Study trends, support and resistance, market cycles, exchange activity and changes in trading volume."]
        ],
        strategies: [
            ["Trend Following", "Study sustained upward or downward price movements.", "Trend"],
            ["Support and Resistance", "Identify historical price levels with significant trading activity.", "Price Action"],
            ["Volatility Breakout", "Study price expansion after a period of consolidation.", "Momentum"],
            ["Pullback Trading", "Study retracements within a broader trend.", "Trend"],
            ["Liquidity Sweep", "Observe price movements beyond previous highs or lows.", "Liquidity"],
            ["Range Trading", "Study price behaviour within a sideways market range.", "Price Action"],
            ["Moving Average Crossover", "Use moving averages to study trend changes.", "Indicators"],
            ["RSI Divergence", "Compare price movements with momentum readings.", "Indicators"],
            ["Volume-Based Analysis", "Study trading volume alongside price movements.", "Volume"],
            ["Funding Rate Analysis", "For perpetual futures, study funding rates and their relationship with market positioning.", "Derivatives"]
        ]
    },

    stocks: {
        category: "STOCK MARKET",
        name: "AAPL",
        description: "Apple Inc. common stock",
        lessons: [
            ["What is a stock?", "A stock represents an ownership interest in a publicly listed company."],
            ["How does the stock market work?", "Learn about stock exchanges, buyers, sellers, brokers, bids, asks and order execution."],
            ["What moves stock prices?", "Company earnings, revenue, guidance, competition, economic conditions and investor expectations influence prices."],
            ["What influences stock liquidity?", "Trading volume, bid-ask spreads, order-book depth, market participation and the stock's listing venue matter."],
            ["Understanding shares and market capitalisation", "Learn about shares outstanding, share price, market capitalisation and the difference between price and company value."],
            ["Trading sessions", "Understand pre-market, regular exchange hours and after-hours trading. Trading hours vary by exchange."],
            ["Understanding volatility", "Study how earnings announcements, news and market conditions can affect stock price movements."],
            ["Common beginner mistakes", "Avoid confusing a low share price with an undervalued company, and understand the risks of trading around earnings."],
            ["Risk management", "Study diversification, position sizing, stop-loss planning and company-specific risk."],
            ["Understanding stock market structure", "Learn about trends, gaps, support, resistance, volume and institutional participation."]
        ],
        strategies: [
            ["Trend Following", "Study sustained price trends and their supporting volume.", "Trend"],
            ["Support and Resistance", "Identify important historical price levels.", "Price Action"],
            ["Breakout Trading", "Study price breaks above resistance or below support.", "Momentum"],
            ["Pullback Trading", "Study retracements within an established stock trend.", "Trend"],
            ["Gap Trading", "Study price gaps between trading sessions and how price behaves afterward.", "Price Action"],
            ["Volume Breakout", "Study price breakouts accompanied by unusual trading volume.", "Volume"],
            ["Moving Average Crossover", "Use moving averages to study trend direction.", "Indicators"],
            ["RSI Divergence", "Study differences between price swings and RSI momentum.", "Indicators"],
            ["Earnings Momentum", "Study price and volume behaviour around company earnings announcements.", "Fundamental"],
            ["Range Trading", "Study stocks moving between established price boundaries.", "Price Action"]
        ]
    },

    commodities: {
        category: "COMMODITIES MARKET",
        name: "XAU/USD",
        description: "Gold priced in US Dollars",
        lessons: [
            ["What is a commodity?", "Commodities are basic goods or raw materials traded in physical and financial markets."],
            ["How does the market work?", "Learn about spot markets, futures contracts, exchanges, contract specifications and commodity-linked products."],
            ["What moves commodity prices?", "Supply, demand, production, inventories, geopolitical events, currencies and economic conditions can influence prices."],
            ["What influences liquidity?", "Trading venue, contract maturity, trading activity, order-book depth and market participation affect liquidity."],
            ["Understanding contracts and units", "Learn about contract size, tick size, tick value, expiry dates and the units used to quote each commodity."],
            ["Trading sessions", "Trading hours depend on the commodity and its exchange or provider. Some products trade nearly around the clock."],
            ["Understanding volatility", "Supply disruptions, inventory reports and geopolitical events can produce significant price movements."],
            ["Common beginner mistakes", "Avoid confusing spot prices with futures prices, ignoring expiry dates or overlooking contract specifications."],
            ["Risk management", "Understand contract exposure, leverage, position sizing and the risks of sudden price movements."],
            ["Understanding commodity market structure", "Study price trends, inventory data, futures curves, support, resistance and supply-demand conditions."]
        ],
        strategies: [
            ["Trend Following", "Study sustained price movements influenced by market supply and demand.", "Trend"],
            ["Support and Resistance", "Identify historical price levels where buying or selling activity appeared.", "Price Action"],
            ["Breakout Trading", "Study price movement beyond important trading ranges.", "Momentum"],
            ["Pullback Trading", "Study retracements within an established commodity trend.", "Trend"],
            ["Inventory-Based Analysis", "Study inventory reports and their potential relationship with prices.", "Fundamental"],
            ["Supply and Demand Analysis", "Study production, consumption, shortages and surpluses.", "Fundamental"],
            ["Moving Average Crossover", "Use moving averages to study possible changes in trend direction.", "Indicators"],
            ["RSI Divergence", "Compare price swings with momentum readings.", "Indicators"],
            ["Seasonal Analysis", "Study recurring seasonal patterns in commodity supply and demand.", "Fundamental"],
            ["Range Trading", "Study price movement between established boundaries.", "Price Action"]
        ]
    }
};

const marketNames = {
    forex: "Forex",
    crypto: "Cryptocurrency",
    stocks: "Stocks",
    commodities: "Commodities"
};

const params = new URLSearchParams(window.location.search);

const market = (params.get("market") || "forex").toLowerCase();
const symbol = params.get("symbol") || null;

const selectedMarket = instruments[market] || instruments.forex;

const instrumentName = symbol || selectedMarket.name;

// LIVE MARKET DATA

function formatMarketPrice(value, currency = "USD") {
    const price = Number(value);

    if (!Number.isFinite(price)) {
        return "Unavailable";
    }

    return `${currency} ${price.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 5
    })}`;
}

async function loadLiveQuote() {
    const status = document.getElementById("market-data-status");

    const priceElement = document.getElementById("live-price");
    const changeElement = document.getElementById("live-change");
    const highElement = document.getElementById("live-high");
    const lowElement = document.getElementById("live-low");
    const previousElement = document.getElementById("live-previous-close");
    const updatedElement = document.getElementById("market-data-updated");

    status.textContent = "Loading market data...";

    try {
        const quote = await getMarketQuote(instrumentName);

        const currency = quote.currency || "USD";

        priceElement.textContent = formatMarketPrice(
            quote.close,
            currency
        );

        const change = Number(quote.change);
        const percentChange = Number(quote.percent_change);

        if (Number.isFinite(change) && Number.isFinite(percentChange)) {
            const sign = change > 0 ? "+" : "";

            changeElement.textContent =
                `${sign}${change.toFixed(2)} (${sign}${percentChange.toFixed(2)}%)`;

            changeElement.classList.toggle("positive", change > 0);
            changeElement.classList.toggle("negative", change < 0);
        } else {
            changeElement.textContent = "Unavailable";
            changeElement.classList.remove("positive", "negative");
        }

        highElement.textContent = formatMarketPrice(
            quote.high,
            currency
        );

        lowElement.textContent = formatMarketPrice(
            quote.low,
            currency
        );

        previousElement.textContent = formatMarketPrice(
            quote.previous_close,
            currency
        );

        status.textContent = "Quote retrieved";

        updatedElement.textContent =
            `Provider timestamp: ${quote.datetime || "Not supplied"}`;

    } catch (error) {
        console.error("Market quote error:", error);

        status.textContent = "Data unavailable";

        priceElement.textContent = "Unavailable";
        changeElement.textContent = "Unavailable";
        highElement.textContent = "Unavailable";
        lowElement.textContent = "Unavailable";
        previousElement.textContent = "Unavailable";

        updatedElement.textContent =
            "Could not retrieve this instrument's quote. Check provider symbol support and API access.";
    }
}

document.getElementById("instrument-category").textContent =
    selectedMarket.category;

document.getElementById("instrument-name").textContent =
    instrumentName;

document.getElementById("instrument-description").textContent =
    instrumentName === selectedMarket.name
        ? selectedMarket.description
        : `${instrumentName} · ${marketNames[market] || "Market"}`;

function renderLearning() {
    const container = document.getElementById("learning-content");

    container.innerHTML = selectedMarket.lessons.map((lesson, index) => `
        <article class="learning-card">
            <span class="card-number">LESSON ${String(index + 1).padStart(2, "0")}</span>
            <h3>${lesson[0]}</h3>
            <p>${lesson[1]}</p>
        </article>
    `).join("");
}

function renderStrategies() {
    const container = document.getElementById("strategy-content");

    container.innerHTML = selectedMarket.strategies.map((strategy, index) => `
        <article class="strategy-card">
            <span class="strategy-type">${strategy[2]}</span>
            <h3>${index + 1}. ${strategy[0]}</h3>
            <p>${strategy[1]}</p>
        </article>
    `).join("");
}


document.querySelectorAll(".workspace-tab").forEach(button => {
    button.addEventListener("click", () => {
        const target = button.dataset.tab;

        document.querySelectorAll(".workspace-tab").forEach(tab => {
            tab.classList.toggle("active", tab === button);
        });

        document.querySelectorAll(".workspace-section").forEach(section => {
            section.classList.toggle("active", section.id === target);
        });

        // Load TradingView when the chart tab is opened.
        if (target === "chart") {
            loadTradingViewChart();
        }
    });
});


renderLearning();
renderStrategies();

loadLiveQuote();


// TRADINGVIEW CHART INTEGRATION

function getTradingViewSymbol() {
    const cleanSymbol = instrumentName
        .toUpperCase()
        .replace(/\s/g, "");

    if (market === "forex") {
        return `FX:${cleanSymbol.replace(/[\/_-]/g, "")}`;
    }

    if (market === "crypto") {
        const [base, quote = "USDT"] = cleanSymbol.split("/");

        const cryptoExchanges = {
            BTC: "COINBASE",
            ETH: "COINBASE",
            SOL: "COINBASE"
        };

        const exchange = cryptoExchanges[base] || "BINANCE";
        const chartQuote =
            quote === "USD" && exchange === "BINANCE"
                ? "USDT"
                : quote;

        return `${exchange}:${base}${chartQuote}`;
    }

    if (market === "stocks") {
        const stockExchanges = {
            AAPL: "NASDAQ",
            MSFT: "NASDAQ",
            NVDA: "NASDAQ",
            AMZN: "NASDAQ",
            GOOGL: "NASDAQ",
            META: "NASDAQ",
            TSLA: "NASDAQ",
            JPM: "NYSE",
            KO: "NYSE",
            WMT: "NASDAQ"
        };

        const exchange = stockExchanges[cleanSymbol] || "NASDAQ";

        return `${exchange}:${cleanSymbol}`;
    }

    if (market === "commodities") {
        const commoditySymbols = {
            "XAU/USD": "OANDA:XAUUSD",
            "XAG/USD": "OANDA:XAGUSD",
            "WTI": "TVC:USOIL",
            "BRENT": "TVC:UKOIL",
            "NATURALGAS": "NYMEX:NG1!"
        };

        return commoditySymbols[cleanSymbol] || "OANDA:XAUUSD";
    }

    return "NASDAQ:AAPL";
}

function loadTradingViewChart() {
    function loadTradingViewChart() {
    const chartContainer = document.getElementById("tradingview-chart");
    const chartName = document.getElementById("chart-instrument-name");

    if (!chartContainer) return;

    const tradingViewSymbol = getTradingViewSymbol();

    chartName.textContent = instrumentName;

    // Clear the previous chart before loading another.
    chartContainer.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container";
    widgetContainer.style.width = "100%";
    widgetContainer.style.height = "100%";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "100%";

    widgetContainer.appendChild(widget);
    chartContainer.appendChild(widgetContainer);

    const script = document.createElement("script");

    script.src =
        "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.type = "text/javascript";
    script.async = true;

    const chartConfiguration = {
        autosize: true,
        symbol: tradingViewSymbol,
        interval: "D",
        timezone: "Etc/UTC",
        theme: "dark",
        style: "1",
        locale: "en",
        withdateranges: true,
        hide_side_toolbar: false,
        allow_symbol_change: true,
        hide_volume: false,
        save_image: false,
        studies: [
            "MASimple@tv-basicstudies",
            "RSI@tv-basicstudies"
        ],
        calendar: false,
        support_host: "https://www.tradingview.com"
    };

    script.textContent = JSON.stringify(chartConfiguration);

    widgetContainer.appendChild(script);

    tradingViewLoaded = true;

    script.onerror = () => {
       tradingViewLoaded = false;
      chartContainer.textContent =
        "TradingView could not load. Check your internet connection and try again.";
    };
}


setInterval(loadLiveQuote, 60000);
    const chartContainer = document.getElementById("tradingview-chart");
    const chartName = document.getElementById("chart-instrument-name");

    if (!chartContainer) return;

    const tradingViewSymbol = getTradingViewSymbol();

    chartName.textContent = instrumentName;

    // Clear the previous chart before loading another.
    chartContainer.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container";
    widgetContainer.style.width = "100%";
    widgetContainer.style.height = "100%";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "100%";

    widgetContainer.appendChild(widget);
    chartContainer.appendChild(widgetContainer);

    const script = document.createElement("script");

    script.src =
        "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.type = "text/javascript";
    script.async = true;

    const chartConfiguration = {
        autosize: true,
        symbol: tradingViewSymbol,
        interval: "D",
        timezone: "Etc/UTC",
        theme: "dark",
        style: "1",
        locale: "en",
        withdateranges: true,
        hide_side_toolbar: false,
        allow_symbol_change: true,
        hide_volume: false,
        save_image: false,
        studies: [
            "MASimple@tv-basicstudies",
            "RSI@tv-basicstudies"
        ],
        calendar: false,
        support_host: "https://www.tradingview.com"
    };

    script.textContent = JSON.stringify(chartConfiguration);

    widgetContainer.appendChild(script);

    tradingViewLoaded = true;

    script.onerror = () => {
       tradingViewLoaded = false;
      chartContainer.textContent =
        "TradingView could not load. Check your internet connection and try again.";
    };
}


setInterval(loadLiveQuote, 60000);