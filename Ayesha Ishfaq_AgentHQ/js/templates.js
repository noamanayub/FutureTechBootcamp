(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;

  function getTemplates() {
    return (window.AgentHQTemplates && window.AgentHQTemplates.list) || [];
  }

  function renderGrid() {
    var grid = document.querySelector("[data-template-grid]");

    if (!grid) {
      return;
    }

    var templates = getTemplates();

    grid.innerHTML = templates.map(function (template) {
      return [
        '<article class="template-card reveal is-visible">',
        '<div class="template-card-top">',
        '<div class="template-icon ' + utils.escapeHtml(template.color) + '">' + utils.escapeHtml(template.icon) + "</div>",
        "<div>",
        "<h3>" + utils.escapeHtml(template.name) + "</h3>",
        "<p>" + utils.escapeHtml(template.description) + "</p>",
        "</div>",
        "</div>",
        '<div class="template-meta">',
        "<span>" + template.agents.length + " AI employees</span>",
        "<span>Demo workspace included</span>",
        "</div>",
        '<button class="button button-primary" type="button" data-use-template="' + utils.escapeHtml(template.id) + '">Use template</button>',
        "</article>"
      ].join("");
    }).join("");
  }

  function deployTemplate(templateId) {
    var templates = getTemplates();
    var template = templates.find(function (item) { return item.id === templateId; });
    var workspace = window.AgentHQTemplates.deploy(templateId);

    if (!workspace || !template) {
      utils.showToast("Couldn't deploy that template.");
      return;
    }

    utils.showToast(template.name + " template deployed with 2 demo missions.");
    window.setTimeout(function () {
      window.location.href = "workspace-detail.html?id=" + encodeURIComponent(workspace.id);
    }, 700);
  }

  function bootTemplatesPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-template-grid]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);
    renderGrid();

    document.querySelector("[data-template-grid]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-use-template]");

      if (!button) {
        return;
      }

      deployTemplate(button.getAttribute("data-use-template"));
    });
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.templates = bootTemplatesPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootTemplatesPage);
  }
}());
