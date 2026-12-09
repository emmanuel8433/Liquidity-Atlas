

const cryptoPairs = [
    // Major cryptocurrencies
    { symbol: "BTC/USDT", name: "Bitcoin / Tether", category: "Major" },
    { symbol: "ETH/USDT", name: "Ethereum / Tether", category: "Major" },
    { symbol: "BNB/USDT", name: "BNB / Tether", category: "Major" },
    { symbol: "XRP/USDT", name: "XRP / Tether", category: "Major" },
    { symbol: "SOL/USDT", name: "Solana / Tether", category: "Major" },
    { symbol: "DOGE/USDT", name: "Dogecoin / Tether", category: "Major" },
    { symbol: "ADA/USDT", name: "Cardano / Tether", category: "Major" },
    { symbol: "TRX/USDT", name: "TRON / Tether", category: "Major" },
    { symbol: "LTC/USDT", name: "Litecoin / Tether", category: "Major" },
    { symbol: "DOT/USDT", name: "Polkadot / Tether", category: "Major" },

    // Layer 1 cryptocurrencies
    { symbol: "AVAX/USDT", name: "Avalanche / Tether", category: "Layer 1" },
    { symbol: "ATOM/USDT", name: "Cosmos / Tether", category: "Layer 1" },
    { symbol: "NEAR/USDT", name: "NEAR Protocol / Tether", category: "Layer 1" },
    { symbol: "APT/USDT", name: "Aptos / Tether", category: "Layer 1" },
    { symbol: "SUI/USDT", name: "Sui / Tether", category: "Layer 1" },
    { symbol: "ETC/USDT", name: "Ethereum Classic / Tether", category: "Layer 1" },

    // Layer 2 cryptocurrencies
    { symbol: "ARB/USDT", name: "Arbitrum / Tether", category: "Layer 2" },
    { symbol: "OP/USDT", name: "Optimism / Tether", category: "Layer 2" },
    { symbol: "POL/USDT", name: "Polygon / Tether", category: "Layer 2" },
    { symbol: "IMX/USDT", name: "Immutable / Tether", category: "Layer 2" },

    // DeFi cryptocurrencies
    { symbol: "LINK/USDT", name: "Chainlink / Tether", category: "DeFi" },
    { symbol: "UNI/USDT", name: "Uniswap / Tether", category: "DeFi" },
    { symbol: "AAVE/USDT", name: "Aave / Tether", category: "DeFi" },
    { symbol: "MKR/USDT", name: "Maker / Tether", category: "DeFi" },
    { symbol: "CRV/USDT", name: "Curve DAO / Tether", category: "DeFi" },

    // Other popular cryptocurrencies
    { symbol: "BCH/USDT", name: "Bitcoin Cash / Tether", category: "Other" },
    { symbol: "XLM/USDT", name: "Stellar / Tether", category: "Other" },
    { symbol: "FIL/USDT", name: "Filecoin / Tether", category: "Other" },
    { symbol: "ICP/USDT", name: "Internet Computer / Tether", category: "Other" },
    { symbol: "SHIB/USDT", name: "Shiba Inu / Tether", category: "Other" },
    { symbol: "PEPE/USDT", name: "Pepe / Tether", category: "Other" }
];

const cryptoGrid = document.getElementById("cryptoPairGrid");
const cryptoSearch = document.getElementById("cryptoSearch");
const cryptoSearchCount = document.getElementById("cryptoSearchCount");



function displayCryptoPairs(pairs) {
    cryptoGrid.innerHTML = "";

    if (pairs.length === 0) {
        cryptoGrid.innerHTML = `
            <p class="muted">No cryptocurrency pair found.</p>
        `;
        cryptoSearchCount.textContent = "0 pairs found.";
        return;
    }

    pairs.forEach((pair, index) => {
        const pageName = pair.symbol
            .replace("/", "")
            .toLowerCase();

        const card = document.createElement("article");
        card.className = "document-card crypto-card";

        card.innerHTML = `
            <div class="document-cover crypto-cover">
                <span>ATLAS EDUCATION / CRYPTO</span>

                <strong>${pair.symbol}</strong>

                <small>DIGITAL ASSET COURSE</small>
            </div>

            <div class="document-details">
                <span class="document-category">
                    ${pair.category.toUpperCase()} CRYPTOCURRENCY
                </span>

                <h3>${pair.name}</h3>

                <p>
                    Explore the fundamentals, market behavior,
                    liquidity, analysis and risk management
                    of ${pair.symbol}.
                </p>

                <a
                    href="${pageName}-education.html"
                    class="document-button">
                    Explore Course →
                </a>
            </div>
        `;

        cryptoGrid.appendChild(card);
    });

    cryptoSearchCount.textContent =
        `${pairs.length} cryptocurrency pairs available.`;
}
cryptoSearch.addEventListener("input", function () {
    const searchTerm = cryptoSearch.value
        .toLowerCase()
        .replace(/\s+/g, "");

    const filteredPairs = cryptoPairs.filter(pair => {
        const symbol = pair.symbol.toLowerCase().replace("/", "");
        const name = pair.name.toLowerCase().replace(/\s+/g, "");

        return symbol.includes(searchTerm) ||
            name.includes(searchTerm) ||
            pair.category.toLowerCase().includes(searchTerm);
    });

    displayCryptoPairs(filteredPairs);
});

// Display all available pairs when the page opens.
displayCryptoPairs(cryptoPairs);
