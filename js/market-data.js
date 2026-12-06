

import { supabase } from "./supabase.js";

// Send requests through the secure Supabase Edge Function.
async function requestMarketData(payload) {
    const { data, error } = await supabase.functions.invoke(
        "market-data",
        {
            body: payload
        }
    );

    // Handle Supabase or Edge Function errors.
    if (error) {
        let errorMessage = error.message || "Market data request failed.";
        let statusCode = "";

        if (error.context) {
            try {
                const response = error.context.clone
                    ? error.context.clone()
                    : error.context;

                statusCode = response.status || "";

                if (typeof response.json === "function") {
                    const responseBody = await response.json();

                    if (responseBody?.error) {
                        errorMessage = responseBody.error;
                    }
                }
            } catch (readError) {
                console.error(
                    "Could not read Edge Function error:",
                    readError
                );
            }
        }

        throw new Error(
            statusCode
                ? `HTTP ${statusCode}: ${errorMessage}`
                : errorMessage
        );
    }

    // Validate the returned response.
    if (!data) {
        throw new Error("The server returned an empty response.");
    }

    if (!data.success) {
        throw new Error(
            data.error || "Unable to retrieve market data."
        );
    }

    if (!data.data) {
        throw new Error("The market data provider returned no data.");
    }

    return data.data;
}


// Retrieve the latest available market quote.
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
