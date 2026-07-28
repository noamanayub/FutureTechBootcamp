(function (global) {
  "use strict";

  var DRAFT_KEYS = {
    login: "agenthq_ai_login_draft",
    signup: "agenthq_ai_signup_draft"
  };

  function getUtils() {
    return global.AgentHQUtils || {};
  }

  function getStorage() {
    return global.AgentHQStorage || {};
  }

  function readDraft(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function saveDraft(key, payload) {
    localStorage.setItem(key, JSON.stringify(payload));
  }

  function clearDraft(key) {
    localStorage.removeItem(key);
  }

  function normalizeText(value) {
    return String(value == null ? "" : value).trim();
  }

  function setMessage(messageEl, text, isSuccess) {
    if (!messageEl) {
      return;
    }

    messageEl.textContent = text || "";
    messageEl.classList.toggle("success", !!isSuccess);
    messageEl.classList.toggle("error", !isSuccess && !!text);
  }

  function clearFieldErrors(form) {
    if (!form) {
      return;
    }

    form.querySelectorAll("input").forEach(function (input) {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    });
  }

  function markFieldError(form, name) {
    var field = form && form.querySelector('input[name="' + name + '"]');

    if (!field) {
      return;
    }

    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
  }

  function bindDraftInputs(form, draftKey) {
    if (!form) {
      return;
    }

    var draft = readDraft(draftKey) || {};
    var inputs = Array.prototype.slice.call(form.querySelectorAll("input"));

    inputs.forEach(function (input) {
      if (!input.name) {
        return;
      }

      if (input.type === "checkbox") {
        input.checked = !!draft[input.name];
        return;
      }

      if (draft[input.name] != null) {
        input.value = draft[input.name];
      }
    });

    function persistDraft() {
      var payload = {};

      inputs.forEach(function (input) {
        if (!input.name) {
          return;
        }

        if (input.type === "checkbox") {
          payload[input.name] = input.checked;
          return;
        }

        payload[input.name] = normalizeText(input.value);
      });

      saveDraft(draftKey, payload);
    }

    inputs.forEach(function (input) {
      input.addEventListener("input", persistDraft);
      input.addEventListener("change", persistDraft);
    });
  }

  function collectPayload(form, names) {
    var payload = {};

    names.forEach(function (name) {
      var input = form && form.querySelector('input[name="' + name + '"]');

      if (!input) {
        return;
      }

      if (input.type === "checkbox") {
        payload[name] = input.checked;
      } else {
        payload[name] = normalizeText(input.value);
      }
    });

    return payload;
  }

  function setSubmitting(button, isSubmitting, loadingText) {
    if (!button) {
      return;
    }

    button.disabled = isSubmitting;

    if (isSubmitting) {
      button.dataset.originalText = button.textContent;
      button.textContent = loadingText || "Loading...";
    } else if (button.dataset.originalText) {
      button.textContent = button.dataset.originalText;
    }
  }

  function validateLoginPayload(payload, utils) {
    if (!utils.isValidEmail(payload.email)) {
      return "Enter a valid work email.";
    }

    if (!normalizeText(payload.password)) {
      return "Enter your password.";
    }

    return "";
  }

  function validateSignupPayload(payload, utils) {
    if (!utils.isNonEmpty(payload.name, 2)) {
      return "Enter your full name.";
    }

    if (!utils.isValidEmail(payload.email)) {
      return "Enter a valid work email.";
    }

    if (String(payload.password || "").length < 6) {
      return "Password must be at least 6 characters.";
    }

    return "";
  }

  function initAuthForm(options) {
    var storage = getStorage();
    var utils = getUtils();
    var form = document.querySelector(options.formSelector);
    var message = document.querySelector(options.messageSelector);
    var submitButton = document.querySelector(options.buttonSelector);

    if (!form || !message || !storage || typeof storage[options.storageAction] !== "function") {
      return;
    }

    utils.applyTheme = utils.applyTheme || function () {};
    utils.applyTheme(storage.getTheme ? storage.getTheme() : "dark");

    if (storage.isAuthenticated && storage.isAuthenticated()) {
      window.location.href = options.redirectTo;
      return;
    }

    bindDraftInputs(form, options.draftKey);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearFieldErrors(form);
      setMessage(message, "", false);

      var payload = collectPayload(form, options.fields || []);
      var validationError = options.validator(payload, utils);

      if (validationError) {
        if (options.errorFields) {
          options.errorFields.forEach(function (name) {
            markFieldError(form, name);
          });
        }

        setMessage(message, validationError, false);
        return;
      }

      setSubmitting(submitButton, true, options.loadingText || "Working...");

      var result = storage[options.storageAction](options.buildPayload ? options.buildPayload(payload) : payload);

      if (!result.ok) {
        setSubmitting(submitButton, false);
        setMessage(message, result.error, false);
        return;
      }

      setMessage(message, options.successMessage, true);
      clearDraft(options.draftKey);
      window.setTimeout(function () {
        window.location.href = options.redirectTo;
      }, 450);
    });

    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("input", function () {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
      });
    });
  }

  function initLoginPage() {
    initAuthForm({
      formSelector: "[data-login-form]",
      messageSelector: "[data-auth-message]",
      buttonSelector: "[data-auth-submit]",
      draftKey: DRAFT_KEYS.login,
      storageAction: "login",
      redirectTo: "dashboard.html",
      loadingText: "Signing in...",
      successMessage: "Signed in. Redirecting to dashboard...",
      validator: validateLoginPayload,
      errorFields: ["email", "password"],
      buildPayload: function (payload) {
        return {
          email: payload.email,
          password: payload.password,
          remember: payload.remember === true || payload.remember === "on"
        };
      },
      fields: ["email", "password", "remember"]
    });
  }

  function initSignupPage() {
    initAuthForm({
      formSelector: "[data-signup-form]",
      messageSelector: "[data-auth-message]",
      buttonSelector: "[data-auth-submit]",
      draftKey: DRAFT_KEYS.signup,
      storageAction: "signup",
      redirectTo: "onboarding.html",
      loadingText: "Creating account...",
      successMessage: "Account created. Let's set up your organization...",
      validator: validateSignupPayload,
      errorFields: ["name", "email", "password"],
      buildPayload: function (payload) {
        return {
          name: payload.name,
          organization: payload.organization,
          email: payload.email,
          password: payload.password,
          remember: payload.remember === true || payload.remember === "on"
        };
      },
      fields: ["name", "organization", "email", "password", "remember"]
    });
  }

  global.AgentHQAuth = {
    initLoginPage: initLoginPage,
    initSignupPage: initSignupPage
  };
}(window));
