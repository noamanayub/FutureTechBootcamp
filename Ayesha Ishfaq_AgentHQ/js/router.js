(function (global) {
  "use strict";

  var ROUTES = {
    "dashboard.html": {
      title: "Dashboard | AgentHQ AI",
      css: [],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/dashboard.js"],
      page: "dashboard"
    },
    "workspace.html": {
      title: "Workspaces | AgentHQ AI",
      css: ["css/workspace.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/workspace.js"],
      page: "workspace"
    },
    "agent.html": {
      title: "AI Employees | AgentHQ AI",
      css: ["css/agent.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/agent.js"],
      page: "agent"
    },
    "mission.html": {
      title: "Missions | AgentHQ AI",
      css: ["css/mission.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/mission.js"],
      page: "mission"
    },
    "analytics.html": {
      title: "Analytics | AgentHQ AI",
      css: ["css/analytics.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/analytics.js"],
      page: "analytics"
    },
    "settings.html": {
      title: "Settings | AgentHQ AI",
      css: ["css/settings.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/settings.js"],
      page: "settings"
    },
    "notifications.html": {
      title: "Notifications | AgentHQ AI",
      css: ["css/notifications.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/notifications.js"],
      page: "notifications"
    },
    "templates.html": {
      title: "Templates | AgentHQ AI",
      css: ["css/templates.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/template-data.js", "js/templates.js"],
      page: "templates"
    },
    "marketplace.html": {
      title: "Marketplace | AgentHQ AI",
      css: ["css/agent.css", "css/templates.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/marketplace-data.js", "js/marketplace.js"],
      page: "marketplace"
    },
    "knowledge.html": {
      title: "Knowledge Base | AgentHQ AI",
      css: ["css/agent.css", "css/templates.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/knowledge.js"],
      page: "knowledge"
    },
    "workspace-detail.html": {
      title: "Workspace | AgentHQ AI",
      css: ["css/workspace.css", "css/agent.css", "css/mission.css", "css/analytics.css", "css/workspace-detail.css"],
      scripts: ["js/utils.js", "js/seed.js", "js/storage.js", "js/workspace-detail.js"],
      page: "workspace-detail"
    }
  };

  var navigating = false;
  var loadedCss = {};
  var loadedScripts = {};

  function currentFile() {
    var parts = window.location.pathname.split("/");
    return parts[parts.length - 1] || "dashboard.html";
  }

  function resolveUrl(href) {
    try {
      return new URL(href, window.location.href);
    } catch (error) {
      return null;
    }
  }

  function normalizeHref(href) {
    if (!href) {
      return "";
    }

    var url = resolveUrl(href);

    if (url) {
      return url.pathname.split("/").pop() || href;
    }

    return String(href).split("?")[0].split("#")[0];
  }

  function getMainContent() {
    return document.getElementById("main-content");
  }

  function getOverlays() {
    return document.getElementById("page-overlays");
  }

  function setActiveNav(file) {
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      var linkFile = normalizeHref(link.getAttribute("href"));
      link.classList.toggle("active", linkFile === file);
    });
  }

  function closeMobileSidebar() {
    var sidebar = document.querySelector("[data-sidebar]");
    var overlay = document.querySelector("[data-sidebar-overlay]");

    if (sidebar) {
      sidebar.classList.remove("open");
    }

    if (overlay) {
      overlay.classList.remove("open");
    }
  }

  function ensureStylesheet(href) {
    if (!href || loadedCss[href] || document.querySelector('link[data-router-css="' + href + '"]')) {
      loadedCss[href] = true;
      return Promise.resolve();
    }

    return new Promise(function (resolve) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.setAttribute("data-router-css", href);
      link.onload = function () {
        loadedCss[href] = true;
        resolve();
      };
      link.onerror = function () {
        resolve();
      };
      document.head.appendChild(link);
    });
  }

  function ensureScript(src) {
    if (!src) {
      return Promise.resolve();
    }

    if (loadedScripts[src] || document.querySelector('script[data-router-script="' + src + '"]') || document.querySelector('script[src="' + src + '"]')) {
      loadedScripts[src] = true;
      return Promise.resolve();
    }

    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.setAttribute("data-router-script", src);
      script.onload = function () {
        loadedScripts[src] = true;
        resolve();
      };
      script.onerror = function () {
        reject(new Error("Failed to load " + src));
      };
      document.body.appendChild(script);
    });
  }

  function loadAssets(route) {
    var cssJobs = (route.css || []).map(ensureStylesheet);
    return Promise.all(cssJobs).then(function () {
      var chain = Promise.resolve();
      (route.scripts || []).forEach(function (src) {
        chain = chain.then(function () {
          return ensureScript(src);
        });
      });
      return chain;
    });
  }

  function bootPage(route) {
    var pages = global.AgentHQPages || {};
    var boot = pages[route.page];

    if (typeof boot === "function") {
      boot();
    }

    if (global.AgentHQShell && global.AgentHQShell.refreshNotificationBadges) {
      global.AgentHQShell.refreshNotificationBadges();
    }
  }

  function replaceMainContent(sourceDoc) {
    var target = getMainContent();
    var source = sourceDoc.getElementById("main-content");

    if (!target || !source) {
      return false;
    }

    // Full replace — never append.
    target.innerHTML = source.innerHTML;
    return true;
  }

  function replaceOverlays(sourceDoc) {
    var target = getOverlays();
    var source = sourceDoc.getElementById("page-overlays");

    if (!target) {
      return;
    }

    target.innerHTML = source ? source.innerHTML : "";
  }

  function scrollToTop() {
    var main = document.querySelector("main.main");
    var content = getMainContent();

    if (main) {
      main.scrollTop = 0;
    }

    if (content) {
      content.scrollTop = 0;
    }

    window.scrollTo(0, 0);
  }

  function navigate(href, options) {
    var file = normalizeHref(href);
    var route = ROUTES[file];
    var opts = options || {};
    var url = resolveUrl(href) || { pathname: "/" + file, search: "", hash: "" };
    var fullPath = url.pathname + url.search + url.hash;

    if (!route) {
      window.location.href = href;
      return Promise.resolve();
    }

    if (navigating) {
      return Promise.resolve();
    }

    if (!opts.force && file === normalizeHref(currentFile()) && !opts.fromPopstate) {
      closeMobileSidebar();
      return Promise.resolve();
    }

    navigating = true;
    closeMobileSidebar();

    return fetch(file, { credentials: "same-origin" }).then(function (response) {
      if (!response.ok) {
        throw new Error("Navigation failed");
      }

      return response.text();
    }).then(function (html) {
      var parser = new DOMParser();
      var doc = parser.parseFromString(html, "text/html");

      if (!replaceMainContent(doc)) {
        window.location.href = fullPath;
        return;
      }

      replaceOverlays(doc);
      document.title = route.title;
      setActiveNav(file);
      scrollToTop();

      if (!opts.fromPopstate) {
        history.pushState({ agenthqPage: file }, route.title, fullPath);
      }

      return loadAssets(route).then(function () {
        bootPage(route);
      });
    }).catch(function () {
      window.location.href = fullPath;
    }).then(function () {
      navigating = false;
    });
  }

  function isFileProtocol() {
    return window.location.protocol === "file:";
  }

  function onNavClick(event) {
    // fetch() cannot read local files under file:// (blocked by CORS), which
    // would otherwise leave #main-content empty. Let the browser perform a
    // normal full-page navigation instead — every page boots itself on load.
    if (isFileProtocol()) {
      return;
    }

    var link = event.target.closest("[data-nav-link]");

    if (!link) {
      return;
    }

    var href = link.getAttribute("href");
    var file = normalizeHref(href);

    if (!ROUTES[file]) {
      return;
    }

    // Allow modified clicks to open normally.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank") {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  function markExistingAssets() {
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function (link) {
      var href = link.getAttribute("href");
      if (href) {
        loadedCss[href] = true;
      }
    });

    document.querySelectorAll("script[src]").forEach(function (script) {
      var src = script.getAttribute("src");
      if (src) {
        loadedScripts[src] = true;
      }
    });
  }

  function initRouter() {
    if (!getMainContent()) {
      return;
    }

    markExistingAssets();
    setActiveNav(normalizeHref(currentFile()));

    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      link.addEventListener("click", onNavClick);
    });

    window.addEventListener("popstate", function () {
      navigate(window.location.pathname + window.location.search + window.location.hash, { fromPopstate: true, force: true });
    });

    if (!history.state || !history.state.agenthqPage) {
      history.replaceState({ agenthqPage: normalizeHref(currentFile()) }, document.title, window.location.pathname + window.location.search + window.location.hash);
    }
  }

  global.AgentHQPages = global.AgentHQPages || {};
  global.AgentHQRouter = {
    navigate: navigate,
    init: initRouter,
    routes: ROUTES
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRouter);
  } else {
    initRouter();
  }
}(window));
