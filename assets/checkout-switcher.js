/* M67 — SitePulse Digital Interactive Self-Serve Checkout Switcher & Vertical ROI Payback Bar
 * Pure-White Concept B Swiss Monochrome · Zero External Dependencies · Zero-404 Verified Links
 * Parity-locked to landing_page/directory/benchmarks.json & ventures/monitoring_mrr/plans.py.
 */
(function (root) {
  "use strict";

  var CONTACT_EMAIL = "vito@sitepulsedigital.com";
  var GUMROAD_KIT_URL = "https://sitepulsedigital.gumroad.com/l/ai-lead-audit-kit";

  // Parity-locked 1:1 to landing_page/directory/benchmarks.json & b2b_client_engine/proof_templates.py
  var VERTICAL_PROFILES = {
    "dental-clinics": {
      label: "Dental & Private Clinics",
      median: 46,
      estMonthlyLeak: 4500,
      singleWin: "1-2 recovered treatment plans",
      playbook: "industries/dental-clinics.html"
    },
    "healthcare-medspa": {
      label: "Medical Spas & Specialty Clinics",
      median: 44,
      estMonthlyLeak: 4100,
      singleWin: "1-2 recovered aesthetic packages",
      playbook: "industries/medspas-aesthetics.html"
    },
    "law-firms": {
      label: "Law Firms & Legal Practices",
      median: 52,
      estMonthlyLeak: 6400,
      singleWin: "1 retained legal matter",
      playbook: "industries/law-firms.html"
    },
    "cpa-firms": {
      label: "CPA, Tax & Accounting Firms",
      median: 49,
      estMonthlyLeak: 3900,
      singleWin: "1 annual tax/advisory engagement",
      playbook: "industries/cpa-firms.html"
    },
    "fintech-advisory": {
      label: "Wealth Advisory & FinTech",
      median: 63,
      estMonthlyLeak: 5800,
      singleWin: "1 qualified advisory enquiry",
      playbook: "industries/fintech-wealth.html"
    },
    "ecommerce-brands": {
      label: "DTC Ecommerce & Shopify",
      median: 57,
      estMonthlyLeak: 4900,
      singleWin: "4-8 recovered checkout orders",
      playbook: "industries/ecommerce-brands.html"
    },
    "saas-b2b": {
      label: "B2B SaaS & AI Platforms",
      median: 68,
      estMonthlyLeak: 4200,
      singleWin: "1 annual SaaS seat",
      playbook: "industries/saas-b2b.html"
    },
    "digital-agencies": {
      label: "Digital & RevOps Agencies",
      median: 61,
      estMonthlyLeak: 3600,
      singleWin: "1 client audit upsold at $750-$1,500",
      playbook: "tools/agency-roi-calculator.html"
    }
  };

  // Parity-locked 1:1 to ventures/monitoring_mrr/plans.py
  var MONITORING_PLANS = [
    { slug: "starter", name: "SitePulse Monitor Starter", priceUsd: 99, maxTargets: 5, cadence: "Weekly" },
    { slug: "growth", name: "SitePulse Monitor Growth", priceUsd: 299, maxTargets: 25, cadence: "Daily" },
    { slug: "agency", name: "SitePulse Monitor Agency", priceUsd: 500, maxTargets: 100, cadence: "Every 6h" }
  ];

  var MODE_ANCHOR_PRICE = {
    sprints: { priceUsd: 299, label: "$299 24h Express Fix" },
    selfserve: { priceUsd: 49, label: "$49 Self-Serve Agency Kit" },
    monitoring: { priceUsd: 99, label: "$99/mo Monitor Starter" },
    apis: { priceUsd: 25, label: "$25 Apify PPE Credit (~2,500 audits)" }
  };

  function cleanDomainInput(raw) {
    var s = String(raw || "").trim().toLowerCase();
    if (s.indexOf("@") !== -1) s = s.split("@").pop();
    s = s.replace(/^https?:\/\//, "").split("/")[0].split("?")[0].replace(/^www\./, "");
    return s.replace(/[^a-z0-9.-]/g, "");
  }

  function computePaybackMetrics(verticalId, modeId, auditedScore) {
    var v = VERTICAL_PROFILES[verticalId] || VERTICAL_PROFILES["dental-clinics"];
    var m = MODE_ANCHOR_PRICE[modeId] || MODE_ANCHOR_PRICE.sprints;
    var score = typeof auditedScore === "number" && !isNaN(auditedScore) ? auditedScore : Math.max(30, v.median - 6);
    var gapRatio = Math.max(0.35, Math.min(1.15, (100 - Math.max(10, Math.min(95, score))) / 55));
    var low = Math.max(900, Math.round((v.estMonthlyLeak * 0.55 * gapRatio) / 100) * 100);
    var high = Math.max(low + 600, Math.round((v.estMonthlyLeak * 1.05 * gapRatio) / 100) * 100);
    var midpoint = (low + high) / 2;
    var paybackDays = Math.max(1, Math.min(45, Math.ceil((m.priceUsd / Math.max(300, midpoint)) * 30)));
    var roiMultiple = Number((midpoint / Math.max(1, m.priceUsd)).toFixed(1));
    return {
      verticalLabel: v.label,
      median: v.median,
      estMonthlyLow: low,
      estMonthlyHigh: high,
      anchorPriceUsd: m.priceUsd,
      anchorLabel: m.label,
      paybackDays: paybackDays,
      roiMultiple: roiMultiple,
      singleWin: v.singleWin,
      playbook: v.playbook
    };
  }

  function buildBookingMailto(baseSubject, domain, verticalLabel) {
    var parts = [baseSubject];
    if (domain) parts.push("for " + domain);
    if (verticalLabel) parts.push("[" + verticalLabel + "]");
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(parts.join(" "));
  }

  function formatUsd(n) {
    return "$" + Number(n || 0).toLocaleString("en-US");
  }

  function initCheckoutSwitcher() {
    if (typeof document === "undefined") return;
    var container = document.getElementById("checkoutSwitcher");
    if (!container) return;

    var tabButtons = container.querySelectorAll("[data-cs-tab]");
    var panels = container.querySelectorAll("[data-cs-panel]");
    var verticalSelect = document.getElementById("csVerticalSelect");
    var domainInput = document.getElementById("csDomainInput");
    var leakRangeEl = document.getElementById("csLeakRange");
    var paybackDaysEl = document.getElementById("csPaybackDays");
    var medianEl = document.getElementById("csPeerMedian");
    var summaryNoteEl = document.getElementById("csSummaryNote");
    var playbookLinkEl = document.getElementById("csPlaybookLink");
    var svgBarFill = document.getElementById("csPaybackBarFill");
    var svgBarLabel = document.getElementById("csPaybackBarLabel");

    var state = {
      mode: "sprints",
      vertical: (verticalSelect && verticalSelect.value) || "dental-clinics",
      domain: "",
      auditedScore: null
    };

    function updateDynamicMailtos() {
      var v = VERTICAL_PROFILES[state.vertical] || VERTICAL_PROFILES["dental-clinics"];
      var links = container.querySelectorAll("a[data-cs-subject]");
      for (var i = 0; i < links.length; i++) {
        var el = links[i];
        var baseSubj = el.getAttribute("data-cs-subject") || "SitePulse Digital Inquiry";
        el.setAttribute("href", buildBookingMailto(baseSubj, state.domain, v.label));
      }
    }

    function renderMetrics() {
      var stats = computePaybackMetrics(state.vertical, state.mode, state.auditedScore);
      if (leakRangeEl) {
        leakRangeEl.textContent = formatUsd(stats.estMonthlyLow) + "–" + formatUsd(stats.estMonthlyHigh) + "/mo";
      }
      if (paybackDaysEl) {
        paybackDaysEl.textContent = "~" + stats.paybackDays + (stats.paybackDays === 1 ? " day" : " days");
      }
      if (medianEl) {
        medianEl.textContent = stats.median + "/100";
      }
      if (summaryNoteEl) {
        var domPrefix = state.domain ? state.domain + " (" + stats.verticalLabel + ")" : stats.verticalLabel;
        summaryNoteEl.textContent =
          domPrefix + " — " + stats.anchorLabel + " covers itself with " + stats.singleWin +
          " (" + stats.roiMultiple + "x est. monthly leak ratio).";
      }
      if (playbookLinkEl) {
        playbookLinkEl.setAttribute("href", stats.playbook);
      }
      if (svgBarFill) {
        // Fill width reflects rapid payback (higher fill = faster payback / stronger ROI leverage)
        var pct = Math.max(18, Math.min(96, Math.round(100 - (stats.paybackDays / 30) * 65)));
        svgBarFill.setAttribute("width", String(Math.round((pct / 100) * 280)));
      }
      if (svgBarLabel) {
        svgBarLabel.textContent = stats.anchorLabel + " • ~" + stats.paybackDays + "d payback";
      }
      updateDynamicMailtos();
    }

    function activateTab(mode) {
      state.mode = mode;
      for (var i = 0; i < tabButtons.length; i++) {
        var btn = tabButtons[i];
        var active = btn.getAttribute("data-cs-tab") === mode;
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.classList.toggle("active", active);
      }
      for (var j = 0; j < panels.length; j++) {
        var panel = panels[j];
        var show = panel.getAttribute("data-cs-panel") === mode;
        panel.hidden = !show;
      }
      renderMetrics();
    }

    for (var i = 0; i < tabButtons.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activateTab(btn.getAttribute("data-cs-tab") || "sprints");
        });
      })(tabButtons[i]);
    }

    if (verticalSelect) {
      verticalSelect.addEventListener("change", function () {
        state.vertical = verticalSelect.value || "dental-clinics";
        renderMetrics();
      });
    }

    if (domainInput) {
      domainInput.addEventListener("input", function () {
        state.domain = cleanDomainInput(domainInput.value);
        updateDynamicMailtos();
        renderMetrics();
      });
    }

    // Auto-sync whenever the visitor runs the Hero Live Domain Auditor
    document.addEventListener("sitepulse:domain-audited", function (ev) {
      var detail = (ev && ev.detail) || {};
      if (detail.domain) {
        state.domain = cleanDomainInput(detail.domain);
        if (domainInput) domainInput.value = state.domain;
      }
      if (typeof detail.score === "number" && !isNaN(detail.score)) {
        state.auditedScore = detail.score;
      }
      renderMetrics();
    });

    activateTab("sprints");
  }

  var api = {
    CONTACT_EMAIL: CONTACT_EMAIL,
    GUMROAD_KIT_URL: GUMROAD_KIT_URL,
    VERTICAL_PROFILES: VERTICAL_PROFILES,
    MONITORING_PLANS: MONITORING_PLANS,
    MODE_ANCHOR_PRICE: MODE_ANCHOR_PRICE,
    cleanDomainInput: cleanDomainInput,
    computePaybackMetrics: computePaybackMetrics,
    buildBookingMailto: buildBookingMailto
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.SitePulseCheckoutSwitcher = api;
    if (typeof document !== "undefined") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCheckoutSwitcher);
      } else {
        initCheckoutSwitcher();
      }
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
