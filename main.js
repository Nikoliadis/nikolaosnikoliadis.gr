/* nikolaosnikoliadis.gr: theme + language toggles. No dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }
  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  /* ---------- Translations ----------
     English lives in the HTML (so it works without JS and for crawlers).
     It is captured from the DOM on load; Greek is defined here. */
  var el = {
    "skip": "Μετάβαση στο περιεχόμενο",
    "navLabel": "Κύρια πλοήγηση",
    "nav.about": "Σχετικά",
    "nav.projects": "Projects",
    "nav.skills": "Δεξιότητες",
    "nav.experience": "Εμπειρία",
    "nav.contact": "Επικοινωνία",

    "hero.status": "Αναζητώ θέση Junior Python / AI Engineer",
    "hero.role": "Python &amp; AI Engineer <span class=\"muted\">(Backend, LLMs, RAG)</span>",
    "hero.pitch": "Αναπτύσσω web εφαρμογές σε Python για παραγωγή και ενσωματώνω AI σε πραγματικά προϊόντα: retrieval, tool calling, guardrails, μαζί με τα τεστ και τις αξιολογήσεις που τα κρατούν αξιόπιστα.",
    "hero.location": "Πειραιάς, Αθήνα, Ελλάδα",
    "hero.ctaProjects": "Δείτε τα projects",
    "hero.ctaCv": "Λήψη βιογραφικού",
    "hero.ctaContact": "Επικοινωνία",

    "about.title": "Σχετικά",
    "about.p1": "Είμαι προγραμματιστής Python. Αναπτύσσω web εφαρμογές για παραγωγή και ενσωματώνω AI σε πραγματικά προϊόντα, από RAG pipelines μέχρι λειτουργίες LLM με τεστ, αξιολόγηση και guardrails.",
    "about.p2": "Έχω πτυχίο BSc Computer Science (Application Development) από το University of Greater Manchester με First Class (75/100) και το πιστοποιητικό Machine Learning with Python της IBM. Παράλληλα με τις σπουδές μου, εργάστηκα τρία χρόνια στην IntelliSolutions σε KYC και compliance για τη Eurobank και την Τράπεζα Πειραιώς.",
    "about.factLocation": "Τοποθεσία",
    "about.factFocus": "Αντικείμενο",
    "about.factFocusVal": "Python backends, LLMs, RAG",
    "about.factLanguages": "Γλώσσες",
    "about.factLanguagesVal": "Ελληνικά (μητρική), Αγγλικά (C2)",

    "projects.title": "Επιλεγμένα projects",
    "projects.live": "Ιστότοπος",
    "projects.code": "Κώδικας",
    "projects.more": "Περισσότερα στο GitHub",
    "projects.p1.badge": "Πτυχιακή εργασία",
    "projects.p1.desc": "Βοηθός μελέτης με AI σε παραγωγή. RAG πάνω σε βάση γνώσης (sentence-transformers, pgvector), tool calling στα δεδομένα του χρήστη και guardrails που αρνούνται αντί να επινοούν απαντήσεις. Pipeline αξιολόγησης για την ανάκτηση και τις απαντήσεις (precision@k, recall@k, MRR, nDCG, LLM-as-judge) και ML μοντέλα μέσω FastAPI.",
    "projects.p1.metrics": "543 τεστ pytest · CI με GitHub Actions · Docker",
    "projects.p2.badge": "Σε εξέλιξη",
    "projects.p2.desc": "Πλατφόρμα AI προπονητή fitness. Backend σε Python με Clean Architecture και 124 REST endpoints, RAG πάνω σε pgvector και εργασίες παρασκηνίου με Celery και Redis.",
    "projects.p2.metrics": "124 endpoints · 1.000+ τεστ",
    "projects.p3.title": "Εκπαιδευτικός ιστότοπος για καθηγητή",
    "projects.p3.desc": "Ιστότοπος Django σε παραγωγή, ελεγμένος με βάση τα OWASP Top 10 / ASVS Level 2. Η βαθμολογία ασφάλειας ανέβηκε από 62 σε 88/100 με Argon2id, CSP, rate limiting και ασφαλή uploads.",
    "projects.p3.metrics": "Ασφάλεια 62 → 88/100 · 109 τεστ",
    "projects.p4.title": "Πρόγραμμα βαρδιών τηλεφωνικού κέντρου",
    "projects.p4.desc": "Αντικατέστησε ένα χειροκίνητο πρόγραμμα βαρδιών σε Excel για περίπου 50 εκπροσώπους στον χώρο εργασίας μου και χρησιμοποιείται κάθε εβδομάδα. Εισαγωγή/εξαγωγή Excel και αυτόματοι έλεγχοι κανόνων. Το δημόσιο repo είναι demo με εικονικά δεδομένα.",
    "projects.p4.metrics": "~50 εκπρόσωποι · ~600 τεστ · εβδομαδιαία χρήση",

    "skills.title": "Δεξιότητες",
    "skills.ml": "ML &amp; δεδομένα",
    "skills.db": "Βάσεις δεδομένων",
    "skills.ops": "DevOps &amp; testing",
    "skills.other": "Επίσης",

    "exp.title": "Εμπειρία &amp; Σπουδές",
    "exp.job.when": "3 χρόνια",
    "exp.job.desc": "KYC και compliance για τη Eurobank και την Τράπεζα Πειραιώς, παράλληλα με τις σπουδές μου.",
    "exp.bsc.title": "BSc Computer Science (Application Development)",
    "exp.bsc.desc": "University of Greater Manchester · First Class (75/100)",
    "exp.ibm.desc": "IBM · Πιστοποιητικό",

    "contact.title": "Επικοινωνία",
    "contact.lead": "Αναζητώ θέση Junior Python / AI Engineer. Ο καλύτερος τρόπος επικοινωνίας είναι το email.",
    "contact.cv": "Βιογραφικό (PDF)",

    "footer.note": "Απλό HTML, CSS και λίγη JavaScript. Χωρίς trackers."
  };

  var meta = {
    en: {
      title: document.title,
      toggleText: "EL",
      toggleLang: "el",
      toggleLabel: "EL: Αλλαγή γλώσσας στα Ελληνικά",
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme"
    },
    el: {
      title: "Nikolaos Nikoliadis · Python & AI Engineer",
      toggleText: "EN",
      toggleLang: "en",
      toggleLabel: "EN: Switch language to English",
      toDark: "Αλλαγή σε σκούρο θέμα",
      toLight: "Αλλαγή σε φωτεινό θέμα"
    }
  };

  var textNodes = document.querySelectorAll("[data-i18n]");
  var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
  var en = {};
  textNodes.forEach(function (n) {
    var k = n.getAttribute("data-i18n");
    if (!(k in en)) en[k] = n.innerHTML;
  });
  ariaNodes.forEach(function (n) {
    var k = n.getAttribute("data-i18n-aria");
    if (!(k in en)) en[k] = n.getAttribute("aria-label");
  });
  var dict = { en: en, el: el };

  var langBtn = document.getElementById("lang-toggle");
  var themeBtn = document.getElementById("theme-toggle");
  var currentLang = "en";

  function applyLang(lang) {
    var d = dict[lang];
    currentLang = lang;
    root.setAttribute("lang", lang);
    textNodes.forEach(function (n) {
      var v = d[n.getAttribute("data-i18n")];
      if (v != null) n.innerHTML = v;
    });
    ariaNodes.forEach(function (n) {
      var v = d[n.getAttribute("data-i18n-aria")];
      if (v != null) n.setAttribute("aria-label", v);
    });
    var m = meta[lang];
    document.title = m.title;
    if (langBtn) {
      langBtn.textContent = m.toggleText;
      langBtn.setAttribute("lang", m.toggleLang);
      langBtn.setAttribute("aria-label", m.toggleLabel);
    }
    updateThemeLabel();
  }

  /* ---------- Theme ---------- */
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function effectiveTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return mq && mq.matches ? "dark" : "light";
  }

  function updateThemeLabel() {
    if (!themeBtn) return;
    var m = meta[currentLang];
    themeBtn.setAttribute("aria-label", effectiveTheme() === "dark" ? m.toLight : m.toDark);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("theme", next);
      updateThemeLabel();
    });
  }
  if (mq) {
    var onChange = function () { updateThemeLabel(); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = currentLang === "en" ? "el" : "en";
      applyLang(next);
      store("lang", next);
    });
  }

  var saved = load("lang");
  if (saved === "el") applyLang("el");
  else updateThemeLabel();

  /* ---------- Effects ---------- */
  var hasIO = "IntersectionObserver" in window;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on scroll. Only elements that start below the fold get hidden,
  // so nothing already on screen flashes, and without JS everything shows.
  if (hasIO && !reduced) {
    ["section .section-head", ".about-grid", ".more", ".contact-lead", ".email", ".contact-links"]
      .forEach(function (sel) { prepare(document.querySelectorAll(sel), false); });
    [".cards > li", ".skills > div", ".timeline > li"]
      .forEach(function (sel) { prepare(document.querySelectorAll(sel), true); });
  }

  var revealer;
  function prepare(nodes, stagger) {
    nodes.forEach(function (n, i) {
      if (n.getBoundingClientRect().top < window.innerHeight) return;
      if (stagger) n.style.setProperty("--d", Math.min(i, 5) * 70 + "ms");
      n.classList.add("reveal");
      if (!revealer) {
        revealer = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
          });
        }, { rootMargin: "0px 0px -8% 0px" });
      }
      revealer.observe(n);
    });
  }

  // Highlight the nav link of the section currently in view.
  var navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  if (hasIO && navLinks.length) {
    var setCurrent = function (id) {
      navLinks.forEach(function (a) {
        if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setCurrent(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }
})();
