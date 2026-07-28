(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;

  function bootPlaceholderPage() {
    if (!storage.requireAuth()) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.knowledge = bootPlaceholderPage;
  window.AgentHQPages.marketplace = bootPlaceholderPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootPlaceholderPage);
  }
}());
