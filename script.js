const EMAIL_ADDRESS = "pecekmaksymilian@gmail.com";

const paletteActions = [
  { label: "Go to Overview", hint: "Section 01", type: "section", target: "#overview" },
  { label: "Go to Selected Work", hint: "Section 02", type: "section", target: "#projects" },
  { label: "Inspect 01: Budget Split", hint: "Java 21 · QA", type: "project", index: 1 },
  { label: "Inspect 02: FLYDES — 3D Parts Platform", hint: "B.Eng. Thesis", type: "project", index: 2 },
  { label: "Inspect 03: Azure Shared Cloud Infrastructure", hint: "OpenTofu · RBAC", type: "project", index: 3 },
  { label: "Inspect 04: Training Tracker", hint: "Offline PWA", type: "project", index: 4 },
  { label: "Go to Experience & Education", hint: "Section 03", type: "section", target: "#experience" },
  { label: "Go to Technical Matrix", hint: "Section 04", type: "section", target: "#stack" },
  { label: "Copy Email Address", hint: "Shortcut C", type: "copy" },
  { label: "Open GitHub Profile", hint: "github.com/mpecek2077", type: "url", url: "https://github.com/mpecek2077" },
  { label: "Open LinkedIn Profile", hint: "in/maksymilian-pecek", type: "url", url: "https://www.linkedin.com/in/maksymilian-pecek" },
  { label: "Open FLYDES Live Demo", hint: "Vercel", type: "url", url: "https://praca-inzynierska-gamma.vercel.app/" },
  { label: "Open Training Tracker Live Demo", hint: "GitHub Pages", type: "url", url: "https://mpecek2077.github.io/training-tracker/" }
];

const toastContainer = document.getElementById("toastContainer");
const paletteModal = document.getElementById("commandPalette");
const paletteInput = document.getElementById("paletteInput");
const paletteList = document.getElementById("paletteList");
const lightboxModal = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

let lastFocusedElement = null;
let selectedPaletteIndex = 0;
let filteredActions = [...paletteActions];

function showToast(message) {
  if (!toastContainer) return;
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  toastContainer.appendChild(item);
  setTimeout(() => {
    item.remove();
  }, 2600);
}

async function copyEmail(email = EMAIL_ADDRESS) {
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

/* Keep local Kraków time synced without server dependencies */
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

function setRowExpanded(row, expanded) {
  const trigger = row.querySelector(".project-trigger");
  const drawer = row.querySelector(".project-drawer");
  const sign = row.querySelector(".proj-toggle");
  if (!trigger || !drawer || !sign) return;

  row.classList.toggle("is-open", expanded);
  trigger.setAttribute("aria-expanded", String(expanded));
  drawer.hidden = !expanded;
  sign.textContent = expanded ? "−" : "+";
}

function openProjectByIndex(index) {
  setFilter("all");
  const targetRow = document.querySelector(`.project-row[data-project-index="${index}"]`);
  if (!targetRow) return;

  document.querySelectorAll(".project-row").forEach((row) => {
    setRowExpanded(row, row === targetRow);
  });

  targetRow.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initProjectLedger() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter || "all"));
  });

  document.querySelectorAll(".project-row").forEach((row) => {
    const trigger = row.querySelector(".project-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const currentlyOpen = trigger.getAttribute("aria-expanded") === "true";
      setRowExpanded(row, !currentlyOpen);
    });
  });

  document.querySelectorAll(".visual-tab").forEach((tab) => {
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
  if (!lightboxModal || lightboxModal.hidden) return;
  lightboxModal.hidden = true;
  if (lightboxImg) lightboxImg.src = "";
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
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
  lastFocusedElement = document.activeElement;
  paletteModal.hidden = false;
  paletteInput.value = "";
  filteredActions = [...paletteActions];
  selectedPaletteIndex = 0;
  renderPaletteList();
  paletteInput.focus();
}

function closePalette() {
  if (!paletteModal || paletteModal.hidden) return;
  paletteModal.hidden = true;
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

function executePaletteAction(action) {
  closePalette();
  if (action.type === "section" && action.target) {
    document.querySelector(action.target)?.scrollIntoView({ behavior: "smooth" });
  } else if (action.type === "project" && action.index) {
    openProjectByIndex(action.index);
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

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const imgId = btn.dataset.imgId;
      const img = imgId ? document.getElementById(imgId) : null;
      if (img instanceof HTMLImageElement) {
        openLightbox(img.src, img.alt, img.dataset.caption || img.alt);
      }
    });
  });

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
      closePalette();
      closeLightbox();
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
      openProjectByIndex(Number(event.key));
    }
  });
}

function initScrollSpy() {
  const navLinks = document.querySelectorAll(".rail-link");
  const sections = document.querySelectorAll("[data-section-panel]");
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("data-section-panel");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.section === activeId);
        });
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

updateClock();
setInterval(updateClock, 1000);
initProjectLedger();
initModalsAndShortcuts();
initScrollSpy();
