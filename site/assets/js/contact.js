(() => {
  "use strict";
  const form = document.querySelector(".contact-form");
  if (!form) return;

  const config = window.GG_SITE_CONFIG || {};
  const submitButton = form.querySelector('button[type="submit"]');
  let lastDraft = "";

  /* Response element — created once, inserted after form-bottom */
  const response = document.createElement("div");
  response.className = "form-response";
  response.setAttribute("role", "status");
  form.appendChild(response);

  const showResponse = (message, includeCopy = false) => {
    response.replaceChildren();
    const text = document.createElement("span");
    text.textContent = message;
    response.appendChild(text);
    if (includeCopy) {
      const copyButton = document.createElement("button");
      copyButton.type = "button";
      copyButton.className = "btn btn--ghost";
      copyButton.textContent = "Copy message";
      copyButton.style.marginTop = "12px";
      copyButton.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastDraft);
          copyButton.textContent = "Copied ✓";
        } catch {
          copyButton.textContent = "Select and copy below";
          const draft = document.createElement("textarea");
          draft.value = lastDraft;
          draft.readOnly = true;
          draft.style.cssText = "display:block;width:100%;min-height:120px;margin-top:12px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-sm);background:rgba(10,10,10,.5);color:var(--fg);font-size:13px;line-height:1.6;resize:vertical";
          response.appendChild(draft);
          draft.focus();
          draft.select();
        }
      });
      response.appendChild(copyButton);
    }
    response.classList.add("is-visible");
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const fields = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Project", data.get("project") || "Not specified"],
      ["Message", data.get("message")]
    ];
    lastDraft = `GEEGEE CO — PROJECT ENQUIRY\n\n${fields.map(([label, value]) => `${label}:\n${String(value || "").trim()}`).join("\n\n")}`;

    submitButton.disabled = true;
    submitButton.textContent = "Sending…";

    try {
      if (config.formEndpoint && /^https:\/\//i.test(config.formEndpoint)) {
        const payload = Object.fromEntries(data.entries());
        const result = await fetch(config.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!result.ok) throw new Error("The form service did not accept the message.");
        showResponse("Message sent. We'll get back to you within 24 hours.");
        form.reset();
      } else if (config.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail)) {
        const subject = encodeURIComponent(`Project enquiry — ${data.get("name")}`);
        const body = encodeURIComponent(lastDraft);
        window.location.href = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${subject}&body=${body}`;
        showResponse("Your email app should open with the message prepared. Hit send there to complete.", true);
      } else {
        showResponse("Message ready, but the contact email hasn't been configured yet. Copy the message below and send it your way.", true);
      }
    } catch (error) {
      showResponse(`${error.message || "Couldn't send the message."} Copy your enquiry below so nothing is lost.`, true);
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
    }
  });
})();
