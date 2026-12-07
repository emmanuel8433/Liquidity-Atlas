

const instruments = {
    EURUSD: {
        name: "EUR/USD",
        description: "The Euro against the United States Dollar.",

        sections: [
            {
                id: "overview",
                title: "1. Instrument Overview",
                content: `
                    <p>EUR/USD represents the exchange rate between the euro and the US dollar. It tells you how many US dollars are required to purchase one euro.</p>
                    <p>It is one of the most actively traded currency pairs in the foreign exchange market.</p>
                    <h3>Base and Quote Currency</h3>
                    <ul>
                        <li>Base currency: Euro (EUR)</li>
                        <li>Quote currency: US Dollar (USD)</li>
                    </ul>
                    <p>If EUR/USD is 1.1000, one euro is equivalent to 1.10 US dollars at that quoted rate.</p>
                `
            },
            {
                id: "market-structure",
                title: "2. Market Structure",
                content: `
                    <p>Forex is a decentralised over-the-counter (OTC) market. EUR/USD trading takes place through a network of banks, brokers, electronic communication networks and other liquidity providers.</p>
                    <h3>Major Participants</h3>
                    <ul>
                        <li>Central banks</li>
                        <li>Commercial banks</li>
                        <li>Hedge funds</li>
                        <li>Institutional investors</li>
                        <li>Retail traders</li>
                    </ul>
                    <p>There is no single central order book representing all EUR/USD trading worldwide.</p>
                `
            },
            {
                id: "price-drivers",
                title: "3. What Drives EUR/USD Prices?",
                content: `
                    <p>EUR/USD is influenced by economic and monetary developments in both the Eurozone and the United States.</p>
                    <ul>
                        <li>European Central Bank interest-rate decisions</li>
                        <li>US Federal Reserve monetary policy</li>
                        <li>Inflation reports</li>
                        <li>Employment statistics</li>
                        <li>GDP growth</li>
                        <li>Political and geopolitical developments</li>
                    </ul>
                    <p>Changes in expectations about interest rates can influence demand for both currencies.</p>
                `
            },
            {
                id: "liquidity",
                title: "4. EUR/USD Liquidity Analysis",
                content: `
                    <p>EUR/USD generally has substantial trading activity because it is widely used by financial institutions, businesses and traders.</p>
                    <h3>Why liquidity matters</h3>
                    <ul>
                        <li>Active trading can support tighter bid-ask spreads.</li>
                        <li>Greater available liquidity can improve execution conditions.</li>
                        <li>Large orders can still experience market impact.</li>
                        <li>Liquidity can change around major economic announcements.</li>
                    </ul>
                    <h3>Trading Sessions</h3>
                    <p>EUR/USD often experiences substantial activity during European and US trading hours, particularly when both sessions overlap.</p>
                    <p>Activity is not constant. It can decrease during quieter periods and change sharply around important economic releases.</p>
                `
            },
            {
                id: "spread",
                title: "5. Spreads and Execution",
                content: `
                    <p>The bid price is the price at which a buyer is willing to purchase a currency, while the ask price is the price at which a seller is willing to sell it.</p>
                    <p>The difference between these prices is the bid-ask spread.</p>
                    <h3>Execution considerations</h3>
                    <ul>
                        <li>Compare spreads across trading conditions.</li>
                        <li>Consider commissions and other trading costs.</li>
                        <li>Be aware of slippage during volatile periods.</li>
                        <li>Remember that broker quotes may differ.</li>
                    </ul>
                `
            },
            {
                id: "risk",
                title: "6. Risks and Considerations",
                content: `
                    <p>EUR/USD is a major currency pair, but it is not risk-free.</p>
                    <ul>
                        <li>Economic announcements can cause rapid price movements.</li>
                        <li>Unexpected central bank decisions can change market expectations.</li>
                        <li>Leverage can magnify losses.</li>
                        <li>Spreads and slippage can increase during volatile conditions.</li>
                    </ul>
                    <p>Understanding liquidity helps evaluate execution conditions, but it does not predict price direction or guarantee trading profits.</p>
                `
            }
        ]
    },

    GBPUSD: {
        name: "GBP/USD",
        description: "The British Pound against the United States Dollar.",

        sections: [
            {
                id: "overview",
                title: "1. Instrument Overview",
                content: `
                    <p>GBP/USD represents the exchange rate between the British pound and the US dollar. It is commonly called Cable.</p>
                    <ul>
                        <li>Base currency: British Pound (GBP)</li>
                        <li>Quote currency: US Dollar (USD)</li>
                    </ul>
                    <p>Its price indicates how many US dollars are needed to purchase one British pound.</p>
                `
            },
            {
                id: "market-structure",
                title: "2. Market Structure",
                content: `
                    <p>GBP/USD trades in the decentralised global OTC Forex market.</p>
                    <p>Its participants include banks, brokers, financial institutions, corporations and individual traders.</p>
                    <p>Trading activity can be influenced by both London and New York market participation.</p>
                `
            },
            {
                id: "price-drivers",
                title: "3. What Drives GBP/USD Prices?",
                content: `
                    <ul>
                        <li>Bank of England interest-rate decisions</li>
                        <li>US Federal Reserve monetary policy</li>
                        <li>UK inflation and employment reports</li>
                        <li>US economic performance</li>
                        <li>UK economic growth</li>
                        <li>Political and geopolitical events</li>
                    </ul>
                    <p>Differences between UK and US interest-rate expectations can influence the relative demand for both currencies.</p>
                `
            },
            {
                id: "liquidity",
                title: "4. GBP/USD Liquidity Analysis",
                content: `
                    <p>GBP/USD is a widely traded major currency pair. Its liquidity is often substantial during London and New York trading hours.</p>
                    <h3>Liquidity characteristics</h3>
                    <ul>
                        <li>Trading activity can increase during the London session.</li>
                        <li>The London-New York overlap can attract significant participation.</li>
                        <li>Economic announcements can change available liquidity.</li>
                        <li>Conditions may be different during quieter trading hours.</li>
                    </ul>
                    <p>Do not assume that high activity always means low slippage. Volatility and order size also matter.</p>
                `
            },
            {
                id: "spread",
                title: "5. Spreads and Execution",
                content: `
                    <p>The bid-ask spread is the difference between the buying and selling quotes.</p>
                    <p>GBP/USD spreads can vary across brokers, sessions and market conditions.</p>
                    <ul>
                        <li>Compare the spread at different times.</li>
                        <li>Check commission charges.</li>
                        <li>Consider possible slippage during news events.</li>
                        <li>Evaluate the execution policy of your broker.</li>
                    </ul>
                `
            },
            {
                id: "risk",
                title: "6. Risks and Considerations",
                content: `
                    <ul>
                        <li>UK economic announcements can create volatility.</li>
                        <li>US economic reports can influence the pair.</li>
                        <li>Political developments can change market expectations.</li>
                        <li>Leverage increases potential losses.</li>
                        <li>Execution costs can change rapidly.</li>
                    </ul>
                    <p>Study both currencies rather than analysing only the British pound.</p>
                `
            }
        ]
    },

    USDJPY: {
        name: "USD/JPY",
        description: "The United States Dollar against the Japanese Yen.",

        sections: [
            {
                id: "overview",
                title: "1. Instrument Overview",
                content: `
                    <p>USD/JPY represents the exchange rate between the US dollar and Japanese yen.</p>
                    <ul>
                        <li>Base currency: US Dollar (USD)</li>
                        <li>Quote currency: Japanese Yen (JPY)</li>
                    </ul>
                    <p>If USD/JPY is 150.00, one US dollar is equivalent to 150 Japanese yen at that quoted rate.</p>
                `
            },
            {
                id: "market-structure",
                title: "2. Market Structure",
                content: `
                    <p>USD/JPY trades through the global OTC foreign exchange network.</p>
                    <p>Major participants include international banks, central banks, institutional investors, corporations and retail traders.</p>
                    <p>Japanese and US trading hours both contribute to activity in this pair.</p>
                `
            },
            {
                id: "price-drivers",
                title: "3. What Drives USD/JPY Prices?",
                content: `
                    <ul>
                        <li>Bank of Japan monetary policy</li>
                        <li>US Federal Reserve interest-rate decisions</li>
                        <li>Differences between US and Japanese interest rates</li>
                        <li>Japanese inflation and economic data</li>
                        <li>US employment and inflation reports</li>
                        <li>Global demand for safe-haven currencies</li>
                    </ul>
                    <p>Interest-rate expectations in both countries are particularly important to understanding this currency pair.</p>
                `
            },
            {
                id: "liquidity",
                title: "4. USD/JPY Liquidity Analysis",
                content: `
                    <p>USD/JPY is a major currency pair with substantial global trading activity.</p>
                    <h3>Liquidity characteristics</h3>
                    <ul>
                        <li>Activity can increase during Asian trading hours.</li>
                        <li>London and New York participation also influence liquidity.</li>
                        <li>Central bank announcements can change market conditions.</li>
                        <li>Large economic surprises can create rapid changes in spreads and execution.</li>
                    </ul>
                    <p>Liquidity should be evaluated alongside volatility, trading volume indicators and available pricing information.</p>
                `
            },
            {
                id: "spread",
                title: "5. Spreads and Execution",
                content: `
                    <p>USD/JPY has a bid-ask spread that changes with market activity and the pricing offered by a broker.</p>
                    <ul>
                        <li>Monitor spreads during Asian trading hours.</li>
                        <li>Compare execution conditions across sessions.</li>
                        <li>Account for slippage during major announcements.</li>
                        <li>Check the effect of commissions and leverage.</li>
                    </ul>
                `
            },
            {
                id: "risk",
                title: "6. Risks and Considerations",
                content: `
                    <ul>
                        <li>Central bank intervention can influence the yen.</li>
                        <li>Interest-rate differences can change rapidly.</li>
                        <li>Global risk sentiment can affect demand for the yen.</li>
                        <li>Unexpected economic data can cause volatility.</li>
                        <li>Leverage can magnify trading losses.</li>
                    </ul>
                    <p>Understanding both US and Japanese economic conditions is essential when studying USD/JPY.</p>
                `
            }
        ]
    }
};


// Read the selected instrument from the URL
const params = new URLSearchParams(window.location.search);
const symbol = params.get("symbol");

const instrument = instruments[symbol];

if (instrument) {
    document.title = `${instrument.name} | Atlas Education`;

    document.getElementById("instrument-title").textContent =
        instrument.name;

    document.getElementById("instrument-description").textContent =
        instrument.description;

    const content = document.getElementById("instrument-content");

    instrument.sections.forEach(item => {
        const section = document.createElement("section");
        section.id = item.id;

        const heading = document.createElement("h2");
        heading.textContent = item.title;

        section.appendChild(heading);
        section.insertAdjacentHTML("beforeend", item.content);

        content.appendChild(section);
    });

} else {
    document.getElementById("instrument-title").textContent =
        "Instrument Not Found";

    document.getElementById("instrument-description").textContent =
        "This instrument guide is not available yet. Please return to the Instrument Guides library.";

    document.getElementById("instrument-content").innerHTML = "";
}
