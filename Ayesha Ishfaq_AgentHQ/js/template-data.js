(function (global) {
  "use strict";

  var TEMPLATES = [
    {
      id: "marketing_agency",
      name: "Marketing Agency",
      icon: "M",
      color: "purple",
      description: "Campaign strategy, content production, and client reporting agents for agency teams.",
      workspace: { name: "Marketing Agency", description: "Client campaigns, creative ops, and performance reporting.", color: "purple", logo: "M" },
      agents: [
        { name: "Aria", role: "Campaign Strategist", department: "Strategy", skills: ["Positioning", "Media Planning", "Briefs"], avatarTone: "purple" },
        { name: "Blaze", role: "Content Producer", department: "Creative", skills: ["Copywriting", "Social", "Creative QA"], avatarTone: "cyan" },
        { name: "Metric", role: "Performance Analyst", department: "Analytics", skills: ["Reporting", "Attribution", "Dashboards"], avatarTone: "blue" }
      ]
    },
    {
      id: "software_house",
      name: "Software House",
      icon: "S",
      color: "cyan",
      description: "Product, engineering, and QA agents for shipping software faster.",
      workspace: { name: "Software House", description: "Product delivery, engineering coordination, and release quality.", color: "cyan", logo: "S" },
      agents: [
        { name: "Sprint", role: "Product Owner", department: "Product", skills: ["Roadmaps", "Backlog", "Prioritization"], avatarTone: "cyan" },
        { name: "Patch", role: "Engineering Lead", department: "Engineering", skills: ["Architecture", "Code Review", "Delivery"], avatarTone: "blue" },
        { name: "Verify", role: "QA Agent", department: "Quality", skills: ["Testing", "Regression", "Release Notes"], avatarTone: "green" }
      ]
    },
    {
      id: "hospital",
      name: "Hospital",
      icon: "H",
      color: "green",
      description: "Patient intake, scheduling, and clinical documentation support agents.",
      workspace: { name: "Hospital Ops", description: "Patient flow, scheduling, and care coordination.", color: "green", logo: "H" },
      agents: [
        { name: "Care", role: "Intake Coordinator", department: "Operations", skills: ["Triage", "Scheduling", "Records"], avatarTone: "green" },
        { name: "Pulse", role: "Clinical Scribe", department: "Clinical", skills: ["Documentation", "Summaries", "Handoffs"], avatarTone: "blue" }
      ]
    },
    {
      id: "restaurant",
      name: "Restaurant",
      icon: "R",
      color: "yellow",
      description: "Inventory, reservations, and guest experience agents for hospitality.",
      workspace: { name: "Restaurant Group", description: "Reservations, inventory, and guest experience operations.", color: "yellow", logo: "R" },
      agents: [
        { name: "Host", role: "Reservations Agent", department: "Front of House", skills: ["Bookings", "Waitlist", "Guest Notes"], avatarTone: "yellow" },
        { name: "Pantry", role: "Inventory Agent", department: "Operations", skills: ["Stock", "Ordering", "Waste Tracking"], avatarTone: "green" }
      ]
    },
    {
      id: "fashion_brand",
      name: "Fashion Brand",
      icon: "F",
      color: "purple",
      description: "Trend research, lookbook planning, and retail campaign agents.",
      workspace: { name: "Fashion Brand", description: "Seasonal collections, campaigns, and retail coordination.", color: "purple", logo: "F" },
      agents: [
        { name: "Vogue", role: "Trend Researcher", department: "Creative", skills: ["Trends", "Moodboards", "Competitors"], avatarTone: "purple" },
        { name: "Runway", role: "Campaign Planner", department: "Marketing", skills: ["Launches", "Influencers", "Retail"], avatarTone: "cyan" }
      ]
    },
    {
      id: "perfume_brand",
      name: "Perfume Brand",
      icon: "P",
      color: "blue",
      description: "Fragrance storytelling, launch planning, and boutique experience agents.",
      workspace: { name: "Perfume Maison", description: "Fragrance launches, storytelling, and boutique operations.", color: "blue", logo: "P" },
      agents: [
        { name: "Notes", role: "Brand Storyteller", department: "Brand", skills: ["Story", "Copy", "Experience"], avatarTone: "blue" },
        { name: "Scent", role: "Launch Coordinator", department: "Marketing", skills: ["Launches", "Sampling", "Retail"], avatarTone: "purple" }
      ]
    },
    {
      id: "university",
      name: "University",
      icon: "U",
      color: "cyan",
      description: "Admissions, student success, and academic operations agents.",
      workspace: { name: "University Ops", description: "Admissions, student success, and academic coordination.", color: "cyan", logo: "U" },
      agents: [
        { name: "Dean", role: "Admissions Analyst", department: "Admissions", skills: ["Applications", "Outreach", "Counseling"], avatarTone: "cyan" },
        { name: "Campus", role: "Student Success Agent", department: "Student Life", skills: ["Advising", "Events", "Support"], avatarTone: "green" }
      ]
    },
    {
      id: "startup",
      name: "SaaS Startup",
      icon: "U",
      color: "green",
      description: "Founder ops, growth experiments, and investor update agents for early-stage SaaS teams.",
      workspace: { name: "SaaS Startup HQ", description: "Founder operations, growth experiments, and investor updates.", color: "green", logo: "ST" },
      agents: [
        { name: "Founder", role: "Ops Coordinator", department: "Operations", skills: ["Planning", "Investor Updates", "Hiring"], avatarTone: "green" },
        { name: "Growth", role: "Growth Agent", department: "Growth", skills: ["Experiments", "Funnels", "Analytics"], avatarTone: "cyan" }
      ]
    },
    {
      id: "ecommerce",
      name: "E-commerce Store",
      icon: "E",
      color: "blue",
      description: "Catalog, merchandising, and fulfillment coordination agents.",
      workspace: { name: "E-commerce Store Ops", description: "Catalog management, merchandising, and fulfillment coordination.", color: "blue", logo: "E" },
      agents: [
        { name: "Shelf", role: "Merchandising Agent", department: "Merchandising", skills: ["Catalog", "Pricing", "Bundles"], avatarTone: "blue" },
        { name: "Ship", role: "Fulfillment Coordinator", department: "Operations", skills: ["Orders", "Inventory", "Returns"], avatarTone: "yellow" }
      ]
    }
  ];

  // Deploys demo data ONLY when explicitly invoked by the person choosing a
  // template — never automatically. Returns the created workspace, or null
  // if the template id or storage layer isn't available.
  function deploy(templateId) {
    var storage = global.AgentHQStorage;
    var template = TEMPLATES.find(function (item) { return item.id === templateId; });

    if (!template || !storage) {
      return null;
    }

    var workspace = storage.createWorkspace(Object.assign({}, template.workspace, {
      members: [storage.getState().profile.name || "Operator"]
    }));

    template.agents.forEach(function (agent, index) {
      storage.createAgent(Object.assign({}, agent, {
        workspaceId: workspace.id,
        status: index === 0 ? "working" : "active",
        availability: "full_time",
        experience: "mid",
        description: agent.role + " supporting the " + template.name + " workspace.",
        workload: 40 + (index * 11),
        successRate: 86 + index
      }));
    });

    var workspaceAgents = storage.getAgents().filter(function (a) { return a.workspaceId === workspace.id; });
    var primaryAgent = workspaceAgents[0];
    var secondaryAgent = workspaceAgents[1] || primaryAgent;

    storage.createMission({
      title: "Launch " + template.name + " operating model",
      workspaceId: workspace.id,
      agentId: primaryAgent.id,
      priority: "high",
      status: "in_progress",
      progress: 18,
      dueDate: "2026-09-15",
      description: "Stand up the " + template.name + " workspace with initial agents and first mission."
    });

    storage.createMission({
      title: "Establish " + template.name + " reporting cadence",
      workspaceId: workspace.id,
      agentId: secondaryAgent.id,
      priority: "medium",
      status: "planned",
      progress: 5,
      dueDate: "2026-09-29",
      description: "Set up recurring status reporting and handoffs for the " + template.name + " workspace."
    });

    return workspace;
  }

  global.AgentHQTemplates = {
    list: TEMPLATES,
    deploy: deploy
  };
}(window));
