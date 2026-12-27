/* In Absentia Wiki — Navigation, Breadcrumbs, Sidebar Search & On-Page TOC
   Compatible with both mdBook v0.5 (#mdbook-*) and v0.4 (#*) DOM structures. */
(function () {
    "use strict";

    function getSidebar() {
        return document.getElementById("mdbook-sidebar") || document.getElementById("sidebar");
    }

    function getMain() {
        return (
            document.querySelector("#mdbook-content > main") ||
            document.querySelector("#content > main") ||
            document.querySelector(".content > main")
        );
    }

    function getActiveLink() {
        var sidebar = getSidebar();
        return sidebar ? sidebar.querySelector(".chapter li a.active") : null;
    }

    function getHomeLink() {
        var sidebar = getSidebar();
        return sidebar ? sidebar.querySelector(".chapter > li.chapter-item a") : null;
    }

    function initSidebarSearch() {
        var sidebar = getSidebar();
        var scrollbox = sidebar ? sidebar.querySelector(".sidebar-scrollbox") : null;
        var toggle =
            document.getElementById("mdbook-search-toggle") ||
            document.getElementById("search-toggle");
        if (!scrollbox || !toggle || document.querySelector(".ia-sidebar-search")) {
            return;
        }

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ia-sidebar-search";
        btn.setAttribute("aria-label", "Search the wiki");

        var label = document.createElement("span");
        label.textContent = "Search the wiki...";
        btn.appendChild(label);

        var hint = document.createElement("kbd");
        hint.textContent = "S";
        btn.appendChild(hint);

        btn.addEventListener("click", function () {
            var wrapper =
                document.getElementById("mdbook-search-wrapper") ||
                document.getElementById("search-wrapper");
            if (wrapper && wrapper.classList.contains("hidden")) {
                toggle.click();
            }
            var bar =
                document.getElementById("mdbook-searchbar") ||
                document.getElementById("searchbar");
            if (bar) {
                bar.focus();
            }
        });

        scrollbox.insertBefore(btn, scrollbox.firstChild);
    }

    function getPartTitleFor(link) {
        var item = link.closest("li.chapter-item");
        if (!item) return null;
        var prev = item.previousElementSibling;
        while (prev) {
            if (prev.classList && prev.classList.contains("part-title")) {
                return prev.textContent.trim();
            }
            prev = prev.previousElementSibling;
        }
        return null;
    }

    function initBreadcrumbs() {
        var main = getMain();
        var active = getActiveLink();
        var home = getHomeLink();
        if (!main || !active || !home || active === home || document.querySelector(".ia-trail")) {
            return;
        }

        var trail = document.createElement("nav");
        trail.className = "ia-trail";
        trail.setAttribute("aria-label", "Breadcrumb");

        var homeLink = document.createElement("a");
        homeLink.href = home.href;
        homeLink.textContent = home.textContent.trim();
        trail.appendChild(homeLink);

        var addDivider = function () {
            var div = document.createElement("span");
            div.className = "ia-trail-divider";
            div.setAttribute("aria-hidden", "true");
            div.textContent = "\u203A";
            trail.appendChild(div);
        };

        var partTitle = getPartTitleFor(active);
        if (partTitle) {
            addDivider();
            var partSpan = document.createElement("span");
            partSpan.textContent = partTitle;
            trail.appendChild(partSpan);
        }

        addDivider();
        var current = document.createElement("span");
        current.setAttribute("aria-current", "page");
        current.textContent = active.textContent.trim();
        trail.appendChild(current);

        main.insertBefore(trail, main.firstChild);
    }

    function initPageToc() {
        var main = getMain();
        if (!main || document.querySelector(".ia-sidetoc")) return;

        var headings = Array.prototype.slice.call(
            main.querySelectorAll("h2 a.header, h3 a.header")
        );
        if (headings.length < 2) return;

        var aside = document.createElement("aside");
        aside.className = "ia-sidetoc";
        aside.setAttribute("aria-label", "On this page");

        var title = document.createElement("p");
        title.className = "ia-sidetoc-label";
        title.textContent = "On This Page";
        aside.appendChild(title);

        var nav = document.createElement("nav");
        nav.className = "ia-pagetoc";

        var links = [];
        headings.forEach(function (anchor) {
            var link = document.createElement("a");
            link.href = anchor.href;
            link.textContent = anchor.textContent.trim();
            if (anchor.parentElement && anchor.parentElement.tagName === "H3") {
                link.className = "ia-toc-h3";
            }
            nav.appendChild(link);
            links.push({ heading: anchor, link: link });
        });

        aside.appendChild(nav);
        document.body.appendChild(aside);

        var updateActive = function () {
            var scrollPos = window.scrollY + 110;
            var current = links[0];
            for (var i = 0; i < links.length; i++) {
                var top = links[i].heading.getBoundingClientRect().top + window.scrollY;
                if (top <= scrollPos) {
                    current = links[i];
                }
            }
            links.forEach(function (entry) {
                entry.link.classList.toggle("active", entry === current);
            });
        };

        window.addEventListener("scroll", updateActive, { passive: true });
        updateActive();
    }

    function initSectionFooter() {
        var main = getMain();
        var active = getActiveLink();
        var home = getHomeLink();
        if (!main || !active || active === home || document.querySelector(".ia-subpage-footer")) {
            return;
        }

        var partTitle = getPartTitleFor(active);
        if (!partTitle) return;

        var item = active.closest("li.chapter-item");
        if (!item) return;

        var peers = [];
        var start = item;
        while (start.previousElementSibling && !start.previousElementSibling.classList.contains("part-title")) {
            start = start.previousElementSibling;
        }
        var cursor = start;
        while (cursor && !cursor.classList.contains("part-title")) {
            var a = cursor.querySelector("a");
            if (a) peers.push(a);
            cursor = cursor.nextElementSibling;
        }
        if (peers.length < 2) return;

        var footer = document.createElement("footer");
        footer.className = "ia-subpage-footer";

        var heading = document.createElement("p");
        heading.className = "ia-subpage-footer-title";
        heading.textContent = "In " + partTitle;
        footer.appendChild(heading);

        var list = document.createElement("ol");
        peers.forEach(function (peer) {
            var li = document.createElement("li");
            var clone = document.createElement("a");
            clone.href = peer.href;
            clone.textContent = peer.textContent.trim();
            if (peer === active) {
                clone.setAttribute("aria-current", "page");
            }
            li.appendChild(clone);
            list.appendChild(li);
        });
        footer.appendChild(list);
        main.appendChild(footer);
    }

    function scrollActiveSidebarItem() {
        var active = getActiveLink();
        if (active && typeof active.scrollIntoView === "function") {
            active.scrollIntoView({ behavior: "auto", block: "center", inline: "nearest" });
        }
    }

    window.addEventListener("load", function () {
        scrollActiveSidebarItem();
        initSidebarSearch();
        initBreadcrumbs();
        initPageToc();
        initSectionFooter();
    });
})();
