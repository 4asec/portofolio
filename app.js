/* ==========================================================================
   4ASEC // VINTAGE CLI PORTFOLIO ENGINE (v9)
   Progressive Enhancement over Static HTML • Stacked Cert Decks • Gallery Viewer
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
      images: [],
      screenshots: []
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
      images: [],
      screenshots: []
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
      repo: "https://github.com/4asec/NusaVision",
      images: [],
      screenshots: []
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
      images: [],
      screenshots: []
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
      images: [],
      screenshots: []
    },
    outsider: {
      id: "07",
      slug: "outsider",
      group: "software-cli",
      status: "live",
      role: "Co-Developer (with Davin Varian Ikhbar)",
      category: "Festival Jatim Arek AI 2025",
      year: "2025",
      title: "OUTSIDER.py",
      blueprint: "Python Stdlib · 3 Story Routes · Moral/Clue Stats · ANSI UI",
      stack: ["Python", "ANSI Escape Codes", "JSON Save", "CLI"],
      overview:
        "Interactive Python CLI branching-narrative game built by Muhammad Raffa Danendra (4asec) and Davin Varian Ikhbar (team Lovebird-GPU-RTX-6767-UHD, SMAN 01 Batu) for Festival Jatim Arek AI 2025 (21 Nov 2025). Passed city-level selection.",
      arch: [
        "3,507-line pure Python standard-library build with zero external dependencies.",
        "3 branching routes (firdaus_path, alex_path, neutral_path) driven by moral and clue stats leading to multiple endings.",
        "Centered responsive dialog boxes, textwrap narration, ASCII portraits/scenes, ANSI color-coding, and JSON save/load."
      ],
      metrics: "Festival Jatim Arek AI 2025 (LOMBA TIK MURID JAWA TIMUR 2025) — Passed city-level selection.",
      repo: "https://github.com/4asec/Lovebird-GPU-RTX-6767-UHD",
      demoUrl: "http://www.youtube.com/watch?v=k9v-ST_662k",
      images: [],
      screenshots: [
        {
          src: "assets/projects/outsider/preview.png",
          caption: "Title & Menu Screen",
          desc: "Real ANSI terminal startup menu with block ASCII logo, color-coded prompts, and JSON save indicator."
        }
      ]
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
      repo: "https://github.com/4asec/GestureGlove",
      reportUrl: "assets/projects/sign-glove/gestureglove-report.pdf",
      images: [],
      screenshots: [
        {
          src: "assets/projects/sign-glove/hardware_prototype.jpg",
          caption: "Prototype",
          desc: "Arduino Nano & multi-finger flex-sensor circuit prototype."
        },
        {
          src: "assets/projects/sign-glove/hardware_led_active.jpg",
          caption: "LED Active Test",
          desc: "Active LED output testing driven by calibrated gesture thresholds."
        },
        {
          src: "assets/projects/sign-glove/together.jpg",
          caption: "Team & Prototype",
          desc: "Team documentation with the finished GestureGlove build."
        }
      ]
    }
  };

  /*
   * Drop Karate/competition certificate scans into `assets/certificates/`
   * and add `{ src: "assets/certificates/file.jpg", caption: "Title" }` here.
   */
  const CERT_DECKS = {
    sports: {
      label: "sports/",
      title: "Karate Championships & O2SN",
      type: "gallery",
      items: [
        {
          id: "CRT-01",
          title: "International Karate UNESA Rector Cup 2 — Juara 1 Kumite",
          issuer: "Universitas Negeri Surabaya (UNESA)",
          year: "2024",
          credentialId: "40/PB-FORKI/III/2024",
          proofType: "image",
          proofUrl: "assets/certificates/sports/unesa1.jpg"
        },
        {
          id: "CRT-01B",
          title: "Medal Moment — UNESA Rector Cup 2",
          issuer: "Universitas Negeri Surabaya (UNESA)",
          year: "2024",
          credentialId: "40/PB-FORKI/III/2024",
          proofType: "image",
          proofUrl: "assets/certificates/sports/unesa-medal.jpeg"
        },
        {
          id: "CRT-02",
          title: "Piala Kemerdekaan RI - Ketua DPRD Malang — Juara 2 Kumite",
          issuer: "DPRD Kota Malang",
          year: "2023",
          credentialId: "36/P.KEJ/KRT/P.K./KETUA-DPRD/OKT/2023",
          proofType: "image",
          proofUrl: "assets/certificates/sports/dprd1.png"
        },
        {
          id: "CRT-03",
          title: "Piala Kemerdekaan RI - Ketua DPRD Malang — Juara 3 Kata",
          issuer: "DPRD Kota Malang",
          year: "2023",
          credentialId: "36/P.KEJ/KRT/P.K./KETUA-DPRD/OKT/2023",
          proofType: "image",
          proofUrl: "assets/certificates/sports/dprd2.png"
        },
        {
          id: "CRT-04",
          title: "Olimpiade Olahraga Siswa Nasional (O2SN) — Harapan 1",
          issuer: "Dinas Pendidikan Kota Batu",
          year: "2022",
          credentialId: "002.6/8276/422.101/2022",
          proofType: "image",
          proofUrl: "assets/certificates/sports/o2sn.jpeg"
        },
        {
          id: "CRT-05",
          title: "Piala Ketua Pengprov — Juara 3 Kumite",
          issuer: "Pengprov INKAI Jawa Timur",
          year: "2021",
          proofType: "image",
          proofUrl: "assets/certificates/sports/pengprov.jpeg"
        }
      ]
    },
    tech: {
      label: "tech/",
      title: "Hackathon & Hardware Awards",
      type: "list",
      items: [
        {
          id: "CRT-06",
          slug: "explorAItion-hackathon-2026",
          title: "explorAItion Chapter Malang — Most Creative Prototype",
          issuer: "Garuda Spark Innovation Hub — KOMDIGI RI",
          year: "2026",
          credentialId: "093/PRG-GSIHMLG/XI/2026",
          desc: "Built ANGKASA, a curated competition & scholarship platform designed to eliminate information overload, during the 48-hour AI mini hackathon (18–19 November 2026) hosted by Garuda Spark Innovation Hub (KOMDIGI RI) with NGALUP.CO and Jagoan Hosting. Awarded Most Creative Prototype after pitching the live prototype to the judges panel.",
          proofType: "event",
          repoUrl: "https://github.com/4asec/explorAItion",
          liveUrl: "https://angkasa-mauve.vercel.app/",
          pdfUrl: "assets/certificates/tech/explorAItion-hackathon-2026/cert.pdf",
          media: [
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/01-cert.jpg", caption: "Certificate" },
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/produk1.png", caption: "ANGKASA — Live Prototype" },
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/awarding.JPG", caption: "Awarding" },
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/pitching.JPG", caption: "Pitching" },
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/diskusi.JPG", caption: "Team Discussion" },
            { src: "assets/certificates/tech/explorAItion-hackathon-2026/juri.JPG", caption: "Q&A with Judges" }
          ]
        },
        {
          id: "CRT-07",
          slug: "kartika-cyber-hackathon-2026",
          title: "Kartika Cyber Hackathon — NusaVision",
          issuer: "PUSSIBERAD TNI AD & CODEPOLITAN",
          year: "2026",
          credentialId: "CPCP-CM/2026/XI/0136",
          desc: "Participated with team Bhuwawiw in Kartika Cyber Hackathon 2026 (24 November 2026) organized by PUSSIBERAD TNI AD & CODEPOLITAN. Built NusaVision — a Cognitive Domain Defense Radar powered by a hierarchical Multi-Agent AI (ACTF) to detect disinformation, botnet/buzzer networks, and opinion polarization.",
          proofType: "event",
          repoUrl: "https://github.com/4asec/NusaVision",
          pdfUrl: "assets/certificates/tech/kartika-cyber-hackathon-2026/certificate.pdf",
          media: [
            { src: "assets/certificates/tech/kartika-cyber-hackathon-2026/01-cert.jpg", caption: "Certificate" },
            { src: "assets/certificates/tech/kartika-cyber-hackathon-2026/page-awal.png", caption: "Landing Page — NusaVision" },
            { src: "assets/certificates/tech/kartika-cyber-hackathon-2026/dashboard.png", caption: "Threat Dashboard" },
            { src: "assets/certificates/tech/kartika-cyber-hackathon-2026/graph-board.png", caption: "Graph Board" }
          ]
        },
        {
          id: "CRT-08",
          title: "Best-in-Cohort — IoT Sign-Language Glove",
          issuer: "SMAN 01 Batu",
          year: "2025",
          proofType: "linkedin",
          proofUrl: "https://www.linkedin.com/in/raffa-danendra/details/certifications/",
          reportUrl: "assets/projects/sign-glove/gestureglove-report.pdf"
        }
      ]
    },
    research: {
      label: "research/",
      title: "Security Research & Proposal",
      type: "list",
      items: [
        {
          id: "CRT-08",
          title: "OPSI Research — X:PLOIT",
          issuer: "OPSI / Kemendikbud",
          year: "2025",
          proofType: "linkedin",
          proofUrl: "https://www.linkedin.com/in/raffa-danendra/details/certifications/"
        },
        {
          id: "CRT-09",
          title: "PKM-GFT — HydroGrid",
          issuer: "Politeknik Negeri Malang",
          year: "2026",
          proofType: "none",
          proofUrl: ""
        }
      ]
    }
  };

  const treeGroups = document.querySelectorAll("#projectsList .tree-group");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const certDeckBtns = document.querySelectorAll("[data-open-deck]");
  const certListModal = document.getElementById("certListModal");
  const certListModalPath = document.getElementById("certListModalPath");
  const certListModalCount = document.getElementById("certListModalCount");
  const certListModalTitle = document.getElementById("certListModalTitle");
  const certListModalBody = document.getElementById("certListModalBody");
  const certListCloseBtn = document.getElementById("certListCloseBtn");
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
  const lightboxMeta = document.getElementById("lightboxMeta");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSub = document.getElementById("lightboxSub");
  const lightboxCred = document.getElementById("lightboxCred");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxRepoLink = document.getElementById("lightboxRepoLink");
  const lightboxLiveLink = document.getElementById("lightboxLiveLink");
  const lightboxPdfLink = document.getElementById("lightboxPdfLink");
  const lightboxNav = document.getElementById("lightboxNav");
  const lbPrevBtn = document.getElementById("lbPrevBtn");
  const lbNextBtn = document.getElementById("lbNextBtn");
  const lbCounter = document.getElementById("lbCounter");
  const lightboxThumbs = document.getElementById("lightboxThumbs");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const cliToast = document.getElementById("cliToast");

  let toastTimer = null;
  let lastTriggerEl = null;
  let activeGalleryItems = [];
  let activeGalleryIndex = 0;
  let activeGalleryLabel = "";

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

  function openEventBundle(deck, item, startIndex, triggerEl) {
    if (!deck || !item || !Array.isArray(item.media) || !item.media.length) return;
    const slides = item.media.map((m) => ({
      title: item.title,
      issuer: `${m.caption} — ${item.issuer}`,
      year: item.year,
      credentialId: item.credentialId || "",
      desc: item.desc || "",
      slug: item.slug || "",
      repoUrl: item.repoUrl || "",
      liveUrl: item.liveUrl || "",
      pdfUrl: item.pdfUrl || "",
      proofUrl: m.src
    }));
    lastTriggerEl = triggerEl || null;
    openGalleryLightbox(slides, startIndex || 0, `${deck.label}${item.slug ? item.slug + "/" : ""}`);
  }

  // Bind timeline action photos directly to their Event Viewer slide index
  document.querySelectorAll("[data-open-event-deck][data-open-event-slug]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const deckKey = btn.getAttribute("data-open-event-deck");
      const slug = btn.getAttribute("data-open-event-slug");
      const idx = Number(btn.getAttribute("data-open-event-idx")) || 0;
      const deck = CERT_DECKS[deckKey];
      const item = deck ? deck.items.find((it) => it.slug === slug) : null;
      if (deck && item) openEventBundle(deck, item, idx, btn);
    });
  });

  // Bind timeline SMAN 01 Batu slots (GestureGlove project modal & UNESA medal slide)
  document.querySelectorAll("[data-open-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTriggerEl = btn;
      openProjectModal(btn.getAttribute("data-open-project-modal"));
    });
  });
  document.querySelectorAll("[data-open-sports-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-open-sports-idx")) || 0;
      const deck = CERT_DECKS.sports;
      if (!deck) return;
      lastTriggerEl = btn;
      openGalleryLightbox(deck.items, idx, deck.label);
    });
  });

  // ---- Lightweight Client-Side EN / ID i18n (v20) ----
  const I18N_STORAGE_KEY = "4asec_lang";
  const I18N = {
    en: {
      "boot.system.k": "SYSTEM",
      "boot.system.v": "Portfolio v2.0 loaded",
      "boot.role.k": "ROLE",
      "boot.role.v": "AI Systems & Cybersecurity Student @ POLINEMA",
      "boot.side.k": "SIDE GIG",
      "boot.side.v": "AI Automation & CLI Tooling Builder",
      "boot.spec.k": "SPECIALTY",
      "boot.spec.v": "Python, AI Agents & Web Security",
      "boot.award.k": "AWARD",
      "boot.award.v": "Best-in-Cohort IoT Glove (SMAN 01 Batu)",
      "boot.status.k": "STATUS",
      "boot.status.v": "Available for research & freelance",
      "hero.ready": "System ready. Scroll to explore.",
      "about.role": "AI Systems & Cybersecurity Student specializing in Local-First AI",
      "about.c1": "// Informatics Engineering @ Politeknik Negeri Malang",
      "about.c2": "// Local-First AI, Automation & Defensive Security",
      "about.c3": "// Malang, East Java, Indonesia",
      "about.s1": "Cybersecurity: Red/Blue Team, PortSwigger Labs, Burp Suite Pro, Kali/WSL2",
      "about.s2": "OSINT & Threat Intel: Maigret, Social Analyzer, Passive Recon",
      "about.s3": "AI & Systems: Python, PyTorch, CUDA, FastAPI, llama.cpp",
      "about.s4": "Security Engineering: SQLite WAL, HMAC-SHA256 Gating, Path Fencing",
      "about.s5": "Languages & Hardware: Java, C++, HTML/CSS/JS, Arduino Nano, ESP32",
      "about.s6": "Beyond Code: Waveform Free 13, Yamaha Piano, ECU Juken 5++ & CVT",
      "about.b1": "D4 Teknik Informatika @ Politeknik Negeri Malang (2026 — Now)",
      "about.b2": "Building local-first AI agents, WhatsApp automation & security tools",
      "about.b3": "Alumni SMAN 01 Batu — Best-in-Cohort IoT Glove, Karate",
      "about.b4": "// Building secure-by-design systems, one commit at a time",
      "projects.title": "PROJECTS",
      "concepts.title": "CONCEPTS & RESEARCH",
      "proj.waaiscr": "WhatsApp AI planner & link curator",
      "proj.asa": "Local-first assistant core (llama.cpp)",
      "proj.nusa": "OSINT threat-intel pipeline (hackathon)",
      "proj.xploit": "OPSI security simulation & Discord audit bot",
      "proj.nullbyte": "Kali/WSL2 Python & Bash helper scripts",
      "proj.outsider": "Python CLI branching-narrative game (Arek AI 2025)",
      "proj.glove": "Arduino Nano gesture-to-text glove",
      "proj.hydro": "Smart drainage concept (PKM-GFT)",
      "timeline.title": "TIMELINE",
      "era.college": "POLINEMA (2026 — NOW)",
      "tl.polinema.title": "Politeknik Negeri Malang — D4 Teknik Informatika",
      "tl.polinema.desc": "Focusing on AI systems, automation, and cybersecurity. Built <strong>WAAISCR</strong>, architected <strong>ASA-AI</strong>, shipped <strong>ANGKASA</strong> (<em>explorAItion 2026</em>, Most Creative Prototype), designed <strong>NusaVision</strong>, and proposed <strong>HydroGrid</strong> (PKM-GFT).",
      "tl.nusa.title": "NusaVision — Kartika Cyber Hackathon 2026",
      "tl.nusa.desc": "<em>Cognitive Domain Defense Radar</em> powered by Multi-Agent AI (ACTF) for disinformation, botnet/buzzer network, and opinion polarization detection (team <strong>Bhuwawiw</strong>, PUSSIBERAD TNI AD &times; CODEPOLITAN).",
      "tl.research.title": "Cybersecurity Research & Open-Source Tooling",
      "tl.research.desc": "Built the <strong>X:PLOIT</strong> cybersecurity simulation for <strong>OPSI</strong>, Python Discord honeypot &amp; audit-logging bots, and Kali Linux / WSL2 automation scripts at <strong>github.com/4asec</strong>.",
      "tl.outsider.title": "OUTSIDER.py — Festival Jatim Arek AI 2025",
      "tl.outsider.desc": "Python CLI branching-narrative game (3 routes, <code>moral</code>/<code>clue</code> stats, ANSI color-coding) built with <strong>Davin Varian Ikhbar</strong> as team <strong>Lovebird-GPU-RTX-6767-UHD</strong>. Passed city-level selection.",
      "tl.glove.title": "GestureGlove — IoT Sign-Language Glove (Best-in-Cohort)",
      "tl.glove.desc": "Arduino Nano &amp; flex-sensor assistive glove prototype awarded <strong>Best-in-Cohort</strong> at SMAN 01 Batu. Source at <a href=\"https://github.com/4asec/GestureGlove\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"tree-inline-link\">4asec/GestureGlove</a>.",
      "tl.karate.title": "SMAN 01 Batu — Karate & Student Organizations",
      "tl.karate.desc": "Active across 6 student organizations (including <strong>Pramuka</strong> &amp; <strong>Koperasi Sekolah</strong>) and regional-to-international <strong>Karate</strong> medals, including <strong>Juara 1 Kumite</strong> at <em>UNESA Rector Cup 2</em>.",
      "certs.title": "CERTIFICATIONS & ACHIEVEMENTS",
      "certs.sports.count": "6 files",
      "certs.sports.sub": "Karate championships (2021–2024)",
      "certs.tech.count": "3 files",
      "certs.tech.sub": "Hackathon & hardware awards (2025–2026)",
      "certs.research.count": "2 files",
      "certs.research.sub": "Security research & proposal (2025–2026)",
      "contact.title": "CONTACT",
      "contact.copy": "[copy email]",
      "contact.send": "[send mail]",
      "shell.hint": "Type <code>help</code> to run quick commands (whoami, about, projects, open &lt;slug&gt;, certs, contact, clear).",
      "modal.hint": "esc / click outside to close",
      "btn.live": "[live demo ↗]",
      "btn.demo": "[demo video ↗]",
      "btn.gallery": "[gallery ↗]",
      "btn.pdf": "[open pdf ↗]",
      "btn.report": "[report pdf ↗]",
      "btn.close": "[close]",
      "btn.archived": "archived",
      "lb.prev": "← prev",
      "lb.next": "next →",
      "modal.arch": "# architecture",
      "modal.metrics": "# metrics",
      "modal.shots": "# screenshots",
      "modal.role": "Role",
      "modal.category": "Category",
      "modal.year": "Year"
    },
    id: {
      "boot.system.k": "SISTEM",
      "boot.system.v": "Portofolio v2.0 dimuat",
      "boot.role.k": "PERAN",
      "boot.role.v": "Mahasiswa Sistem AI & Keamanan Siber @ POLINEMA",
      "boot.side.k": "AKTIVITAS",
      "boot.side.v": "Pengembang Otomasi AI & Tooling CLI",
      "boot.spec.k": "FOKUS",
      "boot.spec.v": "Python, AI Agents & Keamanan Web",
      "boot.award.k": "PRESTASI",
      "boot.award.v": "Best-in-Cohort IoT Glove (SMAN 01 Batu)",
      "boot.status.k": "STATUS",
      "boot.status.v": "Terbuka untuk riset & proyek freelance",
      "hero.ready": "Sistem siap. Gulir untuk menjelajahi.",
      "about.role": "Mahasiswa Sistem AI & Keamanan Siber dengan fokus Local-First AI",
      "about.c1": "// D4 Teknik Informatika @ Politeknik Negeri Malang",
      "about.c2": "// Local-First AI, Otomasi & Keamanan Defensif",
      "about.c3": "// Malang, Jawa Timur, Indonesia",
      "about.s1": "Keamanan Siber: Red/Blue Team, PortSwigger Labs, Burp Suite Pro, Kali/WSL2",
      "about.s2": "OSINT & Threat Intel: Maigret, Social Analyzer, Passive Recon",
      "about.s3": "AI & Sistem: Python, PyTorch, CUDA, FastAPI, llama.cpp",
      "about.s4": "Rekayasa Keamanan: SQLite WAL, HMAC-SHA256 Gating, Path Fencing",
      "about.s5": "Bahasa & Perangkat Keras: Java, C++, HTML/CSS/JS, Arduino Nano, ESP32",
      "about.s6": "Di Luar Kode: Waveform Free 13, Piano Yamaha, ECU Juken 5++ & CVT",
      "about.b1": "D4 Teknik Informatika @ Politeknik Negeri Malang (2026 — Sekarang)",
      "about.b2": "Membangun agen AI lokal, otomasi WhatsApp & alat keamanan siber",
      "about.b3": "Alumni SMAN 01 Batu — Best-in-Cohort IoT Glove, Karate",
      "about.b4": "// Membangun sistem aman sejak awal, satu commit demi satu commit",
      "projects.title": "PROYEK",
      "concepts.title": "KONSEP & RISET",
      "proj.waaiscr": "Perencana AI & kurator tautan WhatsApp",
      "proj.asa": "Asisten inti lokal-pertama (llama.cpp)",
      "proj.nusa": "Pipeline intelijen ancaman OSINT (hackathon)",
      "proj.xploit": "Simulasi keamanan OPSI & bot audit Discord",
      "proj.nullbyte": "Skrip bantu Python & Bash untuk Kali/WSL2",
      "proj.outsider": "Game narasi bercabang CLI Python (Arek AI 2025)",
      "proj.glove": "Sarung tangan gestur-ke-teks berbasis Arduino Nano",
      "proj.hydro": "Konsep drainase pintar (PKM-GFT)",
      "timeline.title": "LINIMASA",
      "era.college": "POLINEMA (2026 — SEKARANG)",
      "tl.polinema.title": "Politeknik Negeri Malang — D4 Teknik Informatika",
      "tl.polinema.desc": "Berfokus pada sistem AI, otomasi, dan keamanan siber. Membangun <strong>WAAISCR</strong>, merancang arsitektur <strong>ASA-AI</strong>, merilis <strong>ANGKASA</strong> (<em>explorAItion 2026</em>, Most Creative Prototype), mendesain <strong>NusaVision</strong>, serta mengusulkan <strong>HydroGrid</strong> (PKM-GFT).",
      "tl.nusa.title": "NusaVision — Kartika Cyber Hackathon 2026",
      "tl.nusa.desc": "<em>Cognitive Domain Defense Radar</em> berbasis Multi-Agent AI (ACTF) untuk deteksi disinformasi, jaringan botnet/buzzer, dan polarisasi opini (tim <strong>Bhuwawiw</strong>, PUSSIBERAD TNI AD &times; CODEPOLITAN).",
      "tl.research.title": "Riset Keamanan Siber & Tooling Open-Source",
      "tl.research.desc": "Membangun simulasi keamanan siber <strong>X:PLOIT</strong> untuk <strong>OPSI</strong>, bot honeypot &amp; audit-log Discord berbasis Python, serta skrip otomasi Kali Linux / WSL2 di <strong>github.com/4asec</strong>.",
      "tl.outsider.title": "OUTSIDER.py — Festival Jatim Arek AI 2025",
      "tl.outsider.desc": "Game narasi bercabang CLI Python (3 rute, statistik <code>moral</code>/<code>clue</code>, pewarnaan ANSI) bersama <strong>Davin Varian Ikhbar</strong> dalam tim <strong>Lovebird-GPU-RTX-6767-UHD</strong>. Lolos seleksi tingkat kota.",
      "tl.glove.title": "GestureGlove — IoT Sign-Language Glove (Best-in-Cohort)",
      "tl.glove.desc": "Purwarupa sarung tangan bantu berbasis Arduino Nano &amp; sensor flex peraih <strong>Best-in-Cohort</strong> di SMAN 01 Batu. Kode sumber di <a href=\"https://github.com/4asec/GestureGlove\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"tree-inline-link\">4asec/GestureGlove</a>.",
      "tl.karate.title": "SMAN 01 Batu — Karate & Organisasi Sekolah",
      "tl.karate.desc": "Aktif di 6 organisasi siswa (termasuk <strong>Pramuka</strong> &amp; <strong>Koperasi Sekolah</strong>) dan meraih medali <strong>Karate</strong> tingkat regional hingga internasional, termasuk <strong>Juara 1 Kumite</strong> di <em>UNESA Rector Cup 2</em>.",
      "certs.title": "SERTIFIKASI & PRESTASI",
      "certs.sports.count": "6 berkas",
      "certs.sports.sub": "Kejuaraan karate (2021–2024)",
      "certs.tech.count": "3 berkas",
      "certs.tech.sub": "Penghargaan hackathon & perangkat keras (2025–2026)",
      "certs.research.count": "2 berkas",
      "certs.research.sub": "Riset keamanan & proposal (2025–2026)",
      "contact.title": "KONTAK",
      "contact.copy": "[salin email]",
      "contact.send": "[kirim email]",
      "shell.hint": "Ketik <code>help</code> untuk perintah cepat (whoami, about, projects, open &lt;slug&gt;, certs, contact, clear).",
      "modal.hint": "esc / klik di luar untuk tutup",
      "btn.live": "[demo langsung ↗]",
      "btn.demo": "[video demo ↗]",
      "btn.gallery": "[galeri ↗]",
      "btn.pdf": "[buka pdf ↗]",
      "btn.report": "[laporan pdf ↗]",
      "btn.close": "[tutup]",
      "btn.archived": "arsip",
      "lb.prev": "← sblm",
      "lb.next": "lanjut →",
      "modal.arch": "# arsitektur",
      "modal.metrics": "# capaian",
      "modal.shots": "# tangkapan layar",
      "modal.role": "Peran",
      "modal.category": "Kategori",
      "modal.year": "Tahun"
    }
  };

  const I18N_PROJECTS_ID = {
    waaiscr: {
      role: "Pembuat & Pengembang",
      category: "Otomasi AI",
      overview: "Perencana AI dan kurator tautan WhatsApp yang merangkum tautan secara kritis dengan Gemini API, menyimpan item bernomor otomatis per kategori di SQLite, mengirim pengingat WIB terjadwal via APScheduler, dan menjawab pertanyaan kuliah dari catatan Markdown lokal."
    },
    "asa-ai": {
      role: "Arsitek Utama",
      category: "Sistem AI & Keamanan",
      overview: "Inti asisten lokal-pertama berarsitektur 23 modul dan 41 tools yang menyatukan pelacakan akademik, pengaman cakupan keamanan, telemetri aset, dan perutean LLM lokal tanpa ketergantungan cloud."
    },
    nusavision: {
      role: "Arsitek Keamanan",
      category: "Kartika Cyber Hackathon",
      overview: "Pipeline intelijen ancaman OSINT untuk Kartika Cyber Hackathon 2026 yang mengorkestrasi pengintaian pasif, korelasi entitas lintas sumber, dan laporan defensif terstruktur."
    },
    xploit: {
      role: "Pengembang & Peneliti",
      category: "OPSI & Pertahanan Python",
      overview: "Simulasi keamanan siber OPSI yang dipadukan dengan bot honeypot dan audit-logging Discord berbasis Python."
    },
    "nullbyte-cli": {
      role: "Pengelola",
      category: "CLI & Otomasi",
      overview: "Kumpulan skrip bantu Python & Bash untuk Kali Linux/WSL2 guna menunjang lab keamanan harian, otomasi alur kerja, dan produktivitas lokal."
    },
    outsider: {
      role: "Co-Developer (bersama Davin Varian Ikhbar)",
      category: "Festival Jatim Arek AI 2025",
      overview: "Game narasi bercabang CLI Python karya Muhammad Raffa Danendra (4asec) dan Davin Varian Ikhbar (tim Lovebird-GPU-RTX-6767-UHD, SMAN 01 Batu) untuk Festival Jatim Arek AI 2025 (21 Nov 2025). Lolos seleksi tingkat kota."
    },
    "sign-glove": {
      role: "Perangkat Keras & Firmware",
      category: "SMAN 01 Batu — Proyek Terbaik",
      overview: "Sarung tangan gestur-ke-teks berbasis Arduino Nano yang menerjemahkan tekukan sensor flex multi-jari secara real-time menjadi keluaran digital yang aksesibel."
    }
  };

  const I18N_CERTS_ID = {
    tech: {
      title: "Penghargaan Hackathon & Perangkat Keras",
      descs: {
        "explorAItion-hackathon-2026": "Membangun ANGKASA, platform kurasi lomba & beasiswa untuk mengurangi information overload, dalam mini hackathon AI 48 jam (18–19 November 2026) yang diselenggarakan Garuda Spark Innovation Hub (KOMDIGI RI) bersama NGALUP.CO dan Jagoan Hosting. Meraih Most Creative Prototype setelah sesi pitching di hadapan dewan juri.",
        "kartika-cyber-hackathon-2026": "Berpartisipasi bersama tim Bhuwawiw dalam Kartika Cyber Hackathon 2026 (24 November 2026) yang diselenggarakan PUSSIBERAD TNI AD & CODEPOLITAN. Membangun NusaVision — Cognitive Domain Defense Radar berbasis Multi-Agent AI (ACTF) untuk mendeteksi disinformasi, jaringan botnet/buzzer, dan polarisasi opini."
      }
    },
    research: {
      title: "Riset Keamanan & Proposal"
    }
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(I18N_STORAGE_KEY);
    if (saved === "id" || saved === "en") currentLang = saved;
  } catch (_) {}

  function t(key, fallback) {
    const dict = I18N[currentLang] || I18N.en;
    return Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (I18N.en[key] !== undefined ? I18N.en[key] : (fallback || key));
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val !== undefined) el.innerHTML = val;
    });
  }

  let langGlitchTimer = null;

  function triggerLangGlitch() {
    if (prefersReducedMotion) return;
    const targets = Array.from(document.querySelectorAll("[data-i18n], [data-i18n-html]"));
    if (projectModal && !projectModal.hidden && modalCardHost) targets.push(modalCardHost);
    if (certListModal && !certListModal.hidden && certListModalBody) targets.push(certListModalBody);
    if (lightboxModal && !lightboxModal.hidden && lightboxMeta) targets.push(lightboxMeta);

    if (langGlitchTimer) {
      clearTimeout(langGlitchTimer);
      langGlitchTimer = null;
    }

    targets.forEach((el) => {
      el.classList.remove("i18n-glitching");
      void el.offsetWidth;
      el.classList.add("i18n-glitching");
    });

    langGlitchTimer = setTimeout(() => {
      document.querySelectorAll(".i18n-glitching").forEach((el) => {
        el.classList.remove("i18n-glitching");
      });
      langGlitchTimer = null;
    }, 220);
  }

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "id") return;
    currentLang = lang;
    try { localStorage.setItem(I18N_STORAGE_KEY, lang); } catch (_) {}
    applyStaticI18n();
    if (activeDeckKey && certListModal && !certListModal.hidden && CERT_DECKS[activeDeckKey]) {
      openCertListModal(CERT_DECKS[activeDeckKey], activeDeckKey);
    }
    if (activeProjectSlug && projectModal && !projectModal.hidden) {
      openProjectModal(activeProjectSlug);
    }
    if (activeGalleryItems.length > 0 && lightboxModal && !lightboxModal.hidden) {
      renderGallerySlide();
    }
    triggerLangGlitch();
  }

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  let activeDeckKey = "";
  let activeProjectSlug = "";

  // Bind stacked category decks (sports/ -> gallery viewer, tech/ & research/ -> modal list)
  certDeckBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-deck");
      const deck = CERT_DECKS[key];
      if (!deck) return;
      lastTriggerEl = btn;
      if (deck.type === "gallery") {
        openGalleryLightbox(deck.items, 0, deck.label);
      } else {
        openCertListModal(deck, key);
      }
    });
  });

  function openCertListModal(deck, deckKey) {
    if (!certListModal || !certListModalBody) return;
    activeDeckKey = deckKey || activeDeckKey || "";
    const idDeck = currentLang === "id" && I18N_CERTS_ID[activeDeckKey] ? I18N_CERTS_ID[activeDeckKey] : null;
    if (certListModalPath) certListModalPath.textContent = `ls ./certs/${deck.label}`;
    if (certListModalCount) certListModalCount.textContent = currentLang === "id" ? `${deck.items.length} berkas` : `${deck.items.length} files`;
    if (certListModalTitle) certListModalTitle.textContent = (idDeck && idDeck.title) ? idDeck.title : deck.title;

    certListModalBody.innerHTML = deck.items
      .map((item, idx) => {
        let proofHtml = `<span class="cert-archived">${escapeHtml(t("btn.archived", "archived"))}</span>`;
        if (item.proofType === "event" && Array.isArray(item.media) && item.media.length > 0) {
          const galLbl = currentLang === "id"
            ? `[buka galeri (${item.media.length}) →]`
            : `[open gallery (${item.media.length}) →]`;
          proofHtml = `<button type="button" class="cert-event-btn" data-open-event="${idx}">${escapeHtml(galLbl)}</button>`;
        } else if (item.proofType === "linkedin" && item.proofUrl) {
          proofHtml = `<a href="${escapeHtml(item.proofUrl)}" target="_blank" rel="noopener noreferrer" class="cert-proof-link">[linkedin ↗]</a>`;
          if (item.reportUrl) {
            proofHtml += ` <a href="${escapeHtml(item.reportUrl)}" target="_blank" rel="noopener noreferrer" class="cert-proof-link">${escapeHtml(t("btn.report", "[report pdf ↗]"))}</a>`;
          }
        } else if (item.proofType === "link" && item.proofUrl) {
          proofHtml = `<a href="${escapeHtml(item.proofUrl)}" target="_blank" rel="noopener noreferrer" class="cert-proof-link">${escapeHtml(t("btn.pdf", "[open pdf ↗]"))}</a>`;
        }
        return `
          <div class="cert-modal-row" role="listitem">
            <div class="cert-modal-main">
              <div class="cert-modal-title">${escapeHtml(item.title)}</div>
              <div class="cert-modal-sub">${escapeHtml(item.issuer)} · <span class="cert-modal-year">${escapeHtml(item.year)}</span></div>
              ${item.credentialId ? `<div class="cert-cred">ID: ${escapeHtml(item.credentialId)}</div>` : ""}
            </div>
            <div class="cert-proof">${proofHtml}</div>
          </div>
        `;
      })
      .join("");

    certListModalBody.querySelectorAll("[data-open-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-open-event")) || 0;
        openEventBundle(deck, deck.items[idx], 0, btn);
      });
    });

    certListModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (certListCloseBtn) certListCloseBtn.focus();
  }

  function closeCertListModal() {
    if (!certListModal || certListModal.hidden) return;
    certListModal.hidden = true;
    activeDeckKey = "";
    if ((!projectModal || projectModal.hidden) && (!lightboxModal || lightboxModal.hidden)) {
      document.body.style.overflow = "";
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openProjectModal(slug) {
    const base = PROJECTS_BY_SLUG[slug];
    if (!base || !projectModal || !modalCardHost) return;
    activeProjectSlug = slug;
    const idProj = currentLang === "id" && I18N_PROJECTS_ID[slug] ? I18N_PROJECTS_ID[slug] : null;
    const p = idProj ? { ...base, ...idProj } : base;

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

    const screenshots = Array.isArray(p.screenshots) ? p.screenshots.filter((s) => s && s.src) : [];
    const screenshotsBlock =
      screenshots.length > 0
        ? `
          <div class="modal-screenshots-wrap">
            <h4 class="modal-extra-label"># screenshots</h4>
            <div class="modal-screenshots-grid">
              ${screenshots
                .map(
                  (shot, idx) => `
                <button type="button" class="modal-shot-btn" data-shot-idx="${idx}" aria-label="View screenshot: ${escapeHtml(shot.caption || p.title)}">
                  <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.caption || p.title)}" class="modal-shot-img" loading="lazy">
                  ${
                    shot.caption || shot.desc
                      ? `<span class="modal-shot-meta">
                          ${shot.caption ? `<span class="modal-shot-cap">${escapeHtml(shot.caption)}</span>` : ""}
                          ${shot.desc ? `<span class="modal-shot-desc">${escapeHtml(shot.desc)}</span>` : ""}
                        </span>`
                      : ""
                  }
                </button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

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
              <h4 class="modal-extra-label">${escapeHtml(t("modal.arch", "# architecture"))}</h4>
              <ul class="modal-list">
                ${p.arch.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="modal-extra-label">${escapeHtml(t("modal.metrics", "# metrics"))}</h4>
              <p class="modal-metrics">${escapeHtml(p.metrics)}</p>
            </div>
            ${screenshotsBlock}
          </div>

          <div class="readme-tags">
            <span class="readme-tag">${escapeHtml(t("modal.role", "Role"))}: ${escapeHtml(p.role)}</span>
            <span class="readme-tag">${escapeHtml(t("modal.category", "Category"))}: ${escapeHtml(p.category)}</span>
            <span class="readme-tag">${escapeHtml(t("modal.year", "Year"))}: ${escapeHtml(p.year)}</span>
          </div>

          <div class="modal-actions" style="margin-top:0.25rem;flex-wrap:wrap;">
            <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer" class="readme-btn">
              → ./open --github
            </a>
            ${
              p.demoUrl
                ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="cert-proof-link">${escapeHtml(t("btn.demo", "[demo video ↗]"))}</a>`
                : ""
            }
            ${
              p.reportUrl
                ? `<a href="${escapeHtml(p.reportUrl)}" target="_blank" rel="noopener noreferrer" class="cert-proof-link">${escapeHtml(t("btn.report", "[report pdf ↗]"))}</a>`
                : ""
            }
            <button type="button" class="cli-link-btn" data-close-modal>${escapeHtml(t("btn.close", "[close]"))}</button>
          </div>
        </div>
      </article>
    `;

    modalCardHost.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    if (screenshots.length > 0) {
      const shotGalleryItems = screenshots.map((shot) => ({
        title: shot.caption || p.title,
        issuer: shot.desc || p.title,
        year: p.year,
        proofUrl: shot.src
      }));
      modalCardHost.querySelectorAll(".modal-shot-btn[data-shot-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-shot-idx")) || 0;
          lastTriggerEl = btn;
          openGalleryLightbox(shotGalleryItems, idx, `${p.slug}/`);
        });
      });
    }

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    activeProjectSlug = "";
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function renderGallerySlide() {
    if (!activeGalleryItems.length) return;
    const item = activeGalleryItems[activeGalleryIndex];
    lightboxImg.src = item.proofUrl;
    lightboxImg.alt = `${item.title} (${item.year})`;
    lightboxCaption.textContent = `./certs/${activeGalleryLabel}${item.proofUrl.split("/").pop()}`;

    if (lightboxMeta) {
      lightboxMeta.hidden = false;
      if (lightboxTitle) lightboxTitle.textContent = item.title;
      if (lightboxSub) lightboxSub.textContent = `${item.issuer} · ${item.year}`;
      if (lightboxCred) {
        if (item.credentialId) {
          lightboxCred.hidden = false;
          lightboxCred.textContent = `ID: ${item.credentialId}`;
        } else {
          lightboxCred.hidden = true;
          lightboxCred.textContent = "";
        }
      }
      if (lightboxDesc) {
        const idEventDesc =
          currentLang === "id" && item.slug && I18N_CERTS_ID.tech && I18N_CERTS_ID.tech.descs
            ? I18N_CERTS_ID.tech.descs[item.slug]
            : null;
        const descText = idEventDesc || item.desc;
        if (descText) {
          lightboxDesc.hidden = false;
          lightboxDesc.textContent = descText;
        } else {
          lightboxDesc.hidden = true;
          lightboxDesc.textContent = "";
        }
      }
      if (lightboxRepoLink) {
        if (item.repoUrl) {
          lightboxRepoLink.hidden = false;
          lightboxRepoLink.href = item.repoUrl;
        } else {
          lightboxRepoLink.hidden = true;
          lightboxRepoLink.href = "#";
        }
      }
      if (lightboxLiveLink) {
        if (item.liveUrl) {
          lightboxLiveLink.hidden = false;
          lightboxLiveLink.href = item.liveUrl;
        } else {
          lightboxLiveLink.hidden = true;
          lightboxLiveLink.href = "#";
        }
      }
      if (lightboxPdfLink) {
        if (item.pdfUrl) {
          lightboxPdfLink.hidden = false;
          lightboxPdfLink.href = item.pdfUrl;
        } else {
          lightboxPdfLink.hidden = true;
          lightboxPdfLink.href = "#";
        }
      }
    }

    if (lightboxNav) {
      lightboxNav.hidden = activeGalleryItems.length <= 1;
      if (lbCounter) lbCounter.textContent = `${activeGalleryIndex + 1} / ${activeGalleryItems.length}`;
    }

    if (lightboxThumbs) {
      lightboxThumbs.querySelectorAll(".lb-thumb-btn").forEach((tb, idx) => {
        tb.classList.toggle("is-active", idx === activeGalleryIndex);
        tb.setAttribute("aria-current", idx === activeGalleryIndex ? "true" : "false");
      });
    }
  }

  function openGalleryLightbox(items, startIndex, label) {
    if (!lightboxModal || !Array.isArray(items) || !items.length) return;
    activeGalleryItems = items;
    activeGalleryIndex = Math.max(0, Math.min(items.length - 1, startIndex || 0));
    activeGalleryLabel = label || "";

    if (lightboxThumbs) {
      if (items.length > 1) {
        lightboxThumbs.hidden = false;
        lightboxThumbs.innerHTML = items
          .map(
            (it, idx) => `
              <button type="button" class="lb-thumb-btn${idx === activeGalleryIndex ? " is-active" : ""}" data-lb-idx="${idx}" aria-label="View certificate ${idx + 1}: ${escapeHtml(it.title)}">
                <img src="${escapeHtml(it.proofUrl)}" alt="" loading="lazy">
              </button>
            `
          )
          .join("");
        lightboxThumbs.querySelectorAll(".lb-thumb-btn").forEach((tb) => {
          tb.addEventListener("click", () => {
            activeGalleryIndex = Number(tb.getAttribute("data-lb-idx")) || 0;
            renderGallerySlide();
          });
        });
      } else {
        lightboxThumbs.hidden = true;
        lightboxThumbs.innerHTML = "";
      }
    }

    renderGallerySlide();
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function stepGallery(delta) {
    if (activeGalleryItems.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + activeGalleryItems.length) % activeGalleryItems.length;
    renderGallerySlide();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    activeGalleryItems = [];
    activeGalleryIndex = 0;
    if (lightboxMeta) lightboxMeta.hidden = true;
    if (lightboxDesc) {
      lightboxDesc.hidden = true;
      lightboxDesc.textContent = "";
    }
    if (lightboxRepoLink) {
      lightboxRepoLink.hidden = true;
      lightboxRepoLink.href = "#";
    }
    if (lightboxLiveLink) {
      lightboxLiveLink.hidden = true;
      lightboxLiveLink.href = "#";
    }
    if (lightboxPdfLink) {
      lightboxPdfLink.hidden = true;
      lightboxPdfLink.href = "#";
    }
    if (lightboxNav) lightboxNav.hidden = true;
    if (lightboxThumbs) {
      lightboxThumbs.hidden = true;
      lightboxThumbs.innerHTML = "";
    }
    if ((!projectModal || projectModal.hidden) && (!certListModal || certListModal.hidden)) {
      document.body.style.overflow = "";
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProjectModal));
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  document.querySelectorAll("[data-close-cert-modal]").forEach((el) => el.addEventListener("click", closeCertListModal));
  if (certListCloseBtn) certListCloseBtn.addEventListener("click", closeCertListModal);
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", () => stepGallery(-1));
  if (lbNextBtn) lbNextBtn.addEventListener("click", () => stepGallery(1));

  window.addEventListener("keydown", (e) => {
    if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepGallery(-1);
      else if (e.key === "ArrowRight") stepGallery(1);
      return;
    }
    if (e.key === "Escape") {
      if (certListModal && !certListModal.hidden) closeCertListModal();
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

  // Apply saved language preference (EN default) on startup
  applyStaticI18n();
})();
