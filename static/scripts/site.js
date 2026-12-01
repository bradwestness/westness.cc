(function () {
    "use strict";

    var darkMode = window.matchMedia("(prefers-color-scheme: dark)");

    var THEME_KEY = "theme";
    var root = document.documentElement;
    var themeToggle = document.getElementById("theme-toggle");

    var getSystemTheme = function () {
        return darkMode.matches ? "dark" : "light";
    };

    var getSavedTheme = function () {
        try {
            var saved = localStorage.getItem(THEME_KEY);
            return saved === "light" || saved === "dark" ? saved : null;
        } catch (e) {
            return null;
        }
    };

    var setSavedTheme = function (value) {
        try {
            if (value) {
                localStorage.setItem(THEME_KEY, value);
            } else {
                localStorage.removeItem(THEME_KEY);
            }
        } catch (e) {}
    };

    var getEffectiveTheme = function () {
        return root.getAttribute("data-theme") || getSystemTheme();
    };

    var syncThemeUI = function () {
        var override = root.getAttribute("data-theme");
        var effective = override || getSystemTheme();

        if (themeToggle) {
            var next = effective === "dark" ? "light" : "dark";
            var label = "Switch to " + next + " mode";
            if (override && next === getSystemTheme()) {
                label += " (follow system)";
            }
            themeToggle.setAttribute("aria-label", label);
            themeToggle.setAttribute("title", label);
            themeToggle.setAttribute("aria-pressed", String(Boolean(override)));
        }
    };

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var target = getEffectiveTheme() === "dark" ? "light" : "dark";
            if (target === getSystemTheme()) {
                root.removeAttribute("data-theme");
                setSavedTheme(null);
            } else {
                root.setAttribute("data-theme", target);
                setSavedTheme(target);
            }
            syncThemeUI();
        });
    }

    var onSystemThemeChange = function () {
        if (!getSavedTheme()) {
            root.removeAttribute("data-theme");
        }
        syncThemeUI();
    };

    if (darkMode.addEventListener) {
        darkMode.addEventListener("change", onSystemThemeChange);
    } else if (darkMode.addListener) {
        darkMode.addListener(onSystemThemeChange);
    }

    syncThemeUI();
})();
