/* ==========================================================
   CONTACT FORM
   - Client-side validation with translated messages
   - Honeypot anti-spam field (_gotcha, used by Formspree too)
   - Sends to Formspree with fetch, no page reload
   ========================================================== */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("cf-status");
  const submitBtn = document.getElementById("cf-submit");
  const messageCache = {};

  // The page language is set by main.js, e.g. "en", "ru", "kk", "de"
  async function loadMessages() {
    const lang = document.documentElement.lang || "en";
    if (messageCache[lang]) return messageCache[lang];
    try {
      const response = await fetch(`locales/${lang}.json`);
      if (!response.ok) throw new Error(response.status);
      messageCache[lang] = await response.json();
    } catch (err) {
      messageCache[lang] = {};
    }
    return messageCache[lang];
  }

  // Each rule: which field, which error element, the test and the message key
  const rules = [
    {
      input: document.getElementById("cf-name"),
      error: document.getElementById("cf-name-err"),
      test: (el) => el.value.trim().length > 0,
      key: "err_name_required",
    },
    {
      input: document.getElementById("cf-email"),
      error: document.getElementById("cf-email-err"),
      test: (el) => el.value.trim() !== "" && el.validity.valid,
      key: "err_email_invalid",
    },
    {
      input: document.getElementById("cf-message"),
      error: document.getElementById("cf-message-err"),
      test: (el) => el.value.trim().length >= 10,
      key: "err_message_required",
    },
    {
      input: document.getElementById("cf-consent"),
      error: document.getElementById("cf-consent-err"),
      test: (el) => el.checked,
      key: "err_consent_required",
    },
  ];

  function setStatus(text, tone) {
    statusEl.textContent = text;
    statusEl.classList.remove("text-[#f2efea]", "text-[#c2344f]", "text-[#b8b2aa]");
    statusEl.classList.add(tone === "error" ? "text-[#c2344f]" : tone === "ok" ? "text-[#f2efea]" : "text-[#b8b2aa]");
  }

  // Check one rule and show or hide its message
  function checkRule(rule, messages) {
    const ok = rule.test(rule.input);
    rule.input.setAttribute("aria-invalid", String(!ok));
    rule.error.textContent = ok ? "" : messages[rule.key] || "";
    rule.error.classList.toggle("hidden", ok);
    return ok;
  }

  // Re-check a field as the user fixes it, so the message disappears
  rules.forEach((rule) => {
    const eventName = rule.input.type === "checkbox" ? "change" : "input";
    rule.input.addEventListener(eventName, async () => {
      if (rule.input.getAttribute("aria-invalid") === "true") {
        checkRule(rule, await loadMessages());
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const messages = await loadMessages();

    // Validate every field
    let firstInvalid = null;
    rules.forEach((rule) => {
      const ok = checkRule(rule, messages);
      if (!ok && !firstInvalid) firstInvalid = rule.input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Honeypot: a bot filled the hidden field, pretend success and stop
    if (form.elements["_gotcha"].value) {
      form.reset();
      setStatus(messages.form_success || "", "ok");
      return;
    }

    // The form is not connected to Formspree yet
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      form.reset();
      rules.forEach((rule) => {
        rule.input.setAttribute("aria-invalid", "false");
        rule.error.classList.add("hidden");
      });
      setStatus(messages.form_success || "", "ok");
    } catch (err) {
      console.error(err);
      setStatus(messages.form_error || "", "error");
    } finally {
      submitBtn.disabled = false;
    }

    submitBtn.disabled = true;
    setStatus(messages.form_sending || "", "info");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.reset();
      rules.forEach((rule) => {
        rule.input.setAttribute("aria-invalid", "false");
        rule.error.classList.add("hidden");
      });
      setStatus(messages.form_success || "", "ok");
    } catch (err) {
      console.error(err);
      setStatus(messages.form_error || "", "error");
    } finally {
      submitBtn.disabled = false;
    }
  });
})();