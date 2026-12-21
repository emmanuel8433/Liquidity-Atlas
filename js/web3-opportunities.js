

const API_URL = "https://api.llama.fi/protocols";

const tableBody = document.getElementById("protocol-table");
const searchInput = document.getElementById("protocol-search");
const chainFilter = document.getElementById("chain-filter");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const refreshButton = document.getElementById("refresh-button");
const dataStatus = document.getElementById("data-status");

let protocols = [];

function formatUSD(value) {
    const amount = Number(value);

    if (!Number.isFinite(amount)) return "—";

    if (amount >= 1e12) return `$${(amount / 1e12).toFixed(2)}T`;
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(2)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(2)}M`;
    if (amount >= 1e3) return `$${(amount / 1e3).toFixed(2)}K`;

    return `$${amount.toFixed(2)}`;
}

function formatChange(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return { text: "—", className: "neutral" };
    }

    return {
        text: `${number > 0 ? "+" : ""}${number.toFixed(2)}%`,
        className:
            number > 0 ? "positive" :
            number < 0 ? "negative" :
            "neutral"
    };
}

function createCell(value, className = "") {
    const cell = document.createElement("td");
    cell.textContent = value;

    if (className) {
        cell.className = className;
    }

    return cell;
}

function createProtocolCell(protocol) {
    const cell = document.createElement("td");
    const wrapper = document.createElement("div");

    wrapper.className = "protocol-name";

    const symbol = document.createElement("span");
    symbol.className = "protocol-symbol";
    symbol.textContent = (protocol.symbol || protocol.name || "?")
        .slice(0, 2)
        .toUpperCase();

    const details = document.createElement("div");
    details.textContent = protocol.name || "Unknown protocol";

    if (protocol.symbol) {
        const small = document.createElement("small");
        small.textContent = protocol.symbol.toUpperCase();
        details.appendChild(small);
    }

    wrapper.append(symbol, details);
    cell.appendChild(wrapper);

    return cell;
}

function createResearchCell(protocol) {
    const cell = document.createElement("td");
    const link = document.createElement("a");

    const fallbackSlug = encodeURIComponent(
        protocol.slug || protocol.name || ""
    );

    const url =
        typeof protocol.url === "string" &&
        /^https:\/\//i.test(protocol.url)
            ? protocol.url
            : `https://defillama.com/protocol/${fallbackSlug}`;

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "research-link";
    link.textContent = "View research ↗";

    cell.appendChild(link);

    return cell;
}

function populateFilters() {
    const chains = new Set();
    const categories = new Set();

    protocols.forEach((protocol) => {
        (protocol.chains || []).forEach((chain) => {
            if (chain) chains.add(chain);
        });

        if (protocol.category) {
            categories.add(protocol.category);
        }
    });

    const currentChain = chainFilter.value;
    const currentCategory = categoryFilter.value;

    chainFilter.replaceChildren(
        new Option("All chains", "all")
    );

    categoryFilter.replaceChildren(
        new Option("All categories", "all")
    );

    [...chains].sort().forEach((chain) => {
        chainFilter.add(new Option(chain, chain));
    });

    [...categories].sort().forEach((category) => {
        categoryFilter.add(new Option(category, category));
    });

    if ([...chainFilter.options].some(
        option => option.value === currentChain
    )) {
        chainFilter.value = currentChain;
    }

    if ([...categoryFilter.options].some(
        option => option.value === currentCategory
    )) {
        categoryFilter.value = currentCategory;
    }

    document.getElementById("protocol-count").textContent =
        protocols.length.toLocaleString();

    document.getElementById("chain-count").textContent =
        chains.size.toLocaleString();
}

function getFilteredProtocols() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedChain = chainFilter.value;
    const selectedCategory = categoryFilter.value;

    let results = protocols.filter((protocol) => {
        const name = (protocol.name || "").toLowerCase();
        const symbol = (protocol.symbol || "").toLowerCase();

        const matchesSearch =
            !query ||
            name.includes(query) ||
            symbol.includes(query);

        const matchesChain =
            selectedChain === "all" ||
            (protocol.chains || []).includes(selectedChain);

        const matchesCategory =
            selectedCategory === "all" ||
            protocol.category === selectedCategory;

        return matchesSearch && matchesChain && matchesCategory;
    });

    const getNumber = (value) => {
        const number = Number(value);
        return Number.isFinite(number) ? number : null;
    };

    switch (sortFilter.value) {
        case "growth":
            results.sort((a, b) => {
                const aValue = getNumber(a.change_7d);
                const bValue = getNumber(b.change_7d);

                if (aValue === null) return 1;
                if (bValue === null) return -1;

                return bValue - aValue;
            });
            break;

        case "decline":
            results.sort((a, b) => {
                const aValue = getNumber(a.change_7d);
                const bValue = getNumber(b.change_7d);

                if (aValue === null) return 1;
                if (bValue === null) return -1;

                return aValue - bValue;
            });
            break;

        case "name":
            results.sort((a, b) =>
                (a.name || "").localeCompare(b.name || "")
            );
            break;

        default:
            results.sort((a, b) => {
                const aValue = getNumber(a.tvl) ?? 0;
                const bValue = getNumber(b.tvl) ?? 0;

                return bValue - aValue;
            });
    }

    return results;
}

function renderProtocols() {
    const results = getFilteredProtocols();

    document.getElementById("result-count").textContent =
        results.length.toLocaleString();

    tableBody.replaceChildren();

    if (!results.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.className = "table-message";
        cell.textContent = "No protocols match these filters.";

        row.appendChild(cell);
        tableBody.appendChild(row);
        return;
    }

    const fragment = document.createDocumentFragment();

    results.slice(0, 150).forEach((protocol) => {
        const row = document.createElement("tr");

        const protocolChains = protocol.chains || [];
        const chains = protocolChains.slice(0, 3).join(", ") || "—";
        const remaining = Math.max(0, protocolChains.length - 3);

        const chainText =
            remaining > 0 ? `${chains} +${remaining}` : chains;

        const change1d = formatChange(protocol.change_1d);
        const change7d = formatChange(protocol.change_7d);

        row.append(
            createProtocolCell(protocol),
            createCell(protocol.category || "Unclassified"),
            createCell(chainText),
            createCell(formatUSD(protocol.tvl), "tvl-value"),
            createCell(change1d.text, change1d.className),
            createCell(change7d.text, change7d.className),
            createResearchCell(protocol)
        );

        fragment.appendChild(row);
    });

    tableBody.appendChild(fragment);
}

function showError(message) {
    tableBody.replaceChildren();

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 7;
    cell.className = "table-message";
    cell.textContent = message;

    row.appendChild(cell);
    tableBody.appendChild(row);
}

async function loadProtocols() {
    refreshButton.disabled = true;
    dataStatus.textContent = "Fetching protocol data...";

    try {
        const response = await fetch(API_URL, {
            headers: {
                Accept: "application/json"
            },
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`Data provider returned ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Unexpected response from data provider.");
        }

        const validProtocols = data.filter((protocol) =>
            protocol &&
            typeof protocol.name === "string" &&
            Number.isFinite(Number(protocol.tvl))
        );

        if (!validProtocols.length) {
            throw new Error("No valid protocol records were returned.");
        }

        protocols = validProtocols;

        populateFilters();
        renderProtocols();

        document.getElementById("last-updated").textContent =
            new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        dataStatus.textContent =
            `Connected · DeFiLlama · ${protocols.length.toLocaleString()} records`;

    } catch (error) {
        console.error("Web3 data error:", error);

        dataStatus.textContent = "Live data unavailable";

        if (!protocols.length) {
            showError(
                "Protocol data could not be loaded. Check your internet connection and try again."
            );
        } else {
            dataStatus.textContent =
                "Refresh failed · Showing previously loaded data";
        }

    } finally {
        refreshButton.disabled = false;
    }
}

searchInput.addEventListener("input", renderProtocols);
chainFilter.addEventListener("change", renderProtocols);
categoryFilter.addEventListener("change", renderProtocols);
sortFilter.addEventListener("change", renderProtocols);
refreshButton.addEventListener("click", loadProtocols);

loadProtocols();

setInterval(loadProtocols, 5 * 60 * 1000);
