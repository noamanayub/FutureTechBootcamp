(function (global) {
  "use strict";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function generateId(prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function formatDate(value, options) {
    if (!value) {
      return "—";
    }

    var date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleDateString(undefined, options || {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function formatDateTime(value) {
    if (!value) {
      return "—";
    }

    var date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function formatRelativeTime(value) {
    var date = new Date(value);
    var diff = Date.now() - date.getTime();

    if (Number.isNaN(diff)) {
      return "";
    }

    var minutes = Math.floor(diff / 60000);

    if (minutes < 1) {
      return "Just now";
    }

    if (minutes < 60) {
      return minutes + "m ago";
    }

    var hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return hours + "h ago";
    }

    var days = Math.floor(hours / 24);
    return days + "d ago";
  }

  function formatStatus(status) {
    return String(status || "").replace(/_/g, " ");
  }

  function capitalize(value) {
    var text = String(value || "");
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);

    if (!parts.length) {
      return "A";
    }

    if (parts.length === 1) {
      return parts[0].slice(0, 1).toUpperCase();
    }

    return (parts[0].slice(0, 1) + parts[1].slice(0, 1)).toUpperCase();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  }

  function isNonEmpty(value, minLength) {
    return String(value || "").trim().length >= (minLength || 1);
  }

  function searchItems(items, query, fields) {
    var needle = String(query || "").trim().toLowerCase();

    if (!needle) {
      return items.slice();
    }

    return items.filter(function (item) {
      var haystack = (fields || Object.keys(item)).map(function (field) {
        var value = item[field];

        if (Array.isArray(value)) {
          return value.join(" ");
        }

        return value == null ? "" : String(value);
      }).join(" ").toLowerCase();

      return haystack.indexOf(needle) !== -1;
    });
  }

  function filterBy(items, key, value) {
    if (!value || value === "all") {
      return items.slice();
    }

    return items.filter(function (item) {
      return item[key] === value;
    });
  }

  function byId(collection, id) {
    return (collection || []).find(function (item) {
      return item.id === id;
    }) || null;
  }

  function readJson(key, fallback) {
    var raw = localStorage.getItem(key);

    if (!raw) {
      return clone(fallback);
    }

    try {
      return JSON.parse(raw);
    } catch (error) {
      return clone(fallback);
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function removeJson(key) {
    localStorage.removeItem(key);
  }

  function animateCounter(element, target, duration) {
    if (!element) {
      return;
    }

    var end = Number(target) || 0;
    var startValue = 0;
    var startTime = null;
    var length = duration || 900;

    function frame(timestamp) {
      if (!startTime) {
        startTime = timestamp;
      }

      var progress = Math.min((timestamp - startTime) / length, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(startValue + ((end - startValue) * eased)));

      if (progress < 1) {
        window.requestAnimationFrame(frame);
      }
    }

    window.requestAnimationFrame(frame);
  }

  function showToast(message) {
    var toast = document.querySelector("[data-toast]");

    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast._timeout);
    showToast._timeout = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  function setupSidebar() {
    var sidebar = document.querySelector("[data-sidebar]");
    var overlay = document.querySelector("[data-sidebar-overlay]");
    var openButton = document.querySelector("[data-open-sidebar]");
    var closeButton = document.querySelector("[data-close-sidebar]");

    function openSidebar() {
      if (sidebar) {
        sidebar.classList.add("open");
      }

      if (overlay) {
        overlay.classList.add("open");
      }
    }

    function closeSidebar() {
      if (sidebar) {
        sidebar.classList.remove("open");
      }

      if (overlay) {
        overlay.classList.remove("open");
      }
    }

    // Open control lives inside swapped page content — rebind safely.
    if (openButton) {
      openButton.onclick = openSidebar;
    }

    // Shell controls bind once.
    if (sidebar && sidebar.getAttribute("data-shell-bound") !== "1") {
      sidebar.setAttribute("data-shell-bound", "1");

      if (closeButton) {
        closeButton.addEventListener("click", closeSidebar);
      }

      if (overlay) {
        overlay.addEventListener("click", closeSidebar);
      }
    }
  }

  function setupThemeToggle(getTheme, setTheme) {
    var button = document.querySelector("[data-toggle-theme]");

    if (!button) {
      return;
    }

    button.onclick = function () {
      var next = getTheme() === "light" ? "dark" : "light";
      setTheme(next);
      showToast("Theme preference saved.");
    };
  }

  function applyTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  global.AgentHQUtils = {
    clone: clone,
    generateId: generateId,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    formatRelativeTime: formatRelativeTime,
    formatStatus: formatStatus,
    capitalize: capitalize,
    escapeHtml: escapeHtml,
    initials: initials,
    isValidEmail: isValidEmail,
    isNonEmpty: isNonEmpty,
    searchItems: searchItems,
    filterBy: filterBy,
    byId: byId,
    readJson: readJson,
    writeJson: writeJson,
    removeJson: removeJson,
    animateCounter: animateCounter,
    showToast: showToast,
    setupSidebar: setupSidebar,
    setupThemeToggle: setupThemeToggle,
    applyTheme: applyTheme,
    downloadText: downloadText
  };
}(window));
