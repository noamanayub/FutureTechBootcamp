(function () {
  "use strict";

  var STORAGE_KEY = "agenthq_ai_landing";

  var defaultState = {
    theme: "dark",
    calculator: {
      workspaces: 4,
      agents: 8,
      missions: 64
    },
    waitlist: [],
    demo: {
      missionIndex: 0
    }
  };

  var demoMissions = [
    {
      title: "Launch Enterprise Pipeline",
      progress: 68,
      workspaces: 6,
      agents: 24,
      tasks: 143
    },
    {
      title: "Reduce Support Resolution Time",
      progress: 81,
      workspaces: 4,
      agents: 18,
      tasks: 97
    },
    {
      title: "Map Q4 Product Expansion",
      progress: 54,
      workspaces: 8,
      agents: 31,
      tasks: 188
    },
    {
      title: "Automate Finance Reporting",
      progress: 73,
      workspaces: 5,
      agents: 22,
      tasks: 116
    }
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    var raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return clone(defaultState);
    }

    try {
      var parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || defaultState.theme,
        calculator: Object.assign({}, defaultState.calculator, parsed.calculator || {}),
        waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
        demo: Object.assign({}, defaultState.demo, parsed.demo || {})
      };
    } catch (error) {
      return clone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  var state = loadState();

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.body.classList.toggle("light-theme", state.theme === "light");
    saveState();
  }

  function setupThemeToggle() {
    var toggle = document.querySelector("[data-theme-toggle]");

    setTheme(state.theme);

    if (!toggle) {
      return;
    }

    toggle.addEventListener("click", function () {
      setTheme(state.theme === "light" ? "dark" : "light");
    });
  }

  function setupHeader() {
    var header = document.querySelector("[data-header]");

    function updateHeader() {
      if (!header) {
        return;
      }

      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function setupMobileMenu() {
    var button = document.querySelector("[data-menu-button]");
    var menu = document.querySelector("[data-mobile-menu]");

    if (!button || !menu) {
      return;
    }

    button.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupRevealAnimations() {
    var elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.16
    });

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  function setupCursorGlow() {
    var glow = document.querySelector(".cursor-glow");

    if (!glow || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    window.addEventListener("pointermove", function (event) {
      glow.style.opacity = "1";
      glow.style.left = event.clientX + "px";
      glow.style.top = event.clientY + "px";
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
      glow.style.opacity = "0";
    });
  }

  function setupWorkflowTabs() {
    var buttons = document.querySelectorAll("[data-tab]");
    var panels = document.querySelectorAll("[data-tab-panel]");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var selected = button.getAttribute("data-tab");

        buttons.forEach(function (item) {
          var isSelected = item === button;
          item.classList.toggle("active", isSelected);
          item.setAttribute("aria-selected", String(isSelected));
        });

        panels.forEach(function (panel) {
          panel.classList.toggle("active", panel.getAttribute("data-tab-panel") === selected);
        });
      });
    });
  }

  function updateCalculator() {
    var workspacesInput = document.querySelector("[data-calc-workspaces]");
    var agentsInput = document.querySelector("[data-calc-agents]");
    var missionsInput = document.querySelector("[data-calc-missions]");

    if (!workspacesInput || !agentsInput || !missionsInput) {
      return;
    }

    var workspaces = Number(workspacesInput.value);
    var agentsPerWorkspace = Number(agentsInput.value);
    var missions = Number(missionsInput.value);
    var totalAgents = workspaces * agentsPerWorkspace;
    var coordinatedHours = missions * 12;

    state.calculator = {
      workspaces: workspaces,
      agents: agentsPerWorkspace,
      missions: missions
    };

    document.querySelector("[data-result-workspaces]").textContent = String(workspaces);
    document.querySelector("[data-result-agents]").textContent = String(totalAgents);
    document.querySelector("[data-result-missions]").textContent = String(missions);
    document.querySelector("[data-result-hours]").textContent = coordinatedHours.toLocaleString();

    saveState();
  }

  function setupCalculator() {
    var workspacesInput = document.querySelector("[data-calc-workspaces]");
    var agentsInput = document.querySelector("[data-calc-agents]");
    var missionsInput = document.querySelector("[data-calc-missions]");

    if (!workspacesInput || !agentsInput || !missionsInput) {
      return;
    }

    workspacesInput.value = state.calculator.workspaces;
    agentsInput.value = state.calculator.agents;
    missionsInput.value = state.calculator.missions;

    [workspacesInput, agentsInput, missionsInput].forEach(function (input) {
      input.addEventListener("input", updateCalculator);
    });

    updateCalculator();
  }

  function renderDemoMission() {
    var mission = demoMissions[state.demo.missionIndex % demoMissions.length];
    var title = document.querySelector("[data-demo-mission]");
    var progressLabel = document.querySelector("[data-demo-progress-label]");
    var progressBar = document.querySelector("[data-demo-progress-bar]");
    var workspaces = document.querySelector("[data-demo-workspaces]");
    var agents = document.querySelector("[data-demo-agents]");
    var tasks = document.querySelector("[data-demo-tasks]");

    if (title) {
      title.textContent = mission.title;
    }

    if (progressLabel) {
      progressLabel.textContent = mission.progress + "%";
    }

    if (progressBar) {
      progressBar.style.width = mission.progress + "%";
    }

    if (workspaces) {
      workspaces.textContent = String(mission.workspaces);
    }

    if (agents) {
      agents.textContent = String(mission.agents);
    }

    if (tasks) {
      tasks.textContent = String(mission.tasks);
    }
  }

  function setupDemoRandomizer() {
    var button = document.querySelector("[data-randomize-demo]");

    renderDemoMission();

    if (!button) {
      return;
    }

    button.addEventListener("click", function () {
      state.demo.missionIndex = (state.demo.missionIndex + 1) % demoMissions.length;
      renderDemoMission();
      saveState();
    });
  }

  function setupAuthHeader() {
    var storage = window.AgentHQStorage;
    var guestGroups = document.querySelectorAll("[data-guest-actions]");
    var authGroups = document.querySelectorAll("[data-auth-actions]");
    var isAuthed = !!(storage && storage.isAuthenticated && storage.isAuthenticated());

    guestGroups.forEach(function (el) {
      el.hidden = isAuthed;
    });

    authGroups.forEach(function (el) {
      el.hidden = !isAuthed;
    });

    if (!isAuthed || !storage) {
      return;
    }

    if (storage.getUnreadNotificationCount) {
      var count = storage.getUnreadNotificationCount();
      document.querySelectorAll("[data-notif-badge]").forEach(function (badge) {
        if (count > 0) {
          badge.textContent = count > 99 ? "99+" : String(count);
          badge.hidden = false;
        } else {
          badge.hidden = true;
        }
      });
    }

    document.querySelectorAll("[data-landing-logout]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        storage.logout();
        window.location.href = "index.html";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupThemeToggle();
    setupHeader();
    setupMobileMenu();
    setupRevealAnimations();
    setupCursorGlow();
    setupWorkflowTabs();
    setupCalculator();
    setupDemoRandomizer();
    setupAuthHeader();
  });
}());
