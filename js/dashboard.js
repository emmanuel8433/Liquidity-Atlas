import { supabase } from "./supabase.js";

const $ = id => document.getElementById(id);
const sidebar = $("sidebar");
const menuToggle = $("menu-toggle");
const overlay = $("sidebar-overlay");

// Account
async function loadUser() {
    try {
        const { data, error } = await supabase.auth.getUser();
        if (error || !data?.user) return;
        const user = data.user;
        const name = user.user_metadata?.full_name || user.user_metadata?.name ||
            user.email?.split("@")[0] || "User";
        ["user-name", "topbar-user-name", "welcome-name"].forEach(id => $(id).textContent = name);
    } catch (error) {
        console.error("Unable to load account information:", error);
    }
}

$("logout-button")?.addEventListener("click", async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        window.location.replace("login.html");
    } catch (error) {
        console.error("Sign out failed:", error);
        alert("Unable to sign out. Please try again.");
        button.disabled = false;
    }
});

// Mobile menu
function setSidebar(open) {
    sidebar?.classList.toggle("open", open);
    overlay?.classList.toggle("open", open);
    document.body.classList.toggle("sidebar-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menuToggle?.addEventListener("click", () => setSidebar(!sidebar.classList.contains("open")));
overlay?.addEventListener("click", () => setSidebar(false));
sidebar?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setSidebar(false)));
document.addEventListener("keydown", e => e.key === "Escape" && setSidebar(false));
window.addEventListener("resize", () => window.innerWidth > 820 && setSidebar(false));

// Date and market hours
$("current-date").textContent = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date());

function marketStatus() {
    const now = new Date();
    const day = now.getUTCDay(), hour = now.getUTCHours();
    const forexClosed = day === 6 || (day === 5 && hour >= 21) || (day === 0 && hour < 21);
    $("forex-status").textContent = forexClosed ? "Closed" : "Open";

    const ny = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
    const minutes = ny.getHours() * 60 + ny.getMinutes();
    const open = ny.getDay() > 0 && ny.getDay() < 6 && minutes >= 570 && minutes < 960;
    $("stock-status").textContent = open ? "Open" : "Closed";
}

// Crypto data from CoinGecko
const URL_COINS = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,binancecoin,ripple,cardano,dogecoin,tron&order=market_cap_desc";

const safe = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => n == null ? "Unavailable" : "$" + n.toLocaleString("en-US", { maximumSignificantDigits: 6 });
const big = n => n == null ? "Unavailable" : "$" + new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
const change = n => n == null ? "<span>-</span>" :
    `<span class="${n >= 0 ? "up" : "down"}">${n >= 0 ? "+" : ""}${n.toFixed(2)}%</span>`;

let hasData = false;

async function loadMarkets() {
    try {
        const response = await fetch(URL_COINS);
        if (!response.ok) throw new Error("Data request failed");
        const data = await response.json();
        const main = ["btc", "eth", "sol"];

        $("coins").innerHTML = data.filter(c => main.includes(c.symbol)).map(c => `
            <div class="box">${safe(c.name)}<b>${money(c.current_price)}</b>
            ${change(c.price_change_percentage_24h)} in 24h<br>
            Volume ${big(c.total_volume)} · Market cap ${big(c.market_cap)}</div>`).join("");

        $("assets").innerHTML = `<div class="line"><span>Asset</span><span>Price</span><span>24h</span></div>` +
            data.map(c => `<div class="line"><span>${safe(c.name)} (${safe(c.symbol.toUpperCase())})<small>Vol ${big(c.total_volume)}</small></span>
            <span>${money(c.current_price)}</span>${change(c.price_change_percentage_24h)}</div>`).join("");

        const up = data.filter(c => c.price_change_percentage_24h > 0).length;
        $("summary").textContent = `${up} of ${data.length} tracked coins are up over 24 hours.`;
        $("updated").textContent = `Source: CoinGecko. Fetched ${new Date().toLocaleTimeString()}.`;
        hasData = true;
    } catch (error) {
        console.error("Market data error:", error);
        if (hasData) $("updated").textContent = "Could not refresh. Showing the last figures loaded.";
        else $("summary").textContent = "Market data is unavailable. It will retry in a minute.";
    }
}

loadUser();
marketStatus();
loadMarkets();
setInterval(() => { marketStatus(); loadMarkets(); }, 60000);
window.lucide?.createIcons();