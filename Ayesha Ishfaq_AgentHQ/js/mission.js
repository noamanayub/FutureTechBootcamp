(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";
  var currentSearch = "";
  var editingId = null;
  var selectedId = null;

  function renderSummary() {
    var missions = storage.getMissions();
    var active = missions.filter(function (mission) { return mission.status === "in_progress"; }).length;
    var blocked = missions.filter(function (mission) { return mission.status === "blocked"; }).length;
    var complete = missions.filter(function (mission) { return mission.status === "complete"; }).length;
    var container = document.querySelector("[data-mission-summary]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      '<article><span>Total</span><strong>' + missions.length + '</strong></article>',
      '<article><span>Active</span><strong>' + active + '</strong></article>',
      '<article><span>Blocked</span><strong>' + blocked + '</strong></article>',
      '<article><span>Complete</span><strong>' + complete + '</strong></article>'
    ].join("");
  }

  function renderSelects(mission) {
    var workspaceSelect = document.querySelector("[data-workspace-select]");
    var agentSelect = document.querySelector("[data-agent-select]");

    workspaceSelect.innerHTML = storage.getWorkspaces().map(function (workspace) {
      return '<option value="' + utils.escapeHtml(workspace.id) + '"' + (mission && mission.workspaceId === workspace.id ? " selected" : "") + ">" + utils.escapeHtml(workspace.name) + "</option>";
    }).join("");

    agentSelect.innerHTML = storage.getAgents().map(function (agent) {
      var selected = mission && (mission.assignedAgentIds || [])[0] === agent.id;
      return '<option value="' + utils.escapeHtml(agent.id) + '"' + (selected ? " selected" : "") + ">" + utils.escapeHtml(agent.name + " · " + agent.role) + "</option>";
    }).join("");
  }

  function getVisibleMissions() {
    var items = storage.getMissions();
    items = utils.filterBy(items, "status", currentFilter);
    return utils.searchItems(items, currentSearch, ["title", "description", "status", "priority", "dueDate"]);
  }

  function renderActivities() {
    var list = document.querySelector("[data-activity-list]");
    var activities = storage.getActivities().slice(0, 8);

    if (!list) {
      return;
    }

    if (!activities.length) {
      list.innerHTML = '<div class="empty-inline">No activity yet.</div>';
      return;
    }

    list.innerHTML = activities.map(function (activity) {
      return [
        '<div class="activity-item">',
        '<span class="activity-dot"></span>',
        '<div>',
        '<p>' + utils.escapeHtml(activity.message) + '</p>',
        '<small>' + utils.escapeHtml(utils.formatRelativeTime(activity.createdAt)) + '</small>',
        '</div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function renderHistory(mission) {
    var list = document.querySelector("[data-history-list]");

    if (!list) {
      return;
    }

    if (!mission) {
      list.innerHTML = '<div class="empty-inline">Select a mission to inspect timeline and history.</div>';
      return;
    }

    var timeline = (mission.timeline || []).slice().reverse().map(function (item) {
      return [
        '<div class="timeline-item">',
        '<strong>' + utils.escapeHtml(item.label) + '</strong>',
        '<small>' + utils.escapeHtml(utils.formatDateTime(item.at)) + '</small>',
        '</div>'
      ].join("");
    }).join("") || '<div class="empty-inline">No timeline events.</div>';

    var history = (mission.history || []).slice().reverse().map(function (item) {
      return [
        '<div class="history-item">',
        '<strong>' + utils.escapeHtml(utils.capitalize(item.action)) + '</strong>',
        '<div>' + utils.escapeHtml(item.note || "") + '</div>',
        '<small>' + utils.escapeHtml(utils.formatDateTime(item.at)) + '</small>',
        '</div>'
      ].join("");
    }).join("") || '<div class="empty-inline">No history yet.</div>';

    list.innerHTML = [
      '<div class="timeline-list"><strong style="color:var(--text-muted);font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;">Timeline</strong>' + timeline + '</div>',
      '<div class="history-list" style="margin-top:14px;"><strong style="color:var(--text-muted);font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;">History</strong>' + history + '</div>'
    ].join("");
  }

  function renderBoard() {
    var board = document.querySelector("[data-mission-board]");
    var count = document.querySelector("[data-result-count]");
    var missions = getVisibleMissions();

    if (count) {
      count.textContent = missions.length + " mission" + (missions.length === 1 ? "" : "s");
    }

    if (!board) {
      return;
    }

    if (!missions.length) {
      board.innerHTML = '<div class="empty-state">No missions found. Create one to start orchestration.</div>';
      renderHistory(null);
      return;
    }

    if (!selectedId || !utils.byId(missions, selectedId)) {
      selectedId = missions[0].id;
    }

    board.innerHTML = missions.map(function (mission) {
      var workspace = storage.getWorkspace(mission.workspaceId);
      var agents = (mission.assignedAgentIds || []).map(function (agentId) {
        var agent = storage.getAgent(agentId);
        return agent ? agent.name : "Unassigned";
      }).join(", ");

      return [
        '<article class="mission-item' + (mission.id === selectedId ? " selected" : "") + '" data-select-id="' + utils.escapeHtml(mission.id) + '">',
        '<div class="mission-item-header">',
        '<div>',
        '<h3>' + utils.escapeHtml(mission.title) + '</h3>',
        '<p>' + utils.escapeHtml(mission.description) + '</p>',
        '</div>',
        '<span class="badge ' + utils.escapeHtml(mission.status) + '">' + utils.escapeHtml(utils.formatStatus(mission.status)) + '</span>',
        '</div>',
        '<div class="mission-meta">',
        '<span class="badge ' + utils.escapeHtml(mission.priority) + '">' + utils.escapeHtml(mission.priority) + ' priority</span>',
        '<span class="badge">' + utils.escapeHtml(workspace ? workspace.name : "Workspace") + '</span>',
        '<span class="badge">' + utils.escapeHtml(agents || "Unassigned") + '</span>',
        '<span class="badge">Due ' + utils.escapeHtml(mission.dueDate || "—") + '</span>',
        '</div>',
        '<div class="mission-progress-label"><span>Progress</span><strong>' + Number(mission.progress || 0) + '%</strong></div>',
        '<div class="mission-progress"><span style="width:' + Number(mission.progress || 0) + '%"></span></div>',
        '<div class="mission-item-actions">',
        '<button type="button" data-action="advance" data-id="' + utils.escapeHtml(mission.id) + '">Advance</button>',
        '<button type="button" data-action="edit" data-id="' + utils.escapeHtml(mission.id) + '">Edit</button>',
        '<button type="button" class="danger" data-action="delete" data-id="' + utils.escapeHtml(mission.id) + '">Delete</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");

    renderHistory(storage.getMission(selectedId));
  }

  function openModal(mission) {
    var modal = document.querySelector("[data-modal]");
    var form = document.querySelector("[data-mission-form]");
    var title = document.getElementById("missionModalTitle");

    editingId = mission ? mission.id : null;
    title.textContent = mission ? "Edit mission" : "Create mission";
    renderSelects(mission);

    form.title.value = mission ? mission.title : "";
    form.priority.value = mission ? mission.priority : "medium";
    form.status.value = mission ? mission.status : "planned";
    form.dueDate.value = mission ? (mission.dueDate || "") : "";
    form.description.value = mission ? mission.description : "";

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
    renderBoard();
    renderActivities();
  }

  function bootMissionPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-mission-board]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelector("[data-create-mission]").addEventListener("click", function () {
      if (!storage.getWorkspaces().length) {
        utils.showToast("Create a workspace first.");
        return;
      }
      if (!storage.getAgents().length) {
        utils.showToast("Hire an AI employee before assigning a mission.");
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
        renderBoard();
      });
    });

    document.querySelector("[data-search]").addEventListener("input", function (event) {
      currentSearch = event.target.value.trim();
      renderBoard();
    });

    document.querySelector("[data-mission-board]").addEventListener("click", function (event) {
      var actionButton = event.target.closest("[data-action]");
      var card = event.target.closest("[data-select-id]");

      if (actionButton) {
        event.stopPropagation();
        var id = actionButton.getAttribute("data-id");
        var action = actionButton.getAttribute("data-action");

        if (action === "advance") {
          storage.advanceMission(id);
          selectedId = id;
          renderAll();
          utils.showToast("Mission progress updated.");
        }

        if (action === "edit") {
          openModal(storage.getMission(id));
        }

        if (action === "delete") {
          if (window.confirm("Delete this mission?")) {
            storage.deleteMission(id);
            if (selectedId === id) {
              selectedId = null;
            }
            renderAll();
            utils.showToast("Mission deleted.");
          }
        }

        return;
      }

      if (card) {
        selectedId = card.getAttribute("data-select-id");
        renderBoard();
      }
    });

    document.querySelector("[data-mission-form]").addEventListener("submit", function (event) {
      event.preventDefault();

      var form = event.target;
      var payload = {
        title: form.title.value,
        workspaceId: form.workspaceId.value,
        agentId: form.agentId.value,
        assignedAgentIds: [form.agentId.value],
        priority: form.priority.value,
        status: form.status.value,
        dueDate: form.dueDate.value,
        description: form.description.value
      };

      if (!utils.isNonEmpty(payload.title, 3) || !payload.workspaceId || !payload.agentId) {
        utils.showToast("Complete the required mission fields.");
        return;
      }

      if (editingId) {
        storage.updateMission(editingId, payload);
        selectedId = editingId;
        utils.showToast("Mission updated.");
      } else {
        var created = storage.createMission(payload);
        selectedId = created.id;
        utils.showToast("Mission created.");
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
  window.AgentHQPages.mission = bootMissionPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMissionPage);
  }
}());
