

import {
    supabaseUrl,
    supabasePublishableKey
} from "./supabase.js";
// Send requests through the secure Supabase Edge Function.

async function requestMarketData(payload) {
    const response = await fetch(
        `${supabaseUrl}/functions/v1/market-data`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": supabasePublishableKey
            },
            body: JSON.stringify(payload)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message ||
            result.error ||
            `HTTP ${response.status}: Market data request failed.`
        );
    }

    if (!result.success || !result.data) {
        throw new Error(
            result.error || "Market data provider returned no data."
        );
    }

    return result.data;
}



// Retrieve the latest quote for an instrument.
export async function getMarketQuote(symbol) {
    if (!symbol || typeof symbol !== "string") {
        throw new Error("A valid instrument symbol is required.");
    }

    return requestMarketData({
        action: "quote",
        symbol: symbol.trim()
    });
}


// Retrieve historical market data for charts.
export async function getMarketTimeSeries(
    symbol,
    interval = "1day",
    outputsize = 30
) {
    if (!symbol || typeof symbol !== "string") {
        throw new Error("A valid instrument symbol is required.");
    }

    return requestMarketData({
        action: "time_series",
        symbol: symbol.trim(),
        interval,
        outputsize
    });
}
