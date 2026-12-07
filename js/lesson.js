

const lessons = {
    introduction: {
        title: "Understanding Financial Markets",
        description:
            "Learn what financial markets are, why they exist, how they operate, and why liquidity is important.",

        sections: [
            {
                heading: "1. What Are Financial Markets?",
                content: `
                    <p>Financial markets are platforms or systems where individuals, companies, governments, and institutions buy and sell financial assets.</p>
                    <p>These assets include currencies, stocks, bonds, commodities, and financial contracts.</p>
                    <p>For example, when someone exchanges US dollars for euros in the Forex market, a financial transaction takes place.</p>
                    <h3>Examples of financial markets</h3>
                    <ul>
                        <li>Foreign exchange market (Forex)</li>
                        <li>Stock market</li>
                        <li>Cryptocurrency market</li>
                        <li>Commodities market</li>
                        <li>Bond market</li>
                    </ul>
                `
            },
            {
                heading: "2. Main Functions of Financial Markets",
                content: `
                    <p>Financial markets perform several important functions in the global economy.</p>
                    <h3>Capital formation</h3>
                    <p>They help businesses and governments raise money to finance projects and operations.</p>
                    <h3>Price discovery</h3>
                    <p>Prices develop through the interaction of buyers and sellers. Supply, demand, expectations, and available information influence prices.</p>
                    <h3>Providing liquidity</h3>
                    <p>Markets allow participants to buy or sell financial assets. A liquid market generally makes this easier and less expensive.</p>
                    <h3>Risk management</h3>
                    <p>Some financial instruments allow businesses and investors to manage exposure to changes in prices, interest rates, and exchange rates.</p>
                `
            },
            {
                heading: "3. Primary and Secondary Markets",
                content: `
                    <p>Financial markets can be divided into primary and secondary markets.</p>
                    <h3>Primary market</h3>
                    <p>This is where new financial securities are issued for the first time. For example, a company may sell shares to the public through an Initial Public Offering (IPO).</p>
                    <h3>Secondary market</h3>
                    <p>This is where investors trade securities that have already been issued. For example, investors buying and selling existing company shares on a stock exchange.</p>
                    <p>The secondary market helps provide liquidity because investors can sell existing investments to other participants.</p>
                `
            },
            {
                heading: "4. How Financial Market Prices Develop",
                content: `
                    <p>Prices change as buyers and sellers interact.</p>
                    <h3>Supply and demand</h3>
                    <p>When demand for an asset increases relative to available supply, its price may rise. When selling pressure becomes stronger, its price may fall.</p>
                    <h3>Market information</h3>
                    <p>Economic reports, company announcements, interest-rate decisions, and geopolitical events can influence buying and selling decisions.</p>
                    <h3>Market participants</h3>
                    <p>Retail traders, banks, institutional investors, market makers, and other participants all contribute to market activity.</p>
                `
            },
            {
                heading: "5. Understanding Financial Market Liquidity",
                content: `
                    <p>Liquidity describes how easily an asset can be bought or sold without causing a significant change in its price.</p>
                    <h3>High liquidity</h3>
                    <p>A highly liquid market generally has many active buyers and sellers, frequent transactions, and relatively small bid-ask spreads.</p>
                    <h3>Low liquidity</h3>
                    <p>A market with low liquidity may have fewer participants, wider spreads, and greater difficulty executing large orders at the expected price.</p>
                    <h3>Why liquidity matters</h3>
                    <ul>
                        <li>It affects transaction costs.</li>
                        <li>It influences how easily orders are executed.</li>
                        <li>It can affect slippage.</li>
                        <li>It helps traders understand market conditions.</li>
                        <li>It is useful when comparing financial instruments.</li>
                    </ul>
                    <p>Liquidity does not guarantee profits or predict future price direction. It helps explain the conditions under which transactions take place.</p>
                `
            },
            {
                heading: "6. Key Takeaways",
                content: `
                    <ul>
                        <li>Financial markets connect buyers and sellers of financial assets.</li>
                        <li>They support capital formation, price discovery, and risk management.</li>
                        <li>Primary markets issue new securities, while secondary markets trade existing ones.</li>
                        <li>Prices respond to supply, demand, information, and market activity.</li>
                        <li>Liquidity affects execution, spreads, and transaction costs.</li>
                    </ul>
                `
            }
        ]
    },

    types: {
        title: "Types of Financial Markets",
        description:
            "Explore the major financial markets, how they operate, what instruments they trade, and how liquidity differs across them.",

        sections: [
            {
                heading: "1. Understanding Financial Market Categories",
                content: `
                    <p>Financial markets are grouped according to the assets being traded and how transactions take place.</p>
                    <p>Each market has its own participants, trading structure, operating hours, and liquidity characteristics.</p>
                    <p>Understanding these differences helps you evaluate the opportunities, costs, and risks associated with different instruments.</p>
                `
            },
            {
                heading: "2. Foreign Exchange Market (Forex)",
                content: `
                    <p>The Forex market is where currencies are exchanged. It is a global, largely decentralised market in which participants trade currency pairs.</p>
                    <h3>How Forex works</h3>
                    <p>Currencies are quoted in pairs. For example, EUR/USD represents the euro against the US dollar. The first currency is the base currency, while the second is the quote currency.</p>
                    <p>If EUR/USD is 1.1000, one euro is worth 1.10 US dollars at that quoted rate.</p>
                    <h3>Major participants</h3>
                    <ul>
                        <li>Central banks</li>
                        <li>Commercial banks</li>
                        <li>Institutional investors</li>
                        <li>Corporations</li>
                        <li>Retail traders</li>
                    </ul>
                    <h3>Forex liquidity</h3>
                    <p>Liquidity varies across currency pairs and trading sessions. Major pairs such as EUR/USD and USD/JPY generally attract substantial trading activity.</p>
                    <p>Less frequently traded currency pairs may have wider spreads and less consistent liquidity.</p>
                    <h3>Important factors</h3>
                    <ul>
                        <li>Interest-rate decisions</li>
                        <li>Inflation and employment reports</li>
                        <li>Central bank policies</li>
                        <li>Economic growth</li>
                        <li>Geopolitical developments</li>
                    </ul>
                `
            },
            {
                heading: "3. Stock Market",
                content: `
                    <p>The stock market is where shares of publicly listed companies are issued and traded.</p>
                    <p>When investors buy shares, they acquire an ownership interest in a company.</p>
                    <h3>How it works</h3>
                    <p>Stock exchanges provide organised venues where buyers and sellers can submit orders. Many exchanges use electronic order books to match compatible orders.</p>
                    <h3>Major participants</h3>
                    <ul>
                        <li>Individual investors</li>
                        <li>Investment funds</li>
                        <li>Banks and brokers</li>
                        <li>Market makers</li>
                        <li>Institutional investors</li>
                    </ul>
                    <h3>Stock market liquidity</h3>
                    <p>Highly traded shares often have more active order books and narrower bid-ask spreads. Shares with low trading activity may have wider spreads and less available depth.</p>
                    <h3>What influences stock prices?</h3>
                    <ul>
                        <li>Company earnings</li>
                        <li>Business performance</li>
                        <li>Industry developments</li>
                        <li>Interest rates</li>
                        <li>Investor expectations</li>
                    </ul>
                `
            },
            {
                heading: "4. Cryptocurrency Market",
                content: `
                    <p>The cryptocurrency market involves digital assets that use cryptographic systems and distributed ledger technologies.</p>
                    <p>Examples include Bitcoin, Ethereum, and other digital tokens.</p>
                    <h3>How it works</h3>
                    <p>Cryptocurrencies can trade on centralised exchanges, decentralised exchanges, and other trading platforms.</p>
                    <p>Centralised exchanges commonly use order books. Some decentralised exchanges use automated market makers and liquidity pools.</p>
                    <h3>Understanding crypto liquidity</h3>
                    <p>Liquidity differs significantly between digital assets and trading platforms. Bitcoin and Ethereum generally have more trading activity than many smaller tokens.</p>
                    <p>On decentralised exchanges, liquidity pools provide assets that users can trade against. Pool size, trading volume, and the pricing mechanism affect execution.</p>
                    <h3>Important factors</h3>
                    <ul>
                        <li>Market demand and adoption</li>
                        <li>Network activity</li>
                        <li>Regulation</li>
                        <li>Exchange liquidity</li>
                        <li>Technology and security developments</li>
                    </ul>
                `
            },
            {
                heading: "5. Commodities Market",
                content: `
                    <p>The commodities market involves the trading of raw materials and primary products such as gold, crude oil, natural gas, and agricultural products.</p>
                    <h3>Types of commodities</h3>
                    <ul>
                        <li>Energy: crude oil and natural gas</li>
                        <li>Metals: gold, silver, and copper</li>
                        <li>Agriculture: wheat, corn, and cocoa</li>
                    </ul>
                    <h3>How it works</h3>
                    <p>Commodities can be traded in physical spot markets and through derivatives such as futures contracts.</p>
                    <h3>Commodity liquidity</h3>
                    <p>Liquidity depends on the specific commodity, contract, trading venue, and delivery month. Some actively traded futures contracts have substantial liquidity, while less active contracts may have wider spreads.</p>
                    <h3>Important factors</h3>
                    <ul>
                        <li>Global supply and demand</li>
                        <li>Weather conditions</li>
                        <li>Production levels</li>
                        <li>Transportation and storage costs</li>
                        <li>Geopolitical developments</li>
                    </ul>
                `
            },
            {
                heading: "6. Bond Market",
                content: `
                    <p>The bond market is where debt securities are issued and traded. Governments and companies use bonds to borrow money from investors.</p>
                    <h3>How bonds work</h3>
                    <p>A bond typically represents a loan. The issuer agrees to make interest payments under specified terms and repay the principal according to the bond's conditions.</p>
                    <h3>Types of bonds</h3>
                    <ul>
                        <li>Government bonds</li>
                        <li>Corporate bonds</li>
                        <li>Municipal bonds</li>
                    </ul>
                    <h3>Bond liquidity</h3>
                    <p>Liquidity varies by issuer, bond size, maturity, credit quality, and market conditions. Some government bonds trade very actively, while individual corporate bonds may trade less frequently.</p>
                    <h3>Important factors</h3>
                    <ul>
                        <li>Interest rates</li>
                        <li>Inflation expectations</li>
                        <li>Credit risk</li>
                        <li>Government borrowing</li>
                        <li>Economic conditions</li>
                    </ul>
                `
            },
            {
                heading: "7. Derivatives Market",
                content: `
                    <p>Derivatives are financial contracts whose value is linked to an underlying asset, rate, index, or other reference value.</p>
                    <h3>Common derivatives</h3>
                    <ul>
                        <li>Futures</li>
                        <li>Options</li>
                        <li>Forwards</li>
                        <li>Swaps</li>
                    </ul>
                    <h3>How derivatives work</h3>
                    <p>A futures contract, for example, creates an agreement to buy or sell an underlying asset at a specified price and future date under the contract terms.</p>
                    <h3>Liquidity in derivatives</h3>
                    <p>Liquidity depends on the underlying asset, contract specification, expiration date, and trading venue. Some standardised futures contracts are highly active, while less popular contracts may be less liquid.</p>
                    <h3>Why participants use derivatives</h3>
                    <ul>
                        <li>Hedging exposure</li>
                        <li>Managing financial risk</li>
                        <li>Gaining market exposure</li>
                        <li>Speculating on price changes</li>
                    </ul>
                    <p>Derivatives can involve substantial risk, particularly when leverage is used.</p>
                `
            },
            {
                heading: "8. Comparing the Different Markets",
                content: `
                    <p>Different financial markets have different structures and liquidity characteristics.</p>
                    <ul>
                        <li><strong>Forex:</strong> Currency trading through a decentralised global network.</li>
                        <li><strong>Stocks:</strong> Shares traded through exchanges and other trading venues.</li>
                        <li><strong>Cryptocurrency:</strong> Digital assets traded on centralised and decentralised platforms.</li>
                        <li><strong>Commodities:</strong> Raw materials traded in spot and derivatives markets.</li>
                        <li><strong>Bonds:</strong> Debt securities issued by governments and companies.</li>
                        <li><strong>Derivatives:</strong> Contracts whose values depend on underlying assets or reference values.</li>
                    </ul>
                    <p>There is no single liquidity measure that describes every market perfectly. Analysis must consider the structure and trading mechanism of the particular instrument.</p>
                `
            },
            {
                heading: "9. Why Understanding Market Differences Matters",
                content: `
                    <p>Understanding market categories helps you avoid treating every financial instrument in the same way.</p>
                    <h3>It improves your market knowledge</h3>
                    <p>You learn what is being traded, who participates, and what drives activity.</p>
                    <h3>It improves liquidity analysis</h3>
                    <p>You can compare spreads, trading volume, available depth, and execution conditions using measures appropriate to each market.</p>
                    <h3>It supports risk awareness</h3>
                    <p>Different instruments have different risks, trading rules, and execution characteristics.</p>
                    <h3>Key takeaway</h3>
                    <p>Before analysing an instrument, understand its market structure. This is the foundation for meaningful liquidity analysis.</p>
                `
            }
        ]
    }
};


// Get the topic from the page URL
const params = new URLSearchParams(window.location.search);
const topic = params.get("topic");

// Find the selected lesson
const lesson = lessons[topic];

if (lesson) {
    // Update the page title
    document.title = `${lesson.title} | Atlas Education`;

    // Update the lesson heading and introduction
    document.querySelector(".lesson-content h1").textContent = lesson.title;
    document.querySelector(".lesson-intro").textContent = lesson.description;

    // Get the lesson content container
    const contentContainer = document.querySelector(".lesson-content");

    // Remove old sections
    contentContainer.querySelectorAll("section").forEach(section => {
        section.remove();
    });

    // Find the back link
    const backLink = contentContainer.querySelector(".back-link");

    // Create and display each lesson section
    lesson.sections.forEach(item => {
        const section = document.createElement("section");

        const heading = document.createElement("h2");
        heading.textContent = item.heading;

        section.appendChild(heading);
        section.insertAdjacentHTML("beforeend", item.content);

        contentContainer.insertBefore(section, backLink);
    });

} else {
    document.querySelector(".lesson-content h1").textContent =
        "Lesson Not Found";

    document.querySelector(".lesson-intro").textContent =
        "The lesson you requested could not be found. Please return to Market Fundamentals and select a valid topic.";
}


