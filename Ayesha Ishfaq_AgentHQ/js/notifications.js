(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";

  function classifyActivity(activity) {
    var type = activity.type || "";

    if (type.indexOf("complete") !== -1) {
      return "mission_completed";
    }

    if (type.indexOf("agent_create") !== -1) {
      return "agent_joined";
    }

    if (type.indexOf("mission_create") !== -1 || type.indexOf("mission_update") !== -1) {
      return type.indexOf("blocked") !== -1 ? "mission_failed" : "mission_started";
    }

    if (type.indexOf("blocked") !== -1) {
      return "mission_failed";
    }

    if (type.indexOf("workspace") !== -1 || type.indexOf("profile") !== -1) {
      return "system";
    }

    return "system";
  }

  function iconFor(category) {
    var map = {
      mission_completed: "✓",
      agent_joined: "+",
      mission_started: "▶",
      mission_failed: "!",
      system: "◆"
    };

    return map[category] || "◆";
  }

  function labelFor(category) {
    var map = {
      all: "All events",
      unread: "Unread",
      mission_completed: "Mission completed",
      agent_joined: "Agent joined",
      mission_started: "Mission started",
      mission_failed: "Mission failed",
      system: "System updates"
    };

    return map[category] || category;
  }

  function getVisibleActivities() {
    var activities = storage.getActivities();

    if (currentFilter === "all") {
      return activities;
    }

    if (currentFilter === "unread") {
      return activities.filter(function (activity) {
        return !storage.isNotificationRead(activity.id);
      });
    }

    return activities.filter(function (activity) {
      return classifyActivity(activity) === currentFilter;
    });
  }

  function renderSummary() {
    var activities = storage.getActivities();
    var counts = {
      mission_completed: 0,
      agent_joined: 0,
      mission_started: 0,
      mission_failed: 0,
      system: 0
    };

    activities.forEach(function (activity) {
      var key = classifyActivity(activity);
      counts[key] = (counts[key] || 0) + 1;
    });

    var container = document.querySelector("[data-notification-summary]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      '<article><span>Total</span><strong>' + activities.length + "</strong></article>",
      '<article><span>Completed</span><strong>' + counts.mission_completed + "</strong></article>",
      '<article><span>Started</span><strong>' + counts.mission_started + "</strong></article>",
      '<article><span>Alerts</span><strong>' + counts.mission_failed + "</strong></article>"
    ].join("");
  }

  function renderList() {
    var list = document.querySelector("[data-notification-list]");
    var count = document.querySelector("[data-result-count]");
    var activities = getVisibleActivities();

    if (count) {
      count.textContent = activities.length + " notification" + (activities.length === 1 ? "" : "s");
    }

    if (!list) {
      return;
    }

    if (!activities.length) {
      list.innerHTML = '<div class="empty-state"><h3>No notifications</h3><p>Activity from missions, agents, and workspaces will appear here.</p></div>';
      return;
    }

    list.innerHTML = activities.map(function (activity) {
      var category = classifyActivity(activity);
      var workspace = storage.getWorkspace(activity.workspaceId);
      var agent = storage.getAgent(activity.agentId);
      var unread = !storage.isNotificationRead(activity.id);

      return [
        '<article class="notification-item ' + category + (unread ? ' unread' : '') + '" data-notification-id="' + utils.escapeHtml(activity.id) + '">',
        '<div class="notification-icon">' + iconFor(category) + "</div>",
        '<div class="notification-body">',
        '<div class="notification-top">',
        "<strong>" + utils.escapeHtml(labelFor(category)) + "</strong>",
        '<span class="notification-status">' + (unread ? '<span class="unread-dot" aria-hidden="true"></span>Unread' : "Read") + "</span>",
        "<small>" + utils.escapeHtml(utils.formatRelativeTime(activity.createdAt)) + "</small>",
        "</div>",
        "<p>" + utils.escapeHtml(activity.message) + "</p>",
        '<div class="notification-meta">',
        workspace ? "<span>" + utils.escapeHtml(workspace.name) + "</span>" : "",
        agent ? "<span>" + utils.escapeHtml(agent.name) + "</span>" : "",
        "</div>",
        "</div>",
        "</article>"
      ].join("");
    }).join("");
  }

  function renderAll() {
    renderSummary();
    renderList();

    if (window.AgentHQShell && window.AgentHQShell.refreshNotificationBadges) {
      window.AgentHQShell.refreshNotificationBadges();
    }
  }

  function bootNotificationsPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-notification-list]")) {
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
        renderList();
      });
    });

    var list = document.querySelector("[data-notification-list]");

    if (list) {
      list.addEventListener("click", function (event) {
        var item = event.target.closest("[data-notification-id]");

        if (!item) { return; }

        storage.markNotificationRead(item.getAttribute("data-notification-id"));
        renderAll();
      });
    }

    var markRead = document.querySelector("[data-mark-read]");

    if (markRead) {
      markRead.addEventListener("click", function () {
        storage.markAllNotificationsRead();
        renderAll();
        utils.showToast("All notifications marked as read.");
      });
    }

    renderAll();
  }

  window.AgentHQPages = window.AgentHQPages || {};
  window.AgentHQPages.notifications = bootNotificationsPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootNotificationsPage);
  }
}());
