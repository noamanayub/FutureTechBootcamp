(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var workspaceId = null;
  var editingAgentId = null;
  var editingMissionId = null;

  function availabilityLabel(value) {
    var map = { full_time: "Full-time", part_time: "Part-time", on_call: "On-call" };
    return map[value] || "Full-time";
  }

  function experienceLabel(value) {
    var map = { junior: "Junior", mid: "Mid-level", senior: "Senior", expert: "Expert" };
    return map[value] || "Mid-level";
  }

  function getWorkspaceIdFromUrl() {
    var params = new URLSearchParams(window.location.search);
    return params.get("id") || "";
  }

  function agentsInWorkspace() {
    return storage.getAgents().filter(function (agent) {
      return agent.workspaceId === workspaceId;
    });
  }

  function missionsInWorkspace() {
    return storage.getMissions().filter(function (mission) {
      return mission.workspaceId === workspaceId;
    });
  }

  function activitiesInWorkspace() {
    return storage.getActivities().filter(function (activity) {
      return activity.workspaceId === workspaceId;
    });
  }

  function renderHeader() {
    var workspace = storage.getWorkspace(workspaceId);

    if (!workspace) {
      return;
    }

    var logo = document.querySelector("[data-detail-logo]");
    var name = document.querySelector("[data-detail-name]");
    var description = document.querySelector("[data-detail-description]");
    var membersLine = document.querySelector("[data-detail-members-line]");

    if (logo) {
      logo.className = "workspace-logo " + (workspace.color || "cyan");
      logo.textContent = workspace.logo || utils.initials(workspace.name);
    }

    if (name) {
      name.textContent = workspace.name;
    }

    document.title = workspace.name + " | AgentHQ AI";

    if (description) {
      description.textContent = workspace.description || "No description yet.";
    }

    if (membersLine) {
      var members = workspace.members || [];
      membersLine.textContent = members.length
        ? members.length + " member" + (members.length === 1 ? "" : "s") + ": " + members.join(", ")
        : "No members added yet.";
    }
  }

  function renderOverview() {
    var stats = storage.workspaceStats(workspaceId);
    var statsContainer = document.querySelector("[data-detail-overview-stats]");

    if (statsContainer) {
      statsContainer.innerHTML = [
        "<article><span>AI employees</span><strong>" + stats.agents + "</strong></article>",
        "<article><span>Missions</span><strong>" + stats.missions + "</strong></article>",
        "<article><span>Active</span><strong>" + stats.active + "</strong></article>",
        "<article><span>Completed</span><strong>" + stats.completed + "</strong></article>"
      ].join("");
    }

    var missions = missionsInWorkspace()
      .slice()
      .sort(function (a, b) { return (b.progress || 0) - (a.progress || 0); })
      .slice(0, 3);

    var missionList = document.querySelector("[data-detail-overview-missions]");

    if (missionList) {
      missionList.innerHTML = missions.length
        ? missions.map(function (mission) {
            return [
              '<article class="mission-card">',
              '<div class="mission-card-header">',
              "<h3>" + utils.escapeHtml(mission.title) + "</h3>",
              '<span class="badge ' + utils.escapeHtml(mission.status) + '">' + utils.escapeHtml(utils.formatStatus(mission.status)) + "</span>",
              "</div>",
              '<div class="mission-progress-label"><span>Progress</span><strong>' + Number(mission.progress || 0) + "%</strong></div>",
              '<div class="mission-progress"><span style="width:' + Number(mission.progress || 0) + '%"></span></div>',
              "</article>"
            ].join("");
          }).join("")
        : '<div class="detail-empty">No missions yet. Assign one to get this workspace moving.</div>';
    }

    var activityList = document.querySelector("[data-detail-overview-activity]");

    if (activityList) {
      var activities = activitiesInWorkspace().slice(0, 5);
      activityList.innerHTML = activities.length
        ? activities.map(function (activity) {
            return [
              '<div class="activity-item">',
              '<span class="activity-dot"></span>',
              "<div>",
              "<p>" + utils.escapeHtml(activity.message) + "</p>",
              "<small>" + utils.escapeHtml(utils.formatRelativeTime(activity.createdAt)) + "</small>",
              "</div>",
              "</div>"
            ].join("");
          }).join("")
        : '<div class="detail-empty">No activity yet.</div>';
    }
  }

  function renderAgents() {
    var grid = document.querySelector("[data-detail-agent-grid]");
    var count = document.querySelector("[data-detail-agent-count]");
    var agents = agentsInWorkspace();

    if (count) {
      count.textContent = agents.length + " AI employee" + (agents.length === 1 ? "" : "s");
    }

    if (!grid) {
      return;
    }

    if (!agents.length) {
      grid.innerHTML = '<div class="empty-state"><h3>No AI employees yet</h3><p>Add your first AI employee to this workspace.</p></div>';
      return;
    }

    grid.innerHTML = agents.map(function (agent) {
      var missions = storage.missionsForAgent(agent.id);
      var skills = (agent.skills || []).slice(0, 4).map(function (skill) {
        return '<span class="badge">' + utils.escapeHtml(skill) + "</span>";
      }).join("");

      return [
        '<article class="agent-card">',
        '<div class="agent-card-top">',
        '<div class="agent-identity">',
        '<div class="agent-avatar ' + utils.escapeHtml(agent.avatarTone || "cyan") + '">',
        utils.escapeHtml(utils.initials(agent.name)),
        agent.status === "working" ? '<span class="working-pulse" aria-hidden="true"></span>' : "",
        "</div>",
        "<div>",
        "<h3>" + utils.escapeHtml(agent.name) + "</h3>",
        "<p>" + utils.escapeHtml(agent.role) + " &middot; " + utils.escapeHtml(agent.department || "General") + "</p>",
        "</div>",
        "</div>",
        '<span class="badge ' + utils.escapeHtml(agent.status) + '">' + utils.escapeHtml(utils.formatStatus(agent.status)) + "</span>",
        "</div>",
        '<div class="agent-meta"><span class="badge">' + missions.length + " missions</span>",
        '<span class="badge">' + utils.escapeHtml(availabilityLabel(agent.availability)) + '</span>',
        '<span class="badge">' + utils.escapeHtml(experienceLabel(agent.experience)) + '</span></div>',
        '<div class="agent-skills">' + skills + "</div>",
        '<div class="agent-performance">',
        '<div class="perf-row"><span>Workload</span><strong>' + Number(agent.workload || 0) + "%</strong></div>",
        '<div class="perf-track"><span style="width:' + Number(agent.workload || 0) + '%"></span></div>',
        '<div class="perf-row"><span>Success rate</span><strong>' + Number(agent.successRate || 0) + "%</strong></div>",
        '<div class="perf-track"><span style="width:' + Number(agent.successRate || 0) + '%"></span></div>',
        "</div>",
        '<p class="agent-activity">' + utils.escapeHtml(agent.description || agent.recentActivity || "Standing by.") + "</p>",
        '<div class="agent-actions">',
        '<button type="button" data-agent-action="edit" data-id="' + utils.escapeHtml(agent.id) + '">Edit</button>',
        '<button type="button" class="danger" data-agent-action="delete" data-id="' + utils.escapeHtml(agent.id) + '">Delete</button>',
        "</div>",
        "</article>"
      ].join("");
    }).join("");
  }

  function renderMissions() {
    var board = document.querySelector("[data-detail-mission-board]");
    var count = document.querySelector("[data-detail-mission-count]");
    var missions = missionsInWorkspace();

    if (count) {
      count.textContent = missions.length + " mission" + (missions.length === 1 ? "" : "s");
    }

    if (!board) {
      return;
    }

    if (!missions.length) {
      board.innerHTML = '<div class="empty-state">No missions in this workspace yet.</div>';
      return;
    }

    board.innerHTML = missions.map(function (mission) {
      var agents = (mission.assignedAgentIds || []).map(function (agentId) {
        var agent = storage.getAgent(agentId);
        return agent ? agent.name : "Unassigned";
      }).join(", ");

      return [
        '<article class="mission-item">',
        '<div class="mission-item-header">',
        "<div>",
        "<h3>" + utils.escapeHtml(mission.title) + "</h3>",
        "<p>" + utils.escapeHtml(mission.description) + "</p>",
        "</div>",
        '<span class="badge ' + utils.escapeHtml(mission.status) + '">' + utils.escapeHtml(utils.formatStatus(mission.status)) + "</span>",
        "</div>",
        '<div class="mission-meta">',
        '<span class="badge ' + utils.escapeHtml(mission.priority) + '">' + utils.escapeHtml(mission.priority) + " priority</span>",
        '<span class="badge">' + utils.escapeHtml(agents || "Unassigned") + "</span>",
        '<span class="badge">Due ' + utils.escapeHtml(mission.dueDate || "—") + "</span>",
        "</div>",
        '<div class="mission-progress-label"><span>Progress</span><strong>' + Number(mission.progress || 0) + "%</strong></div>",
        '<div class="mission-progress"><span style="width:' + Number(mission.progress || 0) + '%"></span></div>',
        '<div class="mission-item-actions">',
        '<button type="button" data-mission-action="advance" data-id="' + utils.escapeHtml(mission.id) + '">Advance</button>',
        '<button type="button" data-mission-action="edit" data-id="' + utils.escapeHtml(mission.id) + '">Edit</button>',
        '<button type="button" class="danger" data-mission-action="delete" data-id="' + utils.escapeHtml(mission.id) + '">Delete</button>',
        "</div>",
        "</article>"
      ].join("");
    }).join("");
  }

  function renderActivityTimeline() {
    var list = document.querySelector("[data-detail-activity-list]");

    if (!list) {
      return;
    }

    var activities = activitiesInWorkspace();

    list.innerHTML = activities.length
      ? activities.map(function (activity) {
          return [
            '<div class="activity-item">',
            '<span class="activity-dot"></span>',
            "<div>",
            "<p>" + utils.escapeHtml(activity.message) + "</p>",
            "<small>" + utils.escapeHtml(utils.formatRelativeTime(activity.createdAt)) + "</small>",
            "</div>",
            "</div>"
          ].join("");
        }).join("")
      : '<div class="detail-empty">No activity recorded for this workspace yet.</div>';
  }

  function renderAnalytics() {
    var missions = missionsInWorkspace();
    var agents = agentsInWorkspace();
    var completed = missions.filter(function (m) { return m.status === "complete"; });
    var completionRate = missions.length ? Math.round((completed.length / missions.length) * 100) : 0;
    var avgWorkload = agents.length ? Math.round(agents.reduce(function (sum, a) { return sum + Number(a.workload || 0); }, 0) / agents.length) : 0;
    var avgSuccess = agents.length ? Math.round(agents.reduce(function (sum, a) { return sum + Number(a.successRate || 0); }, 0) / agents.length) : 0;

    var completionEl = document.querySelector("[data-detail-analytics-completion]");
    var workloadEl = document.querySelector("[data-detail-analytics-workload]");
    var successEl = document.querySelector("[data-detail-analytics-success]");
    var totalEl = document.querySelector("[data-detail-analytics-total]");

    if (completionEl) { completionEl.textContent = completionRate + "%"; }
    if (workloadEl) { workloadEl.textContent = avgWorkload + "%"; }
    if (successEl) { successEl.textContent = avgSuccess + "%"; }
    if (totalEl) { totalEl.textContent = String(missions.length); }

    var statuses = ["planned", "in_progress", "blocked", "complete"];
    var counts = {};
    statuses.forEach(function (status) { counts[status] = 0; });
    missions.forEach(function (mission) {
      counts[mission.status] = (counts[mission.status] || 0) + 1;
    });

    var container = document.querySelector("[data-detail-status-distribution]");

    if (container) {
      container.innerHTML = statuses.map(function (status) {
        var count = counts[status] || 0;
        var width = missions.length ? Math.round((count / missions.length) * 100) : 0;

        return [
          '<div class="status-bar-row">',
          '<div class="status-bar-top"><span>' + utils.escapeHtml(utils.formatStatus(status)) + "</span><strong>" + count + "</strong></div>",
          '<div class="status-bar-track"><span class="' + status + '" style="width:' + width + '%"></span></div>',
          "</div>"
        ].join("");
      }).join("");
    }
  }

  function renderKnowledge() {
    var list = document.querySelector("[data-detail-knowledge-list]");
    var count = document.querySelector("[data-detail-knowledge-count]");
    var notes = storage.getWorkspaceNotes(workspaceId);

    if (count) {
      count.textContent = notes.length + " entr" + (notes.length === 1 ? "y" : "ies");
    }

    if (!list) {
      return;
    }

    if (!notes.length) {
      list.innerHTML = '<div class="empty-state"><h3>No knowledge base entries yet</h3><p>Add your first note, SOP, or reference doc above.</p></div>';
      return;
    }

    list.innerHTML = notes.map(function (note) {
      return [
        '<article class="knowledge-item" data-note-id="' + utils.escapeHtml(note.id) + '">',
        '<div class="knowledge-item-header">',
        "<h3>" + utils.escapeHtml(note.title) + "</h3>",
        '<button type="button" class="danger" data-delete-note data-id="' + utils.escapeHtml(note.id) + '">Delete</button>',
        "</div>",
        "<p>" + utils.escapeHtml(note.content) + "</p>",
        "<small>" + utils.escapeHtml(utils.formatRelativeTime(note.createdAt)) + "</small>",
        "</article>"
      ].join("");
    }).join("");
  }

  function bindKnowledge() {
    var form = document.querySelector("[data-detail-knowledge-form]");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

        var title = form.title.value;
        var content = form.content.value;

        if (!utils.isNonEmpty(title, 2) || !utils.isNonEmpty(content, 4)) {
          utils.showToast("Add a title and content for this entry.");
          return;
        }

        storage.createWorkspaceNote(workspaceId, { title: title, content: content });
        form.reset();
        renderAll();
        utils.showToast("Knowledge base entry added.");
      });
    }

    var list = document.querySelector("[data-detail-knowledge-list]");

    if (list) {
      list.addEventListener("click", function (event) {
        var button = event.target.closest("[data-delete-note]");

        if (!button) { return; }

        if (window.confirm("Delete this knowledge base entry?")) {
          storage.deleteWorkspaceNote(workspaceId, button.getAttribute("data-id"));
          renderAll();
          utils.showToast("Entry deleted.");
        }
      });
    }
  }

  function fillSettingsForm() {
    var workspace = storage.getWorkspace(workspaceId);
    var form = document.querySelector("[data-detail-settings-form]");

    if (!workspace || !form) {
      return;
    }

    form.name.value = workspace.name;
    form.logo.value = workspace.logo || "";
    form.description.value = workspace.description || "";
    form.members.value = (workspace.members || []).join(", ");
    form.status.value = workspace.status || "active";
    form.color.value = workspace.color || "cyan";
  }

  function renderAll() {
    renderHeader();
    renderOverview();
    renderAgents();
    renderMissions();
    renderActivityTimeline();
    renderAnalytics();
    renderKnowledge();
    fillSettingsForm();

    if (window.AgentHQShell && window.AgentHQShell.refreshNotificationBadges) {
      window.AgentHQShell.refreshNotificationBadges();
    }
  }

  function setActiveTab(tabName) {
    document.querySelectorAll("[data-detail-tabs] button").forEach(function (button) {
      button.classList.toggle("active", button.getAttribute("data-tab") === tabName);
    });

    document.querySelectorAll("[data-tab-panel]").forEach(function (panel) {
      panel.classList.toggle("active", panel.getAttribute("data-tab-panel") === tabName);
    });
  }

  function bindTabs() {
    document.querySelectorAll("[data-detail-tabs] button").forEach(function (button) {
      button.addEventListener("click", function () {
        setActiveTab(button.getAttribute("data-tab"));
      });
    });

    document.querySelectorAll("[data-tab-goto]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        setActiveTab(trigger.getAttribute("data-tab-goto"));
      });
    });
  }

  function openAgentModal(agent) {
    var modal = document.querySelector('[data-modal="agent"]');
    var form = document.querySelector("[data-detail-agent-form]");
    var title = document.getElementById("agentModalTitle");

    editingAgentId = agent ? agent.id : null;
    title.textContent = agent ? "Edit AI employee" : "Hire AI employee";

    form.name.value = agent ? agent.name : "";
    form.role.value = agent ? agent.role : "";
    form.department.value = agent ? (agent.department || "") : "";
    form.skills.value = agent ? (agent.skills || []).join(", ") : "";
    form.status.value = agent ? agent.status : "active";
    form.avatarTone.value = agent ? (agent.avatarTone || "cyan") : "cyan";
    form.availability.value = agent ? (agent.availability || "full_time") : "full_time";
    form.experience.value = agent ? (agent.experience || "mid") : "mid";
    form.description.value = agent ? (agent.description || "") : "";
    form.workload.value = agent ? Number(agent.workload || 45) : 45;
    form.successRate.value = agent ? Number(agent.successRate || 88) : 88;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(name) {
    var modal = document.querySelector('[data-modal="' + name + '"]');

    if (!modal) {
      return;
    }

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    if (name === "agent") { editingAgentId = null; }
    if (name === "mission") { editingMissionId = null; }
  }

  function renderMissionAgentSelect(selectedAgentId) {
    var select = document.querySelector("[data-detail-agent-select]");

    if (!select) {
      return;
    }

    var agents = agentsInWorkspace();
    select.innerHTML = agents.map(function (agent) {
      return '<option value="' + utils.escapeHtml(agent.id) + '"' + (agent.id === selectedAgentId ? " selected" : "") + ">" + utils.escapeHtml(agent.name) + "</option>";
    }).join("") || '<option value="">Add an AI employee first</option>';
  }

  function openMissionModal(mission) {
    var modal = document.querySelector('[data-modal="mission"]');
    var form = document.querySelector("[data-detail-mission-form]");
    var title = document.getElementById("missionModalTitle");

    editingMissionId = mission ? mission.id : null;
    title.textContent = mission ? "Edit mission" : "Assign mission";
    renderMissionAgentSelect(mission ? (mission.assignedAgentIds || [])[0] : "");

    form.title.value = mission ? mission.title : "";
    form.priority.value = mission ? mission.priority : "medium";
    form.status.value = mission ? mission.status : "planned";
    form.dueDate.value = mission ? (mission.dueDate || "") : "";
    form.description.value = mission ? mission.description : "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function bindAgentModal() {
    document.querySelectorAll("[data-create-agent]").forEach(function (button) {
      button.addEventListener("click", function () { openAgentModal(null); });
    });

    document.querySelectorAll('[data-close-modal="agent"]').forEach(function (button) {
      button.addEventListener("click", function () { closeModal("agent"); });
    });

    var grid = document.querySelector("[data-detail-agent-grid]");

    if (grid) {
      grid.addEventListener("click", function (event) {
        var button = event.target.closest("[data-agent-action]");

        if (!button) { return; }

        var id = button.getAttribute("data-id");
        var action = button.getAttribute("data-agent-action");

        if (action === "edit") {
          openAgentModal(storage.getAgent(id));
        }

        if (action === "delete") {
          if (window.confirm("Remove this AI employee from the workforce?")) {
            storage.deleteAgent(id);
            renderAll();
            utils.showToast("AI employee removed.");
          }
        }
      });
    }

    var form = document.querySelector("[data-detail-agent-form]");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

        var payload = {
          name: form.name.value,
          role: form.role.value,
          department: form.department.value,
          workspaceId: workspaceId,
          skills: form.skills.value,
          status: form.status.value,
          avatarTone: form.avatarTone.value,
          availability: form.availability.value,
          experience: form.experience.value,
          description: form.description.value,
          workload: form.workload.value,
          successRate: form.successRate.value
        };

        if (!utils.isNonEmpty(payload.name, 2) || !utils.isNonEmpty(payload.role, 2)) {
          utils.showToast("Name and role are required.");
          return;
        }

        if (editingAgentId) {
          storage.updateAgent(editingAgentId, payload);
          utils.showToast("AI employee updated.");
        } else {
          storage.createAgent(payload);
          utils.showToast("AI employee added to workspace.");
        }

        form.reset();
        closeModal("agent");
        renderAll();
      });
    }
  }

  function bindMissionModal() {
    document.querySelectorAll("[data-create-mission]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (!agentsInWorkspace().length) {
          utils.showToast("Add an AI employee before assigning a mission.");
          return;
        }
        openMissionModal(null);
      });
    });

    document.querySelectorAll('[data-close-modal="mission"]').forEach(function (button) {
      button.addEventListener("click", function () { closeModal("mission"); });
    });

    var board = document.querySelector("[data-detail-mission-board]");

    if (board) {
      board.addEventListener("click", function (event) {
        var button = event.target.closest("[data-mission-action]");

        if (!button) { return; }

        var id = button.getAttribute("data-id");
        var action = button.getAttribute("data-mission-action");

        if (action === "advance") {
          storage.advanceMission(id);
          renderAll();
          utils.showToast("Mission progress advanced.");
        }

        if (action === "edit") {
          openMissionModal(storage.getMission(id));
        }

        if (action === "delete") {
          if (window.confirm("Delete this mission?")) {
            storage.deleteMission(id);
            renderAll();
            utils.showToast("Mission deleted.");
          }
        }
      });
    }

    var form = document.querySelector("[data-detail-mission-form]");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

        var payload = {
          title: form.title.value,
          workspaceId: workspaceId,
          agentId: form.agentId.value,
          priority: form.priority.value,
          status: form.status.value,
          dueDate: form.dueDate.value,
          description: form.description.value
        };

        if (!utils.isNonEmpty(payload.title, 3) || !payload.agentId) {
          utils.showToast("Mission title and assigned agent are required.");
          return;
        }

        if (editingMissionId) {
          storage.updateMission(editingMissionId, payload);
          utils.showToast("Mission updated.");
        } else {
          storage.createMission(payload);
          utils.showToast("Mission assigned.");
        }

        form.reset();
        closeModal("mission");
        renderAll();
      });
    }
  }

  function bindSettings() {
    var form = document.querySelector("[data-detail-settings-form]");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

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

        storage.updateWorkspace(workspaceId, payload);
        renderAll();
        utils.showToast("Workspace settings saved.");
      });
    }

    var deleteButton = document.querySelector("[data-delete-workspace]");

    if (deleteButton) {
      deleteButton.addEventListener("click", function () {
        if (window.confirm("Delete this workspace and its linked AI employees/missions?")) {
          storage.deleteWorkspace(workspaceId);
          utils.showToast("Workspace deleted.");
          window.setTimeout(function () {
            window.location.href = "workspace.html";
          }, 500);
        }
      });
    }
  }

  function bootWorkspaceDetailPage() {
    if (!storage.requireAuth()) {
      return;
    }

    workspaceId = getWorkspaceIdFromUrl();
    var workspace = workspaceId ? storage.getWorkspace(workspaceId) : null;

    if (!workspace) {
      utils.showToast("Workspace not found.");
      window.setTimeout(function () {
        window.location.href = "workspace.html";
      }, 600);
      return;
    }

    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    bindTabs();
    bindAgentModal();
    bindMissionModal();
    bindKnowledge();
    bindSettings();

    renderAll();
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages["workspace-detail"] = bootWorkspaceDetailPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootWorkspaceDetailPage);
  } else {
    bootWorkspaceDetailPage();
  }
}());
