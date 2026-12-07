const storageKey = "liquidity-atlas-theme";

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("theme-light", isLight);
    document.querySelectorAll(".theme-toggle").forEach((button) => {
        button.setAttribute("aria-pressed", String(isLight));
        button.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        button.textContent = isLight ? "☀" : "☾";
        button.title = isLight ? "Switch to dark mode" : "Switch to light mode";
    });
}

const savedTheme = localStorage.getItem(storageKey);
applyTheme(savedTheme === "light" ? "light" : "dark");

document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("theme-light") ? "dark" : "light";
        localStorage.setItem(storageKey, nextTheme);
        applyTheme(nextTheme);
    });
});
