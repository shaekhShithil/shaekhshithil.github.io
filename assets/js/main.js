// Light/dark toggle. The choice is remembered in the browser.
var root = document.documentElement;
var button = document.querySelector(".theme-button");

function applyTheme(theme) {
    root.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(theme === "dark"));
}

applyTheme(root.dataset.theme);
button.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
});

// Play preview videos, unless the visitor has asked for reduced motion.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[data-autoplay]").forEach(function (video) {
        var started = video.play();
        if (started) { started.catch(function () { /* poster stays visible */ }); }
    });
}
