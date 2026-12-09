// Naseptavac adresy + vysledek overeni po odeslani formulare.
// Formular s atributem data-address-check: pole "adresa" dostane naseptavac (/api/adresa),
// vybrana adresa ulozi ID do skryteho pole address_id. Po odeslani /api/leads vrati
// vysledek overeni a main.js zavola window.addressCheck.show(form, coverage).
(function () {
  "use strict";

  const MIN_CHARS = 3;
  const DEBOUNCE_MS = 250;

  function track(name, params) {
    if (typeof window.ioTrack === "function") return window.ioTrack(name, params);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
  }

  function ensureHidden(form, name, value) {
    let input = form.querySelector(`input[type="hidden"][name="${name}"]`);
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }
    if (value !== undefined) input.value = value;
    return input;
  }

  function attach(form) {
    const input = form.querySelector('input[name="adresa"]');
    if (!input || input.dataset.acReady) return;
    input.dataset.acReady = "1";
    ensureHidden(form, "check_address", "1");
    const idField = ensureHidden(form, "address_id", "");

    const host = input.parentElement;
    host.classList.add("ac-host");
    const list = document.createElement("ul");
    const listId = `${input.id || "adresa"}-naseptavac`;
    list.id = listId;
    list.className = "ac-list";
    list.setAttribute("role", "listbox");
    list.hidden = true;
    host.appendChild(list);

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", listId);
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");

    let items = [];
    let active = -1;
    let timer = 0;
    let seq = 0;
    let skipNext = false;

    function close() {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    }

    function render() {
      list.textContent = "";
      items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.id = `${listId}-${idx}`;
        li.className = "ac-item" + (idx === active ? " is-active" : "");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", idx === active ? "true" : "false");
        const b = document.createElement("b");
        b.textContent = item.line1;
        const s = document.createElement("span");
        s.textContent = item.line2;
        li.append(b, s);
        li.addEventListener("mousedown", (e) => {
          e.preventDefault();
          pick(idx);
        });
        list.appendChild(li);
      });
      list.hidden = items.length === 0;
      input.setAttribute("aria-expanded", items.length ? "true" : "false");
      if (active >= 0) input.setAttribute("aria-activedescendant", `${listId}-${active}`);
    }

    function pick(idx) {
      const item = items[idx];
      if (!item) return;
      skipNext = true;
      input.value = item.label;
      idField.value = String(item.id);
      items = [];
      close();
      track("address_pick", { source_page: window.location.pathname });
    }

    async function search(q) {
      const mySeq = ++seq;
      try {
        const res = await fetch(`/api/adresa?q=${encodeURIComponent(q)}`, { headers: { Accept: "application/json" } });
        if (!res.ok) return;
        const data = await res.json();
        if (mySeq !== seq || document.activeElement !== input) return;
        items = Array.isArray(data.items) ? data.items.slice(0, 6) : [];
        active = -1;
        render();
      } catch {
        // naseptavac je jen pomucka, formular funguje i bez nej
      }
    }

    input.addEventListener("input", () => {
      idField.value = "";
      window.clearTimeout(timer);
      if (skipNext) {
        skipNext = false;
        return;
      }
      const q = input.value.trim();
      if (q.length < MIN_CHARS) {
        seq += 1;
        items = [];
        close();
        return;
      }
      timer = window.setTimeout(() => search(q), DEBOUNCE_MS);
    });

    input.addEventListener("keydown", (e) => {
      if (list.hidden || !items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = (active + 1) % items.length;
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = active <= 0 ? items.length - 1 : active - 1;
        render();
      } else if (e.key === "Enter" && active >= 0) {
        e.preventDefault();
        pick(active);
      } else if (e.key === "Escape") {
        close();
      }
    });

    input.addEventListener("blur", () => window.setTimeout(close, 120));
  }

  function show(form, coverage) {
    const template = document.getElementById("coverage-result");
    if (!template || !coverage) return false;
    const panel = template.content.firstElementChild.cloneNode(true);
    const optical = coverage.status === "optical" && Array.isArray(coverage.offers) && coverage.offers.length > 0;

    panel.querySelector("[data-cov-optical]").hidden = !optical;
    panel.querySelector("[data-cov-unknown]").hidden = optical;
    if (optical) {
      const gbps = coverage.maxMbps >= 5000 ? "5 Gb/s" : "2 Gb/s";
      panel.querySelectorAll("[data-cov-speed]").forEach((el) => { el.textContent = gbps; });
      panel.querySelectorAll("[data-offer]").forEach((el) => {
        el.hidden = !coverage.offers.includes(el.getAttribute("data-offer"));
      });
    }

    const address = form.querySelector('input[name="adresa"]');
    panel.querySelectorAll("[data-cov-address]").forEach((el) => { el.textContent = address ? address.value : ""; });

    form.hidden = true;
    form.insertAdjacentElement("afterend", panel);
    panel.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    track("coverage_result", { status: coverage.status, source_page: window.location.pathname });
    return true;
  }

  document.querySelectorAll("form[data-address-check]").forEach(attach);
  window.addressCheck = { show };
})();
