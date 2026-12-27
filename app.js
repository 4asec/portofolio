/* ==========================================================================
   4ASEC // KALI SLATE PORTFOLIO ENGINE (v5)
   Compact Terminal Directory • Text Scramble • Accessible Detail Modal
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS = [
    {
      id: "01",
      slug: "waaiscr",
      filters: ["ai-systems", "security"],
      status: "LIVE",
      statusClass: "badge-live",
      role: "Creator & Developer",
      year: "2026",
      title: "WAAISCR",
      summary: "WhatsApp AI Second Brain & proactive planner dengan arsip per semester.",
      overview:
        "Asisten AI pribadi berbasis WhatsApp yang menerima tautan web/media sosial, merangkum secara kritis dengan Gemini API, menyimpannya ke SQLite bernomor urut per kategori, mengelola jadwal & tugas proaktif via APScheduler, serta menjawab pertanyaan kuliah dari file Markdown lokal per semester.",
      highlights: [
        "Bridge WhatsApp Baileys (Node.js) dengan whitelist pengirim dan proteksi anti-echo.",
        "Multi-layer Instagram extractor (embed, yt-dlp dengan ignore-no-formats-error, instaloader, dan WA preview fallback).",
        "Penomoran otomatis per kategori di SQLite (`1.1`, `1.2`, `2.1`) dengan deteksi duplikat URL.",
        "Mode jadwal dinamis (`liburan` / `kuliah`), pengingat proaktif WIB, `/replan`, dan Markdown RAG hemat token."
      ],
      note: "Repositori publik aktif di github.com/4asec/WAAISCR.",
      stack: ["FastAPI", "Baileys", "SQLite", "Gemini API", "APScheduler", "yt-dlp", "Markdown RAG"],
      repo: "https://github.com/4asec/WAAISCR",
      repoLabel: "Open WAAISCR on GitHub ↗",
      images: []
    },
    {
      id: "02",
      slug: "asa-ai",
      filters: ["ai-systems", "security"],
      status: "LOCAL BUILD",
      statusClass: "badge-local",
      role: "Architect & Developer",
      year: "2026",
      title: "ASA-AI",
      summary: "Monolit modular AI lokal 23 modul, 41 tools, dan gating HMAC-SHA256.",
      overview:
        "Sistem asisten AI pribadi local-first berarsitektur modular monolith yang menyatukan pencatatan akademik, penjaga ruang lingkup keamanan, telemetri anggaran/aset, dan kerangka kerja otomatisasi tanpa ketergantungan penuh pada cloud.",
      highlights: [
        "ToolRegistry terpusat untuk 41 tools lintas 4 tingkat otonomi (`LEVEL_0_READ_ONLY` hingga `LEVEL_3_EXTERNAL_MUTATION`).",
        "Token persetujuan HMAC-SHA256 dan path fencing ketat dengan sanitasi log otomatis.",
        "Router LLM hibrida: fallback deterministik nol-GPU dan inferensi lokal `llama-server` (Qwen2.5-3B Q4_K_M).",
        "Penyimpanan SQLite mode WAL dengan diagnostik integritas dan pencadangan online terverifikasi."
      ],
      note: "Build lokal privat (belum dipublikasikan sebagai repositori terpisah). Catatan benchmark internal: 47.97 tok/s di RTX 3050 dan 300/300 assertion pengujian — tautan bukti publik belum tersedia di repo ini.",
      stack: ["Python", "SQLite WAL", "llama.cpp", "FastAPI", "HMAC-SHA256"],
      repo: "https://github.com/4asec",
      repoLabel: "View GitHub Profile ↗",
      images: []
    },
    {
      id: "03",
      slug: "nusavision",
      filters: ["security", "research"],
      status: "HACKATHON",
      statusClass: "badge-hackathon",
      role: "Security Architecture",
      year: "2026",
      title: "NusaVision",
      summary: "Pipeline multi-agent OSINT pasif & threat intelligence (Kartika Cyber Hackathon).",
      overview:
        "Arsitektur intelijen ancaman defensif berbasis multi-agent untuk Kartika Cyber Hackathon 2026 yang mengorkestrasi pengumpulan sinyal OSINT/SOCMINT pasif, korelasi entitas lintas sumber, dan penyusunan briefing analis.",
      highlights: [
        "Memisahkan pengumpulan sinyal, verifikasi entitas lintas sumber, dan penilaian ancaman ke peran agen terisolasi.",
        "Berfokus pada alur OSINT pasif yang non-intrusif dan aman secara operasional.",
        "Menghasilkan ringkasan defensif terstruktur dengan indikator keyakinan dan rantai bukti."
      ],
      note: "Arsitektur kompetisi Kartika Cyber Hackathon 2026 (belum memiliki demo publik di repo ini).",
      stack: ["Python", "Multi-Agent AI", "Passive OSINT", "SOCMINT"],
      repo: "https://github.com/4asec",
      repoLabel: "View GitHub Profile ↗",
      images: []
    },
    {
      id: "04",
      slug: "iot-sign-glove",
      filters: ["ai-systems"],
      status: "PROTOTYPE",
      statusClass: "badge-neutral",
      role: "Hardware & Firmware",
      year: "2025",
      title: "IoT Sign-Language Glove",
      summary: "Purwarupa sarung tangan sensor fleksibel penerjemah isyarat berbasis Arduino Nano.",
      overview:
        "Purwarupa perangkat wearable asistif berbasis mikrokontroler Arduino Nano dan sensor fleksibel multi-jari untuk membaca artikulasi tangan secara real-time menjadi keluaran digital (proyek SMAN 01 Batu).",
      highlights: [
        "Sampling resistansi analog berkelanjutan pada sensor fleksibel menggunakan Arduino Nano.",
        "Kalibrasi C++ tertanam dan penyaringan noise untuk menjaga konsistensi pembacaan gestur.",
        "Desain perangkat keras terjangkau dengan komponen off-the-shelf."
      ],
      note: "Proyek perangkat keras akademik SMAN 01 Batu.",
      stack: ["Arduino Nano", "C++", "Flex Sensors", "Embedded"],
      repo: "https://github.com/4asec",
      repoLabel: "View GitHub Profile ↗",
      images: []
    },
    {
      id: "05",
      slug: "xploit-security-bots",
      filters: ["security", "research"],
      status: "RESEARCH",
      statusClass: "badge-neutral",
      role: "Researcher & Developer",
      year: "2025",
      title: "X:PLOIT & Security Bots",
      summary: "Simulasi riset keamanan siber OPSI dan bot honeypot/audit log Python.",
      overview:
        "Inisiatif defensif ganda yang menggabungkan X:PLOIT — simulasi riset keamanan siber untuk OPSI — dengan bot Discord Python berfitur kanal umpan (honeypot) dan pencatatan audit peristiwa.",
      highlights: [
        "Kanal decoy honeypot dan audit logging untuk mendeteksi perilaku mencurigakan serta spam.",
        "Simulasi X:PLOIT memodelkan vektor serangan umum dan kompromi keputusan defensif.",
        "Validasi input otomatis dan penjaga verifikasi peran dasar."
      ],
      note: "Riset simulasi OPSI dan skrip pertahanan Python.",
      stack: ["Python", "Discord API", "Honeypot", "Audit Logging"],
      repo: "https://github.com/4asec",
      repoLabel: "View GitHub Profile ↗",
      images: []
    },
    {
      id: "06",
      slug: "nullbyte-tooling",
      filters: ["security"],
      status: "OPEN SOURCE",
      statusClass: "badge-neutral",
      role: "Maintainer",
      year: "2025",
      title: "NullByte-Collective & CLI Tooling",
      summary: "Skrip otomasi Kali Linux / WSL2 dan utilitas keamanan Python di GitHub.",
      overview:
        "Kumpulan utilitas CLI modular dan skrip otomasi lingkungan Kali Linux / WSL2 untuk mempercepat alur kerja belajar keamanan siber dan pengembangan perangkat lunak.",
      highlights: [
        "Skrip Python & Bash ringan dengan dependensi minimal agar portabel.",
        "Menekankan sanitasi input dan pola eksekusi aman untuk penggunaan harian.",
        "Dikelola terbuka melalui akun GitHub 4asec."
      ],
      note: "Repositori sumber terbuka tersedia di github.com/4asec.",
      stack: ["Python", "Bash", "Kali Linux", "WSL2"],
      repo: "https://github.com/4asec",
      repoLabel: "View GitHub Profile ↗",
      images: []
    }
  ];

  /*
   * Cara menambahkan sertifikat/medali Karate:
   * 1. Simpan file gambar ke `assets/certificates/` (mis. `karate-01.jpg`).
   * 2. Tambahkan entri:
   *    { src: "assets/certificates/karate-01.jpg", alt: "Deskripsi singkat", caption: "Judul Tingkat Tertinggi" }
   */
  const CERTIFICATES = [];

  const projectsList = document.getElementById("projectsList");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const certGallery = document.getElementById("certGallery");
  const certEmptyNote = document.getElementById("certEmptyNote");
  const navLinks = document.querySelectorAll(".nav-link");

  const projectModal = document.getElementById("projectModal");
  const modalFilePath = document.getElementById("modalFilePath");
  const modalIdx = document.getElementById("modalIdx");
  const modalStatus = document.getElementById("modalStatus");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalRole = document.getElementById("modalRole");
  const modalOverview = document.getElementById("modalOverview");
  const modalGallery = document.getElementById("modalGallery");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalNoteWrap = document.getElementById("modalNoteWrap");
  const modalNote = document.getElementById("modalNote");
  const modalStack = document.getElementById("modalStack");
  const modalRepoLink = document.getElementById("modalRepoLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toast");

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
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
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
    const items =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.filters.includes(filter));

    projectsList.innerHTML = items
      .map((p) => {
        const pills = p.stack
          .slice(0, 3)
          .map((t) => `<span class="stack-pill">${escapeHtml(t)}</span>`)
          .join("");
        return `
          <button
            type="button"
            class="dir-row"
            data-slug="${escapeHtml(p.slug)}"
            aria-label="Buka detail proyek ${escapeHtml(p.title)} (${escapeHtml(p.status)})"
          >
            <span class="mono-id">[${escapeHtml(p.id)}]</span>
            <span class="dir-project-cell">
              <span class="dir-title" data-text="${escapeHtml(p.title)}">${escapeHtml(p.title)}</span>
              <span class="dir-summary">${escapeHtml(p.summary)}</span>
            </span>
            <span class="dir-stack-cell">${pills}</span>
            <span class="dir-status-cell">
              <span class="badge ${escapeHtml(p.statusClass)}">${escapeHtml(p.status)}</span>
            </span>
            <span class="dir-action-cell" aria-hidden="true">→</span>
          </button>
        `;
      })
      .join("");

    projectsList.querySelectorAll(".dir-row").forEach((row) => {
      const titleEl = row.querySelector(".dir-title");
      row.addEventListener("mouseenter", () => scrambleText(titleEl));
      row.addEventListener("mouseleave", () => {
        if (titleEl && titleEl._scrambleFrame) {
          cancelAnimationFrame(titleEl._scrambleFrame);
          titleEl._scrambleFrame = null;
          titleEl.textContent = titleEl.getAttribute("data-text") || titleEl.textContent;
        }
      });
      row.addEventListener("click", () => {
        lastTriggerEl = row;
        openProjectModal(row.getAttribute("data-slug"));
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjects(targetFilter);
    });
  });

  function renderCertificates() {
    if (!certGallery || !certEmptyNote) return;
    if (!Array.isArray(CERTIFICATES) || CERTIFICATES.length === 0) {
      certGallery.hidden = true;
      certGallery.innerHTML = "";
      certEmptyNote.hidden = false;
      return;
    }

    certEmptyNote.hidden = true;
    certGallery.hidden = false;
    certGallery.innerHTML = CERTIFICATES.map(
      (cert) => `
        <button type="button" class="cert-thumb-btn" data-lb-src="${escapeHtml(cert.src)}" data-lb-cap="${escapeHtml(cert.caption || cert.alt)}">
          <img src="${escapeHtml(cert.src)}" alt="${escapeHtml(cert.alt || cert.caption)}" loading="lazy">
          <span class="cert-thumb-caption">${escapeHtml(cert.caption || "")}</span>
        </button>
      `
    ).join("");

    certGallery.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lastTriggerEl = btn;
        openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap"));
      });
    });
  }

  function openProjectModal(slug) {
    const p = PROJECTS.find((item) => item.slug === slug);
    if (!p || !projectModal) return;

    modalFilePath.textContent = `cat ./projects/${p.slug}/README.md`;
    modalIdx.textContent = `[${p.id}]`;
    modalStatus.textContent = p.status;
    modalStatus.className = `badge ${p.statusClass}`;
    modalYear.textContent = p.year;
    modalTitle.textContent = p.title;
    modalRole.textContent = `Role: ${p.role}`;
    modalOverview.textContent = p.overview;

    modalHighlights.innerHTML = p.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    if (p.note) {
      modalNoteWrap.hidden = false;
      modalNote.textContent = p.note;
    } else {
      modalNoteWrap.hidden = true;
    }

    modalStack.innerHTML = p.stack
      .map((s) => `<span class="stack-pill">${escapeHtml(s)}</span>`)
      .join("");

    if (Array.isArray(p.images) && p.images.length > 0) {
      modalGallery.hidden = false;
      modalGallery.innerHTML = p.images
        .map((src) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy">`)
        .join("");
    } else {
      modalGallery.hidden = true;
      modalGallery.innerHTML = "";
    }

    modalRepoLink.href = p.repo;
    modalRepoLink.textContent = p.repoLabel || "Open Repository ↗";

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
    lightboxImg.alt = caption || "Sertifikat";
    lightboxCaption.textContent = caption || "certificate";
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

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.getAttribute("data-email") || "raffadanendraa@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          () => showToast(`Email disalin: ${email}`),
          () => showToast(email)
        );
      } else {
        showToast(email);
      }
    });
  }

  function updateActiveNav() {
    const ids = ["projects", "concepts", "achievements", "about"];
    let active = "";
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 180) active = id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${active}`);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  renderProjects("all");
  renderCertificates();
})();
