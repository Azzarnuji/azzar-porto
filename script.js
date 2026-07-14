(function () {
  "use strict";

  var STORE_KEY = "azzarnuji-lang";

  /* ---------- Language toggle ---------- */
  var langToggles = document.querySelectorAll("#langToggle, #langToggleFoot");
  var saved = localStorage.getItem(STORE_KEY);
  if (saved === "en") document.body.classList.add("lang-en");

  function setLang(lang) {
    var isEn = lang === "en";
    document.body.classList.toggle("lang-en", isEn);
    document.documentElement.setAttribute("lang", isEn ? "en" : "id");
    localStorage.setItem(STORE_KEY, isEn ? "en" : "id");
  }

  langToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(document.body.classList.contains("lang-en") ? "id" : "en");
    });
  });

  /* ---------- Navbar scrolled state ---------- */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 24) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ---------- Project filter ---------- */
  var filterBtns = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll("#projectsGrid .card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var match = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     PROJECT DATA — narrative for each project
     ============================================================ */
  var projects = {
    "zrecruiter-ai": {
      title: "ZRecruiterAI",
      label: "AI Recruitment Engine",
      problem: "HR masih manual screening CV — butuh waktu berjam-jam, kandidat bagus sering kelewat karena prosesnya lambat.",
      problemEn: "HR still screens CVs manually — hours wasted, great candidates slip through because the process is too slow.",
      approach: "Saya bangun AI recruitment engine production-grade: CV PDF/DOCX otomatis di-parse jadi data terstruktur, pencarian kandidat cukup pakai bahasa natural tanpa filter manual. Multi-LLM provider (OpenAI/Gemini/Claude/Ollama) bisa ditukar tanpa rombak kode. Vector search pakai pgvector untuk semantic similarity. CLI generator &mdash; setup satu perintah.",
      approachEn: "I built a production-grade AI recruitment engine: CV PDF/DOCX auto-parsed into structured data, candidate search via natural language with no manual filters. Multi-LLM provider (OpenAI/Gemini/Claude/Ollama) swappable without touching code. Vector search via pgvector for semantic similarity. CLI generator &mdash; one-command setup.",
      tech: "FastAPI, Pydantic v2, SQLAlchemy async, pgvector, OpenAI SDK, Gemini SDK, Claude SDK, Ollama, Docker, uv",
      impact: "Produk sendiri yang sedang aktif dikembangkan. Arsitektur domain-driven + provider abstraction bikin sistem gampang di-maintain. Selanjutnya: pindah credential ke .env dan siapin versi publikasi.",
      impactEn: "My own product, actively developed. Domain-driven architecture + provider abstraction makes it easy to maintain. Next: move credentials to .env and prepare a public version."
    },
    "usher-ops": {
      title: "UsherOps",
      label: "Operations & CRM Platform",
      problem: "Bisnis jasa masih pakai spreadsheet & WA buat ngelola operasional — job sering miss, invoicing manual, komunikasi kacau.",
      problemEn: "Service businesses still run on spreadsheets & WhatsApp — jobs get missed, invoicing is manual, communication is messy.",
      approach: "Saya bangun platform all-in-one dengan single codebase Laravel 10: job & assignment management dengan calendar drag-drop, CRM & sales pipeline, invoicing (DomPDF + Midtrans), notifikasi Telegram Bot otomatis, multi-tenant, dan custom domain.",
      approachEn: "I built an all-in-one platform with a single Laravel 10 codebase: job & assignment management with drag-drop calendar, CRM & sales pipeline, invoicing (DomPDF + Midtrans), automated Telegram Bot notifications, multi-tenant, and custom domains.",
      tech: "Laravel 10, Blade, Vanilla JS, MySQL, Midtrans, DomPDF, Telegram Bot SDK, systemd",
      impact: "Produk sendiri yang sudah dipakai klien di produksi. Features matang: dari scheduling sampe payment. Lengkap dokumentasi, systemd unit, dan Postman collection.",
      impactEn: "My own product, already deployed for clients in production. Mature features: from scheduling to payment. Full docs, systemd units, and Postman collection included."
    },
    "diagnostic-agent": {
      title: "Diagnostic Agent",
      label: "Flutter Mobile App",
      problem: "Butuh aplikasi mobile dengan struktur yang rapi dan scalable sejak awal.",
      problemEn: "Needed a mobile app with clean, scalable structure from the start.",
      approach: "Aplikasi Flutter dengan struktur domain-driven: screens, models, services, widgets, config. Dibangun dengan arsitektur yang siap dikembangkan.",
      approachEn: "Flutter app with domain-driven structure: screens, models, services, widgets, config. Built with an architecture ready for growth.",
      tech: "Flutter, Dart",
      impact: "Tahap awal pengembangan. Struktur sudah siap untuk fitur-fitur selanjutnya.",
      impactEn: "Early development stage. Structure is ready for upcoming features."
    },
    "device-checker": {
      title: "Device Checker",
      label: "iOS Device Automation",
      problem: "Perlu tooling otomatis untuk validasi & pengecekan device iOS dalam pipeline kerja.",
      problemEn: "Needed automated tooling for iOS device validation & checking in the workflow pipeline.",
      approach: "Tooling shell yang menggunakan libmobiledevice-portable untuk otomasi dan validasi perangkat iOS tanpa interaksi manual.",
      approachEn: "Shell tooling using libmobiledevice-portable for iOS device automation and validation without manual intervention.",
      tech: "Shell, libmobiledevice-portable",
      impact: "Mengotomatisasi proses pengecekan device yang sebelumnya manual.",
      impactEn: "Automated the previously manual device checking process."
    },
    "invitation-template-engine": {
      title: "Invitation Template Engine",
      label: "TypeScript Framework-Agnostic Library",
      problem: "Klien butuh editor template undangan online dengan live preview real-time — solusi existing berat, susah di-customize.",
      problemEn: "Client needed an online invitation template editor with real-time live preview — existing solutions were heavy and hard to customize.",
      approach: "Library TypeScript zero-dependency yang framework-agnostic: bisa dipake di React, Vue, Angular, atau vanilla JS. Live preview via iframe isolation (hindari CSS conflict), auto form generator dari schema JSON + two-way data binding, JSON-LD untuk SEO. 3 mode render: preview-panel, development (SSR via IPC + Happy DOM), production.",
      approachEn: "Zero-dependency TypeScript library, framework-agnostic: works with React, Vue, Angular, or vanilla JS. Live preview via iframe isolation (no CSS conflicts), auto form generator from JSON schema + two-way data binding, JSON-LD for SEO. 3 render modes: preview-panel, development (SSR via IPC + Happy DOM), production.",
      tech: "TypeScript 5.3, JSON Schema, iframe, JSON-LD, Jest, Vitest",
      impact: "Test coverage (Jest + Vitest). Dokumentasi lengkap: README, EXAMPLES, TESTING, CRAWLER.",
      impactEn: "Test coverage (Jest + Vitest). Full documentation: README, EXAMPLES, TESTING, CRAWLER."
    },
    "invitation-engine-demo": {
      title: "Invitation Engine",
      label: "Demo Build",
      problem: "Butuh versi demo yang bisa langsung dipakai & di-test tanpa setup kompleks.",
      problemEn: "Needed a demo version that could be used and tested immediately without complex setup.",
      approach: "Engine template undangan versi demo, dibundle sebagai npm package (zhtech-template-engine-1.0.0.tgz) dengan vite-plugin-ipc untuk SSR via IPC.",
      approachEn: "Demo version of the invitation template engine, bundled as an npm package (zhtech-template-engine-1.0.0.tgz) with vite-plugin-ipc for IPC-based SSR.",
      tech: "TypeScript, Vite, npm, IPC",
      impact: "Bundle siap pakai untuk demonstrasi dan testing.",
      impactEn: "Ready-to-use bundle for demonstration and testing."
    },
    "devlab": {
      title: "DevLab",
      label: "Engineering Archive & Experiments",
      problem: "Banyak eksperimen teknis & utilitas yang tersebar — butuh satu tempat yang terorganisir (versi aman untuk publikasi).",
      problemEn: "Many technical experiments & utilities scattered around — needed one organized place (safe version for publication).",
      approach: "Developer Lab: arsip redacted dari sistem internal. Isi: ai/ (prompt-to-SQL engine, speech diarization, pipeline ONNX), rabbitmq-task-decorator (async task queue), automation/ (LinkedIn scraper, Windows recovery), face_recog/ (ArcFace + FasNet ke ONNX), notes/ (engineering writeups).",
      approachEn: "Developer Lab: redacted archive from internal systems. Contents: ai/ (prompt-to-SQL engine, speech diarization, ONNX pipeline), rabbitmq-task-decorator (async task queue), automation/ (LinkedIn scraper, Windows recovery), face_recog/ (ArcFace + FasNet to ONNX), notes/ (engineering writeups).",
      tech: "Python, ONNX, RabbitMQ, ArcFace, EasyOCR, PyMuPDF",
      impact: "Cocok dijadikan showcase teknis di portofolio — versi aman untuk dipublikasi tanpa expose data klien.",
      impactEn: "Great as a technical showcase in portfolio — safe version for publication without exposing client data."
    },
    "ai-candidate-search": {
      title: "AI Candidate Search",
      label: "GenAI R&D — Precursor to ZRecruiterAI",
      problem: "Cikal bakal ZRecruiterAI: butuh proof-of-concept untuk search kandidat pakai AI sebelum build versi production.",
      problemEn: "Precursor to ZRecruiterAI: needed a proof-of-concept for AI-powered candidate search before building the production version.",
      approach: "Sistem prompt-to-SQL + integrasi Google Gemini untuk natural language candidate search. Dijalankan via gunicorn.",
      approachEn: "Prompt-to-SQL system + Google Gemini integration for natural language candidate search. Served via gunicorn.",
      tech: "Python, Gemini, Gunicorn",
      impact: "Validasi konsep yang jadi dasar ZRecruiterAI.",
      impactEn: "Concept validation that became the foundation for ZRecruiterAI."
    },
    "enterprise-vms": {
      title: "Enterprise Visitor & Reporting",
      label: "B2B — Corporate Client",
      problem: "Perusahaan besar butuh sistem visitor management & reporting yang terintegrasi — manual sign-in gak scalable untuk skala korporat.",
      problemEn: "Large corporation needed an integrated visitor management & reporting system — manual sign-in doesn't scale at corporate level.",
      approach: "Saya deliver backend API + frontend untuk VMS (Visitor Management System) dan RPT (Reporting). Laravel + JavaScript. Nama klien di-redaksi sesuai NDA.",
      approachEn: "Delivered backend API + frontend for VMS (Visitor Management System) and RPT (Reporting). Laravel + JavaScript. Client name redacted per NDA.",
      tech: "Laravel, JavaScript, MySQL, REST API",
      impact: "Sistem enterprise yang dipakai di lingkungan korporat dengan standar tinggi.",
      impactEn: "Enterprise system deployed in a corporate environment with high standards."
    },
    "dating-platform": {
      title: "Dating & Relationship",
      label: "Client Product",
      problem: "Klien butuh platform dating/relationship dengan backend yang solid & frontend yang modern.",
      problemEn: "Client needed a dating/relationship platform with solid backend & modern frontend.",
      approach: "Backend dengan AdonisJS (TypeScript) + MySQL, frontend dengan Next.js (TypeScript). Arsitektur REST API yang clean.",
      approachEn: "AdonisJS backend (TypeScript) + MySQL, Next.js frontend (TypeScript). Clean REST API architecture.",
      tech: "AdonisJS, Next.js, TypeScript, MySQL",
      impact: "Produk klien yang sudah jadi dengan fullstack TypeScript stack.",
      impactEn: "Completed client product with full TypeScript stack."
    },
    "browser-automation": {
      title: "Browser Automation Toolkit",
      label: "Client — Talent Enrichment",
      problem: "Tim talent butuh otomasi untuk enrichment data kandidat dari web — manual copy-paste gak efisien.",
      problemEn: "Talent team needed automation for candidate data enrichment from the web — manual copy-paste was inefficient.",
      approach: "API automation (Python/Selenium/WebDriver) untuk scraping & enrichment, plus Chrome extension untuk talent tooling.",
      approachEn: "Automation API (Python/Selenium/WebDriver) for scraping & enrichment, plus Chrome extension for talent tooling.",
      tech: "Python, Selenium, WebDriver, Chrome Extension",
      impact: "Otomasi proses enrichment yang sebelumnya manual & lambat.",
      impactEn: "Automated the previously manual and slow enrichment process."
    },
    "bespoke-web": {
      title: "Bespoke Client Web Apps",
      label: "Various Client Projects",
      problem: "Klien dengan kebutuhan web yang beragam: web management, static company profile, dan aplikasi skripsi.",
      problemEn: "Clients with diverse web needs: web management, static company profiles, and thesis applications.",
      approach: "Delivered multiple projects: ikada-web-management (Laravel), kamandaka (static PHP), yapi-sripsi (PHP native + MySQL).",
      approachEn: "Delivered multiple projects: ikada-web-management (Laravel), kamandaka (static PHP), yapi-sripsi (native PHP + MySQL).",
      tech: "Laravel, PHP, MySQL, Vanilla CSS",
      impact: "Semua deliver tepat waktu sesuai kebutuhan masing-masing klien.",
      impactEn: "All delivered on time according to each client's needs."
    },
    "fastapi-core": {
      title: "Opinionated FastAPI Core",
      label: "Open Source Framework",
      problem: "FastAPI powerful tapi struktur proyek gak opinionated — tiap project mulai dari nol, pola routing gak konsisten antar tim.",
      problemEn: "FastAPI is powerful but has no opinionated project structure — every project starts from scratch, routing patterns are inconsistent across teams.",
      approach: "Engine framework FastAPI opinionated: decorator routing (@Controller, @Get...), auto controller discovery (app/domains), plugin system dengan lifecycle hooks, CLI generator, enhanced logger, duplicate-route detection.",
      approachEn: "Opinionated FastAPI framework engine: decorator routing (@Controller, @Get...), auto controller discovery (app/domains), plugin system with lifecycle hooks, CLI generator, enhanced logger, duplicate-route detection.",
      tech: "FastAPI, Pydantic v2, Python, Typer, Rich",
      impact: "Framework yang dipakai untuk bootstrap project FastAPI dengan struktur konsisten. Plugin system memudahkan ekstensi.",
      impactEn: "Framework used to bootstrap FastAPI projects with consistent structure. Plugin system makes extensions easy."
    },
    "fastapi-starter": {
      title: "FastAPI Starter Kit",
      label: "Open Source Template",
      problem: "Framework core sudah ada, tapi butuh template aplikasi lengkap sebagai referensi & starting point.",
      problemEn: "Core framework exists, but needed a complete application template as a reference & starting point.",
      approach: "Template aplikasi DDD di atas fastapi-opinionated-core: controllers, services, queues, contoh plugin Socket.IO & EventBus, CLI scaffolding.",
      approachEn: "DDD application template on top of fastapi-opinionated-core: controllers, services, queues, sample Socket.IO & EventBus plugins, CLI scaffolding.",
      tech: "FastAPI, Python, Socket.IO, EventBus, DDD",
      impact: "Developer bisa langsung clone & start coding tanpa setup boilerplate.",
      impactEn: "Developers can clone and start coding immediately without boilerplate setup."
    },
    "fastapi-plugins": {
      title: "FastAPI Realtime Plugins",
      label: "Open Source Plugin Suite",
      problem: "Butuh plugin realtime & event-driven untuk fastapi-opinionated framework.",
      problemEn: "Needed realtime & event-driven plugins for the fastapi-opinionated framework.",
      approach: "Kumpulan plugin: Socket.IO (realtime bidirectional), EventBus (event-driven internal), dan demo chat realtime sebagai contoh penggunaan.",
      approachEn: "Plugin suite: Socket.IO (realtime bidirectional), EventBus (internal event-driven), and a realtime chat demo as a usage example.",
      tech: "Python, FastAPI, Socket.IO, EventBus",
      impact: "Memperkaya ekosistem fastapi-opinionated dengan kemampuan realtime & event-driven.",
      impactEn: "Enriched the fastapi-opinionated ecosystem with realtime & event-driven capabilities."
    },
    "nestjs-kafka": {
      title: "NestJS Kafka Outbox",
      label: "Open Source Library",
      problem: "Microservices butuh reliable message delivery ke Kafka — tanpa outbox pattern, pesan bisa hilang kalau service crash antara DB commit & Kafka publish.",
      problemEn: "Microservices need reliable message delivery to Kafka — without the outbox pattern, messages can be lost if the service crashes between DB commit and Kafka publish.",
      approach: "Library NestJS untuk Outbox Pattern + Kafka: reliable delivery via CDC (TypeORM Subscriber), recursion guard, auto-cleanup, CLI migration. Dokumentasi pro-level (JSDoc Indonesia).",
      approachEn: "NestJS library for Outbox Pattern + Kafka: reliable delivery via CDC (TypeORM Subscriber), recursion guard, auto-cleanup, CLI migration. Pro-level documentation (JSDoc in Indonesian).",
      tech: "NestJS, TypeORM, Kafka, TypeScript",
      impact: "Menjamin reliable message delivery tanpa loss. Global subscriber, auto-cleanup, dan migration CLI siap pakai.",
      impactEn: "Guarantees reliable message delivery with no loss. Global subscriber, auto-cleanup, and migration CLI ready to use."
    },
    "llm-orchestrator": {
      title: "LLM Orchestrator & Agents",
      label: "Open Source AI Library",
      problem: "AI agent butuh cara untuk milih tool yang tepat secara dinamis berdasarkan input user — bukan hardcoded routing.",
      problemEn: "AI agents need a way to dynamically select the right tool based on user input — not hardcoded routing.",
      approach: "Library orkestrasi AI agent: LLM-powered semantic tool selection + dynamic API execution. Gemini (text+embedding) + Qdrant vector search, factory pattern, validasi schema. Demo Streamlit: llorchestrator.streamlit.app.",
      approachEn: "AI agent orchestration library: LLM-powered semantic tool selection + dynamic API execution. Gemini (text+embedding) + Qdrant vector search, factory pattern, schema validation. Streamlit demo: llorchestrator.streamlit.app.",
      tech: "Python, Gemini, Qdrant, Streamlit, Pydantic",
      impact: "Library yang memungkinkan AI agent milih tool secara cerdas. Demo interaktif tersedia di Streamlit.",
      impactEn: "Library enabling AI agents to intelligently select tools. Interactive demo available on Streamlit."
    },
    "legacy-hr": {
      title: "Legacy HR Platform",
      label: "Open Source — Laravel Migration",
      problem: "Legacy system perusahaan perlu dimigrasi ke Laravel 10 — codebase lama susah di-maintain.",
      problemEn: "Company legacy system needed migration to Laravel 10 — old codebase was hard to maintain.",
      approach: "Migrasi sistem HR dari platform lama ke Laravel 10 dengan arsitektur yang lebih rapi & maintainable.",
      approachEn: "Migrated HR system from legacy platform to Laravel 10 with cleaner, more maintainable architecture.",
      tech: "Laravel 10, PHP, MySQL",
      impact: "System berhasil dimigrasi & lebih mudah di-maintain.",
      impactEn: "System successfully migrated and is easier to maintain."
    },
    "linkedin-scraper": {
      title: "LinkedIn Data Scraper",
      label: "Open Source — Candidate Enrichment",
      problem: "Tim HR butuh data kandidat dari LinkedIn buat enrichment — scraping manual gak scalable.",
      problemEn: "HR team needed candidate data from LinkedIn for enrichment — manual scraping doesn't scale.",
      approach: "Library scraping LinkedIn untuk mengambil data user secara terstruktur, dipakai untuk internal candidate enrichment.",
      approachEn: "LinkedIn scraping library for structured user data extraction, used for internal candidate enrichment.",
      tech: "Python, Selenium, HTML parsing",
      impact: "Otomasi enrichment data kandidat yang sebelumnya manual.",
      impactEn: "Automated the previously manual candidate data enrichment process."
    },
    "hr-event-tooling": {
      title: "HR & Event Tooling",
      label: "Open Source — Internal Tools",
      problem: "Tim internal butuh tools sederhana buat tes kandidat & manage event internal.",
      problemEn: "Internal team needed simple tools for candidate testing and internal event management.",
      approach: "Dua aplikasi: test-kandidat (tool tes untuk HR) dan bukber (aplikasi event buka bersama internal).",
      approachEn: "Two applications: test-kandidat (HR candidate testing tool) and bukber (internal gathering event app).",
      tech: "PHP, Laravel, MySQL",
      impact: "Tools yang memudahkan proses HR & event internal.",
      impactEn: "Tools that streamlined HR processes and internal events."
    },
    "academic": {
      title: "Academic & Student Projects",
      label: "2020–2024",
      problem: "Perjalanan akademik dari nol sampai bisa building production-grade systems.",
      problemEn: "Academic journey from zero to building production-grade systems.",
      approach: "Proyek kuliah: sistem pesantren (absensi, pendaftaran), Web Programming 2 (Laravel), kriptografi (Python), Covid19 tracker, CI4 exercises, dan eksperimen template engine (cikal bakal new-template-engine).",
      approachEn: "University projects: pesantren systems (attendance, registration), Web Programming 2 (Laravel), cryptography (Python), Covid19 tracker, CI4 exercises, and template engine experiment (precursor to new-template-engine).",
      tech: "PHP, Python, Laravel, CodeIgniter 4, MySQL, HTML/CSS",
      impact: "Foundasi teknis yang jadi dasar semua proyek selanjutnya.",
      impactEn: "Technical foundation that became the base for all subsequent projects."
    }
  };

  /* ---------- Modal ---------- */
  var overlay = document.getElementById("modalOverlay");
  var modalBody = document.getElementById("modalBody");

  function openModal(key) {
    var p = projects[key];
    if (!p) return;

    var isEn = document.body.classList.contains("lang-en");
    var problem = isEn ? p.problemEn : p.problem;
    var approach = isEn ? p.approachEn : p.approach;
    var impact = isEn ? p.impactEn : p.impact;
    var label = isEn ? p.label : p.label; // same in both

    modalBody.innerHTML =
      '<h2>' + p.title + '</h2>' +
      '<p class="modal-sub">' + p.label + '</p>' +
      '<section>' +
        '<h3>' + (isEn ? 'Problem' : 'Masalah') + '</h3>' +
        '<p>' + problem + '</p>' +
      '</section>' +
      '<section>' +
        '<h3>' + (isEn ? 'Solution' : 'Solusi') + '</h3>' +
        '<p>' + approach + '</p>' +
      '</section>' +
      '<section>' +
        '<h3>' + (isEn ? 'Tech Stack' : 'Tech Stack') + '</h3>' +
        '<div class="modal-tags">' +
          p.tech.split(', ').map(function (t) { return '<span>' + t + '</span>'; }).join('') +
        '</div>' +
      '</section>' +
      '<section>' +
        '<h3>' + (isEn ? 'Impact / Status' : 'Dampak / Status') + '</h3>' +
        '<p>' + impact + '</p>' +
      '</section>';

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* Card clicks */
  cards.forEach(function (card) {
    card.addEventListener("click", function (e) {
      var link = card.querySelector(".card-link");
      if (link && link.contains(e.target)) return; // let GitHub links work
      var key = card.getAttribute("data-project");
      if (key) openModal(key);
    });
  });

  /* Close handlers */
  document.getElementById("modalClose").addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* Re-open modal on lang toggle if open */
  var lastKey = null;
  var origOpen = openModal;
  openModal = function (key) {
    lastKey = key;
    origOpen(key);
  };
  langToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (lastKey && overlay.classList.contains("open")) {
        openModal(lastKey);
      }
    });
  });

  /* ============================================================
     CHAT OVERLAY
     ============================================================ */
  var chatFab = document.getElementById("chatFab");
  var chatOverlay = document.getElementById("chatOverlay");
  var chatClose = document.getElementById("chatClose");
  var chatBody = document.getElementById("chatBody");
  var chatInput = document.getElementById("chatInput");
  var chatSend = document.getElementById("chatSend");

  var chatHistory = [];
  var chatLoading = false;

  chatFab.addEventListener("click", function () {
    closeModal();
    chatOverlay.classList.add("open");
    setTimeout(function () { chatInput.focus(); }, 100);
  });

  chatClose.addEventListener("click", function () {
    chatOverlay.classList.remove("open");
  });

  chatOverlay.addEventListener("click", function (e) {
    if (e.target === chatOverlay) chatOverlay.classList.remove("open");
  });

  function addChatMsg(role, text) {
    var div = document.createElement("div");
    div.className = "chat-msg " + role;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
    return div;
  }

  function sendChat() {
    var msg = chatInput.value.trim();
    if (!msg || chatLoading) return;
    chatInput.value = "";

    var info = chatBody.querySelector(".chat-info");
    if (info) info.remove();

    addChatMsg("user", msg);
    chatHistory.push({ role: "user", content: msg });

    var el = addChatMsg("bot", "");
    el.innerHTML = "<span></span><span></span><span></span>";
    el.classList.add("loading");
    chatLoading = true;
    chatSend.disabled = true;

    var buffer = "";
    var partialLine = "";

    fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, history: chatHistory.slice(-20) }),
    }).then(function (r) {
      if (!r.ok) {
        return r.json().then(function (d) { throw new Error(d.error || "Server error"); });
      }
      var reader = r.body.getReader();
      var decoder = new TextDecoder();

      function processEvents(lines) {
        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          if (!line) continue;
          if (!line.startsWith("data: ")) continue;
          try {
            var data = JSON.parse(line.slice(6));
            if (data.error) {
              el.classList.remove("loading");
              el.className = "chat-msg error";
              el.textContent = "Error: " + data.error;
              chatLoading = false;
              chatSend.disabled = false;
              return true;
            }
            if (data.done) {
              buffer = data.full;
              el.classList.remove("loading");
              el.innerHTML = marked.parse(data.full);
              chatBody.scrollTop = chatBody.scrollHeight;
              continue;
            }
            if (data.content) {
              buffer += data.content;
              el.classList.remove("loading");
              el.innerHTML = marked.parse(buffer);
              chatBody.scrollTop = chatBody.scrollHeight;
            }
          } catch (e) {}
        }
        return false;
      }

      function readChunk() {
        reader.read().then(function (result) {
          if (result.done) {
            if (partialLine.startsWith("data: ")) {
              try {
                var data = JSON.parse(partialLine.slice(6));
                if (data.done) {
                  buffer = data.full;
                  el.classList.remove("loading");
                  el.innerHTML = marked.parse(data.full);
                  chatBody.scrollTop = chatBody.scrollHeight;
                } else if (data.content) {
                  buffer += data.content;
                  el.classList.remove("loading");
                  el.innerHTML = marked.parse(buffer);
                  chatBody.scrollTop = chatBody.scrollHeight;
                }
              } catch (e) {}
            }
            chatHistory.push({ role: "assistant", content: buffer });
            chatLoading = false;
            chatSend.disabled = false;
            chatInput.focus();
            return;
          }

          var text = partialLine + decoder.decode(result.value, { stream: true });
          var lines = text.split("\n");
          partialLine = lines.pop() || "";

          var hadError = processEvents(lines);
          if (hadError) return;

          readChunk();
        }).catch(function (e) {
          el.classList.remove("loading");
          el.className = "chat-msg error";
          el.textContent = "Error: " + e.message;
          chatLoading = false;
          chatSend.disabled = false;
        });
      }

      readChunk();
    }).catch(function (e) {
      el.classList.remove("loading");
      el.className = "chat-msg error";
      el.textContent = "Error: " + e.message;
      chatLoading = false;
      chatSend.disabled = false;
      chatInput.focus();
    });
  }

  chatSend.addEventListener("click", sendChat);
  chatInput.addEventListener("keydown", function (e) { if (e.key === "Enter") sendChat(); });
})();
