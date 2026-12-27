/* ==========================================================================
   4ASEC // VINTAGE CLI PORTFOLIO ENGINE (v8)
   Progressive Enhancement over Static HTML • Unified Cert List • Scroll HUD
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS_BY_SLUG = {
    waaiscr: {
      id: "01",
      slug: "waaiscr",
      group: "ai-automation",
      status: "live",
      role: "Creator & Developer",
      category: "AI Automation",
      year: "2026",
      title: "WAAISCR",
      blueprint: "FastAPI · Baileys · SQLite · Gemini API · APScheduler · yt-dlp · Markdown RAG",
      stack: ["FastAPI", "Baileys", "SQLite", "Gemini API", "APScheduler", "yt-dlp", "Markdown RAG"],
      overview:
        "WhatsApp AI planner & link curator that summarizes incoming links critically with Gemini API, stores items with per-category auto-numbering in SQLite, fires scheduled WIB reminders via APScheduler, and answers course questions from local Markdown notes.",
      arch: [
        "Baileys Node.js WhatsApp bridge with whitelist enforcement, anti-echo protection, and link-preview forwarding.",
        "Multi-layer Instagram extractor (embed, yt-dlp --ignore-no-formats-error, instaloader, and WhatsApp preview fallback).",
        "SQLite auto-numbering archive (1.1, 1.2, 2.1) with normalized URL deduplication and /list, /search, /item commands.",
        "APScheduler reminders with dynamic mode filtering (liburan/kuliah), /tugas, /replan, and token-saving Markdown RAG."
      ],
      metrics: "Public live repository published at github.com/4asec/WAAISCR.",
      repo: "https://github.com/4asec/WAAISCR",
      images: []
    },
    "asa-ai": {
      id: "02",
      slug: "asa-ai",
      group: "ai-automation",
      status: "local",
      role: "Lead Architect",
      category: "AI Systems & Security",
      year: "2026",
      title: "ASA-AI",
      blueprint: "23 Modules · 41 Tools · HMAC-SHA256 · RTX 3050 (47.97 tok/s)",
      stack: ["Python", "SQLite WAL", "llama.cpp", "FastAPI", "HMAC-SHA256"],
      overview:
        "Local-first assistant core designed around a 23-module, 41-tool architecture uniting academic tracking, security scope guards, asset telemetry, and local LLM routing without cloud lock-in.",
      arch: [
        "Centralized ToolRegistry governing 41 tools across 4 autonomy tiers (LEVEL_0_READ_ONLY to LEVEL_3_EXTERNAL_MUTATION).",
        "HMAC-SHA256 approval tokens and path fencing preventing unauthorized filesystem access.",
        "Hybrid LLM router pairing zero-GPU deterministic fallback with local llama-server GPU inference (Qwen2.5-3B Q4_K_M).",
        "SQLite WAL-mode core with integrity diagnostics and verified online backups."
      ],
      metrics:
        "47.97 tokens/sec on RTX 3050 (2,360 MiB peak VRAM) · 300/300 passing assertions across 24 test suites (local build — no public repo link yet).",
      repo: "https://github.com/4asec",
      images: []
    },
    nusavision: {
      id: "03",
      slug: "nusavision",
      group: "security",
      status: "proto",
      role: "Security Architect",
      category: "Kartika Cyber Hackathon",
      year: "2026",
      title: "NusaVision",
      blueprint: "Multi-Agent Pipeline · Passive OSINT · SOCMINT · Triage",
      stack: ["Python", "Multi-Agent AI", "Passive OSINT", "SOCMINT"],
      overview:
        "OSINT threat-intel pipeline built for Kartika Cyber Hackathon 2026, orchestrating passive reconnaissance, cross-source entity correlation, and structured defensive briefings.",
      arch: [
        "Separates signal collection, cross-source entity verification, and threat scoring into isolated agent roles.",
        "Built around passive, non-intrusive OSINT/SOCMINT workflows for operational safety.",
        "Generates structured analyst briefings with confidence indicators and traceable evidence chains."
      ],
      metrics: "Kartika Cyber Hackathon 2026 — Multi-Agent Defensive Threat Intelligence Prototype.",
      repo: "https://github.com/4asec",
      images: []
    },
    xploit: {
      id: "04",
      slug: "xploit",
      group: "security",
      status: "proto",
      role: "Developer & Researcher",
      category: "OPSI & Python Defense",
      year: "2025",
      title: "X:PLOIT & Discord Audit Bot",
      blueprint: "OPSI Cyber Simulation · Honeypot Channels · Audit Logs",
      stack: ["Python", "Discord API", "Honeypot", "Audit Logging"],
      overview:
        "OPSI security simulation paired with Python-based Discord honeypot decoy channels and tamper-aware audit-logging bots.",
      arch: [
        "Python Discord security bots deploying decoy honeypot channels and event audit logs.",
        "X:PLOIT OPSI simulation modeling real-world attack vectors and defensive trade-offs.",
        "Automated input inspection and role-verification guards mitigating spam and phishing raids."
      ],
      metrics: "OPSI Cybersecurity Research Simulation + Python SecOps Telemetry Tooling.",
      repo: "https://github.com/4asec",
      images: []
    },
    "nullbyte-cli": {
      id: "05",
      slug: "nullbyte-cli",
      group: "software-cli",
      status: "local",
      role: "Maintainer",
      category: "CLI & Automation Tooling",
      year: "2025",
      title: "NullByte CLI Tooling",
      blueprint: "Python CLI Helpers · Kali Linux · WSL2 Automation",
      stack: ["Python", "Bash", "Kali Linux", "WSL2"],
      overview:
        "Kali/WSL2 Python & Bash helper scripts maintained for daily security labs, workflow automation, and local developer ergonomics.",
      arch: [
        "Modular Python CLI helpers and shell automation tailored for Kali Linux and WSL2 workflows.",
        "Strict input sanitization and minimal dependency footprint for portable execution.",
        "Maintained under the 4asec tooling collection."
      ],
      metrics: "Local CLI toolkit; public profile at github.com/4asec.",
      repo: "https://github.com/4asec",
      images: []
    },
    "sign-glove": {
      id: "06",
      slug: "sign-glove",
      group: "hardware-iot",
      status: "proto",
      role: "Hardware & Firmware",
      category: "SMAN 01 Batu — Best Project",
      year: "2025",
      title: "IoT Sign-Language Glove",
      blueprint: "Arduino Nano · Flex Sensors · C++ Calibration · Wearable",
      stack: ["Arduino Nano", "C++", "Flex Sensors", "Embedded"],
      overview:
        "Arduino Nano gesture-to-text glove translating real-time multi-finger flex sensor articulation into accessible digital output.",
      arch: [
        "Arduino Nano microcontroller sampling continuous analog resistance across multi-finger flex sensors.",
        "Embedded C++ calibration and noise-filtering thresholds for reliable gesture recognition.",
        "Low-cost ergonomic build utilizing accessible off-the-shelf embedded hardware."
      ],
      metrics: "Awarded Best-in-Cohort Hardware Engineering Project at SMAN 01 Batu.",
      repo: "https://github.com/4asec",
      images: []
    }
  };

  /*
   * Drop Karate/competition certificate scans into `assets/certificates/`
   * and add `{ src: "assets/certificates/file.jpg", caption: "Title" }` here.
   */
  const CERTIFICATIONS = [
    {
      id: "CRT-01",
      title: "Kartika Cyber Hackathon — NusaVision",
      issuer: "Kartika Cyber Hackathon",
      year: "2026",
      category: "research",
      proofType: "linkedin",
      proofUrl: "https://www.linkedin.com/in/raffa-danendra/details/certifications/"
    },
    {
      id: "CRT-02",
      title: "Best-in-Cohort — IoT Sign-Language Glove",
      issuer: "SMAN 01 Batu",
      year: "2025",
      category: "tech",
      proofType: "linkedin",
      proofUrl: "https://www.linkedin.com/in/raffa-danendra/details/certifications/"
    },
    {
      id: "CRT-03",
      title: "International Karate UNESA Rector Cup 2 — Juara 1 Kumite",
      issuer: "Universitas Negeri Surabaya (UNESA)",
      year: "2024",
      category: "sports",
      credentialId: "40/PB-FORKI/III/2024",
      proofType: "image",
      proofUrl: "assets/certificates/unesa1.jpg"
    },
    {
      id: "CRT-04",
      title: "OPSI Research — X:PLOIT",
      issuer: "OPSI / Kemendikbud",
      year: "2025",
      category: "research",
      proofType: "linkedin",
      proofUrl: "https://www.linkedin.com/in/raffa-danendra/details/certifications/"
    },
    {
      id: "CRT-05",
      title: "PKM-GFT — HydroGrid",
      issuer: "Politeknik Negeri Malang",
      year: "2026",
      category: "research",
      proofType: "none",
      proofUrl: ""
    },
    {
      id: "CRT-06",
      title: "Piala Kemerdekaan RI - Ketua DPRD Malang — Juara 2 Kumite",
      issuer: "DPRD Kota Malang",
      year: "2023",
      category: "sports",
      credentialId: "36/P.KEJ/KRT/P.K./KETUA-DPRD/OKT/2023",
      proofType: "image",
      proofUrl: "assets/certificates/dprd1.png"
    },
    {
      id: "CRT-07",
      title: "Piala Kemerdekaan RI - Ketua DPRD Malang — Juara 3 Kata",
      issuer: "DPRD Kota Malang",
      year: "2023",
      category: "sports",
      credentialId: "36/P.KEJ/KRT/P.K./KETUA-DPRD/OKT/2023",
      proofType: "image",
      proofUrl: "assets/certificates/dprd2.png"
    },
    {
      id: "CRT-08",
      title: "Olimpiade Olahraga Siswa Nasional (O2SN) — Harapan 1",
      issuer: "Dinas Pendidikan Kota Batu",
      year: "2022",
      category: "sports",
      credentialId: "002.6/8276/422.101/2022",
      proofType: "image",
      proofUrl: "assets/certificates/o2sn.jpeg"
    },
    {
      id: "CRT-09",
      title: "Piala Ketua Pengprov — Juara 3 Kumite",
      issuer: "Pengprov INKAI Jawa Timur",
      year: "2021",
      category: "sports",
      proofType: "image",
      proofUrl: "assets/certificates/pengprov.jpeg"
    }
  ];
  const CERTS_INITIAL_VISIBLE = 4;

  const treeGroups = document.querySelectorAll("#projectsList .tree-group");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const certsList = document.getElementById("certsList");
  const certFilterBtns = document.querySelectorAll(".cert-filter-btn[data-cert-filter]");
  const certsToggleBtn = document.getElementById("certsToggleBtn");
  const scrollProgress = document.getElementById("scrollProgress");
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

    const duration = 220;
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
        if (i < lockedCount || ch === "/" || ch === "-" || ch === " ") {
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

  // Bind progressive-enhancement handlers onto the static HTML tree rows
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    const slugEl = btn.querySelector(".tree-slug");
    btn.addEventListener("mouseenter", () => scrambleText(slugEl));
    btn.addEventListener("mouseleave", () => {
      if (slugEl && slugEl._scrambleFrame) {
        cancelAnimationFrame(slugEl._scrambleFrame);
        slugEl._scrambleFrame = null;
        slugEl.textContent = slugEl.getAttribute("data-text") || slugEl.textContent;
      }
    });
    btn.addEventListener("click", () => {
      lastTriggerEl = btn;
      openProjectModal(btn.getAttribute("data-open-project"));
    });
  });

  // Filter directories without replacing static DOM
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      treeGroups.forEach((grp) => {
        const grpName = grp.getAttribute("data-group");
        grp.hidden = target !== "all" && grpName !== target;
      });
    });
  });

  // Unified LinkedIn-style Certifications List (static HTML enhanced with filter + show all)
  let activeCertFilter = "all";
  let certsExpanded = false;

  function certFullCaption(item) {
    const parts = [item.title, item.issuer, item.year];
    if (item.credentialId) parts.push(`ID: ${item.credentialId}`);
    return parts.join(" · ");
  }

  function applyCertState(animate) {
    if (!certsList) return;
    const rows = Array.from(certsList.querySelectorAll(".cert-row"));
    const matchingRows = rows.filter((row) => {
      const cat = row.getAttribute("data-category") || "";
      return activeCertFilter === "all" || cat === activeCertFilter;
    });

    const isCapped = activeCertFilter === "all" && !certsExpanded;
    const visibleSet = new Set(
      isCapped ? matchingRows.slice(0, CERTS_INITIAL_VISIBLE) : matchingRows
    );

    rows.forEach((row) => {
      const wasHidden = row.hidden;
      const shouldShow = visibleSet.has(row);
      row.hidden = !shouldShow;
      row.classList.remove("is-entering");
      if (shouldShow && animate && !prefersReducedMotion && (wasHidden || activeCertFilter !== "all")) {
        void row.offsetWidth;
        row.classList.add("is-entering");
      }
    });

    if (certsToggleBtn) {
      if (activeCertFilter === "all" && matchingRows.length > CERTS_INITIAL_VISIBLE) {
        certsToggleBtn.hidden = false;
        certsToggleBtn.setAttribute("aria-expanded", String(certsExpanded));
        certsToggleBtn.textContent = certsExpanded
          ? "[ show less ↑ ]"
          : `[ show all (${matchingRows.length}) ↓ ]`;
      } else {
        certsToggleBtn.hidden = true;
      }
    }
  }

  if (certsList) {
    // Sync lightbox captions from CERTIFICATIONS schema & bind clicks
    const certById = new Map(CERTIFICATIONS.map((c) => [c.id, c]));
    certsList.querySelectorAll(".cert-thumb-btn[data-lb-src]").forEach((btn) => {
      const row = btn.closest(".cert-row");
      const entry = row ? certById.get(row.getAttribute("data-cert-id")) : null;
      const cap = entry ? certFullCaption(entry) : btn.getAttribute("data-lb-cap") || "certificate";
      btn.setAttribute("data-lb-cap", cap);
      btn.addEventListener("click", () => {
        lastTriggerEl = btn;
        openLightbox(btn.getAttribute("data-lb-src"), cap);
      });
    });

    certFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCertFilter = btn.getAttribute("data-cert-filter") || "all";
        certFilterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        applyCertState(true);
      });
    });

    if (certsToggleBtn) {
      certsToggleBtn.addEventListener("click", () => {
        certsExpanded = !certsExpanded;
        applyCertState(true);
      });
    }

    applyCertState(false);
  }

  function openProjectModal(slug) {
    const p = PROJECTS_BY_SLUG[slug];
    if (!p || !projectModal || !modalCardHost) return;

    const hasImage = Array.isArray(p.images) && p.images.length > 0;
    const mediaContent = hasImage
      ? `<img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)} preview" class="readme-media-img" loading="lazy">`
      : `<div class="readme-placeholder">
          <div class="ph-top">
            <span class="ph-id">[${escapeHtml(p.id)} // ${escapeHtml(p.year)}]</span>
            <span>./${escapeHtml(p.group)}/${escapeHtml(p.slug)}</span>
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
      appendLine("Muhammad Raffa Danendra (4asec) — Informatics Engineering @ POLINEMA", "term-ok");
      scrollToSection("whoami");
    } else if (cmd === "about" || cmd === "skills") {
      appendLine("-> Opening ~/about terminal window", "term-ok");
      scrollToSection("about");
    } else if (cmd === "projects" || cmd === "ls") {
      Object.values(PROJECTS_BY_SLUG).forEach((p) =>
        appendLine(`  ${p.group}/${p.slug}/  [${p.status}]`, "term-dim")
      );
      scrollToSection("projects");
    } else if (cmd === "open") {
      const m = Object.values(PROJECTS_BY_SLUG).find(
        (p) => p.slug === arg || p.id === arg || p.title.toLowerCase().includes(arg)
      );
      if (m) openProjectModal(m.slug);
      else appendLine(`open: '${arg || "(empty)"}' not found`, "term-err");
    } else if (cmd === "certs") {
      appendLine("-> Jumping to certifications & achievements", "term-ok");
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

  // Scroll progress bar (rAF), git rail & active nav
  let scrollRafPending = false;
  function updateScrollUI() {
    scrollRafPending = false;
    if (scrollProgress) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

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
  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollUI);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollUI();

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
})();
