/* ==========================================================================
   4ASEC // VINTAGE CLI PORTFOLIO ENGINE (v5)
   Compact Scramble Project List • Original README Card Modal • Mini Shell
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS = [
    {
      id: "01",
      slug: "waaiscr",
      filter: "ai-security",
      status: "LIVE",
      statusClass: "is-live",
      role: "Creator & Developer",
      category: "AI Systems & Automation",
      year: "2026",
      title: "WAAISCR",
      blueprint: "FastAPI · Baileys · SQLite · Gemini API · APScheduler · yt-dlp · Markdown RAG",
      stack: ["FastAPI", "Baileys", "SQLite", "Gemini API", "APScheduler", "yt-dlp", "Markdown RAG"],
      summary:
        "WhatsApp AI Second Brain & proactive planner with auto-numbering SQLite archive, multi-layer IG extraction, and per-semester Markdown RAG.",
      overview:
        "WhatsApp AI Second Brain & proactive planner built to ingest links, summarize critically with Gemini API, archive items with per-category auto-numbering in SQLite, fire scheduled reminders in WIB via APScheduler, and answer course queries from local per-semester Markdown notes.",
      arch: [
        "Baileys Node.js WhatsApp bridge with whitelist enforcement, anti-echo protection, and link-preview forwarding.",
        "Multi-layer Instagram extractor (embed, yt-dlp --ignore-no-formats-error, instaloader, and WhatsApp preview fallback).",
        "SQLite auto-numbering archive (1.1, 1.2, 2.1) with normalized URL deduplication and /list, /search, /item commands.",
        "APScheduler proactive reminders with dynamic mode filtering (liburan/kuliah), /tugas, /replan, and token-saving Markdown RAG."
      ],
      metrics: "Public live repository published at github.com/4asec/WAAISCR.",
      repo: "https://github.com/4asec/WAAISCR",
      images: []
    },
    {
      id: "02",
      slug: "asa-ai",
      filter: "ai-security",
      status: "LOCAL BUILD",
      statusClass: "",
      role: "Lead Architect",
      category: "AI Systems & Security",
      year: "2026",
      title: "ASA-AI",
      blueprint: "23 Modules · 41 Tools · HMAC-SHA256 · RTX 3050 (47.97 tok/s)",
      stack: ["Python", "SQLite WAL", "llama.cpp", "FastAPI", "HMAC-SHA256"],
      summary:
        "23-module local-first modular monolith AI with 41 tools across 4 autonomy tiers, HMAC-SHA256 gating, and verified RTX 3050 local inference.",
      overview:
        "A 23-module, 41-tool local-first personal AI operating system engineered to unify autonomous academic tracking, cybersecurity scope guarding, financial/vehicle telemetry, and automated project scaffolding without cloud lock-in.",
      arch: [
        "Centralized ToolRegistry governing 41 tools across 4 strict autonomy tiers (LEVEL_0_READ_ONLY to LEVEL_3_EXTERNAL_MUTATION).",
        "HMAC-SHA256 approval tokens and strict path fencing preventing unauthorized filesystem access.",
        "Hybrid LLM router pairing zero-GPU deterministic fallback with local llama-server GPU inference (Qwen2.5-3B Q4_K_M).",
        "SQLite WAL-mode core with integrity diagnostics and verified online backups."
      ],
      metrics:
        "47.97 tokens/sec on RTX 3050 (2,360 MiB peak VRAM) · 300/300 passing assertions across 24 test suites (local build — no public repo link yet).",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "03",
      slug: "nusavision",
      filter: "defense-osint",
      status: "HACKATHON",
      statusClass: "is-hackathon",
      role: "Security Architect",
      category: "Kartika Cyber Hackathon",
      year: "2026",
      title: "NusaVision",
      blueprint: "Multi-Agent Pipeline · Passive OSINT · SOCMINT · Triage",
      stack: ["Python", "Multi-Agent AI", "Passive OSINT", "SOCMINT"],
      summary:
        "Multi-agent passive OSINT and threat-intelligence pipeline orchestrating entity correlation and structured defensive briefings for blue-team triage.",
      overview:
        "A multi-agent OSINT and threat intelligence architecture built for Kartika Cyber Hackathon 2026, orchestrating passive reconnaissance, cross-source entity correlation, and prioritized defensive briefings.",
      arch: [
        "Separates signal collection, cross-source entity verification, and threat scoring into isolated agent roles.",
        "Built around passive, non-intrusive OSINT/SOCMINT workflows for operational safety.",
        "Generates structured analyst briefings with confidence indicators and traceable evidence chains."
      ],
      metrics:
        "Kartika Cyber Hackathon 2026 — Multi-Agent Defensive Threat Intelligence Concept.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "04",
      slug: "iot-sign-glove",
      filter: "iot-hardware",
      status: "PROTOTYPE",
      statusClass: "",
      role: "Hardware & Firmware",
      category: "SMAN 01 Batu — Best Project",
      year: "2025",
      title: "IoT Sign-Language Glove",
      blueprint: "Arduino Nano · Flex Sensors · C++ Calibration · Wearable",
      stack: ["Arduino Nano", "C++", "Flex Sensors", "Embedded"],
      summary:
        "Wearable assistive glove translating real-time hand gestures via flex sensors; awarded Best-in-Cohort at SMAN 01 Batu.",
      overview:
        "A wearable assistive communication prototype powered by an Arduino Nano microcontroller and multi-finger flex sensors, translating real-time hand articulation into accessible digital output.",
      arch: [
        "Arduino Nano microcontroller sampling continuous analog resistance across multi-finger flex sensors.",
        "Embedded C++ calibration and noise-filtering thresholds for reliable gesture recognition.",
        "Low-cost ergonomic build utilizing accessible off-the-shelf embedded hardware."
      ],
      metrics:
        "Awarded Best-in-Cohort Hardware Engineering Project at SMAN 01 Batu.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "05",
      slug: "xploit-and-bots",
      filter: "defense-osint",
      status: "RESEARCH",
      statusClass: "",
      role: "Developer & Researcher",
      category: "OPSI & Python Defense",
      year: "2025",
      title: "X:PLOIT & Security Bots",
      blueprint: "OPSI Cyber Simulation · Honeypot Channels · Audit Logs",
      stack: ["Python", "Discord API", "Honeypot", "Audit Logging"],
      summary:
        "OPSI cybersecurity research simulation paired with Python honeypot decoy channels and tamper-aware audit-logging bots.",
      overview:
        "A dual defensive initiative combining X:PLOIT—an interactive cybersecurity research simulation for OPSI—with Python-based Discord honeypot traps and immutable audit-logging bots.",
      arch: [
        "Python Discord security bots deploying decoy honeypot channels and tamper-aware event audit logs.",
        "X:PLOIT OPSI simulation modeling real-world attack vectors and defensive trade-offs.",
        "Automated input inspection and role-verification guards mitigating spam and phishing raids."
      ],
      metrics:
        "OPSI Cybersecurity Research Simulation + Active Python SecOps Telemetry Tooling.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "06",
      slug: "nullbyte-tooling",
      filter: "ai-security",
      status: "OPEN SOURCE",
      statusClass: "",
      role: "Maintainer",
      category: "Open Source Tooling",
      year: "2025",
      title: "NullByte-Collective & CLI Tooling",
      blueprint: "Python CLI Helpers · Kali Linux · WSL2 Automation",
      stack: ["Python", "Bash", "Kali Linux", "WSL2"],
      summary:
        "Open-source security utilities and Kali Linux / WSL2 automation scripts published publicly under the 4asec ecosystem.",
      overview:
        "Open-source security utilities, Kali Linux / WSL2 environment automation scripts, and developer tooling maintained under the 4asec & NullByte-Collective ecosystem.",
      arch: [
        "Modular Python CLI helpers and shell automation tailored for Kali Linux and WSL2 workflows.",
        "Strict input sanitization and minimal dependency footprint for portable execution.",
        "Maintained openly for Informatics Engineering peers and blue-team learners."
      ],
      metrics: "Open-source repositories published publicly at github.com/4asec.",
      repo: "https://github.com/4asec",
      images: []
    }
  ];

  // Separated from active code PROJECTS so proposals do not mix with shipped builds.
  const CONCEPTS = [
    {
      id: "R-01",
      slug: "hydrogrid",
      status: "PROPOSAL",
      year: "2026",
      title: "HydroGrid",
      category: "PKM-GFT Edge IoT",
      stack: ["ESP32", "Ultrasonic Sensors", "Edge AI", "Telemetry"],
      summary:
        "Smart box-culvert drainage and predictive urban flood mitigation concept created for PKM-GFT / CTPS POLINEMA."
    }
  ];

  const CERTS = [
    {
      id: "CRT-01",
      title: "Best-in-Cohort — IoT Sign-Language Glove",
      note: "Arduino Nano & flex-sensor assistive prototype",
      issuer: "SMAN 01 Batu",
      year: "2025",
      image: ""
    },
    {
      id: "CRT-02",
      title: "Kartika Cyber Hackathon — NusaVision",
      note: "Multi-agent OSINT & threat-intelligence architecture",
      issuer: "Kartika Cyber Hackathon",
      year: "2026",
      image: ""
    },
    {
      id: "CRT-03",
      title: "PKM-GFT — HydroGrid",
      note: "Smart box-culvert drainage & flood mitigation blueprint",
      issuer: "POLINEMA",
      year: "2026",
      image: ""
    },
    {
      id: "CRT-04",
      title: "OPSI Research — X:PLOIT",
      note: "Cybersecurity attack/defense simulation research",
      issuer: "OPSI / Kemendikbud",
      year: "2025",
      image: ""
    },
    {
      id: "CRT-05",
      title: "Juara Turnamen Karate",
      note: "Multi-tournament competitive martial arts awards",
      issuer: "Regional Tournaments",
      year: "2023–25",
      image: ""
    }
  ];

  /*
   * Drop Karate/competition certificate scans into `assets/certificates/`
   * and add `{ src: "assets/certificates/file.jpg", caption: "Judul" }` here.
   */
  const CERT_SCANS = [];

  const projectsList = document.getElementById("projectsList");
  const conceptsList = document.getElementById("conceptsList");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const certsList = document.getElementById("certsList");
  const certScansGrid = document.getElementById("certScansGrid");
  const certScansEmpty = document.getElementById("certScansEmpty");
  const navLinks = document.querySelectorAll(".cli-nav-link");
  const gitGraph = document.getElementById("gitGraph");
  const gitRailFill = document.getElementById("gitRailFill");

  const terminalOutput = document.getElementById("terminalOutput");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");

  const projectModal = document.getElementById("projectModal");
  const modalCardHost = document.getElementById("modalCardHost");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const cliToast = document.getElementById("cliToast");

  let toastTimer = null;
  let lastTriggerEl = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    if (!cliToast) return;
    cliToast.textContent = `[OK] ${msg}`;
    cliToast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => cliToast.classList.remove("is-visible"), 2200);
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrambleText(el) {
    if (!el || prefersReducedMotion) return;
    const original = el.getAttribute("data-text") || el.textContent;
    if (!original) return;

    if (el._scrambleFrame) {
      cancelAnimationFrame(el._scrambleFrame);
      el._scrambleFrame = null;
    }

    const duration = 260;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      if (progress >= 1) {
        el.textContent = original;
        el._scrambleFrame = null;
        return;
      }
      const lockedCount = Math.floor(progress * original.length);
      let out = "";
      for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        if (i < lockedCount || ch === " " || ch === ":" || ch === "-" || ch === "&") {
          out += ch;
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      el.textContent = out;
      el._scrambleFrame = requestAnimationFrame(step);
    }

    el._scrambleFrame = requestAnimationFrame(step);
  }

  function renderProjects(filter = "all") {
    if (!projectsList) return;
    const list =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filter === filter);

    projectsList.innerHTML = list
      .map(
        (p) => `
        <button
          type="button"
          class="project-compact-row"
          data-open-project="${escapeHtml(p.slug)}"
          aria-label="Open project ${escapeHtml(p.title)} (${escapeHtml(p.status)})"
        >
          <span class="compact-idx">[${escapeHtml(p.id)}]</span>
          <span class="compact-main">
            <span class="compact-title" data-text="${escapeHtml(p.title)}">${escapeHtml(p.title)}</span>
            <span class="compact-summary">${escapeHtml(p.stack.slice(0, 4).join(" · "))} — ${escapeHtml(p.summary)}</span>
          </span>
          <span class="compact-status ${escapeHtml(p.statusClass)}">${escapeHtml(p.status)}</span>
          <span class="compact-open" aria-hidden="true">[open]</span>
        </button>
      `
      )
      .join("");

    projectsList.querySelectorAll("[data-open-project]").forEach((btn) => {
      const titleEl = btn.querySelector(".compact-title");
      btn.addEventListener("mouseenter", () => scrambleText(titleEl));
      btn.addEventListener("mouseleave", () => {
        if (titleEl && titleEl._scrambleFrame) {
          cancelAnimationFrame(titleEl._scrambleFrame);
          titleEl._scrambleFrame = null;
          titleEl.textContent = titleEl.getAttribute("data-text") || titleEl.textContent;
        }
      });
      btn.addEventListener("click", () => {
        lastTriggerEl = btn;
        openProjectModal(btn.getAttribute("data-open-project"));
      });
    });
  }

  function renderConcepts() {
    if (!conceptsList) return;
    conceptsList.innerHTML = CONCEPTS.map(
      (c) => `
        <article class="concept-row">
          <div class="concept-row-top">
            <h4 class="concept-row-title">[${escapeHtml(c.id)}] ${escapeHtml(c.title)} <span class="text-muted">(${escapeHtml(c.category)})</span></h4>
            <span class="compact-status is-proposal">${escapeHtml(c.status)}</span>
          </div>
          <p class="concept-row-desc">${escapeHtml(c.summary)}</p>
          <div class="readme-tags" style="margin-bottom:0;">
            ${c.stack.map((s) => `<span class="readme-tag">${escapeHtml(s)}</span>`).join("")}
            <span class="readme-tag">Year: ${escapeHtml(c.year)}</span>
          </div>
        </article>
      `
    ).join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.getAttribute("data-filter") || "all");
    });
  });

  function renderCerts() {
    if (!certsList) return;
    certsList.innerHTML = CERTS.map((c) => {
      const action = c.image
        ? `<button type="button" class="cert-view-btn" data-lb-src="${escapeHtml(c.image)}" data-lb-cap="${escapeHtml(c.title)}">[view]</button>`
        : `<span class="cert-status">verified</span>`;
      return `
        <div class="cert-row">
          <span class="cert-id">${escapeHtml(c.id)}</span>
          <div>
            <span class="cert-name">${escapeHtml(c.title)}</span>
            <span class="cert-note">${escapeHtml(c.note)}</span>
          </div>
          <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
          <span class="cert-year">${escapeHtml(c.year)}</span>
          ${action}
        </div>
      `;
    }).join("");

    certsList.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lastTriggerEl = btn;
        openLightbox(
          btn.getAttribute("data-lb-src"),
          btn.getAttribute("data-lb-cap") || "certificate"
        );
      });
    });

    if (certScansGrid && certScansEmpty) {
      if (Array.isArray(CERT_SCANS) && CERT_SCANS.length > 0) {
        certScansEmpty.hidden = true;
        certScansGrid.hidden = false;
        certScansGrid.innerHTML = CERT_SCANS.map(
          (scan) => `
            <button type="button" class="cert-scan-btn" data-lb-src="${escapeHtml(scan.src)}" data-lb-cap="${escapeHtml(scan.caption || "certificate")}">
              <img src="${escapeHtml(scan.src)}" alt="${escapeHtml(scan.caption || "Certificate scan")}" loading="lazy">
              <span class="cert-scan-cap">${escapeHtml(scan.caption || "")}</span>
            </button>
          `
        ).join("");
        certScansGrid.querySelectorAll("[data-lb-src]").forEach((btn) => {
          btn.addEventListener("click", () => {
            lastTriggerEl = btn;
            openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap"));
          });
        });
      } else {
        certScansGrid.hidden = true;
        certScansGrid.innerHTML = "";
        certScansEmpty.hidden = false;
      }
    }
  }

  function openProjectModal(slug) {
    const p = PROJECTS.find((item) => item.slug === slug);
    if (!p || !projectModal || !modalCardHost) return;

    const hasImage = Array.isArray(p.images) && p.images.length > 0;
    const mediaContent = hasImage
      ? `<img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)} preview" class="readme-media-img" loading="lazy">`
      : `<div class="readme-placeholder">
          <div class="ph-top">
            <span class="ph-id">[${escapeHtml(p.id)} // ${escapeHtml(p.year)}]</span>
            <span>./projects/${escapeHtml(p.slug)}</span>
          </div>
          <div class="ph-center">
            <div class="ph-title">${escapeHtml(p.title)}</div>
            <div class="ph-arch">&gt; ${escapeHtml(p.blueprint)}</div>
          </div>
          <div class="ph-bottom">
            <span>STACK: ${escapeHtml(p.stack.slice(0, 4).join(" · "))}</span>
            <span>[${escapeHtml(p.status)}]</span>
          </div>
        </div>`;

    // Render the exact original .readme-card inside the overlay
    modalCardHost.innerHTML = `
      <article class="readme-card">
        <div class="readme-topbar">
          <div class="readme-path">
            <span class="readme-dollar">$</span>
            <span>cat ./${escapeHtml(p.slug)}/README.md</span>
          </div>
          <span class="readme-mode">${escapeHtml(p.status)}</span>
        </div>

        <div class="readme-media-wrap">
          <div class="readme-media-btn" style="cursor:default;">
            ${mediaContent}
          </div>
        </div>

        <div class="readme-body">
          <h3 class="readme-title" id="modalCardTitle">${escapeHtml(p.title)}</h3>
          <p class="readme-desc modal-readme-desc">${escapeHtml(p.overview)}</p>

          <div class="modal-readme-extra">
            <div>
              <h4 class="modal-extra-label"># architecture</h4>
              <ul class="modal-list">
                ${p.arch.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="modal-extra-label"># metrics</h4>
              <p class="modal-metrics">${escapeHtml(p.metrics)}</p>
            </div>
          </div>

          <div class="readme-tags">
            <span class="readme-tag">Role: ${escapeHtml(p.role)}</span>
            <span class="readme-tag">Category: ${escapeHtml(p.category)}</span>
            <span class="readme-tag">Year: ${escapeHtml(p.year)}</span>
          </div>

          <div class="modal-actions" style="margin-top:0.25rem;">
            <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer" class="readme-btn">
              → ./open --github
            </a>
            <button type="button" class="cli-link-btn" data-close-modal>[close]</button>
          </div>
        </div>
      </article>
    `;

    modalCardHost.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openLightbox(src, caption) {
    if (!lightboxModal || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Preview";
    lightboxCaption.textContent = caption || "preview";
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    if (!projectModal || projectModal.hidden) document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProjectModal));
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      else if (projectModal && !projectModal.hidden) closeProjectModal();
    }
  });

  // Mini shell command handler
  function appendLine(text, cls = "") {
    if (!terminalOutput) return;
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    appendLine(`guest@4asec:~$ ${input}`, "term-cmd");
    const [cmdRaw, ...rest] = input.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ").toLowerCase();

    if (cmd === "help") {
      appendLine("commands: whoami, about, projects, open <slug>, certs, contact, clear", "term-dim");
    } else if (cmd === "whoami") {
      appendLine("Muhammad Raffa Danendra (4asec) — AI Systems & Cybersecurity Student @ POLINEMA", "term-ok");
      scrollToSection("whoami");
    } else if (cmd === "about" || cmd === "skills") {
      appendLine("-> Opening ~/about terminal window", "term-ok");
      scrollToSection("about");
    } else if (cmd === "projects" || cmd === "ls") {
      PROJECTS.forEach((p) => appendLine(`  ${p.id}  ${p.slug} — ${p.title} [${p.status}]`, "term-dim"));
      scrollToSection("projects");
    } else if (cmd === "open") {
      const m = PROJECTS.find((p) => p.slug === arg || p.id === arg || p.title.toLowerCase().includes(arg));
      if (m) openProjectModal(m.slug);
      else appendLine(`open: '${arg || "(empty)"}' not found`, "term-err");
    } else if (cmd === "certs") {
      CERTS.forEach((c) => appendLine(`  ${c.id}  ${c.title} (${c.year})`, "term-dim"));
      scrollToSection("certs");
    } else if (cmd === "contact") {
      appendLine("github: https://github.com/4asec", "term-dim");
      appendLine("linkedin: https://www.linkedin.com/in/raffa-danendra/", "term-dim");
      appendLine("email: raffadanendraa@gmail.com", "term-dim");
    } else if (cmd === "clear") {
      if (terminalOutput) terminalOutput.innerHTML = "";
    } else {
      appendLine(`bash: ${cmd}: command not found (try 'help')`, "term-err");
    }
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(terminalInput.value);
      terminalInput.value = "";
    });
  }

  // Copy email
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.getAttribute("data-email") || "raffadanendraa@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          () => showToast(`Copied ${email}`),
          () => showToast(email)
        );
      } else {
        showToast(email);
      }
    });
  }

  // Scroll rail & active nav
  function onScroll() {
    if (gitGraph && gitRailFill) {
      const rect = gitGraph.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const pct = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, rect.height * 0.85)));
      gitRailFill.style.height = `${(pct * 100).toFixed(1)}%`;
    }

    let active = "whoami";
    if (document.getElementById("contact").getBoundingClientRect().top <= 240) active = "contact";
    else if (document.getElementById("projects").getBoundingClientRect().top <= 240) active = "projects";

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${active}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Subtle reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            o.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  renderProjects("all");
  renderConcepts();
  renderCerts();
})();
