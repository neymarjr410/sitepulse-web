/* M71 — SitePulse Digital Zero-Cookie Conversion Lift, Live Proof Counters & UTM Attribution Pack
 * Pure-White Concept B Swiss Monochrome (#FFFFFF / #FAFAFA / #0A0A0A / #E5E7EB / #059669)
 * Zero Cookies · Pure Native DOM & SVG · Zero Untrusted HTML Injection · Zero External Dependencies · sessionStorage Only
 * Parity-locked 1:1 to b2b_client_engine/conversion_lift_pack.py & landing_page/directory/benchmarks.json.
 */
(function (root) {
  "use strict";

  var CONTACT_EMAIL = "vito@sitepulsedigital.com";
  var GUMROAD_KIT_URL = "https://sitepulsedigital.gumroad.com/l/ai-lead-audit-kit";
  var APIFY_STORE_URL = "https://apify.com/sitepulsedigital";
  var STORAGE_KEY_UTM = "sp_utm_v1";
  var STORAGE_KEY_CHECKS = "sp_checklist_v1";
  var ALLOWED_UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"];
  var ATTRIBUTION_HOSTS = ["sitepulsedigital.gumroad.com", "apify.com"];

  // Parity-locked 1:1 to landing_page/directory/benchmarks.json (1,134 anonymized domains across 8 verticals)
  var TOTAL_DOMAINS_ANALYZED = 1134;
  var VERTICAL_PROFILES = {
    "default": {
      id: "default",
      name: "All 8 B2B & Local Verticals",
      sampleSize: 1134,
      compositeScore: 54.5,
      dmarcEnforcedPct: 41.2,
      dmarcGapPct: 58.8,
      aiGeoReadyPct: 11.3,
      aiGeoGapPct: 88.7,
      wcagLowRiskPct: 39.5,
      estMonthlyLeakUsd: 4500,
      paybackDays299: 2,
      topLeak: "Unenforced DMARC, missing /llms.txt AI-search guide & WCAG 2.2 form gaps"
    },
    "saas-b2b": {
      id: "saas-b2b",
      name: "B2B SaaS & AI Platforms",
      sampleSize: 146,
      compositeScore: 68,
      dmarcEnforcedPct: 54.1,
      dmarcGapPct: 45.9,
      aiGeoReadyPct: 21.9,
      aiGeoGapPct: 78.1,
      wcagLowRiskPct: 52.7,
      estMonthlyLeakUsd: 4200,
      paybackDays299: 3,
      topLeak: "Missing /llms.txt & incomplete Organization/SoftwareApplication JSON-LD"
    },
    "fintech-advisory": {
      id: "fintech-advisory",
      name: "Wealth Advisory & FinTech",
      sampleSize: 94,
      compositeScore: 63,
      dmarcEnforcedPct: 61.7,
      dmarcGapPct: 38.3,
      aiGeoReadyPct: 12.8,
      aiGeoGapPct: 87.2,
      wcagLowRiskPct: 46.8,
      estMonthlyLeakUsd: 5800,
      paybackDays299: 3,
      topLeak: "Strict SPF 10-lookup overflow & missing AI-bot citation structure"
    },
    "digital-agencies": {
      id: "digital-agencies",
      name: "Digital & RevOps Agencies",
      sampleSize: 112,
      compositeScore: 61,
      dmarcEnforcedPct: 47.3,
      dmarcGapPct: 52.7,
      aiGeoReadyPct: 18.8,
      aiGeoGapPct: 81.2,
      wcagLowRiskPct: 49.1,
      estMonthlyLeakUsd: 3600,
      paybackDays299: 4,
      topLeak: "DMARC stuck at p=none across client outbound & agency domains"
    },
    "ecommerce-brands": {
      id: "ecommerce-brands",
      name: "DTC Ecommerce & Shopify",
      sampleSize: 178,
      compositeScore: 57,
      dmarcEnforcedPct: 43.8,
      dmarcGapPct: 56.2,
      aiGeoReadyPct: 14.6,
      aiGeoGapPct: 85.4,
      wcagLowRiskPct: 39.3,
      estMonthlyLeakUsd: 4900,
      paybackDays299: 3,
      topLeak: "Klaviyo/Shopify DMARC misalignment, missing Product Offer JSON-LD & alt gaps"
    },
    "law-firms": {
      id: "law-firms",
      name: "Law Firms & Legal Practices",
      sampleSize: 168,
      compositeScore: 52,
      dmarcEnforcedPct: 38.7,
      dmarcGapPct: 61.3,
      aiGeoReadyPct: 7.7,
      aiGeoGapPct: 92.3,
      wcagLowRiskPct: 35.1,
      estMonthlyLeakUsd: 6400,
      paybackDays299: 2,
      topLeak: "Unenforced DMARC exposing partner BEC spoofing & missing LegalService schema"
    },
    "cpa-firms": {
      id: "cpa-firms",
      name: "CPA, Tax & Accounting Firms",
      sampleSize: 134,
      compositeScore: 49,
      dmarcEnforcedPct: 35.8,
      dmarcGapPct: 64.2,
      aiGeoReadyPct: 6.7,
      aiGeoGapPct: 93.3,
      wcagLowRiskPct: 38.1,
      estMonthlyLeakUsd: 3900,
      paybackDays299: 4,
      topLeak: "RFC 7208 SPF >10 lookups across tax portals & missing DMARC reject policy"
    },
    "dental-clinics": {
      id: "dental-clinics",
      name: "Dental & Private Clinics",
      sampleSize: 194,
      compositeScore: 46,
      dmarcEnforcedPct: 29.4,
      dmarcGapPct: 70.6,
      aiGeoReadyPct: 5.2,
      aiGeoGapPct: 94.8,
      wcagLowRiskPct: 31.4,
      estMonthlyLeakUsd: 4500,
      paybackDays299: 3,
      topLeak: "Treatment-plan quotes routing to spam, no Dentist schema & unlabeled booking forms"
    },
    "healthcare-medspa": {
      id: "healthcare-medspa",
      name: "Medical Spas & Specialty Clinics",
      sampleSize: 108,
      compositeScore: 44,
      dmarcEnforcedPct: 26.9,
      dmarcGapPct: 73.1,
      aiGeoReadyPct: 4.6,
      aiGeoGapPct: 95.4,
      wcagLowRiskPct: 28.7,
      estMonthlyLeakUsd: 4100,
      paybackDays299: 3,
      topLeak: "High ADA Title III contrast/form exposure & zero /llms.txt AI-search visibility"
    }
  };

  // Parity-locked 1:1 to b2b_client_engine/conversion_lift_pack.py CHECKLIST_ITEMS
  var CHECKLIST_ITEMS = [
    {
      id: "dmarc_enforced",
      pillar: "Email Deliverability & DNS Auth",
      title: "DMARC enforced at p=quarantine or p=reject (pct=100)",
      impact: "Stops quote/invoice spoofing and meets Gmail/Yahoo/M365 bulk sender rules."
    },
    {
      id: "spf_10_lookup",
      pillar: "Email Deliverability & DNS Auth",
      title: "SPF record resolves cleanly within RFC 7208 <=10 DNS lookup cap",
      impact: "Eliminates silent SPF PermError drops on CRM, billing & booking emails."
    },
    {
      id: "dkim_2048",
      pillar: "Email Deliverability & DNS Auth",
      title: "2048-bit DKIM signing active on primary & transactional mailers",
      impact: "Preserves cryptographic domain alignment across Google Workspace, M365 & Klaviyo."
    },
    {
      id: "mta_sts_tls",
      pillar: "Email Deliverability & DNS Auth",
      title: "MTA-STS policy & TLS-RPT reporting configured with valid HTTPS certs",
      impact: "Prevents SMTP downgrade attacks and alerts on TLS delivery failures."
    },
    {
      id: "llms_txt_live",
      pillar: "AI-Search & /llms.txt Readiness",
      title: "Canonical /llms.txt published with clean pricing, offers & contact links",
      impact: "Lets ChatGPT, Claude & Perplexity cite exact services instead of competitors."
    },
    {
      id: "ai_robots_policy",
      pillar: "AI-Search & /llms.txt Readiness",
      title: "RFC 9309 robots.txt allows OAI-SearchBot, PerplexityBot & ClaudeBot",
      impact: "Separates AI search indexing from unwanted training scrapes without blocking buyers."
    },
    {
      id: "jsonld_graph",
      pillar: "AI-Search & /llms.txt Readiness",
      title: "Valid Organization / LocalBusiness / Service + FAQPage JSON-LD @graph",
      impact: "Feeds structured entity facts into Google rich results and LLM answer engines."
    },
    {
      id: "owasp_headers",
      pillar: "Security, Privacy & WCAG 2.2",
      title: "HSTS, CSP, X-Content-Type-Options, Referrer-Policy & RFC 9116 security.txt",
      impact: "Passes enterprise vendor security reviews and prevents clickjacking/MIME bugs."
    },
    {
      id: "wcag_alt_forms",
      pillar: "Security, Privacy & WCAG 2.2",
      title: "WCAG 2.2 AA source-code fixes (image alt text, labeled forms, >=4.5:1 contrast)",
      impact: "Reduces ADA Title III exposure without brittle third-party JS overlays."
    },
    {
      id: "privacy_eu_ai_act",
      pillar: "Security, Privacy & WCAG 2.2",
      title: "Zero-cookie default analytics & EU AI Act Art. 50 transparency disclosure",
      impact: "Satisfies GDPR/PDPO/Consent Mode v2 rules while keeping page loads sub-second."
    },
    {
      id: "checkout_zero_404",
      pillar: "Conversion & Monitoring Guardrails",
      title: "All primary booking, checkout & self-audit links verified HTTP 200 (zero 404s)",
      impact: "Prevents paid and organic buyer clicks from landing on dead or stale pages."
    },
    {
      id: "weekly_diff_monitor",
      pillar: "Conversion & Monitoring Guardrails",
      title: "Automated weekly DNS, SSL, pricing & /llms.txt SHA-256 diff alerts active",
      impact: "Catches silent DNS/cert/theme regressions before inbound leads disappear."
    }
  ];

  function sanitizeUtmToken(value, maxLen) {
    var limit = typeof maxLen === "number" && maxLen > 0 ? maxLen : 64;
    var raw = String(value == null ? "" : value).trim().toLowerCase();
    if (!raw) return "";
    var cleaned = raw
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^[._-]+|[._-]+$/g, "")
      .replace(/-{2,}/g, "-");
    return cleaned.slice(0, limit);
  }

  function sanitizeDomain(value) {
    var s = String(value == null ? "" : value).trim().toLowerCase();
    if (s.indexOf("@") !== -1) s = s.split("@").pop();
    s = s.replace(/^https?:\/\//, "").split("/")[0].split("?")[0].split("#")[0];
    if (s.indexOf("www.") === 0) s = s.slice(4);
    return s.replace(/[^a-z0-9.-]+/g, "").slice(0, 120);
  }

  function parseQueryPairs(qs) {
    var out = [];
    var clean = String(qs || "").replace(/^\?/, "");
    if (!clean) return out;
    var parts = clean.split("&");
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var eq = parts[i].indexOf("=");
      var rawK = eq === -1 ? parts[i] : parts[i].slice(0, eq);
      var rawV = eq === -1 ? "" : parts[i].slice(eq + 1);
      try {
        out.push([
          decodeURIComponent(rawK.replace(/\+/g, " ")),
          decodeURIComponent(rawV.replace(/\+/g, " "))
        ]);
      } catch (_e) {
        out.push([rawK, rawV]);
      }
    }
    return out;
  }

  function parseUtmParams(queryString) {
    var pairs = parseQueryPairs(queryString);
    var res = {};
    for (var i = 0; i < pairs.length; i++) {
      var k = String(pairs[i][0] || "").trim().toLowerCase();
      if (ALLOWED_UTM_KEYS.indexOf(k) === -1) continue;
      var tok = sanitizeUtmToken(pairs[i][1]);
      if (tok) res[k] = tok;
    }
    return res;
  }

  function isAttributionHost(host) {
    var h = String(host || "").toLowerCase();
    for (var i = 0; i < ATTRIBUTION_HOSTS.length; i++) {
      var allow = ATTRIBUTION_HOSTS[i];
      if (h === allow || h.slice(-(allow.length + 1)) === "." + allow) {
        return true;
      }
    }
    return false;
  }

  function appendUtmToOutboundUrl(url, attribution, pageSlug) {
    var raw = String(url || "").trim();
    if (raw.indexOf("https://") !== 0) return raw;
    var hashIdx = raw.indexOf("#");
    var hash = hashIdx === -1 ? "" : raw.slice(hashIdx);
    var noHash = hashIdx === -1 ? raw : raw.slice(0, hashIdx);
    var qIdx = noHash.indexOf("?");
    var base = qIdx === -1 ? noHash : noHash.slice(0, qIdx);
    var qs = qIdx === -1 ? "" : noHash.slice(qIdx + 1);

    var hostMatch = base.match(/^https:\/\/([^/:]+)/i);
    if (!hostMatch || !isAttributionHost(hostMatch[1])) {
      return raw;
    }

    var attr = attribution || {};
    var existing = {};
    var pairs = parseQueryPairs(qs);
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i][0]) existing[pairs[i][0]] = pairs[i][1];
    }

    var defaults = {
      utm_source: sanitizeUtmToken(attr.utm_source || attr.ref || "sitepulsedigital"),
      utm_medium: sanitizeUtmToken(attr.utm_medium || "organic-tool"),
      utm_campaign: sanitizeUtmToken(attr.utm_campaign || "m71-conversion-lift"),
      utm_content: sanitizeUtmToken(attr.utm_content || pageSlug || "landing")
    };
    if (attr.utm_term) {
      defaults.utm_term = sanitizeUtmToken(attr.utm_term);
    }

    var defKeys = Object.keys(defaults);
    for (var j = 0; j < defKeys.length; j++) {
      var dk = defKeys[j];
      if (defaults[dk] && !(dk in existing)) {
        existing[dk] = defaults[dk];
      }
    }

    var sortedKeys = Object.keys(existing).sort();
    var encoded = [];
    for (var k = 0; k < sortedKeys.length; k++) {
      var key = sortedKeys[k];
      encoded.push(encodeURIComponent(key) + "=" + encodeURIComponent(existing[key]));
    }
    return base + (encoded.length ? "?" + encoded.join("&") : "") + hash;
  }

  function buildAttributionTag(attribution, pageSlug, domain) {
    var attr = attribution || {};
    var parts = [];
    var src = sanitizeUtmToken(attr.utm_source || attr.ref || "direct");
    var med = sanitizeUtmToken(attr.utm_medium || "web");
    var camp = sanitizeUtmToken(attr.utm_campaign || "");
    var slug = sanitizeUtmToken(pageSlug || attr.landing_page || "home");
    var dom = sanitizeDomain(domain || "");

    parts.push("src=" + src);
    parts.push("med=" + med);
    if (camp) parts.push("cmp=" + camp);
    parts.push("page=" + slug);
    if (dom) parts.push("domain=" + dom);
    return "[Ref: " + parts.join(" | ") + "]";
  }

  function appendAttributionToMailto(mailtoUrl, attribution, pageSlug, domain) {
    var raw = String(mailtoUrl || "").trim();
    if (raw.toLowerCase().indexOf("mailto:") !== 0) return raw;
    if (raw.toLowerCase().indexOf(CONTACT_EMAIL) === -1) return raw;

    var qIdx = raw.indexOf("?");
    var base = qIdx === -1 ? raw : raw.slice(0, qIdx);
    var qs = qIdx === -1 ? "" : raw.slice(qIdx + 1);
    var pairs = parseQueryPairs(qs);
    var params = {};
    var order = [];
    for (var i = 0; i < pairs.length; i++) {
      var key = pairs[i][0];
      if (!(key in params)) order.push(key);
      params[key] = pairs[i][1];
    }

    var tag = buildAttributionTag(attribution, pageSlug, domain);
    var body = params.body || "";
    if (body.indexOf("[Ref:") !== -1) {
      body = body.replace(/\[Ref:[^\]]*\]/, tag);
    } else if (body.trim()) {
      body = body.replace(/\s+$/, "") + "\n\n" + tag;
    } else {
      body = "Hi SitePulse Digital,\n\nSharing my inquiry from sitepulsedigital.com.\n\n" + tag;
    }
    if (!("body" in params)) order.push("body");
    params.body = body;

    var enc = [];
    for (var j = 0; j < order.length; j++) {
      var ok = order[j];
      enc.push(encodeURIComponent(ok) + "=" + encodeURIComponent(params[ok]));
    }
    return base + "?" + enc.join("&");
  }

  function scoreChecklist(checkedIds) {
    var valid = {};
    for (var i = 0; i < CHECKLIST_ITEMS.length; i++) {
      valid[CHECKLIST_ITEMS[i].id] = true;
    }
    var seen = {};
    var list = Array.isArray(checkedIds) ? checkedIds : [];
    for (var j = 0; j < list.length; j++) {
      var cid = String(list[j] || "").trim();
      if (valid[cid]) seen[cid] = true;
    }
    var total = CHECKLIST_ITEMS.length;
    var done = Object.keys(seen).length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    var grade = "D";
    var status = "Immediate Fix Recommended";
    if (pct >= 90) {
      grade = "A+";
      status = "Enterprise Ready";
    } else if (pct >= 75) {
      grade = "B";
      status = "Strong Baseline";
    } else if (pct >= 50) {
      grade = "C";
      status = "Revenue Leaks Likely";
    }
    var missingIds = [];
    var missingTitles = [];
    for (var k = 0; k < CHECKLIST_ITEMS.length; k++) {
      if (!seen[CHECKLIST_ITEMS[k].id]) {
        missingIds.push(CHECKLIST_ITEMS[k].id);
        missingTitles.push(CHECKLIST_ITEMS[k].title);
      }
    }
    return {
      checkedCount: done,
      totalCount: total,
      scorePct: pct,
      grade: grade,
      status: status,
      missingIds: missingIds,
      missingTitles: missingTitles
    };
  }

  function pad2(n) {
    return n < 10 ? "0" + String(n) : String(n);
  }

  function formatComma(n) {
    return String(Math.round(Number(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function buildChecklistMarkdown(opts) {
    var o = opts || {};
    var cleanDom = sanitizeDomain(o.domain || "") || "your-domain.com";
    var vprof = VERTICAL_PROFILES[o.verticalId] || VERTICAL_PROFILES["default"];
    var checkedList = Array.isArray(o.checkedIds) ? o.checkedIds : [];
    var checkedMap = {};
    for (var i = 0; i < checkedList.length; i++) {
      checkedMap[String(checkedList[i]).trim()] = true;
    }
    var scored = scoreChecklist(checkedList);
    var pageSlug = o.pageSlug || "checklist-drawer";

    var lines = [
      "# SitePulse Digital — 1-Page Executive Deliverability & AI-GEO Audit Checklist",
      "",
      "- **Target Domain:** `" + cleanDom + "`",
      "- **Benchmark Cohort:** `" + vprof.name + "` (`" + vprof.sampleSize + "` audited domains · Median `" + vprof.compositeScore + "/100`)",
      "- **Self-Audit Readiness:** `" + scored.checkedCount + "/" + scored.totalCount + "` (`" + scored.scorePct + "%` · Grade `" + scored.grade + "` — " + scored.status + ")",
      "- **Industry Gap Signal:** `" + vprof.dmarcGapPct + "%` lack enforced DMARC · `" + vprof.aiGeoGapPct + "%` lack `/llms.txt` AI-Search readiness · Est. `$" + formatComma(vprof.estMonthlyLeakUsd) + "/mo` lead leak risk",
      ""
    ];

    var currentPillar = "";
    for (var j = 0; j < CHECKLIST_ITEMS.length; j++) {
      var item = CHECKLIST_ITEMS[j];
      if (item.pillar !== currentPillar) {
        currentPillar = item.pillar;
        lines.push("## " + currentPillar);
        lines.push("");
      }
      var mark = checkedMap[item.id] ? "x" : " ";
      lines.push("- [" + mark + "] **" + pad2(j + 1) + ". " + item.title + "** — " + item.impact);
    }

    var kitUrl = appendUtmToOutboundUrl(GUMROAD_KIT_URL, o.attribution || {}, pageSlug);
    var refTag = buildAttributionTag(o.attribution || {}, pageSlug, cleanDom);

    lines.push("");
    lines.push("---");
    lines.push("## Next Step — Close Every Gap in 24–48 Hours (Zero Sales Calls)");
    lines.push("- **24h Express Deliverability & AI-GEO Fix ($299 flat):** email `" + CONTACT_EMAIL + "` with `" + cleanDom + "`");
    lines.push("- **Self-Serve Agency Lead-Audit & Automation Kit ($49 one-time):** " + kitUrl);
    lines.push("- **Weekly 8-Monitor Diff Guardrails ($99 / $299 / $500/mo):** https://sitepulsedigital.com/tools/monitoring-mrr-roi-estimator.html");
    lines.push("- **Attribution Reference (Zero-Cookie):** `" + refTag + "`");
    lines.push("");
    return lines.join("\n");
  }

  /* ---- Zero-Cookie Browser Session Storage & DOM Helpers ---- */

  function safeSessionGet(key) {
    try {
      if (typeof sessionStorage === "undefined") return null;
      var raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function safeSessionSet(key, val) {
    try {
      if (typeof sessionStorage === "undefined") return;
      sessionStorage.setItem(key, JSON.stringify(val));
    } catch (_e) {
      /* ignore private mode quota errors */
    }
  }

  function getPageSlug() {
    if (typeof window === "undefined" || !window.location) return "landing";
    var path = String(window.location.pathname || "/").replace(/^\/+|\/+$/g, "");
    if (!path || path === "index.html") return "home";
    return sanitizeUtmToken(path.replace(/\.html$/i, "").replace(/\//g, "-"), 48) || "home";
  }

  function captureSessionAttribution() {
    var stored = safeSessionGet(STORAGE_KEY_UTM) || {};
    var fresh = {};
    if (typeof window !== "undefined" && window.location) {
      fresh = parseUtmParams(window.location.search || "");
    }
    var merged = {};
    var keys = Object.keys(stored);
    for (var i = 0; i < keys.length; i++) {
      merged[keys[i]] = stored[keys[i]];
    }
    var freshKeys = Object.keys(fresh);
    for (var j = 0; j < freshKeys.length; j++) {
      merged[freshKeys[j]] = fresh[freshKeys[j]];
    }
    if (!merged.landing_page) {
      merged.landing_page = getPageSlug();
    }
    if (!merged.utm_source && typeof document !== "undefined" && document.referrer) {
      var refMatch = String(document.referrer).match(/^https?:\/\/([^/:]+)/i);
      if (refMatch && refMatch[1].toLowerCase().indexOf("sitepulsedigital.com") === -1) {
        merged.utm_source = sanitizeUtmToken(refMatch[1].replace(/^www\./i, ""), 40);
        if (!merged.utm_medium) merged.utm_medium = "referral";
      }
    }
    safeSessionSet(STORAGE_KEY_UTM, merged);
    return merged;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function createSvgCheckIcon(size) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", String(size || 16));
    svg.setAttribute("height", String(size || 16));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M5 13l4 4L19 7");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2.4");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function injectStyles() {
    if (document.getElementById("sp-lift-style")) return;
    var css = [
      ".sp-proof-wrap{max-width:1120px;margin:28px auto 12px;padding:0 20px;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}",
      ".sp-proof-card{background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;padding:18px 20px;color:#0a0a0a;box-shadow:0 2px 10px rgba(10,10,10,0.03);}",
      ".sp-proof-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid #f3f4f6;}",
      ".sp-proof-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#059669;background:#ecfdf5;border:1px solid #a7f3d0;padding:3px 10px;border-radius:999px;}",
      ".sp-proof-sub{font-size:12.5px;color:#52525b;margin-top:4px;}",
      ".sp-proof-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;}",
      ".sp-proof-kpi{background:#fafafa;border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;}",
      ".sp-proof-kpi small{display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;color:#6b7280;margin-bottom:4px;}",
      ".sp-proof-kpi strong{display:block;font-size:20px;font-weight:800;letter-spacing:-0.025em;color:#0a0a0a;line-height:1.15;}",
      ".sp-proof-kpi span{display:block;font-size:11.5px;color:#52525b;margin-top:3px;}",
      ".sp-proof-kpi strong.sp-em{color:#059669;}",
      ".sp-proof-btn{display:inline-flex;align-items:center;gap:7px;background:#0a0a0a;color:#ffffff;border:1px solid #0a0a0a;border-radius:9px;padding:9px 14px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit;text-decoration:none;}",
      ".sp-proof-btn:hover{background:#1f2937;}",
      ".sp-proof-btn.secondary{background:#ffffff;color:#0a0a0a;border:1px solid #d1d5db;}",
      ".sp-proof-btn.secondary:hover{background:#fafafa;border-color:#0a0a0a;}",
      ".sp-fab{position:fixed;right:20px;bottom:20px;z-index:9940;display:inline-flex;align-items:center;gap:8px;background:#0a0a0a;color:#ffffff;border:1px solid #0a0a0a;border-radius:999px;padding:10px 16px;font-size:12.5px;font-weight:700;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(10,10,10,0.16);}",
      ".sp-fab:hover{background:#1f2937;}",
      ".sp-fab-dot{width:8px;height:8px;border-radius:50%;background:#059669;display:inline-block;}",
      ".sp-backdrop{position:fixed;inset:0;background:rgba(10,10,10,0.42);z-index:9950;display:none;}",
      ".sp-backdrop.open{display:block;}",
      ".sp-drawer{position:fixed;top:0;right:0;bottom:0;width:min(490px,100vw);background:#ffffff;color:#0a0a0a;border-left:1px solid #e5e7eb;z-index:9960;display:none;flex-direction:column;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:-12px 0 36px rgba(10,10,10,0.12);}",
      ".sp-drawer.open{display:flex;}",
      ".sp-drawer-head{padding:18px 20px;border-bottom:1px solid #e5e7eb;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;background:#ffffff;}",
      ".sp-drawer-title{font-size:17px;font-weight:800;letter-spacing:-0.02em;color:#0a0a0a;margin:4px 0 2px;}",
      ".sp-drawer-close{background:#ffffff;color:#0a0a0a;border:1px solid #d1d5db;border-radius:8px;width:32px;height:32px;font-size:18px;line-height:1;cursor:pointer;flex-shrink:0;}",
      ".sp-drawer-close:hover{border-color:#0a0a0a;background:#fafafa;}",
      ".sp-drawer-body{padding:16px 20px;overflow-y:auto;flex:1;background:#ffffff;}",
      ".sp-ctrl-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}",
      ".sp-field label{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#52525b;margin-bottom:4px;}",
      ".sp-field input,.sp-field select{width:100%;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:13px;background:#ffffff;color:#0a0a0a;font-family:inherit;}",
      ".sp-score-bar{background:#fafafa;border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;margin-bottom:14px;}",
      ".sp-score-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:13px;}",
      ".sp-pillar-h{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;margin:14px 0 6px;}",
      ".sp-chk-row{display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border:1px solid #e5e7eb;border-radius:9px;margin-bottom:6px;background:#ffffff;cursor:pointer;}",
      ".sp-chk-row:hover{background:#fafafa;}",
      ".sp-chk-row input{margin-top:3px;width:15px;height:15px;accent-color:#0a0a0a;flex-shrink:0;}",
      ".sp-chk-title{font-size:12.5px;font-weight:700;color:#0a0a0a;display:block;line-height:1.35;}",
      ".sp-chk-impact{font-size:11.5px;color:#52525b;display:block;margin-top:2px;line-height:1.35;}",
      ".sp-drawer-foot{padding:14px 20px;border-top:1px solid #e5e7eb;background:#fafafa;}",
      ".sp-act-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;}",
      ".sp-cta-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;}",
      ".sp-cta-row a{justify-content:center;text-align:center;}",
      ".sp-privacy-note{font-size:11px;color:#6b7280;margin-top:8px;line-height:1.4;}",
      "#sp-print-sheet{display:none;}",
      "@media (max-width:780px){.sp-proof-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.sp-ctrl-grid,.sp-cta-row{grid-template-columns:1fr;}}",
      "@media print{body.sp-printing-checklist > *:not(#sp-print-sheet){display:none !important;}body.sp-printing-checklist #sp-print-sheet{display:block !important;padding:18px 24px;color:#0a0a0a;background:#ffffff;font-family:Inter,-apple-system,sans-serif;font-size:11.5px;line-height:1.45;}#sp-print-sheet h1{font-size:18px;margin-bottom:6px;}#sp-print-sheet h2{font-size:12px;text-transform:uppercase;letter-spacing:0.05em;margin:10px 0 4px;border-bottom:1px solid #e5e7eb;padding-bottom:2px;}#sp-print-sheet p{margin:3px 0;}#sp-print-sheet ul{padding-left:16px;margin:4px 0;}#sp-print-sheet li{margin:2px 0;}}"
    ].join("");
    var styleEl = document.createElement("style");
    styleEl.id = "sp-lift-style";
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  function applyZeroCookieAttributionToLinks(attribution, pageSlug, domain) {
    var anchors = document.querySelectorAll("a[href]");
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var href = a.getAttribute("href") || "";
      if (!href) continue;
      if (href.indexOf("https://") === 0) {
        var tagged = appendUtmToOutboundUrl(href, attribution, pageSlug);
        if (tagged !== href) a.setAttribute("href", tagged);
      } else if (href.toLowerCase().indexOf("mailto:") === 0 && href.toLowerCase().indexOf(CONTACT_EMAIL) !== -1) {
        var taggedMail = appendAttributionToMailto(href, attribution, pageSlug, domain);
        if (taggedMail !== href) a.setAttribute("href", taggedMail);
      }
    }
  }

  function resolveInitialVertical() {
    var scripts = document.querySelectorAll("script[data-sp-context]");
    for (var i = 0; i < scripts.length; i++) {
      var ctx = scripts[i].getAttribute("data-sp-context");
      if (ctx && VERTICAL_PROFILES[ctx]) return ctx;
    }
    var slot = document.getElementById("spProofCounters");
    if (slot) {
      var v = slot.getAttribute("data-sp-vertical");
      if (v && VERTICAL_PROFILES[v]) return v;
    }
    return "default";
  }

  function initConversionLift() {
    if (typeof document === "undefined" || !document.body) return;
    if (document.getElementById("sp-checklist-drawer")) return;

    injectStyles();
    var pageSlug = getPageSlug();
    var attribution = captureSessionAttribution();
    var initialVertical = resolveInitialVertical();
    var savedChecks = safeSessionGet(STORAGE_KEY_CHECKS);
    var state = {
      verticalId: initialVertical,
      domain: "",
      checked: Array.isArray(savedChecks) ? savedChecks.slice() : ["checkout_zero_404"]
    };

    applyZeroCookieAttributionToLinks(attribution, pageSlug, state.domain);

    /* ---- 1. Inline Live Vertical Conversion Proof Counter Strip ---- */
    var vprof = VERTICAL_PROFILES[state.verticalId] || VERTICAL_PROFILES["default"];
    var proofWrap = el("section", "sp-proof-wrap");
    proofWrap.setAttribute("aria-label", "Verified conversion and deliverability benchmark proof");
    proofWrap.id = "spProofStrip";

    var proofCard = el("div", "sp-proof-card");
    var proofTop = el("div", "sp-proof-top");
    var topLeft = el("div");
    var eyebrow = el("span", "sp-proof-eyebrow", "Verified Zero-PII Corpus · " + formatComma(TOTAL_DOMAINS_ANALYZED) + " Audited Domains");
    var sub = el("div", "sp-proof-sub", vprof.name + " (" + vprof.sampleSize + " sites) — " + vprof.topLeak);
    topLeft.appendChild(eyebrow);
    topLeft.appendChild(sub);

    var openBtnInline = el("button", "sp-proof-btn", "Open 1-Page Executive Checklist (Free)");
    openBtnInline.type = "button";
    openBtnInline.setAttribute("data-sp-open-checklist", "1");

    proofTop.appendChild(topLeft);
    proofTop.appendChild(openBtnInline);

    var grid = el("div", "sp-proof-grid");
    var kpis = [
      {
        label: "Audited Benchmark Corpus",
        val: formatComma(TOTAL_DOMAINS_ANALYZED),
        note: vprof.sampleSize + " sites in " + vprof.name,
        em: false
      },
      {
        label: "Lack Enforced DMARC",
        val: vprof.dmarcGapPct + "%",
        note: "Only " + vprof.dmarcEnforcedPct + "% enforce p=quarantine/reject",
        em: false
      },
      {
        label: "Invisible to AI Search",
        val: vprof.aiGeoGapPct + "%",
        note: "Only " + vprof.aiGeoReadyPct + "% publish /llms.txt",
        em: false
      },
      {
        label: "Est. $299 Fix Payback",
        val: "~" + vprof.paybackDays299 + " days",
        note: "vs $" + formatComma(vprof.estMonthlyLeakUsd) + "/mo cohort lead leak",
        em: true
      }
    ];
    for (var i = 0; i < kpis.length; i++) {
      var box = el("div", "sp-proof-kpi");
      box.appendChild(el("small", "", kpis[i].label));
      box.appendChild(el("strong", kpis[i].em ? "sp-em" : "", kpis[i].val));
      box.appendChild(el("span", "", kpis[i].note));
      grid.appendChild(box);
    }

    proofCard.appendChild(proofTop);
    proofCard.appendChild(grid);
    proofWrap.appendChild(proofCard);

    var explicitSlot = document.getElementById("spProofCounters");
    if (explicitSlot) {
      explicitSlot.appendChild(proofWrap);
    } else {
      var footerEl = document.querySelector("footer");
      if (footerEl && footerEl.parentNode) {
        footerEl.parentNode.insertBefore(proofWrap, footerEl);
      } else {
        document.body.appendChild(proofWrap);
      }
    }

    /* ---- 2. Non-Intrusive Floating Trigger Pill ---- */
    var fab = el("button", "sp-fab");
    fab.type = "button";
    fab.id = "spChecklistFab";
    fab.setAttribute("aria-controls", "sp-checklist-drawer");
    fab.setAttribute("aria-expanded", "false");
    fab.appendChild(el("span", "sp-fab-dot"));
    fab.appendChild(el("span", "", "Free 1-Page Audit Checklist"));
    document.body.appendChild(fab);

    /* ---- 3. Slide-Over Concept B Executive Checklist Drawer ---- */
    var backdrop = el("div", "sp-backdrop");
    backdrop.id = "sp-checklist-backdrop";
    document.body.appendChild(backdrop);

    var drawer = el("aside", "sp-drawer");
    drawer.id = "sp-checklist-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "1-Page Executive Deliverability and AI-GEO Audit Checklist");

    var head = el("div", "sp-drawer-head");
    var headLeft = el("div");
    headLeft.appendChild(el("span", "sp-proof-eyebrow", "Zero-Cookie · 1-Page PDF / MD"));
    headLeft.appendChild(el("h2", "sp-drawer-title", "Executive Deliverability & AI-GEO Checklist"));
    headLeft.appendChild(el("div", "sp-proof-sub", "Score your domain across 12 verified controls, then print 1-page PDF or download Markdown."));
    var closeBtn = el("button", "sp-drawer-close", "\u00d7");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close checklist drawer");
    head.appendChild(headLeft);
    head.appendChild(closeBtn);
    drawer.appendChild(head);

    var body = el("div", "sp-drawer-body");

    var ctrlGrid = el("div", "sp-ctrl-grid");
    var domField = el("div", "sp-field");
    var domLbl = el("label", "", "Your Domain (Optional)");
    domLbl.setAttribute("for", "spChecklistDomain");
    var domInput = document.createElement("input");
    domInput.id = "spChecklistDomain";
    domInput.type = "text";
    domInput.placeholder = "e.g. acmeclinic.com";
    domField.appendChild(domLbl);
    domField.appendChild(domInput);

    var vertField = el("div", "sp-field");
    var vertLbl = el("label", "", "Benchmark Vertical");
    vertLbl.setAttribute("for", "spChecklistVertical");
    var vertSel = document.createElement("select");
    vertSel.id = "spChecklistVertical";
    var vKeys = Object.keys(VERTICAL_PROFILES);
    for (var vk = 0; vk < vKeys.length; vk++) {
      var opt = document.createElement("option");
      opt.value = vKeys[vk];
      opt.textContent = VERTICAL_PROFILES[vKeys[vk]].name;
      if (vKeys[vk] === state.verticalId) opt.selected = true;
      vertSel.appendChild(opt);
    }
    vertField.appendChild(vertLbl);
    vertField.appendChild(vertSel);
    ctrlGrid.appendChild(domField);
    ctrlGrid.appendChild(vertField);
    body.appendChild(ctrlGrid);

    var scoreBox = el("div", "sp-score-bar");
    var scoreRow = el("div", "sp-score-row");
    var scoreLbl = el("strong", "", "Readiness Score: 1/12 (8%)");
    var gradeBadge = el("span", "sp-proof-eyebrow", "Grade D");
    scoreRow.appendChild(scoreLbl);
    scoreRow.appendChild(gradeBadge);
    scoreBox.appendChild(scoreRow);

    var ns = "http://www.w3.org/2000/svg";
    var barSvg = document.createElementNS(ns, "svg");
    barSvg.setAttribute("width", "100%");
    barSvg.setAttribute("height", "10");
    barSvg.setAttribute("viewBox", "0 0 360 10");
    barSvg.setAttribute("role", "img");
    barSvg.setAttribute("aria-label", "Checklist completion progress bar");
    var bgRect = document.createElementNS(ns, "rect");
    bgRect.setAttribute("x", "0");
    bgRect.setAttribute("y", "1");
    bgRect.setAttribute("width", "360");
    bgRect.setAttribute("height", "8");
    bgRect.setAttribute("rx", "4");
    bgRect.setAttribute("fill", "#e5e7eb");
    var fillRect = document.createElementNS(ns, "rect");
    fillRect.setAttribute("x", "0");
    fillRect.setAttribute("y", "1");
    fillRect.setAttribute("width", "30");
    fillRect.setAttribute("height", "8");
    fillRect.setAttribute("rx", "4");
    fillRect.setAttribute("fill", "#059669");
    barSvg.appendChild(bgRect);
    barSvg.appendChild(fillRect);
    scoreBox.appendChild(barSvg);
    body.appendChild(scoreBox);

    var listWrap = el("div");
    var lastPillar = "";
    var checkboxMap = {};
    for (var ci = 0; ci < CHECKLIST_ITEMS.length; ci++) {
      var item = CHECKLIST_ITEMS[ci];
      if (item.pillar !== lastPillar) {
        lastPillar = item.pillar;
        listWrap.appendChild(el("div", "sp-pillar-h", item.pillar));
      }
      var row = el("label", "sp-chk-row");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = item.id;
      cb.checked = state.checked.indexOf(item.id) !== -1;
      checkboxMap[item.id] = cb;
      var txtWrap = el("span");
      txtWrap.appendChild(el("span", "sp-chk-title", pad2(ci + 1) + ". " + item.title));
      txtWrap.appendChild(el("span", "sp-chk-impact", item.impact));
      row.appendChild(cb);
      row.appendChild(txtWrap);
      listWrap.appendChild(row);
    }
    body.appendChild(listWrap);
    drawer.appendChild(body);

    var foot = el("div", "sp-drawer-foot");
    var actRow = el("div", "sp-act-row");
    var btnDownload = el("button", "sp-proof-btn", "Download .md");
    btnDownload.type = "button";
    btnDownload.insertBefore(createSvgCheckIcon(14), btnDownload.firstChild);
    var btnPrint = el("button", "sp-proof-btn secondary", "Print / Save 1-Page PDF");
    btnPrint.type = "button";
    var btnCopy = el("button", "sp-proof-btn secondary", "Copy Markdown");
    btnCopy.type = "button";
    actRow.appendChild(btnDownload);
    actRow.appendChild(btnPrint);
    actRow.appendChild(btnCopy);

    var ctaRow = el("div", "sp-cta-row");
    var ctaBook = el("a", "sp-proof-btn", "Book 24h Fix ($299) \u2192");
    var ctaKit = el("a", "sp-proof-btn secondary", "Get $49 Agency Kit \u2192");
    ctaKit.target = "_blank";
    ctaKit.rel = "noopener";
    ctaRow.appendChild(ctaBook);
    ctaRow.appendChild(ctaKit);

    var privacyNote = el("div", "sp-privacy-note", "100% client-side, zero cookies, zero email gate. Attribution stays in browser sessionStorage only.");

    foot.appendChild(actRow);
    foot.appendChild(ctaRow);
    foot.appendChild(privacyNote);
    drawer.appendChild(foot);
    document.body.appendChild(drawer);

    var printSheet = el("div");
    printSheet.id = "sp-print-sheet";
    document.body.appendChild(printSheet);

    function currentCheckedIds() {
      var out = [];
      for (var m = 0; m < CHECKLIST_ITEMS.length; m++) {
        var id = CHECKLIST_ITEMS[m].id;
        if (checkboxMap[id] && checkboxMap[id].checked) out.push(id);
      }
      return out;
    }

    function refreshDrawerState() {
      state.checked = currentCheckedIds();
      safeSessionSet(STORAGE_KEY_CHECKS, state.checked);
      var sc = scoreChecklist(state.checked);
      scoreLbl.textContent = "Readiness Score: " + sc.checkedCount + "/" + sc.totalCount + " (" + sc.scorePct + "%)";
      gradeBadge.textContent = "Grade " + sc.grade + " · " + sc.status;
      fillRect.setAttribute("width", String(Math.max(12, Math.round((sc.scorePct / 100) * 360))));

      var dom = state.domain || "your-domain.com";
      var subj = "Book 24-Hour Express Fix ($299) — " + dom + " (" + sc.checkedCount + "/12 Checklist)";
      var gapPreview = sc.missingTitles.slice(0, 4).join("; ");
      var mailBody =
        "Hi SitePulse Digital,\n\n" +
        "Domain: " + dom + "\n" +
        "Executive Checklist Score: " + sc.checkedCount + "/" + sc.totalCount + " (Grade " + sc.grade + ")\n" +
        (gapPreview ? "Top Open Gaps: " + gapPreview + "\n" : "") +
        "\nPlease send the 24h Express Fix ($299) onboarding confirmation.";
      var rawMailto =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subj) +
        "&body=" + encodeURIComponent(mailBody);
      ctaBook.setAttribute("href", appendAttributionToMailto(rawMailto, attribution, pageSlug, state.domain));
      ctaKit.setAttribute("href", appendUtmToOutboundUrl(GUMROAD_KIT_URL, attribution, pageSlug));
    }

    function openDrawer() {
      backdrop.classList.add("open");
      drawer.classList.add("open");
      fab.setAttribute("aria-expanded", "true");
      refreshDrawerState();
      closeBtn.focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("open");
      drawer.classList.remove("open");
      fab.setAttribute("aria-expanded", "false");
    }

    fab.addEventListener("click", openDrawer);
    openBtnInline.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });

    listWrap.addEventListener("change", refreshDrawerState);
    domInput.addEventListener("input", function () {
      state.domain = sanitizeDomain(domInput.value);
      refreshDrawerState();
    });
    vertSel.addEventListener("change", function () {
      state.verticalId = vertSel.value || "default";
      refreshDrawerState();
    });

    btnDownload.addEventListener("click", function () {
      var md = buildChecklistMarkdown({
        domain: state.domain,
        verticalId: state.verticalId,
        checkedIds: state.checked,
        attribution: attribution,
        pageSlug: pageSlug
      });
      var fname = "sitepulse-executive-checklist-" + (state.domain || "domain").replace(/[^a-z0-9.-]/g, "-") + ".md";
      var blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    btnCopy.addEventListener("click", function () {
      var md = buildChecklistMarkdown({
        domain: state.domain,
        verticalId: state.verticalId,
        checkedIds: state.checked,
        attribution: attribution,
        pageSlug: pageSlug
      });
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(function () {
          btnCopy.textContent = "Copied \u2713";
          setTimeout(function () { btnCopy.textContent = "Copy Markdown"; }, 1800);
        });
      }
    });

    btnPrint.addEventListener("click", function () {
      while (printSheet.firstChild) printSheet.removeChild(printSheet.firstChild);
      var sc = scoreChecklist(state.checked);
      var vp = VERTICAL_PROFILES[state.verticalId] || VERTICAL_PROFILES["default"];
      var checkedSet = {};
      for (var idx = 0; idx < state.checked.length; idx++) checkedSet[state.checked[idx]] = true;

      printSheet.appendChild(el("h1", "", "SitePulse Digital — 1-Page Executive Deliverability & AI-GEO Checklist"));
      printSheet.appendChild(el("p", "", "Domain: " + (state.domain || "your-domain.com") + " | Cohort: " + vp.name + " (" + vp.sampleSize + " audited sites) | Score: " + sc.checkedCount + "/" + sc.totalCount + " (Grade " + sc.grade + ")"));

      var lastP = "";
      var ul = null;
      for (var q = 0; q < CHECKLIST_ITEMS.length; q++) {
        var it = CHECKLIST_ITEMS[q];
        if (it.pillar !== lastP) {
          lastP = it.pillar;
          printSheet.appendChild(el("h2", "", it.pillar));
          ul = document.createElement("ul");
          printSheet.appendChild(ul);
        }
        var prefix = checkedSet[it.id] ? "[x] " : "[ ] ";
        ul.appendChild(el("li", "", prefix + pad2(q + 1) + ". " + it.title + " — " + it.impact));
      }
      printSheet.appendChild(el("p", "", "24h Express Fix ($299): " + CONTACT_EMAIL + " | Self-Serve Kit ($49): " + GUMROAD_KIT_URL + " | " + buildAttributionTag(attribution, pageSlug, state.domain)));

      document.body.classList.add("sp-printing-checklist");
      window.print();
      setTimeout(function () {
        document.body.classList.remove("sp-printing-checklist");
      }, 300);
    });

    document.addEventListener("sitepulse:domain-audited", function (ev) {
      var detail = (ev && ev.detail) || {};
      if (detail.domain) {
        state.domain = sanitizeDomain(detail.domain);
        domInput.value = state.domain;
        applyZeroCookieAttributionToLinks(attribution, pageSlug, state.domain);
        refreshDrawerState();
      }
    });

    refreshDrawerState();
  }

  var api = {
    CONTACT_EMAIL: CONTACT_EMAIL,
    GUMROAD_KIT_URL: GUMROAD_KIT_URL,
    APIFY_STORE_URL: APIFY_STORE_URL,
    TOTAL_DOMAINS_ANALYZED: TOTAL_DOMAINS_ANALYZED,
    ALLOWED_UTM_KEYS: ALLOWED_UTM_KEYS,
    ATTRIBUTION_HOSTS: ATTRIBUTION_HOSTS,
    VERTICAL_PROFILES: VERTICAL_PROFILES,
    CHECKLIST_ITEMS: CHECKLIST_ITEMS,
    sanitizeUtmToken: sanitizeUtmToken,
    sanitizeDomain: sanitizeDomain,
    parseUtmParams: parseUtmParams,
    appendUtmToOutboundUrl: appendUtmToOutboundUrl,
    buildAttributionTag: buildAttributionTag,
    appendAttributionToMailto: appendAttributionToMailto,
    scoreChecklist: scoreChecklist,
    buildChecklistMarkdown: buildChecklistMarkdown,
    initConversionLift: initConversionLift
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.SitePulseConversionLift = api;
    if (typeof document !== "undefined") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initConversionLift);
      } else {
        initConversionLift();
      }
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
