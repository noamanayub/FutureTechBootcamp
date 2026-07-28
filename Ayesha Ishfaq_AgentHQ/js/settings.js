(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;

  function fillForms() {
    var state = storage.getState();
    var session = storage.getSession() || {};
    var profileForm = document.querySelector("[data-profile-form]");
    var orgForm = document.querySelector("[data-org-form]");
    var themeForm = document.querySelector("[data-theme-form]");
    var notifyForm = document.querySelector("[data-notify-form]");

    document.querySelector("[data-session-name]").textContent = session.name || state.profile.name || "Operator";
    document.querySelector("[data-session-email]").textContent = session.email || state.profile.email || "Signed in locally";

    profileForm.name.value = state.profile.name || "";
    profileForm.email.value = state.profile.email || "";
    profileForm.title.value = state.profile.title || "";
    profileForm.timezone.value = state.profile.timezone || "";

    orgForm.name.value = state.organization.name || "";
    orgForm.plan.value = state.organization.plan || "Pro";
    orgForm.industry.value = state.organization.industry || "";
    orgForm.website.value = state.organization.website || "";
    orgForm.size.value = state.organization.size || "51-200";

    var theme = storage.getTheme();
    themeForm.querySelectorAll('input[name="theme"]').forEach(function (input) {
      input.checked = input.value === theme;
    });

    var notes = state.preferences.notifications || {};
    notifyForm.missionUpdates.checked = !!notes.missionUpdates;
    notifyForm.agentAlerts.checked = !!notes.agentAlerts;
    notifyForm.weeklyDigest.checked = !!notes.weeklyDigest;
    notifyForm.marketing.checked = !!notes.marketing;
  }

  function bootSettingsPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-profile-form]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, function (theme) {
      storage.setTheme(theme);
      fillForms();
    });

    fillForms();

    document.querySelector("[data-profile-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      var form = event.target;

      if (!utils.isNonEmpty(form.name.value, 2) || !utils.isValidEmail(form.email.value)) {
        utils.showToast("Enter a valid name and email.");
        return;
      }

      storage.updateProfile({
        name: form.name.value,
        email: form.email.value,
        title: form.title.value,
        timezone: form.timezone.value
      });
      fillForms();
      if (window.AgentHQShell) { window.AgentHQShell.bindSessionChip(); }
      utils.showToast("Profile saved.");
    });

    document.querySelector("[data-org-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      var form = event.target;

      storage.updateOrganization({
        name: form.name.value,
        plan: form.plan.value,
        industry: form.industry.value,
        website: form.website.value,
        size: form.size.value
      });
      if (window.AgentHQShell) { window.AgentHQShell.bindOrgBadge(); }
      utils.showToast("Organization saved.");
    });

    document.querySelector("[data-theme-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(event.target);
      storage.setTheme(formData.get("theme"));
      utils.showToast("Theme saved.");
    });

    document.querySelector("[data-notify-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      var form = event.target;

      storage.updateNotifications({
        missionUpdates: form.missionUpdates.checked,
        agentAlerts: form.agentAlerts.checked,
        weeklyDigest: form.weeklyDigest.checked,
        marketing: form.marketing.checked
      });
      utils.showToast("Notification preferences saved.");
    });

    document.querySelector("[data-export-data]").addEventListener("click", function () {
      var json = storage.exportData();
      document.querySelector("[data-export-preview]").value = json;
      utils.downloadText("agenthq-ai-export.json", json);
      utils.showToast("Demo data exported.");
    });

    document.querySelector("[data-import-file]").addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];

      if (!file) {
        return;
      }

      var reader = new FileReader();
      reader.onload = function () {
        var result = storage.importData(String(reader.result || ""));

        if (!result.ok) {
          utils.showToast(result.error);
          return;
        }

        fillForms();
        utils.showToast("Data imported successfully.");
      };
      reader.readAsText(file);
      event.target.value = "";
    });

    document.querySelector("[data-reset-demo]").addEventListener("click", function () {
      if (!window.confirm("Permanently delete all workspaces, employees, missions, and activity? This cannot be undone.")) {
        return;
      }

      storage.resetDemo();
      fillForms();
      document.querySelector("[data-export-preview]").value = "";
      utils.showToast("All workspace data cleared.");
    });

    var logout = document.querySelector("[data-logout]");

    if (logout) {
      logout.onclick = function () {
        storage.logout();
        window.location.href = "login.html";
      };
    }
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.settings = bootSettingsPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootSettingsPage);
  }
}());
