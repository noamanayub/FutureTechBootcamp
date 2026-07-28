(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";
  var currentSearch = "";
  var editingId = null;

  function renderSummary() {
    var workspaces = storage.getWorkspaces();
    var active = workspaces.filter(function (item) { return item.status === "active"; }).length;
    var agents = storage.getAgents().length;
    var missions = storage.getMissions().length;
    var container = document.querySelector("[data-workspace-summary]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      '<article><span>Total</span><strong>' + workspaces.length + '</strong></article>',
      '<article><span>Active</span><strong>' + active + '</strong></article>',
      '<article><span>Agents</span><strong>' + agents + '</strong></article>',
      '<article><span>Missions</span><strong>' + missions + '</strong></article>'
    ].join("");
  }

  function getVisibleWorkspaces() {
    var items = storage.getWorkspaces();
    items = utils.filterBy(items, "status", currentFilter);
    return utils.searchItems(items, currentSearch, ["name", "description", "status", "members", "logo"]);
  }

  function renderGrid() {
    var grid = document.querySelector("[data-workspace-grid]");
    var count = document.querySelector("[data-result-count]");
    var workspaces = getVisibleWorkspaces();

    if (count) {
      count.textContent = workspaces.length + " workspace" + (workspaces.length === 1 ? "" : "s");
    }

    if (!grid) {
      return;
    }

    if (!workspaces.length) {
      grid.innerHTML = '<div class="empty-state"><h3>No workspaces found</h3><p>Try another filter or create a new workspace.</p></div>';
      return;
    }

    grid.innerHTML = workspaces.map(function (workspace) {
      var stats = storage.workspaceStats(workspace.id);
      var members = (workspace.members || []).slice(0, 4).map(function (member) {
        return '<span>' + utils.escapeHtml(member) + '</span>';
      }).join("") || '<span>No members</span>';

      return [
        '<article class="workspace-card" data-id="' + utils.escapeHtml(workspace.id) + '">',
        '<div class="workspace-card-top">',
        '<div class="workspace-identity">',
        '<div class="workspace-logo ' + utils.escapeHtml(workspace.color || "cyan") + '">' + utils.escapeHtml(workspace.logo || utils.initials(workspace.name)) + '</div>',
        '<div>',
        '<h3>' + utils.escapeHtml(workspace.name) + '</h3>',
        '<p>' + utils.escapeHtml(workspace.description) + '</p>',
        '</div>',
        '</div>',
        '<span class="badge ' + utils.escapeHtml(workspace.status) + '">' + utils.escapeHtml(utils.formatStatus(workspace.status)) + '</span>',
        '</div>',
        '<div class="workspace-stats">',
        '<div><span>Agents</span><strong>' + stats.agents + '</strong></div>',
        '<div><span>Missions</span><strong>' + stats.missions + '</strong></div>',
        '<div><span>Active</span><strong>' + stats.active + '</strong></div>',
        '<div><span>Done</span><strong>' + stats.completed + '</strong></div>',
        '</div>',
        '<div class="workspace-members">' + members + '</div>',
        '<div class="workspace-actions">',
        '<a class="button-open" href="workspace-detail.html?id=' + encodeURIComponent(workspace.id) + '">Open workspace</a>',
        '<div class="action-buttons">',
        '<button type="button" data-action="edit" data-id="' + utils.escapeHtml(workspace.id) + '">Edit</button>',
        '<button type="button" class="danger" data-action="delete" data-id="' + utils.escapeHtml(workspace.id) + '">Delete</button>',
        '</div>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function openModal(workspace) {
    var modal = document.querySelector("[data-modal]");
    var form = document.querySelector("[data-workspace-form]");
    var title = document.getElementById("workspaceModalTitle");

    editingId = workspace ? workspace.id : null;
    title.textContent = workspace ? "Edit workspace" : "Create workspace";
    form.id.value = workspace ? workspace.id : "";
    form.name.value = workspace ? workspace.name : "";
    form.logo.value = workspace ? (workspace.logo || "") : "";
    form.description.value = workspace ? workspace.description : "";
    form.members.value = workspace ? (workspace.members || []).join(", ") : "";
    form.status.value = workspace ? workspace.status : "active";
    form.color.value = workspace ? (workspace.color || "cyan") : "cyan";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    var modal = document.querySelector("[data-modal]");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    editingId = null;
  }

  function renderAll() {
    renderSummary();
    renderGrid();
  }

  function bootWorkspacePage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-workspace-grid]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelector("[data-create-workspace]").addEventListener("click", function () {
      openModal(null);
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
      button.addEventListener("click", closeModal);
    });

    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        currentFilter = button.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderGrid();
      });
    });

    document.querySelector("[data-search]").addEventListener("input", function (event) {
      currentSearch = event.target.value.trim();
      renderGrid();
    });

    document.querySelector("[data-workspace-grid]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");

      if (!button) {
        return;
      }

      var id = button.getAttribute("data-id");
      var action = button.getAttribute("data-action");

      if (action === "edit") {
        openModal(storage.getWorkspace(id));
      }

      if (action === "delete") {
        if (window.confirm("Delete this workspace and its linked agents/missions?")) {
          storage.deleteWorkspace(id);
          renderAll();
          utils.showToast("Workspace deleted.");
        }
      }
    });

    document.querySelector("[data-workspace-form]").addEventListener("submit", function (event) {
      event.preventDefault();

      var form = event.target;
      var payload = {
        name: form.name.value,
        logo: form.logo.value,
        description: form.description.value,
        members: form.members.value,
        status: form.status.value,
        color: form.color.value
      };

      if (!utils.isNonEmpty(payload.name, 2) || !utils.isNonEmpty(payload.description, 4)) {
        utils.showToast("Name and description are required.");
        return;
      }

      if (editingId) {
        storage.updateWorkspace(editingId, payload);
        utils.showToast("Workspace updated.");
      } else {
        storage.createWorkspace(payload);
        utils.showToast("Workspace created.");
      }

      form.reset();
      closeModal();
      renderAll();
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
  window.AgentHQPages.workspace = bootWorkspacePage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootWorkspacePage);
  }
}());
