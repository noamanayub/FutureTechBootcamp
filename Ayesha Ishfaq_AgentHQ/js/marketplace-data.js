(function (global) {
  "use strict";

  var CATALOG = [
    {
      id: "tmpl-growth-sprint",
      type: "template",
      name: "Growth Sprint Pack",
      publisher: "AgentHQ Studio",
      description: "A ready-made workspace layout for running a 2-week growth experiment cycle, with mission stages for research, build, and launch.",
      tags: ["Growth", "Marketing", "Sprint"],
      icon: "G",
      tone: "purple"
    },
    {
      id: "tmpl-support-desk",
      type: "template",
      name: "Support Desk Operating Kit",
      publisher: "AgentHQ Studio",
      description: "Mission templates and status flows for a customer support pod: triage, resolve, escalate, and close.",
      tags: ["Support", "Operations"],
      icon: "S",
      tone: "blue"
    },
    {
      id: "prompt-research-analyst",
      type: "prompt_pack",
      name: "Research Analyst Prompt Pack",
      publisher: "Community",
      description: "A set of structured prompts for competitive research, market sizing, and executive summary generation.",
      tags: ["Research", "Prompts"],
      icon: "R",
      tone: "cyan"
    },
    {
      id: "prompt-copy-variants",
      type: "prompt_pack",
      name: "Copywriting Variant Pack",
      publisher: "Community",
      description: "Prompts for generating headline, ad, and landing page copy variants with tone and audience controls.",
      tags: ["Copywriting", "Prompts"],
      icon: "C",
      tone: "yellow"
    },
    {
      id: "integration-slack",
      type: "integration",
      name: "Slack Notifications",
      publisher: "AgentHQ Integrations",
      description: "Mirror mission and workspace notifications into a Slack channel. Coming soon — join the waitlist by installing.",
      tags: ["Integration", "Notifications"],
      icon: "SL",
      tone: "green"
    },
    {
      id: "integration-calendar",
      type: "integration",
      name: "Calendar Sync",
      publisher: "AgentHQ Integrations",
      description: "Sync mission deadlines to an external calendar. Coming soon — join the waitlist by installing.",
      tags: ["Integration", "Calendar"],
      icon: "CA",
      tone: "purple"
    }
  ];

  function getCatalog() {
    return CATALOG.slice();
  }

  function getCatalogItem(id) {
    for (var i = 0; i < CATALOG.length; i += 1) {
      if (CATALOG[i].id === id) {
        return CATALOG[i];
      }
    }
    return null;
  }

  global.AgentHQMarketplaceData = {
    getCatalog: getCatalog,
    getCatalogItem: getCatalogItem
  };
}(window));
