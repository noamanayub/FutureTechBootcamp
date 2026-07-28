(function () {
  "use strict";

  var storage = window.AgentHQStorage;
  var utils = window.AgentHQUtils;
  var currentFilter = "all";
  var currentSearch = "";
  var editingId = null;

  var CATEGORIES = ["general", "playbook", "sop", "onboarding", "mission_notes"];

  function categoryLabel(value) {
    var map = {
      general: "General",
      playbook: "Playbook",
      sop: "SOP",
      onboarding: "Onboarding",
      mission_notes: "Mission notes"
    };
    return map[value] || utils.capitalize(value || "General");
  }

  function renderSummary() {
    var docs = storage.getDocuments();
    var container = document.querySelector("[data-knowledge-summary]");

    if (!container) {
      return;
    }

    var categories = {};
    docs.forEach(function (doc) {
      categories[doc.category] = (categories[doc.category] || 0) + 1;
    });

    container.innerHTML = [
      '<article><span>Documents</span><strong>' + docs.length + '</strong></article>',
      '<article><span>Playbooks</span><strong>' + (categories.playbook || 0) + '</strong></article>',
      '<article><span>SOPs</span><strong>' + (categories.sop || 0) + '</strong></article>',
      '<article><span>Categories used</span><strong>' + Object.keys(categories).length + '</strong></article>'
    ].join("");
  }

  function getVisibleDocuments() {
    var items = storage.getDocuments();

    if (currentFilter !== "all") {
      items = items.filter(function (doc) { return doc.category === currentFilter; });
    }

    return utils.searchItems(items, currentSearch, ["title", "content", "category", "tags"]);
  }

  function renderList() {
    var grid = document.querySelector("[data-knowledge-grid]");
    var count = document.querySelector("[data-result-count]");
    var docs = getVisibleDocuments();

    if (count) {
      count.textContent = docs.length + " document" + (docs.length === 1 ? "" : "s");
    }

    if (!grid) {
      return;
    }

    if (!storage.getDocuments().length) {
      grid.innerHTML = '<div class="empty-state"><h3>No documents yet</h3><p>Create your first Knowledge Base document — a playbook, SOP, or onboarding note.</p></div>';
      return;
    }

    if (!docs.length) {
      grid.innerHTML = '<div class="empty-state"><h3>No documents found</h3><p>Try another filter or search term.</p></div>';
      return;
    }

    grid.innerHTML = docs.map(function (doc) {
      var snippet = doc.content.length > 220 ? doc.content.slice(0, 220) + "…" : doc.content;
      var tags = (doc.tags || []).map(function (tag) {
        return '<span class="badge">' + utils.escapeHtml(tag) + '</span>';
      }).join("");

      return [
        '<article class="template-card">',
        '<div class="template-card-top">',
        '<div class="template-icon purple">' + utils.escapeHtml((doc.title || "?").slice(0, 1).toUpperCase()) + '</div>',
        '<div>',
        '<h3>' + utils.escapeHtml(doc.title) + '</h3>',
        '<p>' + utils.escapeHtml(snippet || "No content yet.") + '</p>',
        '</div>',
        '</div>',
        '<div class="template-meta">',
        '<span>' + utils.escapeHtml(categoryLabel(doc.category)) + '</span>',
        '<span>Updated ' + utils.escapeHtml(utils.formatRelativeTime(doc.updatedAt || doc.createdAt)) + '</span>',
        '</div>',
        tags ? '<div class="template-meta">' + tags + '</div>' : '',
        '<div class="agent-actions">',
        '<button type="button" data-action="edit" data-id="' + utils.escapeHtml(doc.id) + '">Edit</button>',
        '<button type="button" class="danger" data-action="delete" data-id="' + utils.escapeHtml(doc.id) + '">Delete</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function openModal(doc) {
    var modal = document.querySelector("[data-modal]");
    var form = document.querySelector("[data-doc-form]");
    var title = document.getElementById("knowledgeModalTitle");

    editingId = doc ? doc.id : null;
    title.textContent = doc ? "Edit document" : "New document";
    form.title.value = doc ? doc.title : "";
    form.category.value = doc ? doc.category : "general";
    form.tags.value = doc ? (doc.tags || []).join(", ") : "";
    form.content.value = doc ? doc.content : "";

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
    renderList();
  }

  function bootKnowledgePage() {
    if (!storage.requireAuth()) {
      return;
    }

    if (!document.querySelector("[data-knowledge-grid]")) {
      return;
    }

    storage.setTheme(storage.getTheme());
    utils.setupSidebar();
    utils.setupThemeToggle(storage.getTheme, storage.setTheme);

    document.querySelector("[data-create-doc]").addEventListener("click", function () {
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
        renderList();
      });
    });

    var searchInput = document.querySelector("[data-search]");
    if (searchInput) {
      searchInput.addEventListener("input", function (event) {
        currentSearch = event.target.value.trim();
        renderList();
      });
    }

    document.querySelector("[data-knowledge-grid]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");

      if (!button) {
        return;
      }

      var id = button.getAttribute("data-id");
      var action = button.getAttribute("data-action");

      if (action === "edit") {
        openModal(storage.getDocument(id));
      }

      if (action === "delete") {
        if (window.confirm("Delete this document from the Knowledge Base?")) {
          storage.deleteDocument(id);
          renderAll();
          utils.showToast("Document deleted.");
        }
      }
    });

    document.querySelector("[data-doc-form]").addEventListener("submit", function (event) {
      event.preventDefault();

      var form = event.target;
      var payload = {
        title: form.title.value,
        category: form.category.value,
        tags: form.tags.value,
        content: form.content.value
      };

      if (!utils.isNonEmpty(payload.title, 2)) {
        utils.showToast("Give the document a title.");
        return;
      }

      if (editingId) {
        storage.updateDocument(editingId, payload);
        utils.showToast("Document updated.");
      } else {
        storage.createDocument(payload);
        utils.showToast("Document created.");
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
  window.AgentHQPages.knowledge = bootKnowledgePage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootKnowledgePage);
  }
}());
