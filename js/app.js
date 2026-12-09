

const mainContent = document.getElementById("main-content");

const navLinks = document.querySelectorAll("[data-page]");

const markets = {

    calculator : {
        title: "Liquidity Calculator",
        description: "Calculate liquidity metrics for various markets.",
    },

    dashboard: {
        title: "Market Liquidity Overview",
        description: "Explore liquidity across financial markets.",
        pairs: []
    },

    forex: {
        title: "Forex Market",
        description: "The Forex market allows currencies to be exchanged globally.",
        pairs: ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD"]
    },

    crypto: {
        title: "Cryptocurrency Market",
        description: "Cryptocurrency markets allow digital assets to be traded.",
        pairs: ["BTC/USDT", "ETH/USDT", "SOL/USDT"]
    },

    stocks: {
        title: "Stock Market",
        description: "The stock market allows investors to buy and sell company shares.",
        pairs: ["AAPL", "MSFT", "NVDA"]
    },

    commodities: {
        title: "Commodities Market",
        description: "Explore markets such as gold, silver and crude oil.",
        pairs: ["GOLD", "SILVER", "CRUDE OIL"]
    }

};


function displayMarket(page) {

    const market = markets[page];

    if (!market) {
        return;
    }

    // Display the calculator
    if (page === "calculator") {

        mainContent.innerHTML = `
            <section class="welcome">
                <h2>${market.title}</h2>
                <p>${market.description}</p>
            </section>

            <section class="calculator card">
                
                <h3>Bid-Ask Spread Calculator</h3>
                
                <label>Currency Pair</label>
                <input type="text" id="pair" placeholder="e.g. EUR/USD">
                <label>Bid Price</label>
                <input type="number" id="bid" step="any"
                    placeholder="Enter bid price">

                <label>Ask Price</label>
                <input type="number" id="ask" step="any"
                    placeholder="Enter ask price">

                <button id="calculate">
                    Calculate Spread
                </button>

                <div id="result"></div>

            </section>
        `;

        const calculateButton =
            document.getElementById("calculate");

        calculateButton.addEventListener("click", function() {

            const bid = Number(document.getElementById("bid").value);
            const ask = Number(document.getElementById("ask").value);

            const result = document.getElementById("result");

            if (!Number.isFinite(bid) ||
                !Number.isFinite(ask) ||
                bid <= 0 || ask <= 0 || ask < bid) {

                result.textContent =
                    "Enter valid prices. Ask must be at least equal to bid.";

                return;
            }

            const spread = ask - bid;

            const pair = document.getElementById("pair").value.toUpperCase();

            const pipSize = pair.endsWith("JPY") ? 0.01 : 0.0001;

            const pips = spread / pipSize;

            const midpoint = (ask + bid) / 2;

            const percentage = (spread / midpoint) * 100;

            result.innerHTML = `
                <h3>Calculation Results</h3>
                <p>Spread: ${spread.toFixed(6)}</p>
                <p>Percentage Spread: ${percentage.toFixed(4)}%</p>
            `;

        });

        return;
    }

    // Display ordinary market information
    
    // Market asset descriptions
    const assetDescriptions = {
        "EUR/USD": "The euro and US dollar currency pair. One of the most actively traded Forex pairs.",
        "GBP/USD": "The British pound against the US dollar. Often called Cable.",
        "USD/JPY": "The US dollar against the Japanese yen.",
        "AUD/USD": "The Australian dollar against the US dollar.",

        "BTC/USDT": "Bitcoin traded against Tether, a popular stablecoin.",
        "ETH/USDT": "Ethereum traded against Tether.",
        "SOL/USDT": "Solana traded against Tether.",

        "AAPL": "Apple Inc. shares, representing one of the world's major technology companies.",
        "MSFT": "Microsoft Corporation shares.",
        "NVDA": "NVIDIA Corporation shares, known for its graphics and AI technology.",

        "GOLD": "A precious metal widely used as a store of value and financial asset.",
        "SILVER": "A precious metal used in investment and industrial applications.",
        "CRUDE OIL": "A major global energy commodity."
    };

    const marketIcons = {
        forex: "coins",
        crypto: "bitcoin",
        stocks: "trending-up",
        commodities: "fuel"
    };

    const renderIcon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;

    const descriptions = market.pairs.map(function(asset, index) {

        const description = assetDescriptions[asset] ||
            `Explore ${asset} and understand its role in the market.`;

        return `
            <article class="asset-card">

                <div class="asset-icon">
                    ${renderIcon(marketIcons[page] || "globe")}
                </div>

                <span class="asset-number">
                    ASSET ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${asset}</h3>

                <p>${description}</p>

                <button class="asset-button"
                    type="button"
                    data-asset="${asset}">
                    Explore asset →
                </button>

            </article>
        `;

    }).join("");

    const icon = renderIcon(marketIcons[page] || "globe");

    mainContent.innerHTML = `

        <section class="market-hero">

            <span class="market-label">MARKET EXPLORER</span>

            <h2>${icon} ${market.title}</h2>

            <p>${market.description}</p>

        </section>

        <section class="market-overview">

            <div class="overview-card">
                <span>AVAILABLE ASSETS</span>
                <h3>${market.pairs.length}</h3>
            </div>

            <div class="overview-card">
                <span>MARKET CATEGORY</span>
                <h3>${page.toUpperCase()}</h3>
            </div>

        </section>

        <section class="asset-section">

            <h2>Explore Markets and Assets</h2>

            <p>Select an asset to learn more about it.</p>

            <div class="asset-grid">
                ${descriptions}
            </div>

        </section>

        <section class="asset-details" id="asset-details">

            <h3>Explore an asset</h3>

            <p>
                Select any asset above to see more information.
            </p>

        </section>

    `;

    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Make the asset buttons interactive
    document.querySelectorAll(".asset-button").forEach(function(button) {

        button.addEventListener("click", function() {

            const asset = button.getAttribute("data-asset");

            const details = document.getElementById("asset-details");

            details.innerHTML = `
                <h3>${asset}</h3>

                <p>${assetDescriptions[asset] ||
                    "Explore this financial asset and its market characteristics."}</p>

                <span>Market: ${market.title}</span>
            `;

            details.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        });

    });

}


navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const selectedPage = link.getAttribute("data-page");

        displayMarket(selectedPage);

    });

});

async function getBitcoinPrice() {

    const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
    );

    const data = await response.json();

    console.log(data);

}

getBitcoinPrice();



async function displayCryptoPrices() {

    try {

        const response = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd"
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve market data");
        }

        const data = await response.json();

        document.getElementById("bitcoin-price").textContent =
            `$${data.bitcoin.usd.toLocaleString()}`;

        document.getElementById("ethereum-price").textContent =
            `$${data.ethereum.usd.toLocaleString()}`;

        document.getElementById("solana-price").textContent =
            `$${data.solana.usd.toLocaleString()}`;

    } catch (error) {

        console.error("Crypto API Error:", error);

    }

}

displayCryptoPrices();

setInterval(displayCryptoPrices, 30000);



// Get the price immediately
displayBitcoinPrice();

// Refresh the price every 30 seconds
setInterval(displayBitcoinPrice, 30000);

