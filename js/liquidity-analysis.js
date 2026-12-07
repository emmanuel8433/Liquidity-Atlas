

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. SHARED FUNCTIONS
    // ==========================================

    function formatNumber(value, digits = 6) {
        return Number(value).toLocaleString("en-US", {
            maximumFractionDigits: digits
        });
    }

    function getValue(id) {
        const element = document.getElementById(id);

        if (!element || element.value.trim() === "") {
            return null;
        }

        const value = Number(element.value);

        return Number.isFinite(value) ? value : null;
    }


    // ==========================================
    // 2. BID-ASK SPREAD ANALYZER
    // ==========================================

    const bidInput = document.getElementById("bid-price");
    const askInput = document.getElementById("ask-price");
    const sizeInput = document.getElementById("trade-size");

    const spreadButton = document.getElementById("calculate-spread");

    const spreadValue = document.getElementById("spread-value");
    const spreadPercentage = document.getElementById("spread-percentage");
    const midPrice = document.getElementById("mid-price");
    const spreadCost = document.getElementById("spread-cost");

    const spreadExplanation =
        document.getElementById("spread-explanation");

    const spreadError =
        document.getElementById("spread-error");

    const params = new URLSearchParams(window.location.search);

    const symbol = (params.get("symbol") || "")
        .toUpperCase()
        .replace("/", "");

    // Recognised Forex currency codes.
    const currencies = [
        "USD", "EUR", "GBP", "JPY", "CHF",
        "CAD", "AUD", "NZD", "SGD", "HKD",
        "NOK", "SEK", "MXN", "ZAR", "TRY"
    ];

    function getPipSize() {

        if (symbol.length !== 6) {
            return null;
        }

        const base = symbol.substring(0, 3);
        const quote = symbol.substring(3, 6);

        if (
            !currencies.includes(base) ||
            !currencies.includes(quote)
        ) {
            return null;
        }

        return quote === "JPY" ? 0.01 : 0.0001;
    }


    function calculateSpread() {

        spreadError.textContent = "";

        const bid = getValue("bid-price");
        const ask = getValue("ask-price");
        const tradeSize = getValue("trade-size");

        if (bid === null || ask === null || tradeSize === null) {
            spreadError.textContent =
                "Please enter valid numbers in all three fields.";
            return;
        }

        if (bid <= 0 || ask <= 0 || tradeSize <= 0) {
            spreadError.textContent =
                "All values must be greater than zero.";
            return;
        }

        if (ask < bid) {
            spreadError.textContent =
                "Invalid prices. Ask price cannot be lower than bid price.";
            return;
        }

        if (ask === bid) {
            spreadError.textContent =
                "The spread is zero. Enter different bid and ask prices.";
            return;
        }

        const spread = ask - bid;
        const midpoint = (ask + bid) / 2;

        const percentage = (spread / midpoint) * 100;

        const estimatedCost = spread * tradeSize;

        spreadValue.textContent = formatNumber(spread);

        const pipSize = getPipSize();

        if (pipSize !== null) {
            const pips = spread / pipSize;

            spreadValue.textContent =
                formatNumber(spread) +
                " (" + formatNumber(pips, 2) + " pips)";
        }

        spreadPercentage.textContent =
            formatNumber(percentage, 6) + "%";

        midPrice.textContent = formatNumber(midpoint);

        spreadCost.textContent =
            formatNumber(estimatedCost, 6);

        let message;

        if (percentage < 0.01) {
            message =
                "The spread is relatively narrow compared with the mid-price. " +
                "This suggests a lower quoted spread cost, although other liquidity factors must also be considered.";
        } else if (percentage < 0.1) {
            message =
                "The spread is moderate relative to the mid-price. " +
                "Compare it with the instrument's usual spread and trading conditions.";
        } else {
            message =
                "The spread is relatively wide. This may mean higher transaction costs or less favourable trading conditions. " +
                "Check volatility, trading volume and market depth.";
        }

        spreadExplanation.textContent =
            message +
            " Estimated spread cost: " +
            formatNumber(estimatedCost, 6) +
            " in the quote currency, assuming the trade size is expressed in base-currency units.";

    }

    if (spreadButton) {
        spreadButton.addEventListener("click", calculateSpread);
    }


    // ==========================================
    // 3. LIQUIDITY METRICS ANALYZER
    // ==========================================

    const metricsButton =
        document.getElementById("calculate-metrics");

    const turnoverOutput =
        document.getElementById("metric-turnover");

    const volumeChangeOutput =
        document.getElementById("metric-volume-change");

    const volumeRatioOutput =
        document.getElementById("metric-volume-ratio");

    const activityOutput =
        document.getElementById("metric-activity");

    const metricsExplanation =
        document.getElementById("metrics-explanation");

    const metricsError =
        document.getElementById("metrics-error");


    function calculateMetrics() {

        metricsError.textContent = "";

        const currentVolume = getValue("current-volume");
        const previousVolume = getValue("previous-volume");
        const averageVolume = getValue("average-volume");
        const averagePrice = getValue("average-price");

        // Validate the inputs.
        if (
            currentVolume === null ||
            previousVolume === null ||
            averageVolume === null ||
            averagePrice === null
        ) {
            metricsError.textContent =
                "Please enter valid numbers in all four fields.";
            return;
        }

        if (
            currentVolume < 0 ||
            previousVolume < 0 ||
            averageVolume <= 0 ||
            averagePrice <= 0
        ) {
            metricsError.textContent =
                "Volumes cannot be negative. Average daily volume and average price must be greater than zero.";
            return;
        }

        // Calculate turnover.
        const turnover = currentVolume * averagePrice;

        // Calculate volume change.
        let volumeChange = null;

        if (previousVolume > 0) {
            volumeChange =
                ((currentVolume - previousVolume) / previousVolume) * 100;
        }

        // Compare current volume with average daily volume.
        const volumeRatio = currentVolume / averageVolume;

        // Determine activity level.
        let activity;
        let explanation;

        if (volumeRatio < 0.5) {

            activity = "Very Low";

            explanation =
                "Current trading volume is less than half the average daily volume. " +
                "Trading activity is unusually low compared with the supplied benchmark.";

        } else if (volumeRatio < 0.9) {

            activity = "Below Average";

            explanation =
                "Trading activity is below its average daily level. " +
                "Participation appears weaker than the supplied benchmark.";

        } else if (volumeRatio <= 1.1) {

            activity = "Normal";

            explanation =
                "Trading volume is close to its average daily level. " +
                "Market activity is broadly in line with the supplied benchmark.";

        } else if (volumeRatio <= 1.5) {

            activity = "Elevated";

            explanation =
                "Trading volume is above its average daily level. " +
                "This suggests increased market participation.";

        } else {

            activity = "High";

            explanation =
                "Trading volume is substantially above its average daily level. " +
                "This indicates unusually strong trading activity.";

        }

        // Display turnover.
        turnoverOutput.textContent = formatNumber(turnover, 2);

        // Display volume change.
        if (previousVolume === 0) {

            volumeChangeOutput.textContent = "N/A";

        } else {

            const sign = volumeChange > 0 ? "+" : "";

            volumeChangeOutput.textContent =
                sign + formatNumber(volumeChange, 2) + "%";

        }

        // Display volume ratio.
        volumeRatioOutput.textContent =
            formatNumber(volumeRatio, 2) + "x";

        // Display activity.
        activityOutput.textContent = activity;

        // Explain the results.
        let volumeMessage = "";

        if (previousVolume === 0) {

            volumeMessage =
                "Previous volume was zero, so percentage change cannot be calculated.";

        } else {

            const sign = volumeChange > 0 ? "increased" :
                volumeChange < 0 ? "decreased" : "remained unchanged";

            volumeMessage =
                "Trading volume " + sign + " by " +
                formatNumber(Math.abs(volumeChange), 2) +
                "% compared with the previous period.";

        }

        metricsExplanation.textContent =
            explanation + " " +
            volumeMessage +
            " Estimated turnover is " +
            formatNumber(turnover, 2) +
            " in the instrument's quote currency, assuming the supplied volume represents units traded.";

        // Important distinction.
        metricsExplanation.textContent +=
            " Note: Volume measures trading activity, not liquidity by itself. " +
            "Spread, market depth and price impact must also be considered.";

    }

    if (metricsButton) {
        metricsButton.addEventListener("click", calculateMetrics);
    }


    // ==========================================
    // 4. ENTER KEY SUPPORT
    // ==========================================

    const inputIds = [
        "bid-price",
        "ask-price",
        "trade-size",
        "current-volume",
        "previous-volume",
        "average-volume",
        "average-price"
    ];

    inputIds.forEach(id => {

        const input = document.getElementById(id);

        if (!input) return;

        input.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                if (
                    id === "bid-price" ||
                    id === "ask-price" ||
                    id === "trade-size"
                ) {
                    calculateSpread();
                } else {
                    calculateMetrics();
                }

            }

        });

    });

});
