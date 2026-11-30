const EMAIL_ADDRESS = "pecekmaksymilian@gmail.com";
const TOTAL_PROJECTS = 4;
const SCRAMBLE_GLYPHS = "0123456789/#:-_";

const paletteActions = [
  { label: "Go to Overview", hint: "Section 01", type: "section", target: "#overview", id: "overview" },
  { label: "Go to Selected Work", hint: "Section 02", type: "section", target: "#projects", id: "projects" },
  { label: "Inspect 01: Budget Split", hint: "Java 21 · QA", type: "project", index: 1 },
  { label: "Inspect 02: FLYDES - 3D Parts Platform", hint: "B.Eng. Thesis", type: "project", index: 2 },
  { label: "Inspect 03: Azure Shared Cloud Infrastructure", hint: "OpenTofu · RBAC", type: "project", index: 3 },
  { label: "Inspect 04: Training Tracker", hint: "Offline PWA", type: "project", index: 4 },
  { label: "Go to Experience & Education", hint: "Section 03", type: "section", target: "#experience", id: "experience" },
  { label: "Go to Technical Matrix", hint: "Section 04", type: "section", target: "#stack", id: "stack" },
  { label: "Go to Contact", hint: "Section 05", type: "section", target: "#contact", id: "contact" },
  { label: "Copy Email Address", hint: "Shortcut C", type: "copy" },
  { label: "Open GitHub Profile", hint: "github.com/mpecek2077", type: "url", url: "https://github.com/mpecek2077" },
  { label: "Open LinkedIn Profile", hint: "in/maksymilian-pecek", type: "url", url: "https://www.linkedin.com/in/maksymilian-pecek" },
  { label: "Open FLYDES Live Demo", hint: "Vercel", type: "url", url: "https://praca-inzynierska-gamma.vercel.app/" },
  { label: "Open Training Tracker Live Demo", hint: "GitHub Pages", type: "url", url: "https://mpecek2077.github.io/training-tracker/" }
];

const toastContainer = document.getElementById("toastContainer");
const workspaceEl = document.getElementById("workspace");
const inspectorEl = document.getElementById("projectInspector");
const inspectorBadge = document.getElementById("inspectorBadge");
const inspectorBody = document.getElementById("inspectorBody");
const inspectorBackdrop = document.getElementById("inspectorBackdrop");
const scrollProgressBar = document.getElementById("scrollProgressBar");
const paletteModal = document.getElementById("commandPalette");
const paletteInput = document.getElementById("paletteInput");
const paletteList = document.getElementById("paletteList");
const lightboxModal = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

let activeProjectIndex = null;
let lastFocusedElement = null;
let selectedPaletteIndex = 0;
let filteredActions = [...paletteActions];
let manualNavTarget = null;
let manualNavTimer = null;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function showToast(message) {
  if (!toastContainer) return;
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  toastContainer.appendChild(item);
  setTimeout(() => item.remove(), 2600);
}

function flashKeycap(selector) {
  const keycap = document.querySelector(selector);
  if (!(keycap instanceof HTMLElement)) return;
  keycap.classList.remove("kbd-flash");
  void keycap.offsetWidth;
  keycap.classList.add("kbd-flash");
  setTimeout(() => keycap.classList.remove("kbd-flash"), 240);
}

/* Technical monospace decode effect for inspector headers */
function scrambleText(el, finalText, durationMs = 240) {
  if (!(el instanceof HTMLElement)) return;
  if (prefersReducedMotion()) {
    el.textContent = finalText;
    return;
  }

  const start = performance.now();
  const len = finalText.length;

  function step(now) {
    const progress = Math.min(1, (now - start) / durationMs);
    const resolved = Math.floor(progress * len);
    let out = "";
    for (let i = 0; i < len; i++) {
      const ch = finalText[i];
      if (i < resolved || ch === " " || ch === "·") {
        out += ch;
      } else {
        out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = finalText;
    }
  }

  requestAnimationFrame(step);
}

async function copyEmail(email = EMAIL_ADDRESS) {
  flashKeycap("#copyEmailRail kbd");
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied: ${email}`);
  } catch {
    const tempInput = document.createElement("textarea");
    tempInput.value = email;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    tempInput.remove();
    showToast(`Copied: ${email}`);
  }
}

/* Keep local Kraków time synced without external API dependencies */
function updateClock() {
  const clockEl = document.getElementById("krakowClock");
  if (!clockEl) return;
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Warsaw",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
      hour12: false
    });
    clockEl.textContent = formatter.format(new Date()).replace(",", "");
  } catch {
    clockEl.textContent = "Kraków, PL";
  }
}

function updateScrollProgress() {
  if (!scrollProgressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  scrollProgressBar.style.transform = `scaleY(${ratio.toFixed(4)})`;
}

function setActiveNav(sectionId) {
  document.querySelectorAll(".rail-link").forEach((link) => {
    const isMatch = link.dataset.section === sectionId;
    link.classList.toggle("is-active", isMatch);
    if (isMatch) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function lockManualNav(sectionId) {
  manualNavTarget = sectionId;
  setActiveNav(sectionId);
  clearTimeout(manualNavTimer);
  // Hold highlight during smooth programmatic scroll; user wheel/touch/keys clear it immediately
  manualNavTimer = setTimeout(() => {
    manualNavTarget = null;
  }, 950);
}

function clearManualNav() {
  if (!manualNavTarget) return;
  manualNavTarget = null;
  clearTimeout(manualNavTimer);
}

function syncScrollSpy() {
  updateScrollProgress();
  if (manualNavTarget) return;
  const sections = [...document.querySelectorAll("[data-section-panel]")];
  if (sections.length === 0) return;

  const doc = document.documentElement;
  if (window.scrollY + window.innerHeight >= doc.scrollHeight - 18) {
    setActiveNav("contact");
    return;
  }

  const threshold = window.innerHeight * 0.34;
  let currentId = sections[0].getAttribute("data-section-panel");
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) {
      currentId = section.getAttribute("data-section-panel");
    }
  }
  if (currentId) setActiveNav(currentId);
}

function initScrollSpy() {
  document.querySelectorAll(".rail-link").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.dataset.section;
      if (targetId) lockManualNav(targetId);
    });
  });

  ["wheel", "touchstart"].forEach((evt) => {
    window.addEventListener(evt, clearManualNav, { passive: true });
  });

  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
      clearManualNav();
    }
  });

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        syncScrollSpy();
        ticking = false;
      });
    },
    { passive: true }
  );

  syncScrollSpy();
}

function initSpotlights() {
  if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
  document.addEventListener("pointermove", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-spotlight]") : null;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
}

function bindInspectorInteractions() {
  if (!inspectorBody) return;

  inspectorBody.querySelectorAll(".visual-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.targetImg;
      const img = targetId ? document.getElementById(targetId) : null;
      const tabGroup = tab.closest(".visual-tabs");
      if (!img || !tabGroup) return;

      tabGroup.querySelectorAll(".visual-tab").forEach((peer) => {
        const isCurrent = peer === tab;
        peer.classList.toggle("is-active", isCurrent);
        peer.setAttribute("aria-selected", String(isCurrent));
      });

      if (tab.dataset.src) img.src = tab.dataset.src;
      if (tab.dataset.alt) img.alt = tab.dataset.alt;
      if (tab.dataset.caption) img.dataset.caption = tab.dataset.caption;
    });
  });

  inspectorBody.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const imgId = btn.dataset.imgId;
      const img = imgId ? document.getElementById(imgId) : null;
      if (img instanceof HTMLImageElement) {
        openLightbox(img.src, img.alt, img.dataset.caption || img.alt);
      }
    });
  });
}

function setFilter(domain) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll(".project-row");

  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === domain;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  rows.forEach((row) => {
    const match = domain === "all" || row.dataset.category === domain;
    row.hidden = !match;
  });
}

function updateProjectRowStates() {
  document.querySelectorAll(".project-row").forEach((row) => {
    const idx = Number(row.dataset.projectIndex);
    const isActive = activeProjectIndex === idx;
    const trigger = row.querySelector(".project-trigger");
    const actionEl = row.querySelector(".proj-action");

    row.classList.toggle("is-active", isActive);
    trigger?.setAttribute("aria-expanded", String(isActive));
    if (actionEl) actionEl.textContent = isActive ? "Active ←" : "Inspect →";
  });
}

function openProjectInspector(index, { scrollProjectsIntoView = false } = {}) {
  const template = document.getElementById(`tpl-project-${index}`);
  if (!(template instanceof HTMLTemplateElement) || !inspectorBody || !workspaceEl || !inspectorEl) {
    return;
  }

  setFilter("all");
  activeProjectIndex = index;
  updateProjectRowStates();

  inspectorBody.classList.remove("is-entering");
  inspectorBody.innerHTML = "";
  inspectorBody.appendChild(template.content.cloneNode(true));
  // Reflow before re-adding class ensures staggered entrance plays smoothly between switches
  void inspectorBody.offsetWidth;
  inspectorBody.classList.add("is-entering");

  if (inspectorBadge) {
    scrambleText(inspectorBadge, `PROJECT 0${index} / 0${TOTAL_PROJECTS}`, 220);
  }
  const kickerEl = inspectorBody.querySelector(".insp-kicker");
  if (kickerEl) {
    scrambleText(kickerEl, kickerEl.textContent || "", 260);
  }

  bindInspectorInteractions();
  workspaceEl.classList.add("has-inspector");
  inspectorEl.setAttribute("aria-hidden", "false");
  inspectorEl.scrollTop = 0;

  if (inspectorBackdrop) {
    inspectorBackdrop.hidden = false;
  }

  if (scrollProjectsIntoView) {
    const targetRow = document.querySelector(`.project-row[data-project-index="${index}"]`);
    targetRow?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function closeProjectInspector() {
  if (activeProjectIndex === null) return;
  activeProjectIndex = null;
  updateProjectRowStates();
  workspaceEl?.classList.remove("has-inspector");
  inspectorEl?.setAttribute("aria-hidden", "true");
  if (inspectorBackdrop) inspectorBackdrop.hidden = true;
}

function initProjectLedger() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter || "all"));
  });

  document.querySelectorAll(".project-row").forEach((row) => {
    const trigger = row.querySelector(".project-trigger");
    const idx = Number(row.dataset.projectIndex);
    if (!trigger || !idx) return;

    trigger.addEventListener("click", () => {
      if (activeProjectIndex === idx) closeProjectInspector();
      else openProjectInspector(idx);
    });
  });

  document.getElementById("inspectorClose")?.addEventListener("click", closeProjectInspector);
  inspectorBackdrop?.addEventListener("click", closeProjectInspector);

  document.getElementById("inspectorPrev")?.addEventListener("click", () => {
    const prev = activeProjectIndex && activeProjectIndex > 1 ? activeProjectIndex - 1 : TOTAL_PROJECTS;
    openProjectInspector(prev);
  });

  document.getElementById("inspectorNext")?.addEventListener("click", () => {
    const next = activeProjectIndex && activeProjectIndex < TOTAL_PROJECTS ? activeProjectIndex + 1 : 1;
    openProjectInspector(next);
  });
}

function openLightbox(src, alt, caption) {
  if (!lightboxModal || !lightboxImg || !lightboxCaption) return;
  lastFocusedElement = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = caption || alt;
  lightboxModal.hidden = false;
  document.getElementById("lightboxClose")?.focus();
}

function closeLightbox() {
  if (!lightboxModal || lightboxModal.hidden) return false;
  lightboxModal.hidden = true;
  if (lightboxImg) lightboxImg.src = "";
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  return true;
}

function renderPaletteList() {
  if (!paletteList) return;
  paletteList.innerHTML = "";

  if (filteredActions.length === 0) {
    const empty = document.createElement("li");
    empty.className = "palette-empty";
    empty.textContent = "No matching commands.";
    paletteList.appendChild(empty);
    return;
  }

  filteredActions.forEach((action, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `palette-item${idx === selectedPaletteIndex ? " is-selected" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(idx === selectedPaletteIndex));

    const labelSpan = document.createElement("span");
    labelSpan.textContent = action.label;
    const hintSmall = document.createElement("small");
    hintSmall.textContent = action.hint;

    btn.append(labelSpan, hintSmall);
    btn.addEventListener("click", () => executePaletteAction(action));
    li.appendChild(btn);
    paletteList.appendChild(li);
  });
}

function openPalette() {
  if (!paletteModal || !paletteInput) return;
  flashKeycap("#openPaletteBtn kbd");
  lastFocusedElement = document.activeElement;
  paletteModal.hidden = false;
  paletteInput.value = "";
  filteredActions = [...paletteActions];
  selectedPaletteIndex = 0;
  renderPaletteList();
  paletteInput.focus();
}

function closePalette() {
  if (!paletteModal || paletteModal.hidden) return false;
  paletteModal.hidden = true;
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  return true;
}

function executePaletteAction(action) {
  closePalette();
  if (action.type === "section" && action.target) {
    if (action.id) lockManualNav(action.id);
    document.querySelector(action.target)?.scrollIntoView({ behavior: "smooth" });
  } else if (action.type === "project" && action.index) {
    lockManualNav("projects");
    openProjectInspector(action.index, { scrollProjectsIntoView: true });
  } else if (action.type === "copy") {
    copyEmail();
  } else if (action.type === "url" && action.url) {
    window.open(action.url, "_blank", "noopener");
  }
}

function initModalsAndShortcuts() {
  document.getElementById("openPaletteBtn")?.addEventListener("click", openPalette);
  document.getElementById("copyEmailRail")?.addEventListener("click", () => copyEmail());
  document.getElementById("copyEmailFooter")?.addEventListener("click", () => copyEmail());
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);

  paletteModal?.addEventListener("click", (event) => {
    if (event.target === paletteModal) closePalette();
  });

  lightboxModal?.addEventListener("click", (event) => {
    if (event.target === lightboxModal) closeLightbox();
  });

  paletteInput?.addEventListener("input", () => {
    const query = paletteInput.value.trim().toLowerCase();
    filteredActions = paletteActions.filter((action) =>
      `${action.label} ${action.hint}`.toLowerCase().includes(query)
    );
    selectedPaletteIndex = 0;
    renderPaletteList();
  });

  paletteInput?.addEventListener("keydown", (event) => {
    if (filteredActions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectedPaletteIndex = (selectedPaletteIndex + 1) % filteredActions.length;
      renderPaletteList();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectedPaletteIndex = (selectedPaletteIndex - 1 + filteredActions.length) % filteredActions.length;
      renderPaletteList();
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = filteredActions[selectedPaletteIndex];
      if (chosen) executePaletteAction(chosen);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (closeLightbox()) return;
      if (closePalette()) return;
      closeProjectInspector();
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (paletteModal?.hidden) openPalette();
      else closePalette();
      return;
    }

    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
    if (isTyping || event.ctrlKey || event.metaKey || event.altKey) return;
    if (!paletteModal?.hidden || !lightboxModal?.hidden) return;

    if (event.key === "/") {
      event.preventDefault();
      openPalette();
    } else if (event.key.toLowerCase() === "c") {
      copyEmail();
    } else if (["1", "2", "3", "4"].includes(event.key)) {
      lockManualNav("projects");
      openProjectInspector(Number(event.key), { scrollProjectsIntoView: true });
    } else if (activeProjectIndex !== null && event.key === "ArrowRight") {
      const next = activeProjectIndex < TOTAL_PROJECTS ? activeProjectIndex + 1 : 1;
      openProjectInspector(next);
    } else if (activeProjectIndex !== null && event.key === "ArrowLeft") {
      const prev = activeProjectIndex > 1 ? activeProjectIndex - 1 : TOTAL_PROJECTS;
      openProjectInspector(prev);
    }
  });
}

updateClock();
setInterval(updateClock, 1000);
initProjectLedger();
initModalsAndShortcuts();
initScrollSpy();
initSpotlights();
