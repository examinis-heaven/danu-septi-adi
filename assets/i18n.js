/* Portfolio Bilingual i18n (EN / ID) — Humanized copy, zero dependencies */
(function () {
  'use strict';

  const STORAGE_KEY = 'pf-lang';

  function getInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'id' || q === 'en') return q;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) { /* storage unavailable */ }
    return 'en';
  }

  // Exact selector -> { id } HTML/text map. Original EN is captured from DOM once.
  const EN_TITLE = 'Danu Septi Adi — Full Stack Developer & Automation Engineer';
  const ID_TITLE = 'Danu Septi Adi, S.Kom — Full Stack Developer & Automation Engineer';

  // Helper: replace only non-empty text nodes (preserves inline <svg> icons)
  function setTextKeepIcons(el, text) {
    let done = false;
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.nodeValue.trim().length > 0) {
        if (!done) {
          node.nodeValue = text;
          done = true;
        } else {
          node.nodeValue = '';
        }
      }
    }
    if (!done) el.insertBefore(document.createTextNode(text), el.firstChild);
  }

  function getTextKeepIcons(el) {
    return Array.from(el.childNodes)
      .filter(n => n.nodeType === 3)
      .map(n => n.nodeValue)
      .join('');
  }

  // Map of selectors whose innerHTML can be swapped directly
  const HTML_ID = {
    // Hero
    '#home .pill': '<span class="dot"></span>Terbuka untuk peluang baru',
    '#home .hello': '<strong>Danu Septi Adi, S.Kom</strong> · Surabaya, Indonesia',
    '#home .hero-sub': 'Full Stack Developer &amp; Automation Engineer di Surabaya (S1 Teknik Informatika ITATS, IPK 3.75). Saya membangun <b>aplikasi web, API, microservices</b>, dan <b>alat otomasi</b> dengan Laravel, Nuxt.js, Next.js, React, ASP.NET Core, serta Docker.',

    // About
    '#about .eyebrow': '01 — Tentang saya',
    '#about h2.h2': 'Dari rekayasa sistem sampai otomasi full stack.',
    '#about .about-text p:nth-of-type(1)': 'Saya <strong>Danu Septi Adi, S.Kom</strong>, Full Stack Developer &amp; Automation Engineer asal Surabaya. Lulusan S1 Teknik Informatika <strong>ITATS</strong> (IPK <strong>3.75/4.00</strong>). Skripsi saya membangun aplikasi asesmen pemrograman online dengan metode Prototype.',
    '#about .about-text p:nth-of-type(2)': 'Sehari-hari saya bekerja dengan <strong>Laravel, Nuxt.js, Next.js, React, ASP.NET Core, dan SQL Server</strong>. Di GitHub saya juga mengelola <strong>11 repo microservices publik</strong> (Compastian Ecosystem) berbasis Docker, NestJS, FastAPI, Spring Boot, Go Gin, Rust, Redis, dan ClickHouse.',
    '#about .about-text p:nth-of-type(3)': 'Di PT Val The Consultan, saya membantu menaikkan efisiensi render hingga <strong>40%</strong> di 8 situs bisnis lewat konversi PNG/JPG ke <strong>AVIF</strong>, kompresi video <strong>HandBrake</strong>, dan pengurangan request API <strong>per section</strong>. Sebelumnya di PT Vpoint Mediasolusindo, saya membangun <strong>web reporting .NET Core + SQL Server untuk seluruh klien</strong> dan mencapai resolusi SLA 98%.',
    '#about .facts .fact:nth-child(1) small': 'Domisili',
    '#about .facts .fact:nth-child(2) small': 'Bahasa',
    '#about .facts .fact:nth-child(2) b': 'Indonesia &amp; Inggris',
    '#about .facts .fact:nth-child(3) small': 'Pendidikan',
    '#about .facts .fact:nth-child(3) b': 'S1 Informatika (S.Kom) · 3.75',
    '#about .facts .fact:nth-child(4) small': 'Fokus',
    '#about .stats .stat:nth-child(1) p': 'Efisiensi render web lebih cepat di berbagai perangkat',
    '#about .stats .stat:nth-child(2) p': 'Akurasi pencatatan data leads secara real-time',
    '#about .stats .stat:nth-child(3) p': 'Penyelesaian masalah teknis sesuai target SLA',
    '#about .stats .stat:nth-child(4) p': 'Pengguna di-onboarding tanpa downtime',

    // Services
    '#services .eyebrow': '02 — Layanan',
    '#services h2.h2': 'Yang bisa saya bangun',
    '#services .lead': 'Dari perombakan web legacy sampai rilis produksi: aplikasi web full stack, REST API, dan otomasi alur kerja yang cepat dan mudah dirawat.',
    '#services .svc:nth-child(1) h3': 'Pengembangan Web Full Stack',
    '#services .svc:nth-child(1) > p': 'Aplikasi web modular dari nol atau migrasi dari sistem lama agar ringan dan cepat di berbagai perangkat.',
    '#services .svc:nth-child(2) h3': 'REST API &amp; Sistem Pembayaran',
    '#services .svc:nth-child(2) > p': 'Layanan backend, integrasi payment gateway, dan pengelolaan database transaksional.',
    '#services .svc:nth-child(3) h3': 'Otomasi &amp; QA',
    '#services .svc:nth-child(3) > p': 'Pipeline webhook lintas brand, otomasi browser, dan pengujian black-box sebelum rilis.',
    '#services .svc:nth-child(4) h3': 'Keamanan, DevOps &amp; Support',
    '#services .svc:nth-child(4) > p': 'Kontrol akses RBAC, microservice email, pengelolaan server, dan penanganan eskalasi SLA.',

    // Experience
    '#marketing .eyebrow': '03 — Pengalaman Kerja',
    '#marketing h2.h2': 'Terbukti di produksi <span class="grad">dan operasional nyata.</span>',
    '#marketing .mk-copy .lead': 'Pengalaman kerja terbaru di <b>PT Val The Consultan</b>, <b>PT Vpoint Mediasolusindo</b>, dan <b>ITATS</b>, didukung keahlian full stack, microservices, serta otomasi.',
    '#marketing .mk-kpis li:nth-child(1) small': 'Lini bisnis',
    '#marketing .mk-kpis li:nth-child(2) small': 'Stabilitas naik',
    '#marketing .mk-kpis li:nth-child(3) small': 'Sertifikasi resmi',
    '#marketing .mk-kpis li:nth-child(4) small': 'IPK Informatika',
    '#marketing .mk-pillars .mk-card:nth-child(1) > p': 'PT Val The Consultan · Mei 2026 – Sep 2026. Membangun dan merawat situs untuk 8 lini bisnis termasuk <a href="https://valivingbali.com/" target="_blank" rel="noopener">valivingbali.com</a> &amp; <a href="https://vtcgroup.id/" target="_blank" rel="noopener">vtcgroup.id</a>.',
    '#marketing .mk-pillars .mk-card:nth-child(2) > p': 'PT Vpoint Mediasolusindo · Mar 2025 – Des 2025. Pengembangan web reporting untuk seluruh klien serta troubleshooting on-site/remote pada ASP.NET Core, SQL Server, IIS &amp; Linux.',
    '#marketing .mk-pillars .mk-card:nth-child(3) h3': 'Project Developer (Magang)',
    '#marketing .mk-pillars .mk-card:nth-child(3) > p': 'ITATS (Prodi Teknik Informatika) · Semester Ganjil 2023. Membangun <em>Aplikasi Surat-Menyurat</em> berbasis Laravel &amp; SDLC Waterfall, dipublikasikan di Prosiding SEMTIK ITATS (2023).',

    // Education & Certs
    '#marketing .rv-head h3': 'Pendidikan &amp; Sertifikasi',
    '#marketing .rv-head p': 'Gelar akademik dan sertifikasi nasional/industri yang terverifikasi.',
    '#marketing .reviews .review:nth-child(1) blockquote p': 'S1 Teknik Informatika (S.Kom, Jun 2020 – Agu 2025) dengan IPK 3.75 / 4.00 (Sangat Memuaskan). Skripsi: <a href="https://library.itats.ac.id/index.php?p=show_detail&amp;id=32949" target="_blank" rel="noopener">Rancang Bangun Aplikasi Asessmen Online Pada Pembelajaran Pemrograman Menggunakan Model Prototype</a>.',
    '#marketing .reviews .review:nth-child(1) figcaption small': 'S1 Teknik Informatika (S.Kom) · IPK 3.75',
    '#marketing .reviews .review:nth-child(2) blockquote p': 'Sertifikat Kompetensi Nasional — Junior Web Developer dari Badan Nasional Sertifikasi Profesi (BNSP) &amp; LSP Teknologi Digital (No. 62090 2513 3 0046116 2023).',
    '#marketing .reviews .review:nth-child(3) blockquote p': 'Full-Stack Web Development (MSIB PT Arkatama Multi Solusindo), Memulai Pemrograman dengan Java (Dicoding), serta Mastering &amp; Dasar Mobile Programming Android (Skill Academy).',
    '#marketing .reviews .review:nth-child(3) figcaption small': 'Arkatama · Dicoding · Skill Academy',

    // Technical Skills Matrix
    '#skills .skills-matrix-head h3': 'Keahlian Teknis',
    '#skills .skills-matrix-head p': 'Teknologi utama yang dipakai di pekerjaan produksi dan repo publik GitHub.',
    '#skills .skill-row:nth-child(1) b': 'Bahasa Pemrograman',
    '#skills .skill-row:nth-child(6) b': 'Otomasi &amp; AI',
    '#skills .skill-row:nth-child(7) b': 'Bahasa',
    '#skills .skill-row:nth-child(7) span': 'Bahasa Indonesia (Penutur Asli) · Bahasa Inggris (Membaca, Menulis &amp; Komunikasi Teknis Profesional)',

    // Work section
    '#work .eyebrow': '04 — Karya Pilihan',
    '#work .work-head h2.h2': 'Proyek Live &amp; <span class="grad">Open-Source</span>',
    '#work .work-head .lead': 'Situs produksi, tools infrastruktur Rust, aplikasi Android/Desktop, dan arsitektur microservices publik. Sistem internal/NDA ditampilkan di bagian bawah.',
    '#compastian-ecosystem .eyebrow': 'Arsitektur Microservices Publik · 11 Repo · 19 Layanan',
    '#compastian-ecosystem .eco-head p': 'Hub orkestrasi Python &amp; Docker yang menyatukan 11 repositori poliglot publik dengan profil jalan lokal dan cloud.',
    '#internal-work .eyebrow': 'Rekam Jejak Internal &amp; Enterprise (Non-Publik / NDA)',
    '#internal-work h3': 'Sistem Enterprise &amp; Akademik Privat',
    '#internal-work p': 'Platform produksi, microservice internal, dan sistem kampus yang dikerjakan untuk PT Val The Consultan, PT Vpoint Mediasolusindo, dan ITATS Surabaya (privat/NDA). Klik kartu untuk detail arsitektur.',
    '#work .feat-copy .desc': 'Rebuild halaman legacy dengan Nuxt.js &amp; Laravel, konversi PNG/JPG ke AVIF, kompresi video HandBrake, optimasi API per section, dan webhook 8 lini bisnis.',
    '#work .feat-stats div:nth-child(1) span': 'Efisiensi render',
    '#work .feat-stats div:nth-child(2) span': 'Lini bisnis',
    '#work .feat-stats div:nth-child(3) span': 'Akurasi leads',

    // Publications
    '#publications .eyebrow': '05 — Publikasi &amp; Riset',
    '#publications h2.h2': 'Jurnal Ilmiah &amp; <span class="grad">Karya Akademik</span>',
    '#publications .lead': 'Prosiding, penelitian machine learning, dan tugas akhir yang ditulis oleh <b>Danu Septi Adi, S.Kom</b> di Institut Teknologi Adhi Tama Surabaya (ITATS).',

    // Process
    '#process .eyebrow': '05 — Cara Kerja',
    '#process h2.h2': 'Alur kolaborasi',
    '#process .lead': 'Langkah kerja jelas dari diskusi kebutuhan, desain struktur, pengembangan, sampai rilis dan dukungan pasca-launch.',
    '#process .step:nth-child(2) h3': 'Diskusi Kebutuhan',
    '#process .step:nth-child(2) p': 'Menyamakan kebutuhan sistem, skala trafik, integrasi API, dan target SLA dalam rencana teknis yang jelas.',
    '#process .step:nth-child(3) h3': 'Arsitektur &amp; Prototipe',
    '#process .step:nth-child(3) p': 'Merancang skema database, hak akses RBAC, dan prototipe antarmuka sebelum masuk tahap koding produksi.',
    '#process .step:nth-child(4) h3': 'Bangun &amp; Otomasi',
    '#process .step:nth-child(4) p': 'Pengembangan modular lengkap dengan webhook, pengujian otomatis, dan cek QA black-box.',
    '#process .step:nth-child(5) h3': 'Rilis &amp; Dukungan',
    '#process .step:nth-child(5) p': 'Deploy tanpa downtime, serah terima teknis ke tim, pemantauan error, dan dukungan SLA cepat.',

    // Contact
    '#contact .eyebrow': '06 — Kontak',
    '#contact h2.h2': 'Ada sistem yang ingin dibangun? <span class="grad">Ayo diskusikan.</span>',
    '#contact .contact-info .lead': 'Butuh Full Stack Developer atau Automation Engineer? Hubungi saya untuk aplikasi web, REST API, otomasi webhook, atau troubleshooting sistem.',
    '#contact .mail-card small': 'Kirim email ke',
    '#contact .meta-list li:nth-child(2) span': 'Saat ini <b>terbuka untuk peluang baru</b>',
    '#contact .meta-list li:nth-child(3) span': 'Nyaman berdiskusi dalam Bahasa Indonesia atau Inggris',
    '#contact-form h3': 'Kirim pesan',
    '#contact-form > p': 'Isi formulir ini dan pesan langsung masuk ke email saya.',
    '#contact-form label[for="f-name"]': 'Nama Anda',
    '#contact-form label[for="f-email"]': 'Email Anda',
    '#contact-form fieldset.chips legend': 'Kebutuhan Anda?',
    '#contact-form label[for="f-msg"]': 'Ceritakan kebutuhan proyek atau posisi',
    '#contact-form .form-note': 'Lebih suka email langsung? Tulis ke <a href="mailto:danuseptiadi2291@gmail.com">danuseptiadi2291@gmail.com</a>',
    '#form-success h3': 'Pesan terkirim',
    '#success-text': 'Terima kasih sudah menghubungi saya. Saya akan segera membalas.',

    // Footer
    '.footer .sign-sub': 'Full Stack Developer · Automation Engineer<span class="ss-sep"> · </span><span class="ss-loc">Surabaya, Indonesia</span>',
    '.footer .foot-row > span': '© <span id="year">2027</span> Danu Septi Adi, S.Kom · Hak cipta dilindungi.'
  };

  // List items / ticks (selector -> array of Indonesian texts keeping icons)
  const LIST_ID = {
    '#services .svc:nth-child(1) .ticks li': [
      'Migrasi sistem lama ke Nuxt.js / Laravel',
      'Antarmuka responsif dengan React, Next.js & Tailwind',
      'CMS dinamis & struktur SEO teknis',
      'Pengerjaan Agile dari prototipe hingga rilis'
    ],
    '#services .svc:nth-child(2) .ticks li': [
      'Integrasi payment gateway API & webhook',
      'Backend modular dengan Laravel, ASP.NET Core & Node.js',
      'MySQL, PostgreSQL, SQL Server (T-SQL) & Prisma',
      'Pengujian API dan beban lewat Postman'
    ],
    '#services .svc:nth-child(3) .ticks li': [
      'Pipeline webhook & pencatatan leads lintas brand',
      'Otomasi browser dengan Selenium, Puppeteer & Playwright',
      'Alur bot/agen otomatis & publikasi konten',
      'Pengujian QA black-box dan integrasi sistem'
    ],
    '#services .svc:nth-child(4) .ticks li': [
      'Kontrol akses berbasis peran (RBAC)',
      'Microservice verifikasi email SMTP/API',
      'Windows Server (IIS, Firewall) & Ubuntu Linux',
      'Eskalasi teknis, onboarding & analisis bug'
    ],
    '#marketing .mk-pillars .mk-card:nth-child(1) .ticks li': [
      'Rebuild halaman legacy ke Nuxt.js & Laravel (+40% render)',
      'Konversi PNG/JPG ke AVIF, HandBrake & API per section',
      'Payment gateway API & webhook leads 8 lini bisnis',
      'CMS dinamis & otomasi publikasi SEO teknis'
    ],
    '#marketing .mk-pillars .mk-card:nth-child(2) .ticks li': [
      'Membuat web reporting untuk klien (.NET Core + SQL Server)',
      'Laporan keuangan, stok & operasional untuk seluruh klien',
      'Resolusi tiket 98% sesuai SLA; onboarding 50+ pengguna',
      'Laporan bug jelas menaikkan stabilitas hingga 25%'
    ],
    '#marketing .mk-pillars .mk-card:nth-child(3) .ticks li': [
      'Digitalisasi alur surat-menyurat akademik (Surat-Menyurat ITATS)',
      'Hak akses RBAC berlapis menggunakan Laravel',
      'Microservice email transaksional token-based (SMTP/API)',
      'QA black-box & integrasi tanpa bug kritis'
    ],
    '#work .feat-list li': [
      'Menaikkan efisiensi render hingga 40% lewat AVIF, HandBrake & optimasi API per section',
      'Menghubungkan 8 lini bisnis lewat webhook pipeline & API leads real-time',
      'Modul CMS dinamis & publikasi otomatis untuk SEO teknis',
      'Pengerjaan end-to-end dari prototipe, pengujian, hingga rilis produksi'
    ]
  };

  // Text-only (preserves inline SVG icons)
  const ICON_TEXT_ID = {
    '#nav-links a[href="#about"]': 'Tentang',
    '#nav-links a[href="#services"]': 'Layanan',
    '#nav-links a[href="#marketing"]': 'Pengalaman',
    '#nav-links a[href="#work"]': 'Proyek',
    '#nav-links a[href="#publications"]': 'Publikasi',
    '#nav-links a[href="#process"]': 'Proses',
    '#nav-links a[href="#contact"]': 'Kontak',
    '.nav-right > a.btn-primary': 'Hubungi saya ',
    '#home .hero-ctas a[href="#contact"]': 'Mulai proyek ',
    '#home .hero-facts li:nth-child(2)': 'Sertifikasi BNSP',
    '#home .hero-facts li:nth-child(3)': 'Indonesia & Inggris',
    '#services .svc:nth-child(1) .link-go': 'Minta penawaran ',
    '#services .svc:nth-child(2) .link-go': 'Minta penawaran ',
    '#services .svc:nth-child(3) .link-go': 'Minta penawaran ',
    '#services .svc:nth-child(4) .link-go': 'Minta penawaran ',
    '#marketing .mk-pillars .mk-card:nth-child(1) .link-go': 'Diskusi peran ',
    '#marketing .mk-pillars .mk-card:nth-child(2) .link-go': 'Diskusi peran ',
    '#marketing .mk-pillars .mk-card:nth-child(3) .link-go': 'Baca Jurnal SEMTIK ',
    '#marketing .rv-head .link-go': 'Lihat Profil GitHub ',
    '#compastian-ecosystem .eco-head .btn': 'Hub Orkestrasi ',
    '#f-submit .lbl': 'Kirim pesan',
    '#send-another': 'Kirim pesan lain',
    '.footer .foot-cta a': 'Ayo bekerja sama ',
    '.footer .foot-links a[href="#about"]': 'Tentang',
    '.footer .foot-links a[href="#services"]': 'Layanan',
    '.footer .foot-links a[href="#marketing"]': 'Pengalaman',
    '.footer .foot-links a[href="#work"]': 'Proyek',
    '.footer .foot-links a[href="#publications"]': 'Publikasi'
  };

  // Compastian & OSS card descriptions (by href substring)
  const CARD_DESC_ID = {
    'valivingbali.com': 'Platform layanan, perhotelan, dan manajemen tenaga kerja vila di Bali (VTC Group) dengan antarmuka responsif, SEO teknis, dan pencatatan leads real-time.',
    'vtcgroup.id': 'Situs grup korporat yang menghubungkan 8 lini bisnis di bawah PT Val The Consultan dengan CMS terpusat dan otomasi webhook.',
    '2fa-live-code': 'Autentikator 2FA TOTP ringan, tanpa pelacakan, berjalan 100% di sisi browser dengan mode bulk token dan ekspor QR offline.',
    'Classic-Portal-Releases': 'Emulator retro multi-konsol untuk Android dengan tampilan glassmorphism, rilis APK publik, dan pembaruan dalam aplikasi.',
    'Classic-Portal-Desktop-Releases': 'Hub emulator multi-konsol berbasis Rust untuk Windows x64 dengan dukungan berbagai konsol klasik dan kontrol ramah gamepad.',
    'ketuk2x.is-fast.my.id': 'Aplikasi utilitas Android ketuk dua kali ultra-ringan (~36 KB APK) lengkap dengan landing page statis dan preview Open Graph.',
    'tvku.is-fast.my.id': 'Aplikasi streaming TV Android ringan untuk saluran Indonesia (1.41 MB APK) dengan antarmuka ramah remote dan landing page.',
    'd-slim.is-fast.my.id': 'Aplikasi pembersih penyimpanan dan kompresor media Android berbasis Kotlin yang berjalan 100% offline tanpa server.',
    'rust-ssh': 'Server SSH & SFTP portable berbasis Rust (12 target platform) serta CLI kompresi gambar cepat berbasis Go.',
    'erp-core-laravel-postgresql-mysql': 'Inti ERP mencakup autentikasi, organisasi, HR, CRM, dan panel admin.',
    'customer-portal-nextjs-ts': 'Storefront dan portal layanan pelanggan dengan SSR dan integrasi API rapi.',
    'admin-dashboard-react-ts': 'Dashboard operasional untuk mengelola alur kerja, pesanan, dan metrik sistem.',
    'product-catalog-nestjs-mongodb': 'REST API katalog produk dan layanan fleksibel berbasis MongoDB.',
    'reporting-api-aspnet-core-postgresql': 'API laporan dan audit kepatuhan dengan endpoint .NET yang bersih.',
    'commerce-engine-springboot-postgresql-mysql': 'Layanan order, inventori, dan billing dengan pola transaksi Saga.',
    'ai-analytics-fastapi-clickhouse-redis': 'Layanan analitik, ML, dan otomasi dengan ClickHouse serta cache Redis.',
    'integration-search-go-gin-elasticsearch-redis': 'Layanan integrasi webhook dan pencarian teks cepat memakai Elasticsearch DSL.',
    'event-realtime-rust-tokio-redis-clickhouse': 'Pemroses event real-time dengan mode standalone maupun terintegrasi.',
    'platform-infra-docker-kong-rabbitmq': 'API gateway, message broker, SSO Keycloak, dan observabilitas bersama.',
    'company-profile-wordpress-mysql': 'Website company profile resmi dengan SEO Rank Math dan optimasi media.',
    '/mynotes': 'Aplikasi web pencatatan keuangan pribadi dan konversi mata uang offline-first.',
    'wa-cs-ai': 'Bot otomasi layanan pelanggan WhatsApp dengan modul skill dan dashboard web.'
  };

  // Capture original EN snapshots once before any mutation
  const origHTML = {};
  const origIconText = {};
  const origLists = {};
  const origCardDesc = new Map();

  function captureOriginals() {
    for (const sel of Object.keys(HTML_ID)) {
      const el = document.querySelector(sel);
      if (el) origHTML[sel] = el.innerHTML;
    }
    for (const sel of Object.keys(ICON_TEXT_ID)) {
      const el = document.querySelector(sel);
      if (el) origIconText[sel] = getTextKeepIcons(el);
    }
    for (const sel of Object.keys(LIST_ID)) {
      const els = document.querySelectorAll(sel);
      if (els.length) origLists[sel] = Array.from(els).map(getTextKeepIcons);
    }
    document.querySelectorAll('.live-card, .eco-card').forEach(card => {
      const p = card.querySelector('p');
      const a = card.matches('a') ? card : card.querySelector('a[href]');
      if (!p || !a) return;
      const href = a.getAttribute('href') || '';
      for (const key of Object.keys(CARD_DESC_ID)) {
        if (href.includes(key)) {
          origCardDesc.set(p, { key, en: p.textContent });
          break;
        }
      }
    });
  }

  function applyLang(lang, save) {
    const isId = lang === 'id';
    document.documentElement.lang = isId ? 'id' : 'en';
    document.title = isId ? ID_TITLE : EN_TITLE;

    // Update toggle buttons
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.setAttribute('aria-label', isId ? 'Switch language to English' : 'Ganti bahasa ke Indonesia');
      btn.querySelectorAll('[data-lang-opt]').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.langOpt === lang);
      });
    });

    // HTML blocks
    for (const [sel, idHtml] of Object.entries(HTML_ID)) {
      const el = document.querySelector(sel);
      if (!el) continue;
      if (isId) {
        el.innerHTML = idHtml;
        if (el.hasAttribute('data-split')) el.classList.add('in');
      } else if (origHTML[sel] !== undefined) {
        el.innerHTML = origHTML[sel];
        if (el.hasAttribute('data-split')) el.classList.add('in');
      }
    }

    // Text-only keeping inline icons
    for (const [sel, idText] of Object.entries(ICON_TEXT_ID)) {
      const el = document.querySelector(sel);
      if (!el) continue;
      setTextKeepIcons(el, isId ? idText : (origIconText[sel] ?? idText));
    }

    // Lists keeping inline check icons
    for (const [sel, idArr] of Object.entries(LIST_ID)) {
      const els = document.querySelectorAll(sel);
      els.forEach((el, i) => {
        const val = isId ? idArr[i] : (origLists[sel] && origLists[sel][i]);
        if (val !== undefined) setTextKeepIcons(el, val);
      });
    }

    // Card descriptions
    origCardDesc.forEach(({ key, en }, p) => {
      p.textContent = isId ? CARD_DESC_ID[key] : en;
    });

    // Mobile menu labels
    const mm = {
      '#mobile-menu a[href="#about"]': ['About', 'Tentang'],
      '#mobile-menu a[href="#services"]': ['Services', 'Layanan'],
      '#mobile-menu a[href="#marketing"]': ['Experience', 'Pengalaman'],
      '#mobile-menu a[href="#work"]': ['Work', 'Proyek'],
      '#mobile-menu a[href="#process"]': ['Process', 'Proses'],
      '#mobile-menu a[href="#contact"]': ['Contact', 'Kontak']
    };
    for (const [sel, pair] of Object.entries(mm)) {
      const el = document.querySelector(sel);
      if (el) setTextKeepIcons(el, isId ? pair[1] : pair[0]);
    }

    // Single CV download button & modal labels
    document.querySelectorAll('[data-cv-modal]').forEach(btn => {
      setTextKeepIcons(btn, isId ? 'Unduh CV' : 'Download CV');
    });
    const cvTitle = document.getElementById('cv-modal-title');
    const cvSub = document.getElementById('cv-modal-sub');
    if (cvTitle) cvTitle.textContent = isId ? 'Pilih bahasa CV' : 'Choose CV language';
    if (cvSub) cvSub.textContent = isId
      ? 'Pilih versi PDF yang ingin dibuka atau diunduh.'
      : 'Select the PDF version you want to view or download.';

    window.__pfLang = lang;
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    }
    document.dispatchEvent(new CustomEvent('pf:lang', { detail: { lang } }));
  }

  function init() {
    // Wait a tick if main script still splits headings
    captureOriginals();
    const initial = getInitialLang();
    if (initial === 'id') applyLang('id', false);
    else {
      window.__pfLang = 'en';
      document.querySelectorAll('.lang-toggle [data-lang-opt]').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.langOpt === 'en');
      });
    }

    document.addEventListener('click', e => {
      const btn = e.target.closest('.lang-toggle');
      if (!btn) return;
      const opt = e.target.closest('[data-lang-opt]');
      const next = opt ? opt.dataset.langOpt : (window.__pfLang === 'id' ? 'en' : 'id');
      applyLang(next, true);
    });

    // CV language picker modal wiring
    const cvModal = document.getElementById('cv-modal');
    if (cvModal) {
      const panel = cvModal.querySelector('.cv-modal-panel');
      let lastTrigger = null;
      const openCv = trigger => {
        lastTrigger = trigger || document.activeElement;
        cvModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (panel) panel.focus({ preventScroll: true });
      };
      const closeCv = () => {
        if (cvModal.hidden) return;
        cvModal.hidden = true;
        document.body.style.overflow = '';
        if (lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });
      };
      document.addEventListener('click', e => {
        const trg = e.target.closest('[data-cv-modal]');
        if (trg) { openCv(trg); return; }
        if (e.target.closest('[data-cv-close]') || e.target.closest('.cv-opt')) {
          if (e.target.closest('.cv-opt')) setTimeout(closeCv, 80);
          else closeCv();
        }
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !cvModal.hidden) closeCv();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 60));
  } else {
    setTimeout(init, 60);
  }
})();
