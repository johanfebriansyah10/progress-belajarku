const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-utama");

function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    toggle.querySelector("i").className = `fa-solid ${open ? "fa-xmark" : "fa-bars"}`;
}

toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) menu.querySelector("a").focus();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
    }
});

document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});

matchMedia("(min-width: 48rem)").addEventListener("change", () => setMenu(false));
