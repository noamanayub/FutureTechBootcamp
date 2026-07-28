(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";
  var currentSearch = "";
  var editingId = null;

  function availabilityLabel(value) {
    var map = { full_time: "Full-time", part_time: "Part-time", on_call: "On-call" };
    return map[value] || "Full-time";
  }

  function experienceLabel(value) {
    var map = { junior: "Junior", mid: "Mid-level", senior: "Senior", expert: "Expert" };
    return map[value] || "Mid-level";
  }

  function renderSummary() {
    var agents = storage.getAgents();
    var working = agents.filter(function (agent) { return agent.status === "working"; }).length;
    var avgSuccess = agents.length ? Math.round(agents.reduce(function (sum, agent) {
      return sum + Number(agent.successRate || 0);
    }, 0) / agents.length) : 0;
    var missions = storage.getMissions().length;
    var container = document.querySelector("[data-agent-summary]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      '<article><span>Total</span><strong>' + agents.length + '</strong></article>',
      '<article><span>Working</span><strong>' + working + '</strong></article>',
      '<article><span>Avg success</span><strong>' + avgSuccess + '%</strong></article>',
      '<article><span>Missions</span><strong>' + missions + '</strong></article>'
    ].join("");
  }

  function renderWorkspaceOptions(selected) {
    var select = document.querySelector("[data-workspace-select]");

    if (!select) {
      return;
    }

    select.innerHTML = storage.getWorkspaces().map(function (workspace) {
      return '<option value="' + utils.escapeHtml(workspace.id) + '"' + (workspace.id === selected ? " selected" : "") + ">" + utils.escapeHtml(workspace.name) + "</option>";
    }).join("");
  }

  function getVisibleAgents() {
    var items = storage.getAgents();
    items = utils.filterBy(items, "status", currentFilter);
    return utils.searchItems(items, currentSearch, ["name", "role", "department", "skills", "status", "recentActivity"]);
  }

  function renderGrid() {
    var grid = document.querySelector("[data-agent-grid]");
    var count = document.querySelector("[data-result-count]");
    var agents = getVisibleAgents();

    if (count) {
      count.textContent = agents.length + " agent" + (agents.length === 1 ? "" : "s");
    }

    if (!grid) {
      return;
    }

    if (!agents.length) {
      grid.innerHTML = '<div class="empty-state"><h3>No agents found</h3><p>Try another filter or create a new AI employee.</p></div>';
      return;
    }

    grid.innerHTML = agents.map(function (agent) {
      var workspace = storage.getWorkspace(agent.workspaceId);
      var missions = storage.missionsForAgent(agent.id);
      var skills = (agent.skills || []).slice(0, 4).map(function (skill) {
        return '<span class="badge">' + utils.escapeHtml(skill) + '</span>';
      }).join("");
      var missionList = missions.slice(0, 3).map(function (mission) {
        return '<li>' + utils.escapeHtml(mission.title) + ' · ' + utils.escapeHtml(utils.formatStatus(mission.status)) + '</li>';
      }).join("") || '<li>No assigned missions</li>';

      return [
        '<article class="agent-card">',
        '<div class="agent-card-top">',
        '<div class="agent-identity">',
        '<div class="agent-avatar ' + utils.escapeHtml(agent.avatarTone || "cyan") + '">',
        utils.escapeHtml(utils.initials(agent.name)),
        agent.status === "working" ? '<span class="working-pulse" aria-hidden="true"></span>' : "",
        '</div>',
        '<div>',
        '<h3>' + utils.escapeHtml(agent.name) + '</h3>',
        '<p>' + utils.escapeHtml(agent.role) + ' · ' + utils.escapeHtml(agent.department || "General") + '</p>',
        '</div>',
        '</div>',
        '<span class="badge ' + utils.escapeHtml(agent.status) + '">' + utils.escapeHtml(utils.formatStatus(agent.status)) + '</span>',
        '</div>',
        '<div class="agent-meta">',
        '<span class="badge">' + utils.escapeHtml(workspace ? workspace.name : "Workspace") + '</span>',
        '<span class="badge">' + missions.length + ' missions</span>',
        '<span class="badge">' + utils.escapeHtml(availabilityLabel(agent.availability)) + '</span>',
        '<span class="badge">' + utils.escapeHtml(experienceLabel(agent.experience)) + '</span>',
        '</div>',
        '<div class="agent-skills">' + skills + '</div>',
        '<div class="agent-performance">',
        '<div class="perf-row"><span>Workload</span><strong>' + Number(agent.workload || 0) + '%</strong></div>',
        '<div class="perf-track"><span style="width:' + Number(agent.workload || 0) + '%"></span></div>',
        '<div class="perf-row"><span>Success rate</span><strong>' + Number(agent.successRate || 0) + '%</strong></div>',
        '<div class="perf-track"><span style="width:' + Number(agent.successRate || 0) + '%"></span></div>',
        '</div>',
        '<p class="agent-activity">' + utils.escapeHtml(agent.description || agent.recentActivity || "Standing by.") + '</p>',
        '<div class="agent-missions"><strong>Assigned missions</strong><ul>' + missionList + '</ul></div>',
        '<div class="agent-actions">',
        '<button type="button" data-action="edit" data-id="' + utils.escapeHtml(agent.id) + '">Edit</button>',
        '<button type="button" class="danger" data-action="delete" data-id="' + utils.escapeHtml(agent.id) + '">Delete</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function openModal(agent) {
    var modal = document.querySelector("[data-modal]");
    var form = document.querySelector("[data-agent-form]");
    var title = document.getElementById("agentModalTitle");

    editingId = agent ? agent.id : null;
    title.textContent = agent ? "Edit AI employee" : "Hire AI employee";
    renderWorkspaceOptions(agent ? agent.workspaceId : "");
    form.name.value = agent ? agent.name : "";
    form.role.value = agent ? agent.role : "";
    form.department.value = agent ? (agent.department || "") : "";
    form.skills.value = agent ? (agent.skills || []).join(", ") : "";
    form.availability.value = agent ? (agent.availability || "full_time") : "full_time";
    form.experience.value = agent ? (agent.experience || "mid") : "mid";
    form.description.value = agent ? (agent.description || "") : "";
    form.status.value = agent ? agent.status : "active";
    form.avatarTone.value = agent ? (agent.avatarTone || "cyan") : "cyan";
    form.workload.value = agent ? agent.workload : 45;
    form.successRate.value = agent ? agent.successRate : 88;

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

  function bootAgentPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-agent-grid]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelector("[data-create-agent]").addEventListener("click", function () {
      if (!storage.getWorkspaces().length) {
        utils.showToast("Create a workspace before hiring an AI employee.");
        return;
      }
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

    document.querySelector("[data-agent-grid]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");

      if (!button) {
        return;
      }

      var id = button.getAttribute("data-id");
      var action = button.getAttribute("data-action");

      if (action === "edit") {
        openModal(storage.getAgent(id));
      }

      if (action === "delete") {
        if (window.confirm("Remove this AI employee from the workforce?")) {
          storage.deleteAgent(id);
          renderAll();
          utils.showToast("Agent deleted.");
        }
      }
    });

    document.querySelector("[data-agent-form]").addEventListener("submit", function (event) {
      event.preventDefault();

      var form = event.target;
      var payload = {
        name: form.name.value,
        role: form.role.value,
        department: form.department.value,
        workspaceId: form.workspaceId.value,
        skills: form.skills.value,
        status: form.status.value,
        avatarTone: form.avatarTone.value,
        availability: form.availability.value,
        experience: form.experience.value,
        description: form.description.value,
        workload: form.workload.value,
        successRate: form.successRate.value
      };

      if (!utils.isNonEmpty(payload.name, 2) || !utils.isNonEmpty(payload.role, 2) || !payload.workspaceId) {
        utils.showToast("Complete the required agent fields.");
        return;
      }

      if (editingId) {
        storage.updateAgent(editingId, payload);
        utils.showToast("Agent updated.");
      } else {
        storage.createAgent(payload);
        utils.showToast("Agent created.");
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
  window.AgentHQPages.agent = bootAgentPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAgentPage);
  }
}());
