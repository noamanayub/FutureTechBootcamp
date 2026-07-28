(function (global) {
  "use strict";

  function storage() {
    return global.AgentHQStorage || {};
  }

  function utils() {
    return global.AgentHQUtils || {};
  }

  function hideLoader() {
    var loader = document.querySelector("[data-app-loader]");

    if (!loader) {
      return;
    }

    loader.classList.add("is-hidden");
    window.setTimeout(function () {
      if (loader.parentNode) {
        loader.parentNode.removeChild(loader);
      }
    }, 420);
  }

  function setupLoader() {
    if (!document.querySelector(".app-shell")) {
      return;
    }

    if (document.querySelector("[data-app-loader]")) {
      window.setTimeout(hideLoader, 380);
      return;
    }

    var loader = document.createElement("div");
    loader.className = "app-loader";
    loader.setAttribute("data-app-loader", "");
    loader.innerHTML = [
      '<div class="app-loader-inner">',
      '<div class="app-loader-mark">A</div>',
      "<strong>AgentHQ AI</strong>",
      "<span>Loading command center...</span>",
      '<div class="app-loader-bar"><span></span></div>',
      "</div>"
    ].join("");
    document.body.appendChild(loader);
    window.setTimeout(hideLoader, 520);
  }

  function setupPageTransition() {
    var main = document.getElementById("main-content");

    if (!main) {
      return;
    }

    main.classList.add("page-enter");
    window.requestAnimationFrame(function () {
      main.classList.add("page-enter-active");
    });
  }

  function bindGlobalLogout() {
    document.querySelectorAll("[data-logout]").forEach(function (button) {
      button.onclick = function () {
        if (storage().logout) {
          storage().logout();
        }
        window.location.href = "login.html";
      };
    });
  }

  function bindSessionChip() {
    var session = storage().getSession ? storage().getSession() : null;
    var state = storage().getState ? storage().getState() : null;
    var nameEls = document.querySelectorAll("[data-session-chip-name]");
    var emailEls = document.querySelectorAll("[data-session-chip-email]");
    var initialEls = document.querySelectorAll("[data-session-chip-initials]");
    var name = (session && session.name) || (state && state.profile && state.profile.name) || "Operator";
    var email = (session && session.email) || (state && state.profile && state.profile.email) || "";

    nameEls.forEach(function (el) { el.textContent = name; });
    emailEls.forEach(function (el) { el.textContent = email; });
    initialEls.forEach(function (el) {
      el.textContent = utils().initials ? utils().initials(name) : "A";
    });
  }

  function bindOrgBadge() {
    if (!storage().getState) {
      return;
    }

    var state = storage().getState();
    var org = state.organization || {};
    var name = org.name || "My Organization";
    var plan = org.plan || "Pro";

    document.querySelectorAll("[data-org-name]").forEach(function (el) { el.textContent = name; });
    document.querySelectorAll("[data-org-role]").forEach(function (el) { el.textContent = "Owner"; });
    document.querySelectorAll("[data-org-plan]").forEach(function (el) { el.textContent = plan; });
  }

  function refreshNotificationBadges() {
    if (!storage().getUnreadNotificationCount) {
      return;
    }

    var count = storage().getUnreadNotificationCount();
    document.querySelectorAll("[data-notif-badge]").forEach(function (badge) {
      if (count > 0) {
        badge.textContent = count > 99 ? "99+" : String(count);
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    });
  }

  function applyShellState() {
    if (!storage().getTheme || !utils().applyTheme) {
      return;
    }

    utils().applyTheme(storage().getTheme());
  }

  function bindSidebarToggle() {
    var sidebar = document.querySelector("[data-sidebar]");
    var overlay = document.querySelector("[data-sidebar-overlay]");
    var openButton = document.querySelector("[data-open-sidebar]");
    var closeButton = document.querySelector("[data-close-sidebar]");

    function openSidebar() {
      if (sidebar) { sidebar.classList.add("open"); }
      if (overlay) { overlay.classList.add("open"); }
    }

    function closeSidebar() {
      if (sidebar) { sidebar.classList.remove("open"); }
      if (overlay) { overlay.classList.remove("open"); }
    }

    if (openButton) {
      openButton.onclick = openSidebar;
    }

    if (closeButton) {
      closeButton.onclick = closeSidebar;
    }

    if (overlay) {
      overlay.onclick = closeSidebar;
    }
  }

  function initShell() {
    setupLoader();
    setupPageTransition();
    applyShellState();
    bindSidebarToggle();
    bindGlobalLogout();
    bindSessionChip();
    bindOrgBadge();

    if (utils().setupThemeToggle && storage().getTheme && storage().setTheme) {
      utils().setupThemeToggle(function () {
        return storage().getTheme();
      }, function (theme) {
        storage().setTheme(theme);
      });
    }

    refreshNotificationBadges();
  }

  global.AgentHQShell = {
    init: initShell,
    hideLoader: hideLoader,
    bindGlobalLogout: bindGlobalLogout,
    bindSessionChip: bindSessionChip,
    bindOrgBadge: bindOrgBadge,
    refreshNotificationBadges: refreshNotificationBadges
  };

  global.AgentHQAppShell = global.AgentHQAppShell || { init: initShell };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShell);
  } else {
    initShell();
  }
}(window));
