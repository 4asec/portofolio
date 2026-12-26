/* ==========================================================================
   4ASEC // VINTAGE CLI PORTFOLIO ENGINE
   Interactive Command Shell • Project Matrix • Cert Lightbox • Git Timeline
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Project Data
        To attach screenshots later, drop image files into `assets/projects/`
        and list their relative paths in `images: ["assets/projects/foo.png"]`.
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "01",
      slug: "asa-ai",
      perms: "drwxr-xr-x",
      filter: "ai-security",
      category: "AI Systems & Security",
      year: "2026",
      title: "ASA-AI",
      stack: ["Python", "SQLite WAL", "llama.cpp", "FastAPI", "HMAC-SHA256"],
      summary:
        "23-module local-first modular monolith AI operating system with 41 tools, cryptographic approval gating, and RTX 3050 local inference.",
      overview:
        "A 23-module, 41-tool local-first personal AI operating system engineered to unify autonomous academic tracking, cybersecurity scope guarding, financial/vehicle telemetry, and automated project scaffolding without cloud lock-in.",
      arch: [
        "Centralized ToolRegistry governing 41 tools across 4 strict autonomy tiers (LEVEL_0_READ_ONLY to LEVEL_3_EXTERNAL_MUTATION).",
        "HMAC-SHA256 approval tokens and strict path fencing preventing unauthorized filesystem access and redacting secrets from logs.",
        "Hybrid LLM router pairing deterministic zero-GPU fallback with local llama-server GPU inference (Qwen2.5-3B Q4_K_M).",
        "SQLite WAL-mode core with automated integrity diagnostics and verified online backups."
      ],
      metrics:
        "47.97 tokens/sec on RTX 3050 (2,360 MiB peak VRAM) · 300/300 passing assertions across 24 test suites.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "02",
      slug: "nusavision",
      perms: "drwxr-xr-x",
      filter: "defense-osint",
      category: "Kartika Cyber Hackathon",
      year: "2026",
      title: "NusaVision",
      stack: ["Python", "Multi-Agent AI", "Passive OSINT", "SOCMINT"],
      summary:
        "Multi-agent passive OSINT and threat-intelligence pipeline designed for blue-team triage at Kartika Cyber Hackathon 2026.",
      overview:
        "A multi-agent OSINT and threat intelligence architecture built for Kartika Cyber Hackathon 2026, orchestrating passive reconnaissance, cross-source entity correlation, and prioritized defensive briefings.",
      arch: [
        "Separates signal collection, cross-source entity verification, and threat scoring into isolated agent roles.",
        "Built around passive, non-intrusive OSINT/SOCMINT workflows to preserve operational safety.",
        "Generates structured analyst briefings with confidence indicators and traceable evidence chains."
      ],
      metrics:
        "Kartika Cyber Hackathon 2026 — Multi-Agent Defensive Threat Intelligence Concept.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "03",
      slug: "hydrogrid",
      perms: "drwxr-xr-x",
      filter: "iot-hardware",
      category: "PKM-GFT Edge IoT",
      year: "2026",
      title: "HydroGrid",
      stack: ["ESP32", "Ultrasonic Sensors", "Edge IoT", "Telemetry"],
      summary:
        "Smart box-culvert drainage and predictive urban flood mitigation architecture created for PKM-GFT POLINEMA.",
      overview:
        "An IoT smart box-culvert drainage and flood mitigation concept designed for PKM-GFT POLINEMA to transform passive urban drainage into an active edge-telemetry and diversion grid.",
      arch: [
        "Distributed ultrasonic water-level and flow-velocity sensor nodes embedded inside urban box culverts.",
        "Edge threshold evaluation triggers early overflow warnings and automated diversion routing before surface flooding.",
        "Engineered for scalable municipal deployment across flood-prone corridors."
      ],
      metrics: "PKM-GFT POLINEMA — Futuristic Civic Flood Resilience Blueprint.",
      repo: "https://github.com/4asec",
      images: []
    },
    {
      id: "04",
      slug: "sign-glove",
      perms: "drwxr-xr-x",
      filter: "iot-hardware",
      category: "SMAN 01 Batu — Best Project",
      year: "2025",
      title: "IoT Sign-Language Glove",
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
      slug: "xploit-bots",
      perms: "drwxr-xr-x",
      filter: "defense-osint",
      category: "OPSI & Python Defense",
      year: "2025",
      title: "X:PLOIT & Security Bots",
      stack: ["Python", "Discord API", "Honeypot", "Audit Logging"],
      summary:
        "OPSI cybersecurity research simulation paired with Python honeypot channels and tamper-aware audit logging bots.",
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
      slug: "nullbyte",
      perms: "drwxr-xr-x",
      filter: "ai-security",
      category: "Open Source Tooling",
      year: "2025",
      title: "NullByte-Collective & CLI Tooling",
      stack: ["Python", "Bash", "Kali Linux", "WSL2"],
      summary:
        "Open-source security utilities, Kali Linux / WSL2 automation scripts, and developer helpers published under 4asec.",
      overview:
        "Open-source security utilities, Kali Linux / WSL2 environment automation scripts, and developer tooling maintained under the 4asec & NullByte-Collective ecosystem.",
      arch: [
        "Modular Python CLI helpers and shell automation tailored for Kali Linux and WSL2 engineering workflows.",
        "Strict input sanitization and minimal dependency footprint for portable execution.",
        "Maintained openly for Informatics Engineering peers and blue-team learners."
      ],
      metrics: "Open-source repositories published publicly at github.com/4asec.",
      repo: "https://github.com/4asec",
      images: []
    }
  ];

  /* ------------------------------------------------------------------------
     2. Certifications & Achievements Data
        To attach real certificate scans later, place them in `assets/certs/`
        and set `image: "assets/certs/your-file.jpg"` on the relevant entry.
     ------------------------------------------------------------------------ */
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
    },
    {
      id: "CRT-06",
      title: "LDK Dodikjur Brawijaya Malang",
      note: "Leadership & discipline readiness training",
      issuer: "Dodikjur Rindam V/Brawijaya",
      year: "2026",
      image: ""
    }
  ];

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const projectsList = document.getElementById("projectsList");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const certsList = document.getElementById("certsList");

  const terminalOutput = document.getElementById("terminalOutput");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");
  const cmdChips = document.querySelectorAll(".cmd-chip");

  const navToggle = document.getElementById("navToggle");
  const cliNav = document.getElementById("cliNav");
  const navLinks = document.querySelectorAll(".cli-nav-link");
  const wibClock = document.getElementById("wibClock");
  const gitGraph = document.getElementById("gitGraph");
  const gitRailFill = document.getElementById("gitRailFill");

  const projectModal = document.getElementById("projectModal");
  const modalChromeTitle = document.getElementById("modalChromeTitle");
  const modalCat = document.getElementById("modalCat");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalOverview = document.getElementById("modalOverview");
  const modalGallery = document.getElementById("modalGallery");
  const modalStack = document.getElementById("modalStack");
  const modalArch = document.getElementById("modalArch");
  const modalMetrics = document.getElementById("modalMetrics");
  const modalRepoLink = document.getElementById("modalRepoLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const cliToast = document.getElementById("cliToast");

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     4. Helpers
     ------------------------------------------------------------------------ */
  function showToast(msg) {
    if (!cliToast) return;
    cliToast.textContent = `[OK] ${msg}`;
    cliToast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cliToast.classList.remove("is-visible");
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function copyText(value, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        () => showToast(successMsg),
        () => fallbackCopy(value, successMsg)
      );
    } else {
      fallbackCopy(value, successMsg);
    }
  }

  function fallbackCopy(value, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_err) {
      showToast("Copy unavailable — select email manually.");
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     5. Render Projects (ls -la ./projects/)
     ------------------------------------------------------------------------ */
  function renderProjects(filter = "all") {
    if (!projectsList) return;
    const filtered =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filter === filter);

    projectsList.innerHTML = filtered
      .map((proj) => {
        const tagsHtml = proj.stack
          .map((t) => `<span class="cli-tag">${escapeHtml(t)}</span>`)
          .join("");

        const thumbsHtml =
          Array.isArray(proj.images) && proj.images.length > 0
            ? `<div class="proj-thumb-strip">${proj.images
                .map(
                  (src) =>
                    `<img src="${escapeHtml(src)}" alt="${escapeHtml(proj.title)} screenshot" class="proj-thumb" loading="lazy" onerror="this.style.display='none'">`
                )
                .join("")}</div>`
            : "";

        return `
          <article class="project-entry" data-slug="${escapeHtml(proj.slug)}">
            <button type="button" class="project-trigger" data-open-project="${escapeHtml(proj.slug)}" aria-label="Inspect ${escapeHtml(proj.title)}">
              <div class="project-row-top">
                <span class="proj-perms">${escapeHtml(proj.perms)}</span>
                <span class="proj-id">${escapeHtml(proj.id)}</span>
                <span class="proj-title">${escapeHtml(proj.title)}</span>
                <span class="proj-cat">${escapeHtml(proj.category)}</span>
                <span class="proj-year">${escapeHtml(proj.year)}</span>
              </div>
              <div class="project-row-body">
                <p class="proj-summary">${escapeHtml(proj.summary)}</p>
                <div class="proj-tags-row">
                  ${tagsHtml}
                  <span class="proj-open-hint">[cat README.md →]</span>
                </div>
                ${thumbsHtml}
              </div>
            </button>
          </article>
        `;
      })
      .join("");

    projectsList.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-open-project"));
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.getAttribute("data-filter") || "all");
    });
  });

  /* ------------------------------------------------------------------------
     6. Render Certifications & Achievements
     ------------------------------------------------------------------------ */
  function renderCerts() {
    if (!certsList) return;
    certsList.innerHTML = CERTS.map((cert) => {
      const assetCell = cert.image
        ? `<button type="button" class="cert-asset-btn" data-lightbox-src="${escapeHtml(cert.image)}" data-lightbox-caption="${escapeHtml(cert.title)}">[view scan]</button>`
        : `<span class="cert-asset-status">verified</span>`;

      return `
        <div class="cert-row">
          <span class="cert-id">${escapeHtml(cert.id)}</span>
          <div>
            <span class="cert-name">${escapeHtml(cert.title)}</span>
            <span class="cert-sub">${escapeHtml(cert.note)}</span>
          </div>
          <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
          <span class="cert-year">${escapeHtml(cert.year)}</span>
          <div>${assetCell}</div>
        </div>
      `;
    }).join("");

    certsList.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(
          btn.getAttribute("data-lightbox-src"),
          btn.getAttribute("data-lightbox-caption") || "certificate_scan"
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Project Modal & Lightbox
     ------------------------------------------------------------------------ */
  function openProjectModal(slug) {
    const proj = PROJECTS.find((p) => p.slug === slug);
    if (!proj || !projectModal) return;

    modalChromeTitle.textContent = `cat ./projects/${proj.slug}/README.md`;
    modalCat.textContent = proj.category;
    modalYear.textContent = proj.year;
    modalTitle.textContent = `${proj.id} // ${proj.title}`;
    modalOverview.textContent = proj.overview;
    modalMetrics.textContent = proj.metrics;
    modalRepoLink.href = proj.repo;

    modalStack.innerHTML = proj.stack
      .map((s) => `<span class="cli-tag">${escapeHtml(s)}</span>`)
      .join("");

    modalArch.innerHTML = proj.arch
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    if (Array.isArray(proj.images) && proj.images.length > 0) {
      modalGallery.hidden = false;
      modalGallery.innerHTML = proj.images
        .map(
          (src, idx) =>
            `<button type="button" class="modal-gallery-btn" data-lb-src="${escapeHtml(src)}" data-lb-cap="${escapeHtml(proj.title)} — screenshot #${idx + 1}">
              <img src="${escapeHtml(src)}" alt="${escapeHtml(proj.title)} screenshot ${idx + 1}" onerror="this.parentElement.style.display='none'">
            </button>`
        )
        .join("");

      modalGallery.querySelectorAll("[data-lb-src]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openLightbox(
            btn.getAttribute("data-lb-src"),
            btn.getAttribute("data-lb-cap")
          );
        });
      });
    } else {
      modalGallery.hidden = true;
      modalGallery.innerHTML = "";
    }

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openLightbox(src, caption) {
    if (!lightboxModal || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Preview image";
    lightboxCaption.textContent = caption || "asset_preview";
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    if (!projectModal || projectModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal && !lightboxModal.hidden) {
        closeLightbox();
      } else if (projectModal && !projectModal.hidden) {
        closeProjectModal();
      }
    }
  });

  /* ------------------------------------------------------------------------
     8. Interactive Command Prompt
     ------------------------------------------------------------------------ */
  function appendTermLine(text, cls = "") {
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

    appendTermLine(`guest@4asec:~$ ${input}`, "term-cmd");
    const parts = input.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    switch (cmd) {
      case "help":
        appendTermLine("Available commands:");
        appendTermLine("  whoami      - Identity & education summary", "term-muted");
        appendTermLine("  projects    - List & jump to ./projects/ (01-06)", "term-muted");
        appendTermLine("  open <slug> - Open project modal (e.g. open asa-ai)", "term-muted");
        appendTermLine("  skills      - Print tech stack & jump to #about", "term-muted");
        appendTermLine("  timeline    - Jump to git log journey", "term-muted");
        appendTermLine("  certs       - Print achievements & jump to #certs", "term-muted");
        appendTermLine("  contact     - Print contact.json & jump to #contact", "term-muted");
        appendTermLine("  uname       - Show system info", "term-muted");
        appendTermLine("  clear       - Clear terminal buffer", "term-muted");
        break;

      case "whoami":
        appendTermLine("Muhammad Raffa Danendra (4asec)", "term-accent");
        appendTermLine("AI Systems & Cybersecurity Engineer | D4 Teknik Informatika POLINEMA", "term-muted");
        appendTermLine("Roles: Ketua Kelas TI-1F · Fungsionaris HMTI (RMB) · Malang, ID", "term-muted");
        break;

      case "projects":
      case "ls":
        PROJECTS.forEach((p) => {
          appendTermLine(`  ${p.id}  ${p.slug.padEnd(14)} ${p.title} [${p.category}]`, "term-muted");
        });
        appendTermLine("-> Jumping to #work (tip: run 'open asa-ai' to inspect)", "term-accent");
        scrollToSection("work");
        break;

      case "open": {
        if (!arg) {
          appendTermLine("Usage: open <slug> (asa-ai, nusavision, hydrogrid, sign-glove, xploit-bots, nullbyte)", "term-error");
          break;
        }
        const match = PROJECTS.find(
          (p) => p.slug === arg || p.title.toLowerCase().includes(arg) || p.id === arg
        );
        if (match) {
          appendTermLine(`-> Opening ./projects/${match.slug}/README.md ...`, "term-accent");
          openProjectModal(match.slug);
        } else {
          appendTermLine(`open: '${arg}' not found. Run 'projects' to list available slugs.`, "term-error");
        }
        break;
      }

      case "skills":
        appendTermLine("[01] Cybersecurity: Red/Blue Team, PortSwigger, Burp Suite Pro, Kali/WSL2, OSINT", "term-muted");
        appendTermLine("[02] AI & Systems : Python, PyTorch, CUDA, FastAPI, SQLite WAL, llama.cpp", "term-muted");
        appendTermLine("[03] Lang & HW    : Java, C++, HTML/CSS/JS, Arduino Nano/Uno, ESP32", "term-muted");
        scrollToSection("about");
        break;

      case "timeline":
      case "git":
        appendTermLine("-> Jumping to #timeline (git log --graph)", "term-accent");
        scrollToSection("timeline");
        break;

      case "certs":
        CERTS.forEach((c) => {
          appendTermLine(`  ${c.id}  ${c.title} (${c.year})`, "term-muted");
        });
        appendTermLine("-> Jumping to #certs", "term-accent");
        scrollToSection("certs");
        break;

      case "contact":
        appendTermLine('  github   : https://github.com/4asec', "term-muted");
        appendTermLine('  linkedin : https://www.linkedin.com/in/raffa-danendra/', "term-muted");
        appendTermLine('  email    : raffadanendraa@gmail.com', "term-muted");
        appendTermLine("-> Jumping to #contact", "term-accent");
        scrollToSection("contact");
        break;

      case "uname":
        appendTermLine("Linux 4asec-portfolio 2.0.26-cli #1 SMP POLINEMA Malang x86_64 GNU/Linux", "term-muted");
        break;

      case "clear":
        if (terminalOutput) terminalOutput.innerHTML = "";
        appendTermLine("Buffer cleared. Type 'help' for commands.", "term-muted");
        break;

      default:
        appendTermLine(`bash: ${cmd}: command not found. Type 'help' for available commands.`, "term-error");
    }
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(terminalInput.value);
      terminalInput.value = "";
    });
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd") || "";
      runCommand(cmd);
      if (terminalInput && cmd !== "clear") terminalInput.focus();
    });
  });

  /* ------------------------------------------------------------------------
     9. ASCII Progress Bars
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".ascii-bar").forEach((bar) => {
    const pct = Math.max(0, Math.min(100, Number(bar.getAttribute("data-pct")) || 0));
    const total = 20;
    const filled = Math.round((pct / 100) * total);
    const empty = total - filled;
    bar.textContent = `[${"█".repeat(filled)}${"░".repeat(empty)}]`;
  });

  /* ------------------------------------------------------------------------
     10. Live WIB Clock
     ------------------------------------------------------------------------ */
  function updateClock() {
    if (!wibClock) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      wibClock.textContent = `${formatted} WIB`;
    } catch (_e) {
      wibClock.textContent = "MALANG, ID (WIB)";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     11. Mobile Menu Toggle & Scroll Spy
     ------------------------------------------------------------------------ */
  if (navToggle && cliNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = cliNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "[close]" : "[menu]";
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        cliNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "[menu]";
      });
    });
  }

  function updateScrollEffects() {
    // Git timeline rail fill
    if (gitGraph && gitRailFill) {
      const rect = gitGraph.getBoundingClientRect();
      const winH = window.innerHeight;
      const start = winH * 0.78;
      const progress = (start - rect.top) / Math.max(1, rect.height * 0.85);
      const clamped = Math.max(0, Math.min(1, progress));
      gitRailFill.style.height = `${(clamped * 100).toFixed(1)}%`;
    }

    // Active nav link highlight
    const sections = ["work", "timeline", "certs", "about", "contact"];
    let current = "";
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top <= 160) current = id;
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     12. Scroll Reveal & Count-Up
     ------------------------------------------------------------------------ */
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  function animateMetric(el) {
    const target = Number(el.getAttribute("data-count")) || 0;
    const decimals = Number(el.getAttribute("data-decimals")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const pad = Number(el.getAttribute("data-pad")) || 0;
    const duration = 700;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      let formatted =
        decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (pad > 0 && decimals === 0) formatted = formatted.padStart(pad, "0");
      el.textContent = `${formatted}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!prefersReduced) {
    document.querySelectorAll(".telemetry-val[data-count]").forEach(animateMetric);
  }

  /* ------------------------------------------------------------------------
     13. Copy Email Button
     ------------------------------------------------------------------------ */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.getAttribute("data-email") || "raffadanendraa@gmail.com";
      copyText(email, `Copied ${email}`);
    });
  }

  /* ------------------------------------------------------------------------
     14. Initialize
     ------------------------------------------------------------------------ */
  renderProjects("all");
  renderCerts();
})();
