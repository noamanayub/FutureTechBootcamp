(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var data = window.AgentHQMarketplaceData;
  var currentFilter = "all";
  var currentSearch = "";

  function typeLabel(type) {
    var map = {
      template: "AI Template",
      prompt_pack: "Prompt Pack",
      integration: "Integration"
    };
    return map[type] || utils.capitalize(type || "App");
  }

  function renderSummary() {
    var installed = storage.getInstalledApps();
    var catalog = data.getCatalog();
    var container = document.querySelector("[data-marketplace-summary]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      '<article><span>Available</span><strong>' + catalog.length + '</strong></article>',
      '<article><span>Installed</span><strong>' + installed.length + '</strong></article>',
      '<article><span>Templates</span><strong>' + catalog.filter(function (item) { return item.type === "template"; }).length + '</strong></article>',
      '<article><span>Prompt packs</span><strong>' + catalog.filter(function (item) { return item.type === "prompt_pack"; }).length + '</strong></article>'
    ].join("");
  }

  function getVisibleItems() {
    var items = data.getCatalog();

    if (currentFilter !== "all") {
      items = items.filter(function (item) { return item.type === currentFilter; });
    }

    return utils.searchItems(items, currentSearch, ["name", "description", "publisher", "tags"]);
  }

  function renderGrid() {
    var grid = document.querySelector("[data-marketplace-grid]");
    var count = document.querySelector("[data-result-count]");
    var items = getVisibleItems();

    if (count) {
      count.textContent = items.length + " listing" + (items.length === 1 ? "" : "s");
    }

    if (!grid) {
      return;
    }

    if (!items.length) {
      grid.innerHTML = '<div class="empty-state"><h3>No listings found</h3><p>Try another filter or search term.</p></div>';
      return;
    }

    grid.innerHTML = items.map(function (item) {
      var installed = storage.isAppInstalled(item.id);
      var tags = (item.tags || []).map(function (tag) {
        return '<span>' + utils.escapeHtml(tag) + '</span>';
      }).join("");

      return [
        '<article class="template-card">',
        '<div class="template-card-top">',
        '<div class="template-icon ' + utils.escapeHtml(item.tone || "cyan") + '">' + utils.escapeHtml(item.icon || "A") + '</div>',
        '<div>',
        '<h3>' + utils.escapeHtml(item.name) + '</h3>',
        '<p>' + utils.escapeHtml(item.description) + '</p>',
        '</div>',
        '</div>',
        '<div class="template-meta">',
        '<span>' + utils.escapeHtml(typeLabel(item.type)) + '</span>',
        '<span>' + utils.escapeHtml(item.publisher) + '</span>',
        tags,
        '</div>',
        '<div class="agent-actions">',
        installed
          ? '<button type="button" class="danger" data-action="uninstall" data-id="' + utils.escapeHtml(item.id) + '">Uninstall</button>'
          : '<button type="button" data-action="install" data-id="' + utils.escapeHtml(item.id) + '">Install</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderAll() {
    renderSummary();
    renderGrid();
  }

  function bootMarketplacePage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-marketplace-grid]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        currentFilter = button.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderGrid();
      });
    });

    var searchInput = document.querySelector("[data-search]");
    if (searchInput) {
      searchInput.addEventListener("input", function (event) {
        currentSearch = event.target.value.trim();
        renderGrid();
      });
    }

    document.querySelector("[data-marketplace-grid]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");

      if (!button) {
        return;
      }

      var id = button.getAttribute("data-id");
      var action = button.getAttribute("data-action");
      var item = data.getCatalogItem(id);

      if (!item) {
        return;
      }

      if (action === "install") {
        storage.installApp(item);
        utils.showToast(item.name + " installed.");
        renderAll();
      }

      if (action === "uninstall") {
        if (window.confirm("Remove " + item.name + " from your workspace?")) {
          storage.uninstallApp(id);
          utils.showToast(item.name + " uninstalled.");
          renderAll();
        }
      }
    });

    var logout = document.querySelector("[data-logout]");

    if (logout) {
      logout.onclick = function () {
        storage.logout();
        window.location.href = "login.html";
      };
    }

    renderAll();
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.marketplace = bootMarketplacePage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMarketplacePage);
  }
}());
