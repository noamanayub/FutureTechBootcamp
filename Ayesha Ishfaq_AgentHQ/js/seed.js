(function (global) {
  "use strict";

  // AgentHQ AI ships with NO pre-loaded workspaces, employees, missions, or
  // activity. Every account starts from a clean operating state. Demo data
  // only ever enters the system when the person explicitly deploys an
  // Industry Template (see js/template-data.js) or manually creates things.
  function getEmptyState() {
    return {
      version: 2,
      organization: {
        name: "",
        plan: "Pro",
        industry: "",
        website: "",
        size: "",
        createdAt: new Date().toISOString(),
        onboarded: false
      },
      preferences: {
        theme: "dark",
        density: "comfortable",
        accent: "aurora",
        notifications: {
          missionUpdates: true,
          agentAlerts: true,
          weeklyDigest: true,
          marketing: false
        }
      },
      profile: {
        name: "",
        email: "",
        title: "Operator",
        timezone: "Asia/Karachi"
      },
      workspaces: [],
      agents: [],
      missions: [],
      activities: [],
      notes: [],
      documents: [],
      installedApps: [],
      analytics: {
        hoursSaved: 0,
        velocity: {
          week: [
            { label: "Mon", value: 0 },
            { label: "Tue", value: 0 },
            { label: "Wed", value: 0 },
            { label: "Thu", value: 0 },
            { label: "Fri", value: 0 },
            { label: "Sat", value: 0 },
            { label: "Sun", value: 0 }
          ],
          month: [
            { label: "W1", value: 0 },
            { label: "W2", value: 0 },
            { label: "W3", value: 0 },
            { label: "W4", value: 0 }
          ],
          quarter: [
            { label: "M1", value: 0 },
            { label: "M2", value: 0 },
            { label: "M3", value: 0 }
          ]
        }
      }
    };
  }

  var DEMO_USERS = [
    {
      id: "user_demo",
      name: "Ayesha Founder",
      email: "founder@novasystems.example",
      password: "agenthq123",
      title: "Operator",
      createdAt: "2026-07-23T00:00:00.000Z"
    }
  ];

  function getSeedState() {
    return getEmptyState();
  }

  function getDemoUsers() {
    return JSON.parse(JSON.stringify(DEMO_USERS));
  }

  function ensureSeeded() {
    var utils = global.AgentHQUtils;
    var key = "agenthq_ai_state";
    var existing = localStorage.getItem(key);

    if (!existing) {
      var fresh = getEmptyState();
      utils.writeJson(key, fresh);
      return fresh;
    }

    try {
      var parsed = JSON.parse(existing);
      var base = getEmptyState();
      var merged = Object.assign({}, base, parsed);

      merged.organization = Object.assign({}, base.organization, parsed.organization || {});
      merged.preferences = Object.assign({}, base.preferences, parsed.preferences || {});
      merged.preferences.notifications = Object.assign({}, base.preferences.notifications, (parsed.preferences && parsed.preferences.notifications) || {});
      merged.profile = Object.assign({}, base.profile, parsed.profile || {});
      merged.analytics = Object.assign({}, base.analytics, parsed.analytics || {});
      merged.analytics.velocity = Object.assign({}, base.analytics.velocity, (parsed.analytics && parsed.analytics.velocity) || {});
      merged.workspaces = Array.isArray(parsed.workspaces) ? parsed.workspaces : [];
      merged.agents = Array.isArray(parsed.agents) ? parsed.agents : [];
      merged.missions = Array.isArray(parsed.missions) ? parsed.missions : [];
      merged.activities = Array.isArray(parsed.activities) ? parsed.activities : [];
      merged.notes = Array.isArray(parsed.notes) ? parsed.notes : [];
      merged.documents = Array.isArray(parsed.documents) ? parsed.documents : [];
      merged.installedApps = Array.isArray(parsed.installedApps) ? parsed.installedApps : [];

      merged.workspaces = merged.workspaces.map(function (workspace) {
        return Object.assign({
          logo: (workspace.name || "W").slice(0, 1).toUpperCase(),
          members: [],
          color: "cyan",
          status: "active",
          knowledge: []
        }, workspace);
      });

      merged.agents = merged.agents.map(function (agent) {
        return Object.assign({
          department: agent.role ? String(agent.role).split(" ")[0] : "General",
          recentActivity: "Standing by for mission assignment.",
          status: agent.status || "active",
          avatarTone: agent.avatarTone || "cyan",
          skills: agent.skills || [],
          workload: agent.workload || 0,
          successRate: agent.successRate || 0,
          availability: agent.availability || "full_time",
          experience: agent.experience || "mid",
          description: agent.description || ""
        }, agent);
      });

      merged.missions = merged.missions.map(function (mission) {
        return Object.assign({
          timeline: [],
          history: [],
          assignedAgentIds: [],
          progress: 0,
          status: "planned",
          priority: "medium"
        }, mission);
      });

      utils.writeJson(key, merged);
      return merged;
    } catch (error) {
      var fallback = getEmptyState();
      utils.writeJson(key, fallback);
      return fallback;
    }
  }

  global.AgentHQSeed = {
    getSeedState: getSeedState,
    getEmptyState: getEmptyState,
    getDemoUsers: getDemoUsers,
    ensureSeeded: ensureSeeded
  };
}(window));
