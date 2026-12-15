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

    /* =====================================================================
       Album Cover-Flow Showcase & Scrubber
       ===================================================================== */

    var showcase = document.querySelector("[data-album-showcase]");
    if (!showcase) {
        return;
    }

    var stage = showcase.querySelector("[data-album-stage]");
    var items = Array.prototype.slice.call(showcase.querySelectorAll("[data-album-item]"));
    var panels = Array.prototype.slice.call(showcase.querySelectorAll("[data-album-panel]"));
    var tabs = Array.prototype.slice.call(showcase.querySelectorAll("[data-album-tab]"));
    var scrubber = showcase.querySelector("[data-album-scrubber]");
    var prevBtn = showcase.querySelector("[data-album-prev]");
    var nextBtn = showcase.querySelector("[data-album-next]");
    var counter = document.querySelector("[data-album-counter]");

    var count = items.length;
    if (count === 0) {
        return;
    }

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var maxIndex = Math.max(0, count - 1);
    var currentPos = 0;
    var targetPos = 0;
    var activeIndex = 0;
    var rafId = 0;
    var isScrubbing = false;

    var clamp = function (v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
    };

    var pad2 = function (n) {
        return n < 10 ? "0" + n : String(n);
    };

    var syncActiveMeta = function (idx) {
        activeIndex = idx;

        if (counter) {
            counter.textContent = pad2(idx + 1) + " / " + pad2(count);
        }

        if (prevBtn) {
            prevBtn.disabled = idx <= 0;
        }
        if (nextBtn) {
            nextBtn.disabled = idx >= maxIndex;
        }

        items.forEach(function (item, i) {
            var isCurrent = i === idx;
            var name = item.getAttribute("data-album-name") || "";
            item.classList.toggle("is-active", isCurrent);
            if (isCurrent) {
                item.setAttribute("aria-current", "true");
            } else {
                item.removeAttribute("aria-current");
            }
            if (name) {
                var label = (isCurrent ? "Open " : "Select ") + name;
                item.setAttribute("aria-label", label);
                item.setAttribute("title", label);
            }
        });

        tabs.forEach(function (tab, i) {
            var isCurrent = i === idx;
            tab.classList.toggle("is-active", isCurrent);
            tab.setAttribute("aria-selected", String(isCurrent));
        });

        panels.forEach(function (panel, i) {
            var isCurrent = i === idx;
            panel.classList.toggle("is-active", isCurrent);
            panel.inert = !isCurrent;
            if (isCurrent) {
                panel.removeAttribute("aria-hidden");
            } else {
                panel.setAttribute("aria-hidden", "true");
            }
        });
    };

    var render = function (pos) {
        var coverWidth = items[0] ? items[0].offsetWidth : 220;
        var primaryStep = coverWidth * 0.94;
        var secondaryStep = coverWidth * 0.56;

        items.forEach(function (item, i) {
            var delta = i - pos;
            var absDelta = Math.abs(delta);
            var sign = delta < 0 ? -1 : delta > 0 ? 1 : 0;

            var tx = sign * (Math.min(absDelta, 1) * primaryStep + Math.max(absDelta - 1, 0) * secondaryStep);
            var tz = -Math.min(absDelta, 3) * 105;
            var rotY = -sign * Math.min(absDelta, 1.15) * 32;
            var scale = 1 - Math.min(absDelta, 2.5) * 0.13;
            var opacity = clamp(1 - Math.max(absDelta - 0.35, 0) * 0.34, 0, 1);
            var zIndex = Math.round(100 - absDelta * 10);

            item.style.transform =
                "translate(-50%, -50%) translate3d(" +
                tx.toFixed(1) +
                "px, 0px, " +
                tz.toFixed(1) +
                "px) rotateY(" +
                rotY.toFixed(2) +
                "deg) scale(" +
                scale.toFixed(3) +
                ")";
            item.style.opacity = opacity.toFixed(3);
            item.style.zIndex = String(zIndex);
        });

        if (scrubber) {
            if (!isScrubbing) {
                scrubber.value = pos.toFixed(3);
            }
            var pct = maxIndex > 0 ? (pos / maxIndex) * 100 : 0;
            scrubber.style.setProperty("--scrubber-progress", pct.toFixed(2) + "%");
        }

        var nearest = clamp(Math.round(pos), 0, maxIndex);
        if (nearest !== activeIndex) {
            syncActiveMeta(nearest);
        }
    };

    var tick = function () {
        rafId = 0;
        var diff = targetPos - currentPos;

        if (reducedMotion.matches || Math.abs(diff) < 0.002) {
            currentPos = targetPos;
            render(currentPos);
            return;
        }

        currentPos += diff * 0.18;
        render(currentPos);
        rafId = window.requestAnimationFrame(tick);
    };

    var animateTo = function (nextPos) {
        targetPos = clamp(nextPos, 0, maxIndex);
        if (reducedMotion.matches) {
            currentPos = targetPos;
            render(currentPos);
            return;
        }
        if (!rafId) {
            rafId = window.requestAnimationFrame(tick);
        }
    };

    var setImmediate = function (nextPos) {
        if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        }
        currentPos = clamp(nextPos, 0, maxIndex);
        targetPos = currentPos;
        render(currentPos);
    };

    items.forEach(function (item, idx) {
        item.addEventListener("click", function (e) {
            if (dragMoved) {
                e.preventDefault();
                return;
            }
            if (idx !== activeIndex || Math.abs(currentPos - idx) >= 0.15) {
                e.preventDefault();
                animateTo(idx);
            }
        });
    });

    tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () {
            animateTo(idx);
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            animateTo(Math.round(targetPos) - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            animateTo(Math.round(targetPos) + 1);
        });
    }

    if (scrubber) {
        scrubber.addEventListener("input", function () {
            isScrubbing = true;
            var val = parseFloat(scrubber.value);
            if (!isNaN(val)) {
                setImmediate(val);
            }
        });

        var endScrub = function () {
            if (!isScrubbing) {
                return;
            }
            isScrubbing = false;
            animateTo(Math.round(currentPos));
        };

        scrubber.addEventListener("change", endScrub);
        scrubber.addEventListener("pointerup", endScrub);
        scrubber.addEventListener("keyup", endScrub);
    }

    /* Pointer drag/swipe on the album stage */
    var dragActive = false;
    var dragMoved = false;
    var dragStartX = 0;
    var dragStartPos = 0;

    if (stage) {
        stage.addEventListener("pointerdown", function (e) {
            if (e.button !== 0) {
                return;
            }
            dragActive = true;
            dragMoved = false;
            dragStartX = e.clientX;
            dragStartPos = currentPos;
            stage.classList.add("is-dragging");
        });

        window.addEventListener("pointermove", function (e) {
            if (!dragActive) {
                return;
            }
            var dx = e.clientX - dragStartX;
            if (Math.abs(dx) > 6) {
                dragMoved = true;
            }
            if (dragMoved) {
                var coverWidth = items[0] ? items[0].offsetWidth : 240;
                var nextPos = dragStartPos - dx / (coverWidth * 0.85);
                setImmediate(nextPos);
            }
        });

        var endDrag = function () {
            if (!dragActive) {
                return;
            }
            dragActive = false;
            stage.classList.remove("is-dragging");
            if (dragMoved) {
                animateTo(Math.round(currentPos));
                window.setTimeout(function () {
                    dragMoved = false;
                }, 0);
            }
        };

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);

        stage.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                animateTo(Math.round(targetPos) - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                animateTo(Math.round(targetPos) + 1);
            } else if (e.key === "Home") {
                e.preventDefault();
                animateTo(0);
            } else if (e.key === "End") {
                e.preventDefault();
                animateTo(maxIndex);
            }
        });

        var wheelSnapTimer = 0;
        stage.addEventListener(
            "wheel",
            function (e) {
                if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) {
                    return;
                }
                e.preventDefault();
                setImmediate(currentPos + e.deltaX / 260);
                window.clearTimeout(wheelSnapTimer);
                wheelSnapTimer = window.setTimeout(function () {
                    animateTo(Math.round(currentPos));
                }, 140);
            },
            { passive: false }
        );
    }

    window.addEventListener("resize", function () {
        render(currentPos);
    });

    /* Initial layout */
    var initial = 0;
    try {
        var params = new URLSearchParams(window.location.search);
        var requested = parseInt(params.get("project"), 10);
        if (!isNaN(requested)) {
            initial = clamp(requested, 0, maxIndex);
        }
    } catch (e) {}

    syncActiveMeta(initial);
    setImmediate(initial);
})();
