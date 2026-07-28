(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";
  var currentSearch = "";
  var chartRange = "week";

  function refreshBadges() {
    if (window.AgentHQShell && window.AgentHQShell.refreshNotificationBadges) {
      window.AgentHQShell.refreshNotificationBadges();
    }
  }

  function renderStats() {
    var summary = storage.getAnalyticsSummary();
    var missions = storage.getMissions();
    var agents = storage.getAgents();
    var activeMissions = missions.filter(function (m) { return m.status !== "complete"; });
    var progressAverage = missions.length ? Math.round(missions.reduce(function (sum, m) {
      return sum + Number(m.progress || 0);
    }, 0) / missions.length) : 0;

    document.querySelector("[data-stat-workspaces]").textContent = String(summary.workspaces);
    document.querySelector("[data-stat-agents]").textContent = String(agents.filter(function (a) { return a.status === "active" || a.status === "working"; }).length);
    document.querySelector("[data-stat-missions]").textContent = String(activeMissions.length);
    document.querySelector("[data-stat-completion]").textContent = summary.completionRate + "%";
    document.querySelector("[data-trend-workspaces]").textContent = "+" + Math.max(0, summary.workspaces - 3) + " this week";
    document.querySelector("[data-trend-agents]").textContent = "+" + Math.min(agents.length, 6) + " online";
    document.querySelector("[data-trend-missions]").textContent = activeMissions.length + " in progress";

    var overallProgress = document.querySelector("[data-overall-progress]");
    var ring = document.querySelector("[data-status-ring]");

    if (overallProgress) {
      overallProgress.textContent = progressAverage + "%";
    }

    if (ring) {
      var degrees = Math.round((progressAverage / 100) * 360);
      ring.style.background = "conic-gradient(var(--cyan) 0deg, var(--primary) " + degrees + "deg, rgba(255, 255, 255, 0.1) " + degrees + "deg 360deg)";
    }
  }

  function renderChart(range) {
    var chart = document.querySelector("[data-bar-chart]");

    if (!chart) {
      return;
    }

    var summary = storage.getAnalyticsSummary();
    var data = (summary.velocity && summary.velocity[range]) || [];
    var max = Math.max.apply(null, data.map(function (item) { return item.value; }).concat([1]));

    chart.innerHTML = data.map(function (item) {
      var height = Math.max(10, Math.round((item.value / max) * 100));
      return [
        '<div class="bar-item">',
        '<div class="bar-fill" style="height: ' + height + '%"><span>' + item.value + '</span></div>',
        '<div class="bar-label">' + utils.escapeHtml(item.label) + '</div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function renderWorkload() {
    var list = document.querySelector("[data-workload-list]");

    if (!list) {
      return;
    }

    var agents = storage.getAgents().slice(0, 6);

    if (!agents.length) {
      list.innerHTML = '<div class="empty-state"><h3>No AI employees yet</h3><p>Hire your first AI employee inside a workspace to see workload here.</p></div>';
      return;
    }

    list.innerHTML = agents.map(function (agent) {
      return [
        '<div class="workload-item">',
        '<div class="workload-top">',
        '<span>' + utils.escapeHtml(agent.name) + ' &middot; ' + utils.escapeHtml(agent.role) + '</span>',
        '<strong>' + agent.workload + '%</strong>',
        '</div>',
        '<div class="workload-track"><span style="width: ' + agent.workload + '%"></span></div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function missionMatches(mission, agents) {
    var assignedNames = (mission.assignedAgentIds || []).map(function (agentId) {
      var agent = utils.byId(agents, agentId);
      return agent ? agent.name : "";
    }).join(" ");
    var haystack = [
      mission.title, mission.description, mission.status, mission.priority, assignedNames
    ].join(" ").toLowerCase();

    var filterMatch = currentFilter === "all" || mission.status === currentFilter;
    var searchMatch = !currentSearch || haystack.indexOf(currentSearch.toLowerCase()) !== -1;

    return filterMatch && searchMatch;
  }

  function renderMissions() {
    var list = document.querySelector("[data-mission-list]");

    if (!list) {
      return;
    }

    var agents = storage.getAgents();
    var workspaces = storage.getWorkspaces();
    var missions = storage.getMissions().filter(function (m) { return missionMatches(m, agents); });

    if (!missions.length) {
      list.innerHTML = '<div class="mission-card"><h3>No missions found</h3><p>Try another filter or create a new mission.</p></div>';
      return;
    }

    list.innerHTML = missions.map(function (mission) {
      var workspace = utils.byId(workspaces, mission.workspaceId);
      var assigned = (mission.assignedAgentIds || []).map(function (agentId) {
        var agent = utils.byId(agents, agentId);
        return agent ? agent.name : "Unassigned";
      }).join(", ") || "Unassigned";

      return [
        '<article class="mission-card" data-mission-id="' + mission.id + '">',
        '<div class="mission-card-header">',
        '<div>',
        '<h3>' + utils.escapeHtml(mission.title) + '</h3>',
        '<p>' + utils.escapeHtml(mission.description) + '</p>',
        '</div>',
        '<span class="badge ' + mission.status + '">' + utils.escapeHtml(utils.formatStatus(mission.status)) + '</span>',
        '</div>',
        '<div class="mission-meta">',
        '<span class="badge ' + mission.priority + '">' + utils.escapeHtml(mission.priority) + ' priority</span>',
        '<span class="badge">' + utils.escapeHtml(workspace ? workspace.name : "Workspace") + '</span>',
        '<span class="badge">' + utils.escapeHtml(assigned) + '</span>',
        '<span class="badge">Due ' + utils.escapeHtml(utils.formatDate(mission.dueDate)) + '</span>',
        '</div>',
        '<div class="mission-progress"><span style="width: ' + mission.progress + '%"></span></div>',
        '<div class="mission-actions">',
        '<button type="button" data-mission-action="advance" data-id="' + mission.id + '">Advance</button>',
        '<button type="button" data-mission-action="block" data-id="' + mission.id + '">Block</button>',
        '<button type="button" data-mission-action="complete" data-id="' + mission.id + '">Complete</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderActivities() {
    var list = document.querySelector("[data-activity-list]");

    if (!list) {
      return;
    }

    var agents = storage.getAgents();
    var activities = storage.getActivities().slice(0, 5);

    if (!activities.length) {
      list.innerHTML = '<div class="empty-state"><p>No activity yet.</p></div>';
      return;
    }

    list.innerHTML = activities.map(function (activity) {
      var agent = utils.byId(agents, activity.agentId);
      return [
        '<div class="activity-item">',
        '<span class="activity-dot"></span>',
        '<div>',
        '<p>' + utils.escapeHtml(activity.message) + '</p>',
        '<small>' + utils.escapeHtml(agent ? agent.name : "AgentHQ") + ' &middot; ' + utils.escapeHtml(utils.formatRelativeTime(activity.createdAt)) + '</small>',
        '</div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function renderWorkspacePanel() {
    var list = document.querySelector("[data-dashboard-workspace-list]");

    if (!list) {
      return;
    }

    var workspaces = storage.getWorkspaces().slice(0, 4);

    if (!workspaces.length) {
      list.innerHTML = '<div class="empty-state"><p>No workspaces yet. Create one to get started.</p></div>';
      return;
    }

    list.innerHTML = workspaces.map(function (workspace) {
      var stats = storage.workspaceStats(workspace.id);
      return [
        '<article class="dashboard-workspace-item">',
        '<div class="workspace-logo ' + utils.escapeHtml(workspace.color || "cyan") + '">' + utils.escapeHtml(workspace.logo || utils.initials(workspace.name)) + '</div>',
        '<div class="dashboard-workspace-info">',
        '<strong>' + utils.escapeHtml(workspace.name) + '</strong>',
        '<small>' + stats.agents + ' agents &middot; ' + stats.active + ' active missions</small>',
        '</div>',
        '<a class="button button-soft" href="workspace-detail.html?id=' + encodeURIComponent(workspace.id) + '">Open</a>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderSelects() {
    var workspaceSelect = document.querySelector("[data-workspace-select]");
    var agentSelect = document.querySelector("[data-agent-select]");

    if (workspaceSelect) {
      workspaceSelect.innerHTML = storage.getWorkspaces().map(function (workspace) {
        return '<option value="' + workspace.id + '">' + utils.escapeHtml(workspace.name) + '</option>';
      }).join("");
    }

    if (agentSelect && workspaceSelect) {
      populateAgentsForWorkspace(workspaceSelect.value);

      workspaceSelect.onchange = function () {
        populateAgentsForWorkspace(workspaceSelect.value);
      };
    }
  }

  function populateAgentsForWorkspace(workspaceId) {
    var agentSelect = document.querySelector("[data-agent-select]");

    if (!agentSelect) { return; }

    var agents = storage.getAgents().filter(function (agent) {
      return agent.workspaceId === workspaceId;
    });

    agentSelect.innerHTML = agents.length
      ? agents.map(function (agent) {
          return '<option value="' + agent.id + '">' + utils.escapeHtml(agent.name) + ' &middot; ' + utils.escapeHtml(agent.role) + '</option>';
        }).join("")
      : '<option value="">No AI employees in this workspace yet</option>';
  }

  function renderAll() {
    renderStats();
    renderChart(chartRange);
    renderWorkload();
    renderMissions();
    renderActivities();
    renderWorkspacePanel();
    renderSelects();
    refreshBadges();
  }

  function openModal() {
    var modal = document.querySelector("[data-modal]");

    if (!modal) { return; }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    var modal = document.querySelector("[data-modal]");

    if (!modal) { return; }

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function setupChartControls() {
    document.querySelectorAll("[data-chart-range]").forEach(function (button) {
      button.addEventListener("click", function () {
        chartRange = button.getAttribute("data-chart-range");
        document.querySelectorAll("[data-chart-range]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderChart(chartRange);
      });
    });
  }

  function setupMissionFilters() {
    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        currentFilter = button.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderMissions();
      });
    });

    var search = document.querySelector("[data-search]");

    if (search) {
      search.addEventListener("input", function () {
        currentSearch = search.value.trim();
        renderMissions();
      });
    }
  }

  function setupMissionActions() {
    var list = document.querySelector("[data-mission-list]");

    if (!list) { return; }

    list.addEventListener("click", function (event) {
      var button = event.target.closest("[data-mission-action]");

      if (!button) { return; }

      var action = button.getAttribute("data-mission-action");
      var id = button.getAttribute("data-id");

      if (action === "advance") {
        storage.advanceMission(id, 12);
        utils.showToast("Mission progress updated.");
      }

      if (action === "block") {
        storage.updateMission(id, { status: "blocked" });
        utils.showToast("Mission marked blocked.");
      }

      if (action === "complete") {
        storage.updateMission(id, { status: "complete", progress: 100 });
        utils.showToast("Mission completed.");
      }

      renderAll();
    });
  }

  function setupModal() {
    var createButton = document.querySelector("[data-create-mission]");
    var form = document.querySelector("[data-mission-form]");

    if (createButton) {
      createButton.addEventListener("click", function () {
        if (!storage.getWorkspaces().length) {
          utils.showToast("Create a workspace first.");
          return;
        }
        if (!storage.getAgents().length) {
          utils.showToast("Hire an AI employee before assigning a mission.");
          return;
        }
        openModal();
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
      button.addEventListener("click", closeModal);
    });

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

        var formData = new FormData(form);
        var title = String(formData.get("title") || "").trim();
        var workspaceId = String(formData.get("workspaceId") || "");
        var agentId = String(formData.get("agentId") || "");
        var priority = String(formData.get("priority") || "medium");
        var dueDate = String(formData.get("dueDate") || "");
        var description = String(formData.get("description") || "").trim();

        if (!title || !workspaceId || !agentId || !dueDate || !description) {
          utils.showToast("Complete every mission field.");
          return;
        }

        storage.createMission({
          title: title,
          workspaceId: workspaceId,
          agentId: agentId,
          priority: priority,
          status: "in_progress",
          progress: 8,
          dueDate: dueDate,
          description: description
        });

        form.reset();
        closeModal();
        renderAll();
        utils.showToast("New mission created.");
      });
    }
  }

  function setupQuickActions() {
    var exportButton = document.querySelector("[data-export-state]");
    var resetButton = document.querySelector("[data-reset-demo]");

    if (exportButton) {
      exportButton.onclick = function () {
        var json = storage.exportData();
        utils.downloadText("agenthq-ai-export.json", json);
        utils.showToast("Workspace data exported.");
      };
    }

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        if (!window.confirm("Permanently delete all workspaces, employees, missions, and activity? This cannot be undone.")) {
          return;
        }
        storage.resetDemo();
        renderAll();
        utils.showToast("All workspace data cleared.");
      });
    }

    document.querySelectorAll("[data-quick-action]").forEach(function (button) {
      button.addEventListener("click", function () {
        var action = button.getAttribute("data-quick-action");

        if (action === "complete") {
          var mission = storage.getMissions().find(function (item) { return item.status !== "complete"; });

          if (mission) {
            storage.updateMission(mission.id, { status: "complete", progress: 100 });
            renderAll();
            utils.showToast("Mission completed.");
          } else {
            utils.showToast("No open missions to complete yet.");
          }
        }
      });
    });
  }

  function bootDashboardPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-mission-list]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    renderAll();
    setupChartControls();
    setupMissionFilters();
    setupMissionActions();
    setupModal();
    setupQuickActions();
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.dashboard = bootDashboardPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootDashboardPage);
  }
}());
