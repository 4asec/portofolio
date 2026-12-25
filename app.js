/* ==========================================================================
   4ASEC // 60FPS SCROLL PHYSICS & CYBER-EDITORIAL INTERACTIVITY
   Smooth Inertia Lerp (0.085) • Velocity Skew (±6deg) • Parallax & Drift
   ========================================================================== */

(function () {
  "use strict";

  const WORKS = {
    "asa-ai": {
      cat: "AI Systems & Security",
      title: "ASA-AI",
      stacked: "ASA-AI",
      preview: "23-module local-first modular monolith with 41 tools & HMAC-SHA256 gating.",
      overview:
        "A 23-module, 41-tool local-first personal AI operating system engineered to unify autonomous academic tracking, cybersecurity scope guarding, financial/vehicle telemetry, and automated project scaffolding without cloud lock-in.",
      arch: [
        "Centralized ToolRegistry governing 41 tools across 4 strict autonomy tiers (LEVEL_0_READ_ONLY to LEVEL_3_EXTERNAL_MUTATION).",
        "HMAC-SHA256 approval tokens and strict path fencing preventing unauthorized filesystem access and redacting secrets from logs.",
        "Hybrid LLM router pairing deterministic zero-GPU fallback with local llama-server GPU inference (Qwen2.5-3B Q4_K_M).",
        "SQLite WAL-mode core with automated integrity diagnostics and verified online backups."
      ],
      metrics: "47.97 tokens/sec on RTX 3050 (2,360 MiB peak VRAM) · 300/300 passing assertions across 24 test suites.",
      repo: "https://github.com/4asec"
    },
    "nusavision": {
      cat: "Kartika Cyber Hackathon",
      title: "NUSAVISION",
      stacked: "NUSA\nVISION",
      preview: "Multi-agent passive OSINT & threat intelligence pipeline for blue-team triage.",
      overview:
        "A multi-agent OSINT and threat intelligence architecture built for Kartika Cyber Hackathon 2026, orchestrating passive reconnaissance, cross-source entity correlation, and prioritized defensive briefings.",
      arch: [
        "Separates signal collection, cross-source entity verification, and threat scoring into isolated agent roles.",
        "Built around passive, non-intrusive OSINT/SOCMINT workflows to preserve operational safety.",
        "Generates structured analyst briefings with confidence indicators and traceable evidence chains."
      ],
      metrics: "Kartika Cyber Hackathon 2026 — Multi-Agent Defensive Threat Intelligence Concept.",
      repo: "https://github.com/4asec"
    },
    "hydrogrid": {
      cat: "PKM-GFT Edge IoT",
      title: "HYDROGRID",
      stacked: "HYDRO\nGRID",
      preview: "Smart box-culvert drainage & predictive urban flood mitigation grid.",
      overview:
        "An IoT smart box-culvert drainage and flood mitigation concept designed for PKM-GFT POLINEMA to transform passive urban drainage into an active edge-telemetry and diversion grid.",
      arch: [
        "Distributed ultrasonic water-level and flow-velocity sensor nodes embedded inside urban box culverts.",
        "Edge threshold evaluation triggers early overflow warnings and automated diversion routing before surface flooding.",
        "Engineered for scalable municipal deployment across flood-prone corridors."
      ],
      metrics: "PKM-GFT POLINEMA — Futuristic Civic Flood Resilience Blueprint.",
      repo: "https://github.com/4asec"
    },
    "sign-glove": {
      cat: "SMAN 01 Batu — Best Project",
      title: "IOT SIGN GLOVE",
      stacked: "IOT SIGN\nGLOVE",
      preview: "Arduino Nano flex-sensor wearable awarded Best-in-Cohort at SMAN 01 Batu.",
      overview:
        "A wearable assistive communication prototype powered by an Arduino Nano microcontroller and multi-finger flex sensors, translating real-time hand articulation into accessible digital output.",
      arch: [
        "Arduino Nano microcontroller sampling continuous analog resistance across multi-finger flex sensors.",
        "Embedded C++ calibration and noise-filtering thresholds for reliable gesture recognition.",
        "Low-cost ergonomic build utilizing accessible off-the-shelf embedded hardware."
      ],
      metrics: "Awarded Best-in-Cohort Hardware Engineering Project at SMAN 01 Batu.",
      repo: "https://github.com/4asec"
    },
    "xploit-bots": {
      cat: "OPSI & Python Defense",
      title: "X:PLOIT & BOTS",
      stacked: "X:PLOIT\n& BOTS",
      preview: "OPSI cyber research simulation paired with Python honeypot & audit bots.",
      overview:
        "A dual defensive initiative combining X:PLOIT—an interactive cybersecurity research simulation for OPSI—with Python-based Discord honeypot traps and immutable audit-logging bots.",
      arch: [
        "Python Discord security bots deploying decoy honeypot channels and tamper-aware event audit logs.",
        "X:PLOIT OPSI simulation modeling real-world attack vectors and defensive trade-offs.",
        "Automated input inspection and role-verification guards mitigating spam and phishing raids."
      ],
      metrics: "OPSI Cybersecurity Research Simulation + Active Python SecOps Telemetry Tooling.",
      repo: "https://github.com/4asec"
    },
    "nullbyte": {
      cat: "Open Source Tooling",
      title: "NULLBYTE",
      stacked: "NULL\nBYTE",
      preview: "GitHub 4asec repositories, Kali Linux / WSL2 automation & security scripts.",
      overview:
        "Open-source security utilities, Kali Linux / WSL2 environment automation scripts, and developer tooling maintained under the 4asec & NullByte-Collective ecosystem.",
      arch: [
        "Modular Python CLI helpers and shell automation tailored for Kali Linux and WSL2 engineering workflows.",
        "Strict input sanitization and minimal dependency footprint for portable execution.",
        "Maintained openly for Informatics Engineering peers and blue-team learners."
      ],
      metrics: "Open-source repositories published publicly at github.com/4asec.",
      repo: "https://github.com/4asec"
    }
  };

  // Elements
  const htmlEl = document.documentElement;
  const smoothViewport = document.getElementById("smoothViewport");
  const smoothContent = document.getElementById("smoothContent");
  const heroSection = document.getElementById("top");
  const heroName = document.getElementById("heroName");
  const liquidTurbulence = document.getElementById("liquidTurbulence");
  const liquidDisplace = document.getElementById("liquidDisplace");
  const radarCanvas = document.getElementById("cyberRadarCanvas");
  const marqueeTrack = document.getElementById("marqueeTrack");
  const worksList = document.getElementById("worksList");
  const workDrifts = document.querySelectorAll(".work-title-drift");
  const chronicleTimeline = document.getElementById("chronicleTimeline");
  const timelineFill = document.getElementById("timelineFill");
  const parallaxCards = document.querySelectorAll(".parallax-card");
  const letsTalkTitle = document.getElementById("letsTalkTitle");

  const projectView = document.getElementById("projectView");
  const viewCloseBtn = document.getElementById("viewCloseBtn");
  const viewTitle = document.getElementById("viewTitle");
  const viewCat = document.getElementById("viewCat");
  const viewOverview = document.getElementById("viewOverview");
  const viewArch = document.getElementById("viewArch");
  const viewMetrics = document.getElementById("viewMetrics");
  const viewRepoLink = document.getElementById("viewRepoLink");

  const cursorRing = document.getElementById("cursorRing");
  const hoverPreview = document.getElementById("hoverPreview");
  const previewCat = document.getElementById("previewCat");
  const previewName = document.getElementById("previewName");
  const previewDesc = document.getElementById("previewDesc");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const wibClock = document.getElementById("wibClock");
  const toastMsg = document.getElementById("toastMsg");

  let toastTimer = null;
  let isProjectOpen = false;
  let savedScrollY = 0;

  // =========================================================================
  // 1. 60FPS Smooth Inertia Scroll + Velocity Skew + Parallax Drift
  // =========================================================================
  const ease = 0.085;
  let targetScroll = window.scrollY || 0;
  let currentScroll = targetScroll;
  let smoothEnabled = false;
  let pointerOffsetX = 0;
  let pointerOffsetY = 0;
  let marqueeX = 0;
  let lastFrameVelocity = 0;

  // Pointer Liquid Wave & Directional Stretch State
  let targetLiquidScale = 0;
  let currentLiquidScale = 0;
  let targetStretchX = 0;
  let currentStretchX = 0;
  let targetStretchY = 1.18;
  let currentStretchY = 1.18;
  let lastHeroPx = null;
  let lastHeroPy = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (heroSection && !prefersReducedMotion) {
    heroSection.addEventListener("mousemove", (e) => {
      if (lastHeroPx !== null && lastHeroPy !== null) {
        const dx = e.clientX - lastHeroPx;
        const dy = e.clientY - lastHeroPy;
        const speed = Math.hypot(dx, dy);
        targetLiquidScale = Math.min(18, Math.max(targetLiquidScale, speed * 0.55));
        targetStretchX = Math.max(-3.5, Math.min(3.5, dx * 0.14));
        targetStretchY = 1.18 + Math.min(0.06, Math.abs(dy) * 0.0025);
      }
      lastHeroPx = e.clientX;
      lastHeroPy = e.clientY;
    }, { passive: true });

    heroSection.addEventListener("mouseleave", () => {
      lastHeroPx = null;
      lastHeroPy = null;
      targetLiquidScale = 0;
      targetStretchX = 0;
      targetStretchY = 1.18;
    });
  }

  function syncBodyHeight() {
    if (!smoothContent) return;
    if (smoothEnabled && !isProjectOpen) {
      document.body.style.height = `${smoothContent.scrollHeight}px`;
    } else if (!smoothEnabled) {
      document.body.style.height = "";
      smoothContent.style.transform = "";
    }
  }

  function evaluateSmoothMode() {
    const shouldEnable = window.innerWidth >= 768 && !prefersReducedMotion;
    if (shouldEnable !== smoothEnabled) {
      smoothEnabled = shouldEnable;
      htmlEl.classList.toggle("has-smooth-scroll", smoothEnabled);
      if (!smoothEnabled) {
        if (smoothViewport) smoothViewport.style.transform = "";
        if (worksList) worksList.style.transform = "";
        if (letsTalkTitle) letsTalkTitle.style.transform = "";
        workDrifts.forEach((el) => { el.style.transform = ""; });
        document.body.classList.remove("is-glitching");
      }
      syncBodyHeight();
    }
  }

  evaluateSmoothMode();
  window.addEventListener("resize", () => {
    evaluateSmoothMode();
    syncBodyHeight();
  });

  if (smoothContent && "ResizeObserver" in window) {
    const ro = new ResizeObserver(() => syncBodyHeight());
    ro.observe(smoothContent);
  }

  window.addEventListener("scroll", () => {
    if (!isProjectOpen) {
      targetScroll = window.scrollY || 0;
    }
  }, { passive: true });

  // Anchor Navigation inside Virtual Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const targetEl = document.querySelector(id);
      if (!targetEl) return;

      e.preventDefault();
      if (smoothEnabled && smoothContent) {
        const contentRect = smoothContent.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        const destY = Math.max(0, targetRect.top - contentRect.top);
        window.scrollTo(0, destY);
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  function updatePhysicsFrame() {
    if (smoothEnabled && !isProjectOpen && smoothContent) {
      currentScroll += (targetScroll - currentScroll) * ease;
      if (Math.abs(targetScroll - currentScroll) < 0.05) {
        currentScroll = targetScroll;
      }

      const velocity = targetScroll - currentScroll;
      const absVel = Math.abs(velocity);
      lastFrameVelocity = velocity;

      // 1. Virtual Scroll Translation
      smoothContent.style.transform = `translate3d(0, ${(-currentScroll).toFixed(2)}px, 0)`;

      // 2. Pure Diagonal Edge Skew (skewY clamped between -2.5deg and +2.5deg, no box shrink)
      if (smoothViewport) {
        const edgeSkew = Math.max(-2.5, Math.min(2.5, velocity * 0.04));
        if (Math.abs(edgeSkew) > 0.02) {
          smoothViewport.style.transform = `skewY(${edgeSkew.toFixed(2)}deg)`;
        } else {
          smoothViewport.style.transform = "";
        }
      }

      // 3. Scroll-Velocity Skew (clamped safely between -6deg and +6deg)
      const skew = Math.max(-6, Math.min(6, velocity * 0.035));
      if (worksList) {
        worksList.style.transform = Math.abs(skew) > 0.02 ? `skewY(${skew.toFixed(2)}deg)` : "";
      }
      if (letsTalkTitle) {
        letsTalkTitle.style.transform = Math.abs(skew) > 0.02 ? `skewY(${(skew * 0.4).toFixed(2)}deg)` : "";
      }

      // 4. Scroll-Velocity Chromatic Glitch
      if (absVel > 32) {
        document.body.classList.add("is-glitching");
      } else {
        document.body.classList.remove("is-glitching");
      }

      // 5. Hero Cyber-Radar Scroll-Linked Parallax (scale + rotate)
      const heroProgress = Math.min(1, Math.max(0, currentScroll / Math.max(1, window.innerHeight)));
      if (radarCanvas) {
        const scale = 1 + heroProgress * 0.14;
        const rot = heroProgress * 18;
        radarCanvas.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      // 6. Works Staggered Horizontal Drift
      const vh = window.innerHeight;
      const vCenter = vh * 0.5;
      workDrifts.forEach((driftEl, idx) => {
        const rect = driftEl.getBoundingClientRect();
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const elCenter = rect.top + rect.height * 0.5;
          const norm = (elCenter - vCenter) / vh;
          const dir = idx % 2 === 0 ? 1 : -1;
          const shiftX = norm * 42 * dir;
          driftEl.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
        }
      });

      // 6b. Scroll-Linked Vertical Timeline Progress Fill
      if (chronicleTimeline && timelineFill) {
        const tRect = chronicleTimeline.getBoundingClientRect();
        const startY = vh * 0.78;
        const total = Math.max(1, tRect.height);
        const rawProgress = (startY - tRect.top) / total;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        timelineFill.style.transform = `scaleY(${clamped.toFixed(3)})`;
      }

      // 6c. Beyond Code Subtle Scroll Parallax
      parallaxCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const speed = parseFloat(card.getAttribute("data-parallax-speed") || "16");
          const norm = ((rect.top + rect.height * 0.5) - vCenter) / vh;
          const shiftY = norm * speed;
          card.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        }
      });
    } else if (!smoothEnabled && !isProjectOpen && radarCanvas && !prefersReducedMotion) {
      // Mobile lightweight radar parallax & timeline fill
      const heroProgress = Math.min(1, Math.max(0, (window.scrollY || 0) / Math.max(1, window.innerHeight)));
      radarCanvas.style.transform = `scale(${(1 + heroProgress * 0.08).toFixed(3)}) rotate(${(heroProgress * 10).toFixed(2)}deg)`;

      if (chronicleTimeline && timelineFill) {
        const tRect = chronicleTimeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const rawProgress = (vh * 0.78 - tRect.top) / Math.max(1, tRect.height);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        timelineFill.style.transform = `scaleY(${clamped.toFixed(3)})`;
      }
      lastFrameVelocity *= 0.85;
    }

    // 6d. Velocity-Reactive Kinetic Marquee (Speed + Direction follow scroll)
    if (marqueeTrack && !prefersReducedMotion && !isProjectOpen) {
      const halfWidth = marqueeTrack.scrollWidth * 0.5;
      if (halfWidth > 0) {
        const speed = 0.9 + lastFrameVelocity * 0.16;
        marqueeX -= speed;
        if (marqueeX <= -halfWidth) marqueeX += halfWidth;
        if (marqueeX > 0) marqueeX -= halfWidth;
        marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0)`;
      }
    }

    // 7. Interactive Directional Pointer Stretch + Elastic Liquid Wave + RGB Split (60fps)
    if (!prefersReducedMotion && liquidDisplace && liquidTurbulence && heroName) {
      currentLiquidScale += (targetLiquidScale - currentLiquidScale) * 0.14;
      currentStretchX += (targetStretchX - currentStretchX) * 0.16;
      currentStretchY += (targetStretchY - currentStretchY) * 0.16;

      targetLiquidScale *= 0.88;
      targetStretchX *= 0.86;
      targetStretchY += (1.18 - targetStretchY) * 0.14;

      if (currentLiquidScale < 0.05 && targetLiquidScale < 0.05) {
        currentLiquidScale = 0;
        targetLiquidScale = 0;
      }

      liquidDisplace.setAttribute("scale", currentLiquidScale.toFixed(2));
      const freqX = 0.008 + currentLiquidScale * 0.00025;
      const freqY = 0.025 + currentLiquidScale * 0.00035;
      liquidTurbulence.setAttribute("baseFrequency", `${freqX.toFixed(4)} ${freqY.toFixed(4)}`);

      heroName.style.setProperty("--stretch-x", `${currentStretchX.toFixed(2)}deg`);
      heroName.style.setProperty("--stretch-y", `${currentStretchY.toFixed(3)}`);

      const rgbOffset = currentLiquidScale > 2.2 ? (currentLiquidScale * 0.18).toFixed(2) : "0";
      heroName.style.setProperty("--rgb-offset", `${rgbOffset}px`);
    }

    requestAnimationFrame(updatePhysicsFrame);
  }

  requestAnimationFrame(updatePhysicsFrame);

  // =========================================================================
  // 2. Interactive Cyber-Radar & Neural Node Canvas
  // =========================================================================
  if (radarCanvas && radarCanvas.getContext) {
    const ctx = radarCanvas.getContext("2d");
    let cw = 0;
    let ch = 0;
    let angle = 0;

    const nodes = [
      { ring: 0.28, baseAngle: 0.4, speed: 0.0022, color: "#10B981" },
      { ring: 0.28, baseAngle: 2.5, speed: 0.0022, color: "#C8F7DC" },
      { ring: 0.42, baseAngle: 1.1, speed: -0.0016, color: "#FF2E2E" },
      { ring: 0.42, baseAngle: 3.9, speed: -0.0016, color: "#10B981" },
      { ring: 0.56, baseAngle: 0.8, speed: 0.0011, color: "#C8F7DC" },
      { ring: 0.56, baseAngle: 2.9, speed: 0.0011, color: "#FF2E2E" },
      { ring: 0.56, baseAngle: 5.1, speed: 0.0011, color: "#10B981" }
    ];

    function resizeRadar() {
      const rect = radarCanvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      cw = rect.width;
      ch = rect.height;
      radarCanvas.width = cw * dpr;
      radarCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawRadar() {
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5 + pointerOffsetX * 26;
      const cy = ch * 0.62 + pointerOffsetY * 22;
      const maxR = Math.min(cw, ch) * 0.82;

      angle += 0.003;

      ctx.strokeStyle = "rgba(200, 247, 220, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.stroke();

      const ringRatios = [0.28, 0.42, 0.56, 0.72];
      ringRatios.forEach((ratio, idx) => {
        const r = maxR * ratio;
        ctx.beginPath();
        if (idx % 2 === 1) ctx.setLineDash([6, 8]);
        else ctx.setLineDash([]);
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 2 ? "rgba(255, 46, 46, 0.2)" : "rgba(200, 247, 220, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 0.42, angle, angle + 0.9);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const nodeCoords = [];
      nodes.forEach((n) => {
        n.baseAngle += n.speed;
        const r = maxR * n.ring;
        const nx = cx + Math.cos(n.baseAngle) * r;
        const ny = cy + Math.sin(n.baseAngle) * r;
        nodeCoords.push({ x: nx, y: ny, color: n.color });

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.strokeStyle = "rgba(200, 247, 220, 0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      });

      for (let i = 0; i < nodeCoords.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(nodeCoords[i].x, nodeCoords[i].y);
        ctx.lineTo(nodeCoords[i + 1].x, nodeCoords[i + 1].y);
        ctx.strokeStyle = "rgba(200, 247, 220, 0.05)";
        ctx.stroke();
      }

      requestAnimationFrame(drawRadar);
    }

    resizeRadar();
    drawRadar();
    window.addEventListener("resize", resizeRadar);
  }

  // =========================================================================
  // 3. Cyber Text-Scramble Reveal
  // =========================================================================
  const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

  function scrambleText(el) {
    const target = el.getAttribute("data-text") || el.textContent;
    if (el.dataset.scrambling === "1") return;
    el.dataset.scrambling = "1";

    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = target
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "&" || char === ":") return char;
          if (idx < iteration) return target[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      iteration += 0.65;
      if (iteration >= target.length) {
        clearInterval(interval);
        el.textContent = target;
        el.dataset.scrambling = "0";
      }
    }, 24);
  }

  const scrambleEls = document.querySelectorAll(".scramble-text");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scrambleText(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    scrambleEls.forEach((el) => obs.observe(el));
  }

  // =========================================================================
  // 3b. Masked Reveal & Impact Metrics Number Count-Up
  // =========================================================================
  function animateCountUp(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";

    const target = parseFloat(el.getAttribute("data-count") || "0");
    const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    const pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      const val = target * eased;
      let text = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (pad > 0) text = text.padStart(pad, "0");
      el.textContent = `${text}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        let finalText = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
        if (pad > 0) finalText = finalText.padStart(pad, "0");
        el.textContent = `${finalText}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  const maskedEls = document.querySelectorAll(".masked-reveal");
  const metricVals = document.querySelectorAll(".metric-val[data-count]");

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    maskedEls.forEach((el) => revealObs.observe(el));

    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCountUp(entry.target);
            countObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    metricVals.forEach((el) => countObs.observe(el));
  } else {
    maskedEls.forEach((el) => el.classList.add("is-revealed"));
    metricVals.forEach((el) => animateCountUp(el));
  }

  // =========================================================================
  // 4. Dedicated Full-Screen Per-Project View (Clean Scroll Lock/Restore)
  // =========================================================================
  function openProjectView(id) {
    const data = WORKS[id];
    if (!data || !projectView) return;

    savedScrollY = window.scrollY || targetScroll;
    isProjectOpen = true;

    projectView.setAttribute("data-theme", id);
    viewCat.textContent = data.cat;
    viewTitle.innerText = data.stacked;
    viewOverview.textContent = data.overview;

    viewArch.innerHTML = "";
    data.arch.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      viewArch.appendChild(li);
    });

    viewMetrics.textContent = data.metrics;
    if (viewRepoLink) viewRepoLink.href = data.repo;

    projectView.hidden = false;
    projectView.scrollTop = 0;
    document.body.style.overflow = "hidden";
    if (hoverPreview) hoverPreview.classList.remove("visible");
    if (viewCloseBtn) viewCloseBtn.focus();
  }

  function closeProjectView() {
    if (!projectView || projectView.hidden) return;
    projectView.hidden = true;
    document.body.style.overflow = "";
    isProjectOpen = false;
    syncBodyHeight();
    window.scrollTo(0, savedScrollY);
    targetScroll = savedScrollY;
    currentScroll = savedScrollY;
  }

  document.querySelectorAll("[data-work]").forEach((row) => {
    row.addEventListener("click", () => {
      openProjectView(row.getAttribute("data-work"));
    });
  });

  if (viewCloseBtn) viewCloseBtn.addEventListener("click", closeProjectView);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectView();
  });

  // =========================================================================
  // 5. Live WIB Clock & Copy Email Toast
  // =========================================================================
  function updateWibClock() {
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
    } catch (_err) {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const wib = new Date(utc + 7 * 3600000);
      wibClock.textContent = `${String(wib.getHours()).padStart(2, "0")}:${String(wib.getMinutes()).padStart(2, "0")}:${String(wib.getSeconds()).padStart(2, "0")} WIB`;
    }
  }

  updateWibClock();
  setInterval(updateWibClock, 1000);

  function showToast(msg) {
    if (!toastMsg) return;
    toastMsg.textContent = msg;
    toastMsg.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMsg.classList.remove("visible");
    }, 2400);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.getAttribute("data-email") || "contact@4asec.dev";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(() => showToast(`Copied: ${email}`))
          .catch(() => showToast(`Email: ${email}`));
      } else {
        showToast(`Email: ${email}`);
      }
    });
  }

  // =========================================================================
  // 6. Custom Cursor, Lerp Preview & Hover Scramble (Desktop)
  // =========================================================================
  const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (isFinePointer && cursorRing) {
    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let prevX = -200;
    let prevY = -200;
    let animating = false;

    function tickPointer() {
      ringX += (mouseX - ringX) * 0.25;
      ringY += (mouseY - ringY) * 0.25;
      prevX += (mouseX - prevX) * 0.14;
      prevY += (mouseY - prevY) * 0.14;

      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      if (hoverPreview) {
        const left = Math.min(window.innerWidth - 310, prevX + 24);
        const top = Math.min(window.innerHeight - 150, Math.max(16, prevY - 36));
        hoverPreview.style.left = `${left}px`;
        hoverPreview.style.top = `${top}px`;
      }

      const settled =
        Math.abs(mouseX - ringX) < 0.2 &&
        Math.abs(mouseY - ringY) < 0.2 &&
        Math.abs(mouseX - prevX) < 0.2 &&
        Math.abs(mouseY - prevY) < 0.2;

      if (!settled) {
        requestAnimationFrame(tickPointer);
      } else {
        animating = false;
      }
    }

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerOffsetX = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
      pointerOffsetY = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;

      cursorRing.classList.add("active");
      if (!animating) {
        animating = true;
        requestAnimationFrame(tickPointer);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("active");
      if (hoverPreview) hoverPreview.classList.remove("visible");
    });

    document.querySelectorAll("[data-cursor='link']").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("is-link"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-link"));
    });

    document.querySelectorAll("[data-cursor='work']").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        cursorRing.classList.add("is-work");
        const titleEl = row.querySelector(".scramble-text");
        if (titleEl) scrambleText(titleEl);

        const work = WORKS[row.getAttribute("data-work")];
        if (work && hoverPreview) {
          previewCat.textContent = work.cat;
          previewName.textContent = work.title;
          previewDesc.textContent = work.preview;
          hoverPreview.classList.add("visible");
        }
      });

      row.addEventListener("mouseleave", () => {
        cursorRing.classList.remove("is-work");
        if (hoverPreview) hoverPreview.classList.remove("visible");
      });
    });
  }
})();
