(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var chartRange = "week";

  function renderCounters(summary) {
    utils.animateCounter(document.querySelector('[data-counter="workspaces"]'), summary.workspaces);
    utils.animateCounter(document.querySelector('[data-counter="agents"]'), summary.agents);
    utils.animateCounter(document.querySelector('[data-counter="completed"]'), summary.completedMissions);
    utils.animateCounter(document.querySelector('[data-counter="active"]'), summary.activeMissions);
    utils.animateCounter(document.querySelector('[data-counter="hours"]'), summary.hoursSaved, 1100);
  }

  function renderChart(summary) {
    var chart = document.querySelector("[data-bar-chart]");
    var data = (summary.velocity && summary.velocity[chartRange]) || [];

    if (!chart) {
      return;
    }

    if (!data.length) {
      chart.innerHTML = '<div class="empty-inline" style="align-self:center;width:100%;text-align:center;color:var(--text-muted);">No chart data yet.</div>';
      return;
    }

    var max = Math.max.apply(null, data.map(function (item) { return item.value; }));

    chart.innerHTML = data.map(function (item) {
      var height = Math.max(10, Math.round((item.value / max) * 100));
      return [
        '<div class="bar-item">',
        '<div class="bar-fill" style="height:' + height + '%"><span>' + item.value + '</span></div>',
        '<div class="bar-label">' + utils.escapeHtml(item.label) + '</div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function renderPerformance(summary) {
    var container = document.querySelector("[data-performance-cards]");

    if (!container) {
      return;
    }

    container.innerHTML = [
      card("Completion rate", summary.completionRate + "%", summary.completionRate, "Share of missions closed successfully."),
      card("Average workload", summary.avgWorkload + "%", summary.avgWorkload, "Mean utilization across AI employees."),
      card("Average success", summary.avgSuccess + "%", summary.avgSuccess, "Rolling performance across active agents.")
    ].join("");
  }

  function card(label, value, meter, copy) {
    return [
      '<article class="performance-card">',
      '<div class="performance-card-top">',
      '<span>' + utils.escapeHtml(label) + '</span>',
      '<strong>' + utils.escapeHtml(value) + '</strong>',
      '</div>',
      '<div class="perf-meter"><span style="width:' + Number(meter || 0) + '%"></span></div>',
      '<p>' + utils.escapeHtml(copy) + '</p>',
      '</article>'
    ].join("");
  }

  function renderStatusBars() {
    var container = document.querySelector("[data-status-bars]");
    var missions = storage.getMissions();
    var statuses = ["planned", "in_progress", "blocked", "complete"];
    var total = missions.length || 1;

    if (!container) {
      return;
    }

    container.innerHTML = statuses.map(function (status) {
      var count = missions.filter(function (mission) { return mission.status === status; }).length;
      var width = Math.round((count / total) * 100);

      return [
        '<div class="status-bar-row">',
        '<div class="status-bar-top"><span>' + utils.escapeHtml(utils.formatStatus(status)) + '</span><strong>' + count + '</strong></div>',
        '<div class="status-bar-track"><span class="' + status + '" style="width:' + width + '%"></span></div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function renderActivities(summary) {
    var list = document.querySelector("[data-activity-list]");
    var activities = (summary.activities || []).slice(0, 8);

    if (!list) {
      return;
    }

    if (!activities.length) {
      list.innerHTML = '<div class="empty-inline" style="color:var(--text-muted);">No recent activity.</div>';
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

  function renderAll() {
    var summary = storage.getAnalyticsSummary();
    renderCounters(summary);
    renderChart(summary);
    renderPerformance(summary);
    renderStatusBars();
    renderActivities(summary);
  }

  function bootAnalyticsPage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-bar-chart]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelectorAll("[data-chart-range]").forEach(function (button) {
      button.addEventListener("click", function () {
        chartRange = button.getAttribute("data-chart-range");
        document.querySelectorAll("[data-chart-range]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderChart(storage.getAnalyticsSummary());
      });
    });

    var refresh = document.querySelector("[data-refresh-analytics]");

    if (refresh) {
      refresh.addEventListener("click", function () {
        renderAll();
        utils.showToast("Analytics refreshed.");
      });
    }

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
  window.AgentHQPages.analytics = bootAnalyticsPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAnalyticsPage);
  }
}());
