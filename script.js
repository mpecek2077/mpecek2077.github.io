const EMAIL_ADDRESS = "pecekmaksymilian@gmail.com";
const TOTAL_PROJECTS = 4;
const SCRAMBLE_GLYPHS = "0123456789/#:-_";

const AZURE_HCL_SNIPPET = `# infra/modules/security_and_finops/main.tf
resource "azurerm_key_vault" "shared" {
  name                       = var.key_vault_name
  enable_rbac_authorization  = true
  purge_protection_enabled   = true
}

resource "azurerm_log_analytics_workspace" "core" {
  name           = var.log_workspace_name
  daily_quota_gb = var.daily_log_cap_gb # FinOps guardrail
}

resource "azurerm_consumption_budget_resource_group" "monthly" {
  amount     = var.monthly_budget_cap
  time_grain = "Monthly"
}`;

const I18N = {
  en: {
    skipLink: "Skip to content",
    railRole: "Backend · QA Automation · Cloud IaC",
    railStatus: "Kraków, PL · Hybrid & Remote",
    navOverview: "Overview",
    navProjects: "Selected Work",
    navExperience: "Experience",
    navStack: "Technical Matrix",
    navContact: "Contact",
    ctrlLang: "LANG",
    ctrlView: "VIEW",
    viewFull: "Full",
    viewCompact: "Compact",
    quickJump: "Quick jump",
    copyEmail: "Copy email",
    tagOverview: "01 / OVERVIEW",
    noteOverview: "B.Eng. Candidate · Cracow University of Technology",
    heroHtml: "Engineering reliable <em>backend</em> systems, automated <em>QA</em> suites, and reproducible <em>cloud</em> infrastructure.",
    leadCopy: "4th-year Applied Computer Science student (expected graduation Jan 2027, GPA 4.24/5.0, 4.60 latest semester) and certified IT Technician. I build containerized Java 21 / Spring Boot and TypeScript / Next.js applications verified with real Testcontainers & Playwright runs, provision modular Microsoft Azure environments with OpenTofu/SOPS, and automate n8n + local LLM pipelines.",
    specGpaLabel: "GPA · Last Sem",
    specThesisLabel: "B.Eng. Thesis",
    specLangLabel: "Languages",
    specReposSub: "4 repos",
    specProfileSub: "Profile",
    tagProjects: "02 / SELECTED WORK",
    noteProjects: "Select any row or press 1-4 to open the architecture & screenshot inspector",
    filterAll: "All (4)",
    filterBackend: "Backend & QA",
    filterFullstack: "Full-Stack",
    filterCloud: "Cloud IaC",
    filterPwa: "Offline PWA",
    inspectBtn: "Inspect →",
    activeBtn: "Active ←",
    tagExperience: "03 / EXPERIENCE & EDUCATION",
    noteExperience: "Industry internship, operations & academic track",
    headingWork: "Work Experience",
    headingEdu: "Education",
    expInternRole: "IT Intern",
    expInternOrg: "Digitalization Center, Cracow University of Technology",
    expIntern1: "Configured and evaluated local LLMs (<code>llama.cpp</code>, Jan AI) with prompts enforcing strict JSON schemas.",
    expIntern2: "Built automated <code>n8n</code> REST API workflows routing user requests to local AI services.",
    expIntern3: "Diagnosed and resolved local server bottlenecks impacting stability and throughput.",
    expOpsRole: "Customer Service & Logistics",
    expOpsOrg: "Albert Heijn (Netherlands) · Ampol Kraków · Biedronka",
    expOps1: "Executed quality and inventory audits, detected stock discrepancies, and handled operational escalations.",
    expOps2: "Collaborated daily in English (C1) across international teams and supported new-hire onboarding.",
    eduUniDate: "10.2023 - 01.2027 (exp.)",
    eduUniRole: "B.Eng. in Applied Computer Science",
    eduUniOrg: "Cracow University of Technology",
    eduUni1: "GPA: <strong>4.24 / 5.0</strong> overall (<strong>4.60</strong> in the latest semester).",
    eduUni2: "Thesis: \"Design and implementation of an e-commerce platform for configuration and order management\".",
    eduHsRole: "IT Technician",
    eduHsOrg: "A. Średniawski Technical High School, Myślenice",
    eduHs1: "Core training in computer networking, Linux/Windows system administration, diagnostics, and programming.",
    tagStack: "04 / TECHNICAL MATRIX",
    noteStack: "Core technologies used across production-minded projects",
    stackBackend: "Backend & Data",
    stackQa: "Testing & QA",
    stackCloud: "Cloud & DevOps",
    stackFrontend: "Frontend & AI",
    stackFrontendVal: "Next.js 16 · React 19 · HTML5 · CSS / SCSS · n8n · Local LLMs (llama.cpp, Jan AI) · Strict JSON Prompting",
    tagContact: "05 / CONTACT",
    noteContact: "Available for Junior Backend / QA Automation / DevOps roles",
    contactLead: "Direct contact",
    copyAddress: "Copy address [C]",
    footerLoc: "Maksymilian Pęcek · Kraków, Poland",
    footerShortcuts: "Shortcuts: <kbd>Ctrl K</kbd> palette · <kbd>1</kbd>-<kbd>4</kbd> inspector · <kbd>C</kbd> copy email · <kbd>Esc</kbd> close",
    inspPrev: "← Prev",
    inspNext: "Next →",
    inspClose: "Close [Esc]",
    inspDecisionsHeading: "Key Engineering Decisions",
    expandZoom: "Expand [↗]",
    palettePlaceholder: "Type a project, section, or action (e.g. Budget, Language, Compact)...",
    paletteEmpty: "No matching commands.",
    copiedToast: "Copied",
    langToast: "Language: English",
    densityFullToast: "View: Full dossier",
    densityCompactToast: "View: Compact executive",
    p1Title: "Budget Split",
    p1Takeaway: "Group ledger upgraded to Spring Boot 4 + real MySQL 8.4 Testcontainers & Playwright E2E",
    p2Title: "FLYDES - 3D Parts Platform",
    p2Takeaway: "B.Eng. Thesis: Next.js 16 3D automotive configurator with isolated CAD storage & server-verified pricing",
    p3Title: "Azure Shared Cloud Infrastructure",
    p3Takeaway: "Modular OpenTofu / Terraform foundation with Key Vault RBAC, SOPS Git secrets & FinOps caps",
    p4Title: "Training Tracker",
    p4Takeaway: "Zero-dependency offline-first PWA with native ES modules, SVG charts & Hevy CSV deduplication"
  },
  pl: {
    skipLink: "Przejdź do treści",
    railRole: "Backend · Automatyzacja QA · Cloud IaC",
    railStatus: "Kraków, PL · Hybrydowo i zdalnie",
    navOverview: "Przegląd",
    navProjects: "Wybrane projekty",
    navExperience: "Doświadczenie",
    navStack: "Technologie",
    navContact: "Kontakt",
    ctrlLang: "JĘZYK",
    ctrlView: "WIDOK",
    viewFull: "Pełny",
    viewCompact: "Zwarty",
    quickJump: "Szybki skok",
    copyEmail: "Kopiuj e-mail",
    tagOverview: "01 / PRZEGLĄD",
    noteOverview: "Student inżynierii · Politechnika Krakowska",
    heroHtml: "Projektuję niezawodne systemy <em>backendowe</em>, automatyczne testy <em>QA</em> i powtarzalną infrastrukturę <em>chmurową</em>.",
    leadCopy: "Student 4. roku Informatyki Stosowanej (planowana obrona 01.2027, średnia 4,24/5,0, ostatni semestr 4,60) oraz Technik Informatyk. Buduję skonteneryzowane aplikacje w Java 21 / Spring Boot i TypeScript / Next.js z testami Testcontainers i Playwright, stawiam modułową infrastrukturę Azure w OpenTofu/SOPS oraz automatyzuję workflow w n8n z lokalnymi modelami LLM.",
    specGpaLabel: "Średnia · Semestr",
    specThesisLabel: "Praca inż.",
    specLangLabel: "Języki",
    specReposSub: "4 repo",
    specProfileSub: "Profil",
    tagProjects: "02 / WYBRANE PROJEKTY",
    noteProjects: "Kliknij wiersz lub wciśnij 1-4, aby otworzyć inspektora architektury i galerii",
    filterAll: "Wszystkie (4)",
    filterBackend: "Backend & QA",
    filterFullstack: "Full-Stack",
    filterCloud: "Cloud IaC",
    filterPwa: "Offline PWA",
    inspectBtn: "Podgląd →",
    activeBtn: "Aktywny ←",
    tagExperience: "03 / DOŚWIADCZENIE I EDUKACJA",
    noteExperience: "Staż, praca operacyjna i ścieżka akademicka",
    headingWork: "Doświadczenie zawodowe",
    headingEdu: "Edukacja",
    expInternRole: "Stażysta IT",
    expInternOrg: "Centrum Cyfryzacji, Politechnika Krakowska",
    expIntern1: "Konfiguracja i ewaluacja lokalnych modeli LLM (<code>llama.cpp</code>, Jan AI) z promptami wymuszającymi ścisły JSON.",
    expIntern2: "Budowa zautomatyzowanych workflow <code>n8n</code> (REST API) kierujących zapytania do lokalnych usług AI.",
    expIntern3: "Diagnostyka i rozwiązywanie wąskich gardeł lokalnego serwera wpływających na stabilność pracy.",
    expOpsRole: "Obsługa klienta i logistyka",
    expOpsOrg: "Albert Heijn (Holandia) · Ampol Kraków · Biedronka",
    expOps1: "Kontrola jakości i stanów magazynowych, wykrywanie rozbieżności oraz obsługa zgłoszeń operacyjnych.",
    expOps2: "Codzienna współpraca po angielsku (C1) w zespole międzynarodowym oraz wdrażanie nowych pracowników.",
    eduUniDate: "10.2023 - 01.2027 (plan.)",
    eduUniRole: "Inżynier Informatyki Stosowanej",
    eduUniOrg: "Politechnika Krakowska",
    eduUni1: "Średnia ocen: <strong>4.24 / 5.0</strong> (<strong>4.60</strong> w ostatnim semestrze).",
    eduUni2: "Praca inżynierska: \"Projekt i implementacja platformy e-commerce do konfiguracji oraz obsługi zamówień\".",
    eduHsRole: "Technik Informatyk",
    eduHsOrg: "Zespół Szkół im. A. Średniawskiego, Myślenice",
    eduHs1: "Podstawy sieci komputerowych, administracji Linux/Windows, diagnostyki sprzętu i programowania.",
    tagStack: "04 / MACIERZ TECHNOLOGII",
    noteStack: "Narzędzia używane w projektach o wysokim rygorze jakości",
    stackBackend: "Backend i bazy",
    stackQa: "Testy i QA",
    stackCloud: "Chmura i DevOps",
    stackFrontend: "Frontend i AI",
    stackFrontendVal: "Next.js 16 · React 19 · HTML5 · CSS / SCSS · n8n · Lokalne LLM (llama.cpp, Jan AI) · Strict JSON",
    tagContact: "05 / KONTAKT",
    noteContact: "Dostępny na stanowiska Junior Backend / QA Automation / DevOps",
    contactLead: "Kontakt bezpośredni",
    copyAddress: "Kopiuj adres [C]",
    footerLoc: "Maksymilian Pęcek · Kraków, Polska",
    footerShortcuts: "Skróty: <kbd>Ctrl K</kbd> paleta · <kbd>1</kbd>-<kbd>4</kbd> projekty · <kbd>C</kbd> kopiuj mail · <kbd>Esc</kbd> zamknij",
    inspPrev: "← Poprz.",
    inspNext: "Nast. →",
    inspClose: "Zamknij [Esc]",
    inspDecisionsHeading: "Kluczowe decyzje inżynierskie",
    expandZoom: "Powiększ [↗]",
    palettePlaceholder: "Wpisz projekt, sekcję lub akcję (np. Budget, Język, Widok)...",
    paletteEmpty: "Brak pasujących poleceń.",
    copiedToast: "Skopiowano",
    langToast: "Język: Polski",
    densityFullToast: "Widok: Pełny",
    densityCompactToast: "Widok: Zwarty",
    p1Title: "Budget Split",
    p1Takeaway: "Rozbudowany manager finansów w Spring Boot 4 z Testcontainers MySQL 8.4 i testami Playwright E2E",
    p2Title: "FLYDES - Platforma Części 3D",
    p2Takeaway: "Praca inż.: konfigurator 3D w Next.js 16 z odizolowanym storage CAD i wyceną weryfikowaną na serwerze",
    p3Title: "Azure Shared Cloud Infrastructure",
    p3Takeaway: "Modułowa baza OpenTofu / Terraform: Key Vault RBAC, sekrety SOPS w Gicie oraz limity FinOps",
    p4Title: "Training Tracker",
    p4Takeaway: "Bez-zależnościowa aplikacja PWA offline-first z wykresami SVG i parserem CSV z Hevy"
  }
};

const PROJECTS = {
  1: {
    tags: ["Java 21", "Spring Boot 4", "React 19", "TypeScript", "MySQL 8.4", "Swagger / OpenAPI", "Testcontainers", "Playwright E2E", "SonarCloud"],
    links: [
      { label: { en: "Source on GitHub ↗", pl: "Kod na GitHubie ↗" }, url: "https://github.com/mpecek2077/budget-split", primary: true }
    ],
    en: {
      kicker: "BACKEND & QA ENGINEERING",
      title: "Budget Split",
      lead: "Full-stack personal finance and group expense manager independently hardened from a university build to production QA discipline: stateless JWT auth, dual REST + GraphQL APIs, WebSocket updates, OpenAPI contracts, and reproducible Docker Compose environments.",
      decisions: [
        "<strong>Real database integration tests:</strong> Suites spin up ephemeral <code>MySQL 8.4</code> via Testcontainers instead of H2 mocks, catching real dialect and constraint edge cases.",
        "<strong>Automated quality gate:</strong> Enforced ~82.5% JaCoCo line coverage tracked in SonarCloud alongside deterministic Playwright E2E flows."
      ]
    },
    pl: {
      kicker: "BACKEND I AUTOMATYZACJA QA",
      title: "Budget Split",
      lead: "System do budżetu osobistego i rozliczeń grupowych rozwinięty ze studenckiego zaliczenia do standardu produkcyjnego QA: bezstanowe JWT, równoległe API REST i GraphQL, aktualizacje WebSocket, dokumentacja OpenAPI i konteneryzacja Docker Compose.",
      decisions: [
        "<strong>Testy na prawdziwej bazie danych:</strong> Integracja stawia efemeryczne kontenery <code>MySQL 8.4</code> przez Testcontainers zamiast mocków H2, wyłapując realne błędy dialektu SQL.",
        "<strong>Bramka jakości CI:</strong> Utrzymane ~82,5% pokrycia linii JaCoCo monitorowane w SonarCloud oraz deterministyczne testy E2E w Playwright."
      ]
    },
    slides: [
      {
        type: "image",
        src: "./assets/budget-transactions.png",
        thumbLabel: { en: "Ledger UI", pl: "Transakcje" },
        caption: { en: "Budget Split - Transactions ledger & filtering UI", pl: "Budget Split - Lista transakcji i filtry" }
      },
      {
        type: "image",
        src: "./assets/budget-groups.png",
        thumbLabel: { en: "Group Splits", pl: "Rozliczenia" },
        caption: { en: "Budget Split - Group balance calculations & settlements", pl: "Budget Split - Rozliczenia długów w grupie" }
      },
      {
        type: "image",
        src: "./assets/budget-swagger.png",
        thumbLabel: { en: "OpenAPI", pl: "Swagger API" },
        caption: { en: "Budget Split - Auto-generated Swagger / OpenAPI contract", pl: "Budget Split - Dokumentacja endpointów Swagger / OpenAPI" }
      },
      {
        type: "image",
        src: "./assets/budget-home.png",
        thumbLabel: { en: "Landing", pl: "Ekran startowy" },
        caption: { en: "Budget Split - Public landing view", pl: "Budget Split - Widok powitalny" }
      }
    ]
  },
  2: {
    tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL (Neon / Docker)", "Auth.js v5", "model-viewer", "Smoke Tests"],
    links: [
      { label: { en: "Live Demo ↗", pl: "Wersja Live ↗" }, url: "https://praca-inzynierska-gamma.vercel.app/", primary: true },
      { label: { en: "Source on GitHub ↗", pl: "Kod na GitHubie ↗" }, url: "https://github.com/mpecek2077/Bachelor-of-Engineering-Thesis", primary: false }
    ],
    en: {
      kicker: "B.ENG. THESIS · FULL-STACK",
      title: "FLYDES - 3D Parts Platform",
      lead: "E-commerce platform for configuring, quoting, and ordering custom 3D-printed automotive components. Combines an interactive <code>@google/model-viewer</code> viewport with strict backend pricing verification and customer STL/OBJ/3MF uploads.",
      decisions: [
        "<strong>Upload isolation:</strong> Custom CAD files are validated and persisted outside <code>public/</code> to eliminate direct static exposure and path-traversal risks.",
        "<strong>Checkout integrity:</strong> Cart totals and material multipliers are recalculated server-side against Prisma / PostgreSQL before order confirmation."
      ]
    },
    pl: {
      kicker: "PRACA INŻYNIERSKA · FULL-STACK",
      title: "FLYDES - Platforma Części 3D",
      lead: "Platforma e-commerce i B2B do konfiguracji, wyceny i zamawiania drukowanych części motoryzacyjnych. Łączy interaktywny podgląd <code>@google/model-viewer</code> z weryfikacją cen po stronie serwera i bezpiecznym uploadem plików STL/OBJ/3MF.",
      decisions: [
        "<strong>Izolacja uploadów CAD:</strong> Pliki klientów są walidowane i zapisywane poza katalogiem <code>public/</code>, co eliminuje bezpośredni dostęp HTTP oraz ryzyko path traversal.",
        "<strong>Integralność koszyka:</strong> Kwoty i mnożniki materiałów są ponownie przeliczane na backendzie z bazy Prisma / PostgreSQL przed złożeniem zamówienia."
      ]
    },
    slides: [
      {
        type: "image",
        src: "./assets/flydes-live.png",
        thumbLabel: { en: "Live Store", pl: "Strona główna" },
        caption: { en: "FLYDES - Production hero & B2B entry points", pl: "FLYDES - Widok główny wdrożonej platformy" }
      },
      {
        type: "image",
        src: "./assets/flydes-configurator.png",
        thumbLabel: { en: "Configurator", pl: "Konfigurator" },
        caption: { en: "FLYDES - Multi-step vehicle & part configurator", pl: "FLYDES - Wieloetapowy konfigurator pojazdów i części" }
      },
      {
        type: "svg",
        templateId: "svg-flydes",
        glyph: "SVG",
        thumbLabel: { en: "Architecture", pl: "Architektura" },
        caption: { en: "Server boundary & isolated CAD upload pipeline", pl: "Granice bezpieczeństwa serwera i odizolowany zapis CAD" }
      },
      {
        type: "image",
        src: "./assets/flydes-spoiler.png",
        thumbLabel: { en: "Aero CAD", pl: "Spoiler CAD" },
        caption: { en: "FLYDES - Custom aero spoiler 3D render asset", pl: "FLYDES - Podgląd modelu 3D spoilera z katalogu" }
      },
      {
        type: "image",
        src: "./assets/flydes-m3.png",
        thumbLabel: { en: "M3 Trim", pl: "Detal M3" },
        caption: { en: "FLYDES - Automotive trim 3D catalog preview", pl: "FLYDES - Podgląd części motoryzacyjnej M3" }
      }
    ]
  },
  3: {
    tags: ["OpenTofu / Terraform", "Microsoft Azure", "Key Vault RBAC", "SOPS", "Private VNet", "Managed Identity", "FinOps Alerts"],
    links: [
      { label: { en: "Source on GitHub ↗", pl: "Kod na GitHubie ↗" }, url: "https://github.com/mpecek2077/azure-terraform-infra", primary: true }
    ],
    en: {
      kicker: "CLOUD INFRASTRUCTURE · IAC",
      title: "Azure Shared Cloud Infrastructure",
      lead: "Production-minded Azure shared landing zone authored in HCL for OpenTofu / Terraform. Engineered around zero-plaintext secrets in Git, strict least-privilege RBAC, private network boundaries, and explicit student/team cost guardrails.",
      decisions: [
        "<strong>Security model:</strong> Azure Key Vault runs in strict RBAC mode backed by SOPS-encrypted secrets in version control and passwordless Managed Identity (<code>AcrPull</code>).",
        "<strong>FinOps guardrails:</strong> Enforces Log Analytics daily ingestion caps, modular opt-in ACR + Bastion toggles, remote state locking, and automated budget alerts."
      ]
    },
    pl: {
      kicker: "INFRASTRUKTURA CHMUROWA · IAC",
      title: "Azure Shared Cloud Infrastructure",
      lead: "Modułowa baza chmurowa dla Microsoft Azure napisana w HCL pod OpenTofu / Terraform. Zbudowana z myślą o zerowej liczbie jawnych sekretów w Gicie, ścisłym RBAC, prywatnej sieci VNet oraz twardych limitach kosztów FinOps.",
      decisions: [
        "<strong>Model bezpieczeństwa:</strong> Azure Key Vault działa w trybie RBAC z sekretami szyfrowanymi SOPS w repozytorium oraz bezhasłową tożsamością Managed Identity (<code>AcrPull</code>).",
        "<strong>Limity FinOps:</strong> Dzienne limity logów w Log Analytics, opcjonalne moduły ACR i Bastion, blokada zdalnego pliku <code>tfstate</code> i automatyczne alerty budżetowe."
      ]
    },
    slides: [
      {
        type: "svg",
        templateId: "svg-azure",
        glyph: "TOPO",
        thumbLabel: { en: "Topology", pl: "Topologia" },
        caption: { en: "Azure Least-Privilege & FinOps Infrastructure Topology", pl: "Topologia chmury Azure z RBAC i strażnikami FinOps" }
      },
      {
        type: "code",
        code: AZURE_HCL_SNIPPET,
        glyph: "HCL",
        thumbLabel: { en: "Terraform HCL", pl: "Kod HCL" },
        caption: { en: "Key Vault RBAC & FinOps budget quota snippet", pl: "Fragment konfiguracji OpenTofu (RBAC + limity kosztów)" }
      }
    ]
  },
  4: {
    tags: ["ES Modules", "Service Worker", "Custom SVG Charts", "Hevy CSV Parser", "Node.js Unit Tests", "GitHub Actions"],
    links: [
      { label: { en: "Live Demo ↗", pl: "Wersja Live ↗" }, url: "https://mpecek2077.github.io/training-tracker/", primary: true },
      { label: { en: "Source on GitHub ↗", pl: "Kod na GitHubie ↗" }, url: "https://github.com/mpecek2077/training-tracker", primary: false }
    ],
    en: {
      kicker: "OFFLINE-FIRST PWA · ZERO DEPENDENCIES",
      title: "Training Tracker",
      lead: "Offline-first strength & calisthenics progression app engineered with zero runtime frameworks or build steps. Relies on clean browser primitives, a network-first Service Worker, custom SVG visualizations, and local-first JSON/CSV portability.",
      decisions: [
        "<strong>Resilient import:</strong> Custom Hevy CSV parser normalizes quoted fields and deduplicates historical sets without external parser libraries.",
        "<strong>CI reliability:</strong> Core progression math and parser edge cases run under Node.js unit tests in GitHub Actions."
      ]
    },
    pl: {
      kicker: "OFFLINE-FIRST PWA · ZERO ZALEŻNOŚCI",
      title: "Training Tracker",
      lead: "Aplikacja offline-first do śledzenia progresu siłowego i kalisteniki stworzona całkowicie bez frameworków i bundlera. Wykorzystuje natywne moduły ES, Service Worker network-first, ręcznie pisane wykresy SVG oraz pełny eksport JSON/CSV.",
      decisions: [
        "<strong>Odporny importer Hevy:</strong> Własny parser CSV obsługuje pola w cudzysłowach i automatycznie deduplikuje serie historyczne bez zewnętrznych bibliotek.",
        "<strong>Testy jednostkowe w CI:</strong> Matematyka progresu i przypadki brzegowe parsera są automatycznie testowane w Node.js na GitHub Actions."
      ]
    },
    slides: [
      {
        type: "image",
        src: "./assets/training-dashboard.png",
        thumbLabel: { en: "Dashboard", pl: "Pulpit" },
        caption: { en: "Training Tracker - Offline dashboard & SVG volume analytics", pl: "Training Tracker - Pulpit progresu i autorskie wykresy SVG" }
      },
      {
        type: "image",
        src: "./assets/training-journal.png",
        thumbLabel: { en: "Journal", pl: "Dziennik" },
        caption: { en: "Training Tracker - Workout log, e1RM tracking & CSV/JSON tools", pl: "Training Tracker - Dziennik treningów i import/eksport" }
      },
      {
        type: "image",
        src: "./assets/training-skills.png",
        thumbLabel: { en: "Skills Tree", pl: "Skille" },
        caption: { en: "Training Tracker - Calisthenics skill milestone tracking", pl: "Training Tracker - Drzewko postępów kalisteniki" }
      }
    ]
  }
};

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
const lightboxBox = document.getElementById("lightboxBox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxPrevBtn = document.getElementById("lightboxPrev");
const lightboxNextBtn = document.getElementById("lightboxNext");

let currentLang = localStorage.getItem("portfolio-lang") === "pl" ? "pl" : "en";
let currentDensity = localStorage.getItem("portfolio-density") === "compact" ? "compact" : "full";
let activeProjectIndex = null;
let activeSlideIndex = 0;
let lightboxImageIndex = 0;
let lastFocusedElement = null;
let selectedPaletteIndex = 0;
let filteredActions = [];
let manualNavTarget = null;
let manualNavTimer = null;
let isLightboxClosing = false;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function t(key) {
  return I18N[currentLang][key] ?? I18N.en[key] ?? key;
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
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = finalText;
  }

  requestAnimationFrame(step);
}

async function copyEmail(email = EMAIL_ADDRESS) {
  flashKeycap("#copyEmailRail kbd");
  try {
    await navigator.clipboard.writeText(email);
    showToast(`${t("copiedToast")}: ${email}`);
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
    showToast(`${t("copiedToast")}: ${email}`);
  }
}

function getPaletteActions() {
  const isPl = currentLang === "pl";
  return [
    { label: isPl ? "Idź do: Przegląd" : "Go to Overview", hint: "01", type: "section", target: "#overview", id: "overview" },
    { label: isPl ? "Idź do: Wybrane projekty" : "Go to Selected Work", hint: "02", type: "section", target: "#projects", id: "projects" },
    { label: isPl ? "Otwórz 01: Budget Split" : "Inspect 01: Budget Split", hint: "Java 21 · QA", type: "project", index: 1 },
    { label: isPl ? "Otwórz 02: FLYDES - Platforma 3D" : "Inspect 02: FLYDES - 3D Parts Platform", hint: "B.Eng. Thesis", type: "project", index: 2 },
    { label: isPl ? "Otwórz 03: Azure Shared Cloud IaC" : "Inspect 03: Azure Shared Cloud Infrastructure", hint: "OpenTofu · RBAC", type: "project", index: 3 },
    { label: isPl ? "Otwórz 04: Training Tracker" : "Inspect 04: Training Tracker", hint: "Offline PWA", type: "project", index: 4 },
    { label: isPl ? "Idź do: Doświadczenie" : "Go to Experience & Education", hint: "03", type: "section", target: "#experience", id: "experience" },
    { label: isPl ? "Idź do: Technologie" : "Go to Technical Matrix", hint: "04", type: "section", target: "#stack", id: "stack" },
    { label: isPl ? "Idź do: Kontakt" : "Go to Contact", hint: "05", type: "section", target: "#contact", id: "contact" },
    { label: isPl ? "Przełącz język (EN / PL)" : "Switch Language (EN / PL)", hint: currentLang.toUpperCase(), type: "toggleLang" },
    { label: isPl ? "Zmień gęstość widoku (Pełny / Zwarty)" : "Toggle View Density (Full / Compact)", hint: currentDensity, type: "toggleDensity" },
    { label: isPl ? "Kopiuj adres e-mail" : "Copy Email Address", hint: "Shortcut C", type: "copy" },
    { label: isPl ? "Otwórz profil GitHub" : "Open GitHub Profile", hint: "github.com/mpecek2077", type: "url", url: "https://github.com/mpecek2077" },
    { label: isPl ? "Otwórz profil LinkedIn" : "Open LinkedIn Profile", hint: "in/maksymilian-pecek", type: "url", url: "https://www.linkedin.com/in/maksymilian-pecek" },
    { label: "FLYDES Live Demo", hint: "Vercel", type: "url", url: "https://praca-inzynierska-gamma.vercel.app/" },
    { label: "Training Tracker Live Demo", hint: "GitHub Pages", type: "url", url: "https://mpecek2077.github.io/training-tracker/" }
  ];
}

function setLanguage(lang, { silent = false } = {}) {
  currentLang = lang === "pl" ? "pl" : "en";
  localStorage.setItem("portfolio-lang", currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  if (paletteInput) paletteInput.placeholder = t("palettePlaceholder");
  updateProjectRowStates();

  if (activeProjectIndex !== null) {
    openProjectInspector(activeProjectIndex, { slideIndex: activeSlideIndex, skipScramble: false });
  }

  if (!silent) showToast(t("langToast"));
}

function setDensity(mode, { silent = false } = {}) {
  currentDensity = mode === "compact" ? "compact" : "full";
  localStorage.setItem("portfolio-density", currentDensity);
  document.body.classList.toggle("is-compact", currentDensity === "compact");

  document.querySelectorAll("[data-density]").forEach((btn) => {
    const active = btn.getAttribute("data-density") === currentDensity;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  requestAnimationFrame(updateScrollProgress);
  if (!silent) showToast(currentDensity === "compact" ? t("densityCompactToast") : t("densityFullToast"));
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
    if (actionEl) actionEl.textContent = isActive ? t("activeBtn") : t("inspectBtn");
  });
}

function renderActiveSlide(project, slideIndex) {
  const slides = project.slides;
  activeSlideIndex = ((slideIndex % slides.length) + slides.length) % slides.length;
  const slide = slides[activeSlideIndex];

  const titleEl = inspectorBody?.querySelector(".chrome-title");
  const counterEl = inspectorBody?.querySelector(".slide-counter");
  const viewportEl = inspectorBody?.querySelector(".media-viewport");
  const thumbBtns = inspectorBody?.querySelectorAll(".thumb-btn");

  if (titleEl) titleEl.textContent = slide.caption[currentLang];
  if (counterEl) {
    counterEl.textContent = `${String(activeSlideIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }

  thumbBtns?.forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === activeSlideIndex);
    btn.setAttribute("aria-selected", String(idx === activeSlideIndex));
  });

  if (!viewportEl) return;
  viewportEl.innerHTML = "";

  if (slide.type === "image") {
    const zoomBtn = document.createElement("button");
    zoomBtn.type = "button";
    zoomBtn.className = "media-zoom-trigger";
    zoomBtn.setAttribute("aria-label", slide.caption[currentLang]);

    const img = document.createElement("img");
    img.id = "activeStageImg";
    img.src = slide.src;
    img.alt = slide.caption[currentLang];

    const badge = document.createElement("span");
    badge.className = "zoom-badge";
    badge.textContent = t("expandZoom");

    zoomBtn.append(img, badge);
    zoomBtn.addEventListener("click", () => {
      openLightboxFromStage(img, project, activeSlideIndex);
    });
    viewportEl.appendChild(zoomBtn);
  } else if (slide.type === "svg") {
    const tpl = document.getElementById(slide.templateId);
    if (tpl instanceof HTMLTemplateElement) {
      viewportEl.appendChild(tpl.content.cloneNode(true));
    }
  } else if (slide.type === "code") {
    const pre = document.createElement("pre");
    pre.className = "hcl-preview";
    const codeEl = document.createElement("code");
    codeEl.textContent = slide.code;
    pre.appendChild(codeEl);
    viewportEl.appendChild(pre);
  }
}

function renderInspectorBody(index, slideIndex = 0) {
  const project = PROJECTS[index];
  if (!project || !inspectorBody) return;
  const copy = project[currentLang];

  inspectorBody.innerHTML = "";

  const header = document.createElement("div");
  header.className = "insp-header";
  header.innerHTML = `
    <div class="insp-kicker">${copy.kicker}</div>
    <h3 class="insp-title">${copy.title}</h3>
    <p class="insp-lead">${copy.lead}</p>
  `;

  const stage = document.createElement("div");
  stage.className = "media-stage";
  stage.innerHTML = `
    <div class="media-chrome">
      <div class="media-chrome-left">
        <span class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="chrome-title"></span>
      </div>
      <div class="media-chrome-right">
        <span class="slide-counter">01 / 01</span>
        <button type="button" class="media-step-btn" data-media-prev aria-label="Previous slide">←</button>
        <button type="button" class="media-step-btn" data-media-next aria-label="Next slide">→</button>
      </div>
    </div>
    <div class="media-viewport"></div>
    <div class="media-thumbs" role="tablist" aria-label="Project gallery thumbnails"></div>
  `;

  const thumbsWrap = stage.querySelector(".media-thumbs");
  project.slides.forEach((slide, idx) => {
    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "thumb-btn";
    thumbBtn.setAttribute("role", "tab");

    if (slide.type === "image") {
      const thumbImg = document.createElement("img");
      thumbImg.src = slide.src;
      thumbImg.alt = slide.thumbLabel[currentLang];
      thumbBtn.appendChild(thumbImg);
    } else {
      const glyph = document.createElement("div");
      glyph.className = "thumb-glyph";
      glyph.textContent = slide.glyph || "VIEW";
      thumbBtn.appendChild(glyph);
    }

    const label = document.createElement("span");
    label.className = "thumb-label";
    label.textContent = slide.thumbLabel[currentLang];
    thumbBtn.appendChild(label);

    thumbBtn.addEventListener("click", () => renderActiveSlide(project, idx));
    thumbsWrap?.appendChild(thumbBtn);
  });

  stage.querySelector("[data-media-prev]")?.addEventListener("click", () => {
    renderActiveSlide(project, activeSlideIndex - 1);
  });
  stage.querySelector("[data-media-next]")?.addEventListener("click", () => {
    renderActiveSlide(project, activeSlideIndex + 1);
  });

  const section = document.createElement("div");
  section.className = "insp-section";
  const h4 = document.createElement("h4");
  h4.textContent = t("inspDecisionsHeading");
  const ul = document.createElement("ul");
  ul.className = "decision-list";
  copy.decisions.forEach((html) => {
    const li = document.createElement("li");
    li.innerHTML = html;
    ul.appendChild(li);
  });
  section.append(h4, ul);

  const tagsDiv = document.createElement("div");
  tagsDiv.className = "drawer-meta-tags";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsDiv.appendChild(span);
  });

  const linksDiv = document.createElement("div");
  linksDiv.className = "drawer-links";
  project.links.forEach((link) => {
    const a = document.createElement("a");
    a.className = `action-link${link.primary ? " is-primary" : ""}`;
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = link.label[currentLang];
    linksDiv.appendChild(a);
  });

  inspectorBody.append(header, stage, section, tagsDiv, linksDiv);
  renderActiveSlide(project, slideIndex);
}

function openProjectInspector(index, { scrollProjectsIntoView = false, slideIndex = 0, skipScramble = false } = {}) {
  if (!PROJECTS[index] || !inspectorBody || !workspaceEl || !inspectorEl) return;

  setFilter("all");
  activeProjectIndex = index;
  updateProjectRowStates();

  inspectorBody.classList.remove("is-entering");
  renderInspectorBody(index, slideIndex);
  void inspectorBody.offsetWidth;
  inspectorBody.classList.add("is-entering");

  const badgeLabel = `PROJECT 0${index} / 0${TOTAL_PROJECTS}`;
  if (inspectorBadge) {
    if (skipScramble) inspectorBadge.textContent = badgeLabel;
    else scrambleText(inspectorBadge, badgeLabel, 220);
  }
  const kickerEl = inspectorBody.querySelector(".insp-kicker");
  if (kickerEl) {
    if (!skipScramble) scrambleText(kickerEl, kickerEl.textContent || "", 260);
  }

  workspaceEl.classList.add("has-inspector");
  inspectorEl.setAttribute("aria-hidden", "false");
  inspectorEl.scrollTop = 0;

  if (inspectorBackdrop) inspectorBackdrop.hidden = false;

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

function getCurrentImageSlides() {
  if (activeProjectIndex === null || !PROJECTS[activeProjectIndex]) return [];
  return PROJECTS[activeProjectIndex].slides
    .map((slide, slideIdx) => ({ slide, slideIdx }))
    .filter((entry) => entry.slide.type === "image");
}

function updateLightboxContent() {
  const imgSlides = getCurrentImageSlides();
  if (imgSlides.length === 0 || !lightboxImg || !lightboxCaption || !lightboxCounter) return;

  lightboxImageIndex = ((lightboxImageIndex % imgSlides.length) + imgSlides.length) % imgSlides.length;
  const entry = imgSlides[lightboxImageIndex];

  lightboxImg.src = entry.slide.src;
  lightboxImg.alt = entry.slide.caption[currentLang];
  lightboxCaption.textContent = entry.slide.caption[currentLang];
  lightboxCounter.textContent = `${String(lightboxImageIndex + 1).padStart(2, "0")} / ${String(imgSlides.length).padStart(2, "0")}`;

  const multiple = imgSlides.length > 1;
  if (lightboxPrevBtn) lightboxPrevBtn.hidden = !multiple;
  if (lightboxNextBtn) lightboxNextBtn.hidden = !multiple;

  // Keep inspector slide synced behind the lightbox so close flies back to the matching thumbnail
  if (activeProjectIndex !== null && entry.slideIdx !== activeSlideIndex) {
    renderActiveSlide(PROJECTS[activeProjectIndex], entry.slideIdx);
  }
}

function openLightboxFromStage(sourceImgEl, project, currentSlideIdx) {
  if (!lightboxModal || !lightboxBox || !lightboxImg || isLightboxClosing) return;

  const imgSlides = getCurrentImageSlides();
  const matchedPos = imgSlides.findIndex((entry) => entry.slideIdx === currentSlideIdx);
  lightboxImageIndex = matchedPos >= 0 ? matchedPos : 0;

  const sourceRect = sourceImgEl.getBoundingClientRect();
  lastFocusedElement = document.activeElement;

  lightboxBox.style.transition = "none";
  lightboxBox.style.transform = "";
  lightboxModal.classList.remove("is-open");
  lightboxModal.hidden = false;

  updateLightboxContent();

  if (prefersReducedMotion() || sourceRect.width === 0) {
    lightboxModal.classList.add("is-open");
    document.getElementById("lightboxClose")?.focus();
    return;
  }

  const targetRect = lightboxBox.getBoundingClientRect();
  const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
  const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
  const sx = Math.max(0.18, sourceRect.width / Math.max(1, targetRect.width));
  const sy = Math.max(0.18, sourceRect.height / Math.max(1, targetRect.height));

  lightboxBox.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
  lightboxBox.style.opacity = "0.65";
  void lightboxBox.offsetWidth;

  lightboxModal.classList.add("is-open");
  lightboxBox.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease";
  lightboxBox.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
  lightboxBox.style.opacity = "1";
  document.getElementById("lightboxClose")?.focus();
}

function closeLightbox() {
  if (!lightboxModal || lightboxModal.hidden || !lightboxBox || isLightboxClosing) return false;

  const stageImg = document.getElementById("activeStageImg");
  const targetRect = stageImg instanceof HTMLImageElement ? stageImg.getBoundingClientRect() : null;

  if (prefersReducedMotion() || !targetRect || targetRect.width === 0) {
    lightboxModal.classList.remove("is-open");
    lightboxModal.hidden = true;
    lightboxBox.style.transform = "";
    lightboxBox.style.transition = "";
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
    return true;
  }

  isLightboxClosing = true;
  const currentRect = lightboxBox.getBoundingClientRect();
  const dx = targetRect.left + targetRect.width / 2 - (currentRect.left + currentRect.width / 2);
  const dy = targetRect.top + targetRect.height / 2 - (currentRect.top + currentRect.height / 2);
  const sx = Math.max(0.18, targetRect.width / Math.max(1, currentRect.width));
  const sy = Math.max(0.18, targetRect.height / Math.max(1, currentRect.height));

  lightboxModal.classList.remove("is-open");
  lightboxBox.style.transition = "transform 0.32s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.24s ease";
  lightboxBox.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
  lightboxBox.style.opacity = "0";

  const finalize = () => {
    if (!isLightboxClosing) return;
    isLightboxClosing = false;
    lightboxModal.hidden = true;
    lightboxBox.style.transition = "";
    lightboxBox.style.transform = "";
    lightboxBox.style.opacity = "";
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  };

  lightboxBox.addEventListener("transitionend", finalize, { once: true });
  setTimeout(finalize, 380);
  return true;
}

function renderPaletteList() {
  if (!paletteList) return;
  paletteList.innerHTML = "";

  if (filteredActions.length === 0) {
    const empty = document.createElement("li");
    empty.className = "palette-empty";
    empty.textContent = t("paletteEmpty");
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
  paletteInput.placeholder = t("palettePlaceholder");
  filteredActions = getPaletteActions();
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
  } else if (action.type === "toggleLang") {
    setLanguage(currentLang === "en" ? "pl" : "en");
  } else if (action.type === "toggleDensity") {
    setDensity(currentDensity === "full" ? "compact" : "full");
  } else if (action.type === "copy") {
    copyEmail();
  } else if (action.type === "url" && action.url) {
    window.open(action.url, "_blank", "noopener");
  }
}

function initControlsAndShortcuts() {
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang") || "en"));
  });

  document.querySelectorAll("[data-density]").forEach((btn) => {
    btn.addEventListener("click", () => setDensity(btn.getAttribute("data-density") || "full"));
  });

  document.getElementById("openPaletteBtn")?.addEventListener("click", openPalette);
  document.getElementById("copyEmailRail")?.addEventListener("click", () => copyEmail());
  document.getElementById("copyEmailFooter")?.addEventListener("click", () => copyEmail());
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  lightboxImg?.addEventListener("click", closeLightbox);

  lightboxPrevBtn?.addEventListener("click", () => {
    lightboxImageIndex -= 1;
    updateLightboxContent();
  });
  lightboxNextBtn?.addEventListener("click", () => {
    lightboxImageIndex += 1;
    updateLightboxContent();
  });

  paletteModal?.addEventListener("click", (event) => {
    if (event.target === paletteModal) closePalette();
  });

  lightboxModal?.addEventListener("click", (event) => {
    if (event.target === lightboxModal) closeLightbox();
  });

  paletteInput?.addEventListener("input", () => {
    const query = paletteInput.value.trim().toLowerCase();
    filteredActions = getPaletteActions().filter((action) =>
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

    if (lightboxModal && !lightboxModal.hidden) {
      if (event.key === "ArrowRight") {
        lightboxImageIndex += 1;
        updateLightboxContent();
      } else if (event.key === "ArrowLeft") {
        lightboxImageIndex -= 1;
        updateLightboxContent();
      }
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
    if (!paletteModal?.hidden) return;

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

setLanguage(currentLang, { silent: true });
setDensity(currentDensity, { silent: true });
updateClock();
setInterval(updateClock, 1000);
initProjectLedger();
initControlsAndShortcuts();
initScrollSpy();
initSpotlights();
