(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;

  function goToStep(step) {
    document.querySelectorAll("[data-onboarding-step]").forEach(function (panel) {
      panel.classList.toggle("active", panel.getAttribute("data-onboarding-step") === step);
    });

    document.querySelectorAll("[data-onboarding-step-indicator]").forEach(function (indicator) {
      indicator.classList.toggle("active", indicator.getAttribute("data-onboarding-step-indicator") === step);
    });
  }

  function renderTemplateGrid() {
    var grid = document.querySelector("[data-onboarding-template-grid]");

    if (!grid || !window.AgentHQTemplates) {
      return;
    }

    grid.innerHTML = window.AgentHQTemplates.list.map(function (template) {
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
        '<button class="button button-primary" type="button" data-onboarding-use-template="' + utils.escapeHtml(template.id) + '">Use this template</button>',
        "</article>"
      ].join("");
    }).join("");
  }

  function bindOrganizationForm() {
    var form = document.querySelector("[data-organization-form]");

    if (!form) { return; }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = String(form.name.value || "").trim();

      if (!utils.isNonEmpty(name, 2)) {
        utils.showToast("Enter your organization name.");
        return;
      }

      storage.completeOnboarding({
        name: name,
        industry: form.industry.value,
        size: form.size.value
      });

      goToStep("template");
    });
  }

  function bindTemplateGrid() {
    var grid = document.querySelector("[data-onboarding-template-grid]");

    if (!grid) { return; }

    grid.addEventListener("click", function (event) {
      var button = event.target.closest("[data-onboarding-use-template]");

      if (!button) { return; }

      var templateId = button.getAttribute("data-onboarding-use-template");
      var workspace = window.AgentHQTemplates.deploy(templateId);

      if (!workspace) {
        utils.showToast("Couldn't deploy that template.");
        return;
      }

      utils.showToast("Workspace deployed. Welcome to AgentHQ AI!");
      window.setTimeout(function () {
        window.location.href = "workspace-detail.html?id=" + encodeURIComponent(workspace.id);
      }, 500);
    });
  }

  function bootOnboarding() {
    if (!storage.requireAuth()) {
      return;
    }

    // Returning, already-onboarded users shouldn't be forced through this again.
    if (storage.getState().organization.onboarded) {
      window.location.href = "dashboard.html";
      return;
    }

    utils.applyTheme(storage.getTheme());
    renderTemplateGrid();
    bindOrganizationForm();
    bindTemplateGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootOnboarding);
  } else {
    bootOnboarding();
  }
}());
