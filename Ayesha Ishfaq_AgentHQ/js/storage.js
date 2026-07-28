(function (global) {
  "use strict";

  var STATE_KEY = "agenthq_ai_state";
  var AUTH_KEY = "agenthq_ai_auth";
  var USERS_KEY = "agenthq_ai_users";
  var PREF_KEY = "agenthq_ai_dashboard_preferences";
  var NOTIF_READ_KEY = "agenthq_ai_notifications_read";

  function utils() {
    return global.AgentHQUtils;
  }

  function seed() {
    return global.AgentHQSeed;
  }

  function getState() {
    return seed().ensureSeeded();
  }

  function saveState(state) {
    utils().writeJson(STATE_KEY, state);
    return state;
  }

  function updateState(mutator) {
    var state = getState();
    mutator(state);
    return saveState(state);
  }

  function ensureUsers() {
    var existing = localStorage.getItem(USERS_KEY);

    if (!existing) {
      utils().writeJson(USERS_KEY, seed().getDemoUsers());
      return seed().getDemoUsers();
    }

    try {
      var parsed = JSON.parse(existing);
      return Array.isArray(parsed) ? parsed : seed().getDemoUsers();
    } catch (error) {
      utils().writeJson(USERS_KEY, seed().getDemoUsers());
      return seed().getDemoUsers();
    }
  }

  function saveUsers(users) {
    utils().writeJson(USERS_KEY, users);
  }

  function getSession() {
    return utils().readJson(AUTH_KEY, null);
  }

  function setSession(session) {
    if (!session) {
      utils().removeJson(AUTH_KEY);
      return null;
    }

    utils().writeJson(AUTH_KEY, session);
    return session;
  }

  function isAuthenticated() {
    var session = getSession();
    return !!(session && session.email);
  }

  function requireAuth() {
    if (!isAuthenticated()) {
      window.location.href = "login.html";
      return false;
    }

    return true;
  }

  function signup(payload) {
    var users = ensureUsers();
    var email = String(payload.email || "").trim().toLowerCase();
    var name = String(payload.name || "").trim();
    var password = String(payload.password || "");
    var organization = String(payload.organization || "").trim();

    if (!utils().isNonEmpty(name, 2)) {
      return { ok: false, error: "Enter your full name." };
    }

    if (!utils().isValidEmail(email)) {
      return { ok: false, error: "Enter a valid work email." };
    }

    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }

    if (users.some(function (user) { return user.email === email; })) {
      return { ok: false, error: "An account with this email already exists." };
    }

    var user = {
      id: utils().generateId("user"),
      name: name,
      email: email,
      password: password,
      title: "Operator",
      organization: organization || "AgentHQ Workspace",
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers(users);

    updateState(function (state) {
      state.profile = Object.assign({}, state.profile, {
        name: user.name,
        email: user.email,
        title: user.title
      });

      if (organization) {
        state.organization.name = organization;
      }
    });

    setSession({
      userId: user.id,
      name: user.name,
      email: user.email,
      remember: !!payload.remember,
      loggedInAt: new Date().toISOString()
    });

    return { ok: true, user: user };
  }

  function completeOnboarding(data) {
    updateState(function (state) {
      var wasOnboarded = state.organization && state.organization.onboarded;

      state.organization = Object.assign({}, state.organization, {
        name: String(data.name || state.organization.name || "").trim(),
        industry: String(data.industry || state.organization.industry || "").trim(),
        size: String(data.size || state.organization.size || "").trim(),
        onboarded: true
      });

      if (!wasOnboarded) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "organization_create",
          workspaceId: "",
          missionId: "",
          agentId: "",
          message: state.organization.name + " was created.",
          createdAt: new Date().toISOString()
        });
      }
    });

    return getState().organization;
  }

  function login(payload) {
    var users = ensureUsers();
    var email = String(payload.email || "").trim().toLowerCase();
    var password = String(payload.password || "");

    if (!utils().isValidEmail(email)) {
      return { ok: false, error: "Enter a valid email address." };
    }

    if (!password) {
      return { ok: false, error: "Enter your password." };
    }

    var user = users.find(function (item) {
      return item.email === email && item.password === password;
    });

    if (!user) {
      return { ok: false, error: "Invalid email or password." };
    }

    setSession({
      userId: user.id,
      name: user.name,
      email: user.email,
      remember: !!payload.remember,
      loggedInAt: new Date().toISOString()
    });

    return { ok: true, user: user };
  }

  function logout() {
    setSession(null);
  }

  function getWorkspaces() {
    return getState().workspaces.slice();
  }

  function getWorkspace(id) {
    return utils().byId(getState().workspaces, id);
  }

  function createWorkspace(data) {
    var workspace = {
      id: utils().generateId("workspace"),
      name: String(data.name || "").trim(),
      description: String(data.description || "").trim(),
      status: data.status || "active",
      color: data.color || "cyan",
      logo: String(data.logo || (data.name || "W").slice(0, 1)).trim().toUpperCase().slice(0, 2) || "W",
      members: Array.isArray(data.members) ? data.members : String(data.members || "")
        .split(",")
        .map(function (item) { return item.trim(); })
        .filter(Boolean),
      knowledge: [],
      createdAt: new Date().toISOString()
    };

    updateState(function (state) {
      state.workspaces.unshift(workspace);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "workspace_create",
        workspaceId: workspace.id,
        missionId: "",
        agentId: "",
        message: "Workspace \"" + workspace.name + "\" was created.",
        createdAt: new Date().toISOString()
      });
    });

    return workspace;
  }

  function updateWorkspace(id, data) {
    var updated = null;

    updateState(function (state) {
      var workspace = utils().byId(state.workspaces, id);

      if (!workspace) {
        return;
      }

      workspace.name = String(data.name || workspace.name).trim();
      workspace.description = String(data.description || "").trim();
      workspace.status = data.status || workspace.status;
      workspace.color = data.color || workspace.color;
      workspace.logo = String(data.logo || workspace.logo || workspace.name.slice(0, 1)).trim().toUpperCase().slice(0, 2);

      if (typeof data.members === "string") {
        workspace.members = data.members.split(",").map(function (item) { return item.trim(); }).filter(Boolean);
      } else if (Array.isArray(data.members)) {
        workspace.members = data.members;
      }

      updated = utils().clone(workspace);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "workspace_update",
        workspaceId: workspace.id,
        missionId: "",
        agentId: "",
        message: "Workspace \"" + workspace.name + "\" was updated.",
        createdAt: new Date().toISOString()
      });
    });

    return updated;
  }

  function deleteWorkspace(id) {
    updateState(function (state) {
      var workspace = utils().byId(state.workspaces, id);
      state.workspaces = state.workspaces.filter(function (item) { return item.id !== id; });
      state.agents = state.agents.filter(function (item) { return item.workspaceId !== id; });
      state.missions = state.missions.filter(function (item) { return item.workspaceId !== id; });

      if (workspace) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "workspace_delete",
          workspaceId: id,
          missionId: "",
          agentId: "",
          message: "Workspace \"" + workspace.name + "\" was deleted.",
          createdAt: new Date().toISOString()
        });
      }
    });
  }

  function getWorkspaceNotes(workspaceId) {
    var workspace = getWorkspace(workspaceId);
    return workspace ? (workspace.knowledge || []).slice() : [];
  }

  function createWorkspaceNote(workspaceId, data) {
    var note = null;

    updateState(function (state) {
      var workspace = utils().byId(state.workspaces, workspaceId);

      if (!workspace) {
        return;
      }

      if (!Array.isArray(workspace.knowledge)) {
        workspace.knowledge = [];
      }

      note = {
        id: utils().generateId("note"),
        title: String(data.title || "").trim(),
        content: String(data.content || "").trim(),
        createdAt: new Date().toISOString()
      };

      workspace.knowledge.unshift(note);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "knowledge_create",
        workspaceId: workspaceId,
        missionId: "",
        agentId: "",
        message: "\"" + note.title + "\" was added to the " + workspace.name + " knowledge base.",
        createdAt: new Date().toISOString()
      });
    });

    return note;
  }

  function deleteWorkspaceNote(workspaceId, noteId) {
    updateState(function (state) {
      var workspace = utils().byId(state.workspaces, workspaceId);

      if (!workspace || !Array.isArray(workspace.knowledge)) {
        return;
      }

      workspace.knowledge = workspace.knowledge.filter(function (note) { return note.id !== noteId; });
    });
  }

  function getAgents() {
    return getState().agents.slice();
  }

  function getAgent(id) {
    return utils().byId(getState().agents, id);
  }

  function createAgent(data) {
    var agent = {
      id: utils().generateId("agent"),
      name: String(data.name || "").trim(),
      role: String(data.role || "").trim(),
      department: String(data.department || "").trim() || "General",
      workspaceId: data.workspaceId,
      status: data.status || "active",
      avatarTone: data.avatarTone || "cyan",
      availability: data.availability || "full_time",
      experience: data.experience || "mid",
      description: String(data.description || "").trim(),
      skills: Array.isArray(data.skills) ? data.skills : String(data.skills || "")
        .split(",")
        .map(function (item) { return item.trim(); })
        .filter(Boolean),
      workload: Number(data.workload) || 35,
      successRate: Number(data.successRate) || 85,
      recentActivity: "Joined the workforce and awaiting assignment.",
      createdAt: new Date().toISOString()
    };

    updateState(function (state) {
      state.agents.unshift(agent);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "agent_create",
        workspaceId: agent.workspaceId,
        missionId: "",
        agentId: agent.id,
        message: agent.name + " was hired as " + agent.role + ".",
        createdAt: new Date().toISOString()
      });
    });

    return agent;
  }

  function updateAgent(id, data) {
    var updated = null;

    updateState(function (state) {
      var agent = utils().byId(state.agents, id);

      if (!agent) {
        return;
      }

      agent.name = String(data.name || agent.name).trim();
      agent.role = String(data.role || agent.role).trim();
      agent.department = String(data.department || agent.department || "General").trim();
      agent.workspaceId = data.workspaceId || agent.workspaceId;
      agent.status = data.status || agent.status;
      agent.avatarTone = data.avatarTone || agent.avatarTone;
      agent.availability = data.availability || agent.availability || "full_time";
      agent.experience = data.experience || agent.experience || "mid";
      agent.description = data.description == null ? agent.description : String(data.description).trim();
      agent.workload = data.workload == null ? agent.workload : Number(data.workload);
      agent.successRate = data.successRate == null ? agent.successRate : Number(data.successRate);

      if (typeof data.skills === "string") {
        agent.skills = data.skills.split(",").map(function (item) { return item.trim(); }).filter(Boolean);
      } else if (Array.isArray(data.skills)) {
        agent.skills = data.skills;
      }

      updated = utils().clone(agent);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "agent_update",
        workspaceId: agent.workspaceId,
        missionId: "",
        agentId: agent.id,
        message: agent.name + "'s profile was updated.",
        createdAt: new Date().toISOString()
      });
    });

    return updated;
  }

  function deleteAgent(id) {
    updateState(function (state) {
      var agent = utils().byId(state.agents, id);
      state.agents = state.agents.filter(function (item) { return item.id !== id; });
      state.missions.forEach(function (mission) {
        mission.assignedAgentIds = (mission.assignedAgentIds || []).filter(function (agentId) {
          return agentId !== id;
        });
      });

      if (agent) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "agent_delete",
          workspaceId: agent.workspaceId,
          missionId: "",
          agentId: id,
          message: agent.name + " was removed from the workforce.",
          createdAt: new Date().toISOString()
        });
      }
    });
  }

  function getMissions() {
    return getState().missions.slice();
  }

  function getMission(id) {
    return utils().byId(getState().missions, id);
  }

  function createMission(data) {
    var assigned = Array.isArray(data.assignedAgentIds)
      ? data.assignedAgentIds
      : [data.agentId || data.assignedAgentId].filter(Boolean);

    var mission = {
      id: utils().generateId("mission"),
      title: String(data.title || "").trim(),
      workspaceId: data.workspaceId,
      status: data.status || "planned",
      priority: data.priority || "medium",
      progress: Number(data.progress) || 8,
      assignedAgentIds: assigned,
      dueDate: data.dueDate || "",
      description: String(data.description || "").trim(),
      timeline: [{ label: "Mission created", at: new Date().toISOString() }],
      history: [{ action: "created", at: new Date().toISOString(), note: "Mission created." }],
      createdAt: new Date().toISOString()
    };

    updateState(function (state) {
      state.missions.unshift(mission);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "mission_create",
        workspaceId: mission.workspaceId,
        missionId: mission.id,
        agentId: assigned[0] || "",
        message: "\"" + mission.title + "\" was created.",
        createdAt: new Date().toISOString()
      });
    });

    return mission;
  }

  function updateMission(id, data) {
    var updated = null;

    updateState(function (state) {
      var mission = utils().byId(state.missions, id);

      if (!mission) {
        return;
      }

      mission.title = String(data.title || mission.title).trim();
      mission.workspaceId = data.workspaceId || mission.workspaceId;
      mission.status = data.status || mission.status;
      mission.priority = data.priority || mission.priority;
      mission.dueDate = data.dueDate == null ? mission.dueDate : data.dueDate;
      mission.description = data.description == null ? mission.description : String(data.description).trim();
      mission.progress = data.progress == null ? mission.progress : Number(data.progress);

      if (Array.isArray(data.assignedAgentIds)) {
        mission.assignedAgentIds = data.assignedAgentIds;
      } else if (data.agentId) {
        mission.assignedAgentIds = [data.agentId];
      }

      if (!mission.timeline) {
        mission.timeline = [];
      }

      if (!mission.history) {
        mission.history = [];
      }

      mission.history.push({
        action: "updated",
        at: new Date().toISOString(),
        note: "Mission details updated."
      });

      updated = utils().clone(mission);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "mission_update",
        workspaceId: mission.workspaceId,
        missionId: mission.id,
        agentId: (mission.assignedAgentIds || [])[0] || "",
        message: "\"" + mission.title + "\" was updated.",
        createdAt: new Date().toISOString()
      });
    });

    return updated;
  }

  function deleteMission(id) {
    updateState(function (state) {
      var mission = utils().byId(state.missions, id);
      state.missions = state.missions.filter(function (item) { return item.id !== id; });

      if (mission) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "mission_delete",
          workspaceId: mission.workspaceId,
          missionId: id,
          agentId: (mission.assignedAgentIds || [])[0] || "",
          message: "\"" + mission.title + "\" was deleted.",
          createdAt: new Date().toISOString()
        });
      }
    });
  }

  function advanceMission(id, amount) {
    var updated = null;
    var step = amount == null ? 12 : Number(amount);

    updateState(function (state) {
      var mission = utils().byId(state.missions, id);

      if (!mission) {
        return;
      }

      mission.status = mission.status === "blocked" ? "in_progress" : (mission.status === "planned" ? "in_progress" : mission.status);
      mission.progress = Math.min(100, Number(mission.progress || 0) + step);

      if (mission.progress >= 100) {
        mission.progress = 100;
        mission.status = "complete";
      }

      mission.timeline = mission.timeline || [];
      mission.history = mission.history || [];
      mission.timeline.push({ label: "Progress " + mission.progress + "%", at: new Date().toISOString() });
      mission.history.push({ action: "progress", at: new Date().toISOString(), note: "Progress advanced to " + mission.progress + "%." });

      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "mission_update",
        workspaceId: mission.workspaceId,
        missionId: mission.id,
        agentId: (mission.assignedAgentIds || [])[0] || "",
        message: "\"" + mission.title + "\" advanced to " + mission.progress + "%.",
        createdAt: new Date().toISOString()
      });

      updated = utils().clone(mission);
    });

    return updated;
  }

  function getActivities() {
    return getState().activities.slice();
  }

  function getNotificationReadMap() {
    return utils().readJson(NOTIF_READ_KEY, {});
  }

  function isNotificationRead(id) {
    return !!getNotificationReadMap()[id];
  }

  function markNotificationRead(id) {
    var map = getNotificationReadMap();
    map[id] = true;
    utils().writeJson(NOTIF_READ_KEY, map);
    return map;
  }

  function markAllNotificationsRead() {
    var map = getNotificationReadMap();
    getActivities().forEach(function (activity) {
      map[activity.id] = true;
    });
    utils().writeJson(NOTIF_READ_KEY, map);
    return map;
  }

  function getUnreadNotificationCount() {
    var map = getNotificationReadMap();
    return getActivities().filter(function (activity) {
      return !map[activity.id];
    }).length;
  }

  function getAnalyticsSummary() {
    var state = getState();
    var completed = state.missions.filter(function (mission) { return mission.status === "complete"; });
    var active = state.missions.filter(function (mission) { return mission.status !== "complete"; });
    var hoursSaved = (state.analytics && state.analytics.hoursSaved) || (completed.length * 42 + active.length * 18);

    return {
      workspaces: state.workspaces.length,
      agents: state.agents.length,
      completedMissions: completed.length,
      activeMissions: active.length,
      hoursSaved: hoursSaved,
      completionRate: state.missions.length ? Math.round((completed.length / state.missions.length) * 100) : 0,
      avgWorkload: state.agents.length ? Math.round(state.agents.reduce(function (sum, agent) {
        return sum + Number(agent.workload || 0);
      }, 0) / state.agents.length) : 0,
      avgSuccess: state.agents.length ? Math.round(state.agents.reduce(function (sum, agent) {
        return sum + Number(agent.successRate || 0);
      }, 0) / state.agents.length) : 0,
      velocity: (state.analytics && state.analytics.velocity) || { week: [], month: [], quarter: [] },
      activities: state.activities.slice(0, 12)
    };
  }

  function getTheme() {
    var prefs = utils().readJson(PREF_KEY, {});
    var state = getState();
    return prefs.theme || state.preferences.theme || "dark";
  }

  function setTheme(theme) {
    var next = theme === "light" ? "light" : "dark";
    var prefs = utils().readJson(PREF_KEY, {});
    prefs.theme = next;
    utils().writeJson(PREF_KEY, prefs);

    updateState(function (state) {
      state.preferences.theme = next;
    });

    utils().applyTheme(next);
    return next;
  }

  function updateProfile(data) {
    updateState(function (state) {
      state.profile = Object.assign({}, state.profile, {
        name: String(data.name || state.profile.name || "").trim(),
        email: String(data.email || state.profile.email || "").trim(),
        title: String(data.title || state.profile.title || "").trim(),
        timezone: String(data.timezone || state.profile.timezone || "").trim()
      });

      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "settings_update",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "Profile settings were updated.",
        createdAt: new Date().toISOString()
      });
    });

    var session = getSession();

    if (session) {
      session.name = data.name || session.name;
      session.email = data.email || session.email;
      setSession(session);
    }
  }

  function updateOrganization(data) {
    updateState(function (state) {
      state.organization = Object.assign({}, state.organization, {
        name: String(data.name || state.organization.name || "").trim(),
        plan: String(data.plan || state.organization.plan || "").trim(),
        industry: String(data.industry || state.organization.industry || "").trim(),
        website: String(data.website || state.organization.website || "").trim(),
        size: String(data.size || state.organization.size || "").trim()
      });

      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "settings_update",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "Organization settings were updated.",
        createdAt: new Date().toISOString()
      });
    });
  }

  function updateNotifications(data) {
    updateState(function (state) {
      state.preferences.notifications = Object.assign({}, state.preferences.notifications, data);

      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "settings_update",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "Notification preferences were updated.",
        createdAt: new Date().toISOString()
      });
    });
  }

  function exportData() {
    return JSON.stringify(getState(), null, 2);
  }

  function importData(raw) {
    try {
      var parsed = typeof raw === "string" ? JSON.parse(raw) : raw;

      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.workspaces)) {
        return { ok: false, error: "Invalid AgentHQ export file." };
      }

      saveState(parsed);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: "Could not parse import data." };
    }
  }

  function resetDemo() {
    var current = getState();
    var empty = seed().getEmptyState();
    empty.profile = current.profile;
    empty.organization = current.organization;
    empty.preferences = current.preferences;
    saveState(empty);
    utils().writeJson(NOTIF_READ_KEY, {});
    return getState();
  }

  function workspaceStats(workspaceId) {
    var state = getState();
    var agents = state.agents.filter(function (agent) { return agent.workspaceId === workspaceId; });
    var missions = state.missions.filter(function (mission) { return mission.workspaceId === workspaceId; });
    var completed = missions.filter(function (mission) { return mission.status === "complete"; });

    return {
      agents: agents.length,
      missions: missions.length,
      completed: completed.length,
      active: missions.length - completed.length,
      members: (utils().byId(state.workspaces, workspaceId) || {}).members || []
    };
  }

  function missionsForAgent(agentId) {
    return getState().missions.filter(function (mission) {
      return (mission.assignedAgentIds || []).indexOf(agentId) !== -1;
    });
  }

  function getDocuments() {
    return getState().documents.slice();
  }

  function getDocument(id) {
    return utils().byId(getState().documents, id) || null;
  }

  function createDocument(data) {
    var doc = null;

    updateState(function (state) {
      doc = {
        id: utils().generateId("doc"),
        title: String(data.title || "").trim(),
        category: String(data.category || "general").trim() || "general",
        content: String(data.content || "").trim(),
        tags: String(data.tags || "").split(",").map(function (item) { return item.trim(); }).filter(Boolean),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      state.documents.unshift(doc);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "knowledge_create",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "\"" + doc.title + "\" was added to the Knowledge Base.",
        createdAt: new Date().toISOString()
      });
    });

    return doc;
  }

  function updateDocument(id, data) {
    var updated = null;

    updateState(function (state) {
      var doc = utils().byId(state.documents, id);

      if (!doc) {
        return;
      }

      doc.title = String(data.title || doc.title).trim();
      doc.category = String(data.category || doc.category).trim() || "general";
      doc.content = String(data.content || "").trim();
      doc.tags = String(data.tags || "").split(",").map(function (item) { return item.trim(); }).filter(Boolean);
      doc.updatedAt = new Date().toISOString();

      updated = utils().clone(doc);
      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "knowledge_update",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "\"" + doc.title + "\" was updated in the Knowledge Base.",
        createdAt: new Date().toISOString()
      });
    });

    return updated;
  }

  function deleteDocument(id) {
    updateState(function (state) {
      var doc = utils().byId(state.documents, id);
      state.documents = state.documents.filter(function (item) { return item.id !== id; });

      if (doc) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "knowledge_delete",
          workspaceId: "",
          missionId: "",
          agentId: "",
          message: "\"" + doc.title + "\" was removed from the Knowledge Base.",
          createdAt: new Date().toISOString()
        });
      }
    });
  }

  function getInstalledApps() {
    return getState().installedApps.slice();
  }

  function isAppInstalled(appId) {
    return getState().installedApps.some(function (item) { return item.appId === appId; });
  }

  function installApp(app) {
    updateState(function (state) {
      if (state.installedApps.some(function (item) { return item.appId === app.id; })) {
        return;
      }

      state.installedApps.unshift({
        appId: app.id,
        name: app.name,
        type: app.type,
        installedAt: new Date().toISOString()
      });

      state.activities.unshift({
        id: utils().generateId("activity"),
        type: "marketplace_install",
        workspaceId: "",
        missionId: "",
        agentId: "",
        message: "\"" + app.name + "\" was installed from the Marketplace.",
        createdAt: new Date().toISOString()
      });
    });

    return getInstalledApps();
  }

  function uninstallApp(appId) {
    updateState(function (state) {
      var installed = state.installedApps.filter(function (item) { return item.appId === appId; })[0];
      state.installedApps = state.installedApps.filter(function (item) { return item.appId !== appId; });

      if (installed) {
        state.activities.unshift({
          id: utils().generateId("activity"),
          type: "marketplace_uninstall",
          workspaceId: "",
          missionId: "",
          agentId: "",
          message: "\"" + installed.name + "\" was removed from your workspace.",
          createdAt: new Date().toISOString()
        });
      }
    });

    return getInstalledApps();
  }

  // Ensure seed + demo users exist on first script load.
  seed().ensureSeeded();
  ensureUsers();

  global.AgentHQStorage = {
    STATE_KEY: STATE_KEY,
    getState: getState,
    saveState: saveState,
    getSession: getSession,
    isAuthenticated: isAuthenticated,
    requireAuth: requireAuth,
    signup: signup,
    completeOnboarding: completeOnboarding,
    login: login,
    logout: logout,
    getWorkspaces: getWorkspaces,
    getWorkspace: getWorkspace,
    createWorkspace: createWorkspace,
    updateWorkspace: updateWorkspace,
    deleteWorkspace: deleteWorkspace,
    getWorkspaceNotes: getWorkspaceNotes,
    createWorkspaceNote: createWorkspaceNote,
    deleteWorkspaceNote: deleteWorkspaceNote,
    workspaceStats: workspaceStats,
    getAgents: getAgents,
    getAgent: getAgent,
    createAgent: createAgent,
    updateAgent: updateAgent,
    deleteAgent: deleteAgent,
    missionsForAgent: missionsForAgent,
    getMissions: getMissions,
    getMission: getMission,
    createMission: createMission,
    updateMission: updateMission,
    deleteMission: deleteMission,
    advanceMission: advanceMission,
    getActivities: getActivities,
    isNotificationRead: isNotificationRead,
    markNotificationRead: markNotificationRead,
    markAllNotificationsRead: markAllNotificationsRead,
    getUnreadNotificationCount: getUnreadNotificationCount,
    getAnalyticsSummary: getAnalyticsSummary,
    getTheme: getTheme,
    setTheme: setTheme,
    updateProfile: updateProfile,
    updateOrganization: updateOrganization,
    updateNotifications: updateNotifications,
    exportData: exportData,
    importData: importData,
    resetDemo: resetDemo,
    getDocuments: getDocuments,
    getDocument: getDocument,
    createDocument: createDocument,
    updateDocument: updateDocument,
    deleteDocument: deleteDocument,
    getInstalledApps: getInstalledApps,
    isAppInstalled: isAppInstalled,
    installApp: installApp,
    uninstallApp: uninstallApp
  };
}(window));
