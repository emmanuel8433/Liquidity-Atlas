


import { getMarketQuote } from "./market-data.js";

/* =====================================================
   1. INSTRUMENT EDUCATION DATA
===================================================== */

const instruments = {
    forex: {
        category: "FOREX MARKET",
        name: "EUR/USD",
        description: "Euro against the US Dollar",

        lessons: [
            {
                title: "Understanding the EUR/USD Currency Pair",
                intro: "EUR/USD is one of the major currency pairs in the global foreign exchange market. It represents the value of the Euro relative to the United States Dollar.",

                sections: [
                    {
                        heading: "1. What is EUR/USD?",
                        content: "EUR/USD shows how many US Dollars are required to purchase one Euro. It connects two major economic regions: the Eurozone and the United States.",
                        example: "If EUR/USD is quoted at 1.0850, one Euro is worth 1.0850 US Dollars. Therefore, €100 would be worth $108.50 before transaction costs."
                    },
                    {
                        heading: "2. Understanding base and quote currencies",
                        content: "Every Forex pair contains two currencies. The first is the base currency, while the second is the quote currency. The exchange rate expresses the value of one unit of the base currency in the quote currency.",
                        example: "In EUR/USD, EUR is the base currency and USD is the quote currency."
                    },
                    {
                        heading: "3. How to read an EUR/USD quotation",
                        content: "A Forex quotation tells you the exchange rate between two currencies. The number changes as demand and supply conditions change.",
                        example: "EUR/USD at 1.0850 means €1 = $1.0850. At 1.0950, €1 = $1.0950."
                    },
                    {
                        heading: "4. Currency appreciation and depreciation",
                        content: "Appreciation means a currency increases in value relative to another currency. Depreciation means it loses value. When EUR/USD rises, the Euro appreciates against the Dollar. When it falls, the Euro depreciates against the Dollar.",
                        example: "A movement from 1.0800 to 1.0900 represents Euro appreciation against the Dollar."
                    },
                    {
                        heading: "5. What does buying EUR/USD mean?",
                        content: "Buying EUR/USD is called going long. You are buying Euros and selling US Dollars. A buyer generally expects the Euro to strengthen relative to the Dollar.",
                        example: "If you buy EUR/USD at 1.0850 and close at 1.0950, the exchange rate has moved in your favour, before trading costs."
                    },
                    {
                        heading: "6. What does selling EUR/USD mean?",
                        content: "Selling EUR/USD is called going short. You are selling Euros against US Dollars. A seller generally expects the exchange rate to decrease.",
                        example: "If you sell EUR/USD at 1.0950 and close at 1.0850, the exchange rate has moved in your favour, before trading costs."
                    },
                    {
                        heading: "7. Why is EUR/USD important?",
                        content: "The Eurozone and United States are major participants in the global economy. Their monetary policies, trade relationships and economic performance influence the exchange rate.",
                        example: "A change in expectations about Federal Reserve interest rates can affect demand for the US Dollar and consequently influence EUR/USD."
                    },
                    {
                        heading: "8. Who participates in the EUR/USD market?",
                        content: "Participants include commercial banks, central banks, investment funds, multinational companies, brokers and individual traders. They participate for international payments, currency conversion, hedging and speculation.",
                        example: "A European company importing products from the United States may need US Dollars to pay its supplier."
                    }
                ],

                takeaway: [
                    "EUR/USD represents the value of one Euro in US Dollars.",
                    "EUR is the base currency; USD is the quote currency.",
                    "A rising EUR/USD rate indicates Euro appreciation against the Dollar.",
                    "Buying EUR/USD means buying Euros and selling Dollars.",
                    "Selling EUR/USD means selling Euros and buying Dollars."
                ]
            },

            {
                title: "How EUR/USD Trading Works",
                intro: "Forex trading allows participants to exchange one currency for another. EUR/USD trading involves taking a position on the relative value of the Euro against the US Dollar.",

                sections: [
                    {
                        heading: "1. Understanding the Forex market",
                        content: "The foreign exchange market is a global, decentralised over-the-counter market. Currency transactions take place through a network of banks, financial institutions, liquidity providers, brokers and other participants.",
                        example: "A bank in London may exchange Euros and Dollars with another financial institution through the global currency market."
                    },
                    {
                        heading: "2. Understanding buyers and sellers",
                        content: "Every completed currency transaction involves a buyer and a seller. Participants may have different expectations, commercial needs or hedging requirements.",
                        example: "One participant may buy EUR/USD because they expect the Euro to strengthen, while another may sell to convert Euros into Dollars."
                    },
                    {
                        heading: "3. Understanding bid and ask prices",
                        content: "The bid is the price at which a broker or liquidity provider is willing to buy the base currency. The ask is the price at which it is willing to sell it. The difference is called the spread.",
                        example: "If EUR/USD has a bid of 1.0850 and an ask of 1.0852, the spread is 0.0002, or 2 standard Forex pips."
                    },
                    {
                        heading: "4. Understanding market orders",
                        content: "A market order instructs your broker to execute a trade as soon as possible at an available market price. The final execution price may differ from the displayed price.",
                        example: "You submit a market buy order when the ask is 1.0852. Your execution may occur at a slightly different price."
                    },
                    {
                        heading: "5. Understanding long and short positions",
                        content: "A long position means you have bought EUR/USD and generally expect its price to rise. A short position means you have sold EUR/USD and generally expect its price to fall.",
                        example: "A buy position is closed by selling. A sell position is closed by buying."
                    },
                    {
                        heading: "6. Understanding trading volume and lots",
                        content: "Forex position sizes are commonly expressed in lots. A standard lot represents 100,000 units of the base currency. A mini lot represents 10,000 units, while a micro lot represents 1,000 units. Broker contract specifications should always be checked.",
                        example: "One standard lot of EUR/USD represents €100,000 of base-currency exposure. A micro lot represents €1,000."
                    },
                    {
                        heading: "7. Understanding leverage and margin",
                        content: "Leverage allows a trader to control a position larger than the funds deposited as margin. Margin is the amount required to open or maintain a leveraged position. Leverage magnifies exposure and can magnify losses.",
                        example: "At 1:100 leverage, a position with a notional value of $10,000 may require approximately $100 in margin. This is an illustration, not a recommended position size."
                    },
                    {
                        heading: "8. Understanding transaction costs",
                        content: "Forex trading costs can include spreads, commissions, overnight financing charges and slippage. These costs affect the final result of a trade.",
                        example: "A trade can move in the expected direction but still produce a smaller net result because of spreads and commissions."
                    }
                ],

                takeaway: [
                    "Forex is a decentralised over-the-counter market.",
                    "Bid and ask prices determine the spread.",
                    "Market orders execute against available prices.",
                    "Lots determine the size of your currency exposure.",
                    "Leverage increases both potential gains and losses.",
                    "Transaction costs affect trading results."
                ]
            },

            ["What Moves EUR/USD Prices?", "EUR/USD is influenced by monetary policy, inflation, employment, economic growth, political developments and market expectations. Important institutions include the European Central Bank and the US Federal Reserve."],

            ["Understanding EUR/USD Liquidity", "Liquidity describes how easily a currency pair can be traded without causing a substantial change in its price. Important factors include market participation, available counterparties, trading activity, bid-ask spreads and order execution. Spot Forex is an over-the-counter market, so there is no single consolidated global order book."],

            ["Understanding Pips and Lots", "A pip is a standard unit of price movement. For most EUR/USD quotations, one pip is 0.0001. A standard lot is usually 100,000 Euros, a mini lot is 10,000 Euros and a micro lot is 1,000 Euros. Your broker's contract specifications determine the actual exposure and pip value."],

            ["EUR/USD Trading Sessions", "The Forex market operates across global financial centres. The Asian, London and New York sessions have different activity patterns. London and New York are particularly important for EUR/USD, and their overlap often has substantial trading activity. Daylight-saving changes affect session times."],

            ["Understanding EUR/USD Volatility", "Volatility describes the degree and speed of price fluctuations. EUR/USD can become more volatile around central bank announcements, inflation releases, employment reports and unexpected economic news. Higher volatility can create both opportunities and greater execution risk."],

            ["Common Forex Trading Mistakes", "Common mistakes include using excessive leverage, trading without a plan, ignoring spreads, overtrading, chasing sudden price movements and risking too much on one position. A structured approach and realistic expectations are important."],

            ["EUR/USD Risk Management", "Risk management involves controlling the amount of capital exposed to potential loss. Important concepts include position sizing, stop-loss placement, risk-to-reward analysis, maximum drawdown and transaction costs. A stop-loss does not guarantee execution at its requested price during all market conditions."],

            ["Understanding EUR/USD Market Structure", "Market structure involves studying how price develops through trends, swing highs, swing lows, support, resistance and consolidation. These observations help traders describe market behaviour, but they do not guarantee future price direction."]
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
            ["What is Bitcoin?", "Bitcoin is a decentralised digital asset that operates on a peer-to-peer network. It uses blockchain technology to record transactions and has a protocol-defined supply limit of 21 million BTC."],
            ["How does the cryptocurrency market work?", "Cryptocurrency trading takes place across centralised and decentralised exchanges. Each exchange may have its own order book, liquidity, trading fees and execution conditions."],
            ["What moves Bitcoin prices?", "Supply and demand, market sentiment, institutional activity, regulation, adoption, macroeconomic conditions and major industry events can influence Bitcoin prices."],
            ["Understanding cryptocurrency liquidity", "Liquidity is influenced by exchange activity, order-book depth, trading volume, spreads and the number of active participants. Liquidity can differ significantly between exchanges."],
            ["Understanding cryptocurrency trading pairs", "A trading pair expresses the value of one asset in another. BTC/USD represents Bitcoin priced in US Dollars, while BTC/USDT represents Bitcoin priced in Tether. These are not identical instruments."],
            ["Cryptocurrency trading sessions", "Cryptocurrency markets generally operate 24 hours a day, seven days a week. However, activity and liquidity can vary throughout the day and across exchanges."],
            ["Understanding cryptocurrency volatility", "Crypto assets can experience substantial price movements due to market sentiment, liquidations, news, changes in liquidity and sudden shifts in demand."],
            ["Common cryptocurrency trading mistakes", "Avoid excessive leverage, chasing sudden price movements, ignoring exchange differences, failing to secure accounts and trading without risk controls."],
            ["Cryptocurrency risk management", "Study position sizing, exposure limits, stop-loss planning, exchange counterparty risk and the risks of holding volatile digital assets."],
            ["Understanding cryptocurrency market structure", "Study trends, support and resistance, market cycles, exchange activity, trading volume and changes in order-book liquidity."]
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
            ["What is a stock?", "A stock represents an ownership interest in a publicly listed company. Shareholders may benefit from price appreciation and dividends when declared, but they also face the risk of losing capital."],
            ["How does the stock market work?", "Stock markets connect buyers and sellers through exchanges and other trading venues. Brokers route orders, while bid and ask prices help determine execution."],
            ["What moves stock prices?", "Company earnings, revenue, guidance, competition, economic conditions, interest rates and investor expectations can influence stock prices."],
            ["Understanding stock liquidity", "Trading volume, bid-ask spreads, order-book depth, market participation and the stock's listing venue influence liquidity."],
            ["Understanding shares and market capitalisation", "Shares represent units of company ownership. Market capitalisation is calculated by multiplying the share price by the number of outstanding shares."],
            ["Understanding stock trading sessions", "US stocks generally have pre-market, regular trading and after-hours sessions. Trading hours, liquidity and execution conditions vary across these sessions."],
            ["Understanding stock volatility", "Earnings announcements, company news, economic reports and broader market conditions can cause stock prices to fluctuate."],
            ["Common stock trading mistakes", "Avoid confusing a low share price with an undervalued company, ignoring company fundamentals or overlooking the risks of trading around earnings."],
            ["Stock market risk management", "Study position sizing, diversification, portfolio exposure, stop-loss planning and company-specific risks."],
            ["Understanding stock market structure", "Learn about trends, gaps, support, resistance, volume, institutional participation and how orders interact in the market."]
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
            ["What is a commodity?", "Commodities are basic goods or raw materials traded in physical and financial markets. Examples include gold, silver, crude oil, natural gas and agricultural products."],
            ["How do commodity markets work?", "Commodity markets include spot transactions, futures contracts and other financial products. Each instrument has its own trading venue, contract specifications and settlement conditions."],
            ["What moves commodity prices?", "Supply, demand, production, inventories, geopolitical events, currencies, interest rates and economic conditions can influence commodity prices."],
            ["Understanding commodity liquidity", "Trading venue, contract maturity, trading activity, order-book depth, spreads and market participation affect liquidity. Liquidity may differ between spot products and futures contracts."],
            ["Understanding commodity contracts and units", "Learn about contract size, tick size, tick value, expiry dates and the units used to quote each commodity. Specifications vary by broker and exchange."],
            ["Commodity trading sessions", "Trading hours depend on the commodity and its exchange or provider. Some products trade nearly around the clock, while others follow specific exchange schedules."],
            ["Understanding commodity volatility", "Supply disruptions, inventory reports, geopolitical events and changes in economic expectations can produce significant price movements."],
            ["Common commodity trading mistakes", "Avoid confusing spot prices with futures prices, ignoring expiry dates, overlooking contract specifications and assuming all commodity products trade in the same way."],
            ["Commodity risk management", "Understand contract exposure, leverage, position sizing, expiry risk and the possibility of sudden price movements."],
            ["Understanding commodity market structure", "Study price trends, inventory data, futures curves, support, resistance and changing supply-demand conditions."]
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


/* =====================================================
   2. READ SELECTED INSTRUMENT FROM URL
===================================================== */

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


/* =====================================================
   3. UPDATE INSTRUMENT HEADER
===================================================== */

const categoryElement = document.getElementById("instrument-category");
const nameElement = document.getElementById("instrument-name");
const descriptionElement = document.getElementById("instrument-description");

if (categoryElement) {
    categoryElement.textContent = selectedMarket.category;
}

if (nameElement) {
    nameElement.textContent = instrumentName;
}

if (descriptionElement) {
    descriptionElement.textContent =
        instrumentName === selectedMarket.name
            ? selectedMarket.description
            : `${instrumentName} · ${marketNames[market] || "Market"}`;
}


/* =====================================================
   4. LIVE MARKET DATA
===================================================== */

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

    if (!status || !priceElement) return;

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

        if (
            changeElement &&
            Number.isFinite(change) &&
            Number.isFinite(percentChange)
        ) {
            const sign = change > 0 ? "+" : "";

            changeElement.textContent =
                `${sign}${change.toFixed(2)} (${sign}${percentChange.toFixed(2)}%)`;

            changeElement.classList.toggle("positive", change > 0);
            changeElement.classList.toggle("negative", change < 0);
        } else if (changeElement) {
            changeElement.textContent = "Unavailable";
            changeElement.classList.remove("positive", "negative");
        }

        if (highElement) {
            highElement.textContent = formatMarketPrice(quote.high, currency);
        }

        if (lowElement) {
            lowElement.textContent = formatMarketPrice(quote.low, currency);
        }

        if (previousElement) {
            previousElement.textContent = formatMarketPrice(
                quote.previous_close,
                currency
            );
        }

        status.textContent = "Quote retrieved";

        if (updatedElement) {
            updatedElement.textContent =
                `Provider timestamp: ${quote.datetime || "Not supplied"}`;
        }

    } catch (error) {
        console.error("Market quote error:", error);

        status.textContent = "Data unavailable";

        [
            priceElement,
            changeElement,
            highElement,
            lowElement,
            previousElement
        ].forEach(element => {
            if (element) {
                element.textContent = "Unavailable";
            }
        });

        if (updatedElement) {
            updatedElement.textContent =
                "Could not retrieve this instrument's quote. Check provider symbol support and API access.";
        }
    }
}


/* =====================================================
   5. RENDER LEARNING CONTENT
===================================================== */

function renderLearning() {
    const container = document.getElementById("learning-content");

    if (!container) return;

    container.innerHTML = selectedMarket.lessons.map((lesson, index) => {

        // Support older short-format lessons.
        if (Array.isArray(lesson)) {
            return `
                <article class="learning-card">
                    <span class="card-number">
                        LESSON ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>${lesson[0]}</h3>
                    <p>${lesson[1]}</p>
                </article>
            `;
        }

        // Support detailed lessons.
        return `
            <article class="learning-card detailed-lesson">

                <span class="card-number">
                    LESSON ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${lesson.title}</h3>

                <p class="lesson-introduction">
                    ${lesson.intro}
                </p>

                ${lesson.sections.map(section => `
                    <div class="lesson-section">

                        <h4>${section.heading}</h4>

                        <p>${section.content}</p>

                        <div class="lesson-example">
                            <strong>Practical example</strong>
                            <p>${section.example}</p>
                        </div>

                    </div>
                `).join("")}

                <div class="lesson-takeaway">

                    <h4>Key takeaways</h4>

                    <ul>
                        ${lesson.takeaway.map(point => `
                            <li>${point}</li>
                        `).join("")}
                    </ul>

                </div>

            </article>
        `;
    }).join("");
}


/* =====================================================
   6. RENDER TRADING STRATEGIES
===================================================== */

function renderStrategies() {
    const container = document.getElementById("strategy-content");

    if (!container) return;

    container.innerHTML = selectedMarket.strategies.map(
        (strategy, index) => `
            <article class="strategy-card">

                <span class="strategy-type">
                    ${strategy[2]}
                </span>

                <h3>${index + 1}. ${strategy[0]}</h3>

                <p>${strategy[1]}</p>

            </article>
        `
    ).join("");
}


<<<<<<< HEAD
/* =====================================================
   7. TRADINGVIEW SYMBOL MAPPING
===================================================== */
=======
function selectWorkspace(target) {
    const tab = document.querySelector(`.workspace-tab[data-tab="${target}"]`);

    if (!tab) return;

    document.querySelectorAll(".workspace-tab").forEach((item) => {
        item.classList.toggle("active", item === tab);
    });

    document.querySelectorAll(".workspace-section").forEach((section) => {
        section.classList.toggle("active", section.id === target);
    });

    if (target === "chart") loadTradingViewChart();
}

document.querySelectorAll(".workspace-tab").forEach((button) => {
    button.addEventListener("click", () => selectWorkspace(button.dataset.tab));
});


renderLearning();
renderStrategies();

loadLiveQuote();


// TRADINGVIEW CHART INTEGRATION
>>>>>>> origin/main

function getTradingViewSymbol() {
    const cleanSymbol = instrumentName
        .toUpperCase()
        .replace(/\s/g, "");

    if (market === "forex") {
        return `FX:${cleanSymbol.replace(/[\/_-]/g, "")}`;
    }

    if (market === "crypto") {
        const cryptoSymbols = {
            BTCUSD: "COINBASE:BTCUSD",
            BTCUSDT: "BINANCE:BTCUSDT",
            ETHUSD: "COINBASE:ETHUSD",
            ETHUSDT: "BINANCE:ETHUSDT",
            SOLUSD: "COINBASE:SOLUSD",
            SOLUSDT: "BINANCE:SOLUSDT"
        };

        return cryptoSymbols[cleanSymbol] || "BINANCE:BTCUSDT";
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
            XAUUSD: "OANDA:XAUUSD",
            XAGUSD: "OANDA:XAGUSD",
            WTI: "TVC:USOIL",
            USOIL: "TVC:USOIL",
            BRENT: "TVC:UKOIL",
            NATURALGAS: "NYMEX:NG1!"
        };

        return commoditySymbols[cleanSymbol] || "OANDA:XAUUSD";
    }

    return "NASDAQ:AAPL";
}


/* =====================================================
   8. LOAD TRADINGVIEW CHART
===================================================== */

let tradingViewLoaded = false;

function loadTradingViewChart() {
<<<<<<< HEAD
=======
    const chartContainer = document.getElementById("tradingview-chart");
    const chartName = document.getElementById("chart-instrument-name");

    if (!chartContainer || !chartName) return;

    chartName.textContent = instrumentName;
    chartContainer.replaceChildren();

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widgetContainer.appendChild(widget);
    chartContainer.appendChild(widgetContainer);

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.async = true;
    script.textContent = JSON.stringify({
        autosize: true,
        symbol: getTradingViewSymbol(),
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
        studies: ["MASimple@tv-basicstudies", "RSI@tv-basicstudies"],
        calendar: false,
        support_host: "https://www.tradingview.com"
    });
    script.onerror = () => {
        chartContainer.textContent = "TradingView could not load. Check your internet connection and try again.";
    };
    widgetContainer.appendChild(script);
}

selectWorkspace(params.get("tab") || "learning");
/* Legacy duplicate implementation (intentionally disabled).
>>>>>>> origin/main
    const chartContainer = document.getElementById("tradingview-chart");
    const chartName = document.getElementById("chart-instrument-name");

    if (!chartContainer || tradingViewLoaded) return;

    const tradingViewSymbol = getTradingViewSymbol();

    if (chartName) {
        chartName.textContent = instrumentName;
    }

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

    script.onload = () => {
        tradingViewLoaded = true;
    };

    script.onerror = () => {
        tradingViewLoaded = false;

        chartContainer.textContent =
            "TradingView could not load. Check your internet connection and try again.";
    };

    widgetContainer.appendChild(script);
}


<<<<<<< HEAD
/* =====================================================
   9. WORKSPACE TAB CONTROLS
===================================================== */

document.querySelectorAll(".workspace-tab").forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.tab;

        document.querySelectorAll(".workspace-tab").forEach(tab => {
            tab.classList.toggle("active", tab === button);
        });

        document.querySelectorAll(".workspace-section").forEach(section => {
            section.classList.toggle("active", section.id === target);
        });

        if (target === "chart") {
            loadTradingViewChart();
        }
    });

});


/* =====================================================
   10. INITIALISE THE INSTRUMENT PAGE
===================================================== */

renderLearning();

renderStrategies();

loadLiveQuote();

// Refresh market data once every 60 seconds.
=======
*/
>>>>>>> origin/main
setInterval(loadLiveQuote, 60000);
