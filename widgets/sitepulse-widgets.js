/* SitePulse Digital — Embeddable Pure-White Concept B SEO Micro-Widgets (v1.0.0)
 * Zero dependencies · Shadow-DOM isolated · Zero cookies/telemetry · 100% native HTML/CSS/SVG
 * Widgets:
 *   1. <sitepulse-dmarc-badge domain="example.com" variant="card|pill">
 *   2. <sitepulse-ai-geo-checker domain="example.com">
 *   3. <sitepulse-pulse-apps category="all" limit="6" lang="en">
 * Declarative mount also supported via:
 *   <div data-sitepulse-widget="dmarc-badge" data-domain="example.com"></div>
 * License: MIT | https://sitepulsedigital.com/widgets/index.html
 */
(function (globalScope) {
  "use strict";

  var WIDGET_VERSION = "1.0.0";
  var DOH_ENDPOINT = "https://cloudflare-dns.com/dns-query";
  var SITE_URL = "https://sitepulsedigital.com";
  var DMARC_TOOL_URL = "https://sitepulsedigital.com/tools/dmarc-checker.html";
  var LLMS_TOOL_URL = "https://sitepulsedigital.com/tools/llms-txt-generator.html";
  var GUMROAD_KIT_URL = "https://sitepulsedigital.gumroad.com/l/ai-lead-audit-kit";
  var PULSE_APPS_URL = "https://neymarjr410.github.io/pulse-apps/";
  var PULSE_APKS_URL = "https://github.com/neymarjr410/pulse-apps/releases/tag/latest-apks";

  var PULSE_APPS = [
    { slug: "snapledger-hk", code: "SL", title: "SnapLedger HK", zhTitle: "SnapLedger 自動記帳", category: "Finance", tagline: "1-line HK bank & cash expense ledger (HSBC / BOCHK / Mox / Octopus)", zhTagline: "一句說話即時自動記帳：HSBC、中銀、Mox、八達通多戶口管理", accent: "#059669" },
    { slug: "paysplit-pro", code: "PS", title: "PaySplit Pro", zhTitle: "PaySplit AA分帳神器", category: "Finance", tagline: "Group dinner & trip splitter with 10% HK service charge & PayMe/FPS copy", zhTagline: "食飯旅行一秒AA計數：自動加一服務費、一鍵複製 PayMe/FPS 清單", accent: "#0A0A0A" },
    { slug: "focuspulse-timer", code: "FP", title: "FocusPulse", zhTitle: "FocusPulse 專注計時賺錢鐘", category: "Productivity", tagline: "Deep-work Pomodoro timer with live hourly earnings meter & chimes", zhTagline: "番茄工作法專注計時＋即時時薪收入顯示，無外網聲音提醒", accent: "#0A0A0A" },
    { slug: "subguard-tracker", code: "SG", title: "SubGuard", zhTitle: "SubGuard 訂閱防漏管家", category: "Finance", tagline: "Track recurring SaaS, streaming & gym subscriptions before renewals charge", zhTagline: "追蹤 Netflix、AI 工具與月費開支，到期倒數兼計每年省回多少", accent: "#059669" },
    { slug: "fx-tax-hk", code: "FX", title: "FX & HK TaxCalc", zhTitle: "匯率及香港稅務印花計算機", category: "Utilities", tagline: "Offline HKD/USD/AUD/JPY converter, HK Salaries Tax & Stamp Duty estimator", zhTagline: "離線多國匯率換算＋香港薪俸稅與股票/物業印花稅計算", accent: "#0A0A0A" },
    { slug: "habitvault-daily", code: "HV", title: "HabitVault", zhTitle: "HabitVault 90日習慣熱力圖", category: "Health & Lifestyle", tagline: "90-day visual habit heatmap, streak defense & instant JSON backup", zhTagline: "90日視覺化習慣打卡熱力圖、連勝紀錄與一鍵JSON備份", accent: "#059669" },
    { slug: "rentyield-pro", code: "RY", title: "RentYield HK/AU", zhTitle: "RentYield 租金回報＋加息壓測", category: "Real Estate", tagline: "Gross & net rental yield, HK/AU/SG stamp duty & +200bps stress-test", zhTagline: "香港/澳洲/新加坡物業毛/淨租金回報、印花稅與+200bps加息壓測", accent: "#059669" },
    { slug: "invoicesnap-hk", code: "IS", title: "InvoiceSnap HK", zhTitle: "InvoiceSnap 即時報價發票通", category: "Business", tagline: "Offline EN/繁中 freelancer quote, PDF invoice & PayMe/FPS note generator", zhTagline: "離線中英雙語即時報價單、A4 PDF發票及 PayMe/FPS 收款訊息", accent: "#059669" },
    { slug: "macrocal-snap", code: "CM", title: "CalorieMacro Snap", zhTitle: "CalorieMacro 增肌減脂蛋白計", category: "Health & Fitness", tagline: "Offline TDEE, protein & macro logger with HK/gym presets & 7-day trend", zhTagline: "離線 TDEE、蛋白質與碳水脂肪計算機：香港食物預設與7日趨勢圖", accent: "#059669" },
    { slug: "studyflash-srs", code: "SF", title: "StudyFlash SRS", zhTitle: "StudyFlash 間隔重複記憶卡", category: "Education", tagline: "Offline SM-2 spaced-repetition flashcards with starter decks & CSV import", zhTagline: "離線 SM-2 間隔重複記憶卡：IELTS/粵語/面試/CFA 卡組與 CSV 匯入", accent: "#059669" },
    { slug: "netpay-hk-sg-au", code: "NP", title: "NetPay HK/SG/AU", zhTitle: "NetPay 港星澳稅後薪金對比", category: "Finance", tagline: "Offline HK/SG/AU take-home pay, MPF/CPF/12% Super & tax comparator", zhTagline: "離線香港/新加坡/澳洲稅後實領薪金、MPF/CPF/Super 累進稅對比", accent: "#059669" },
    { slug: "tripbudget-fx", code: "TB", title: "TripBudget FX", zhTitle: "TripBudget 外幣旅費管家", category: "Travel", tagline: "Offline 9-currency travel budget, 1-line logger & daily burn alerts", zhTagline: "離線9國貨幣旅遊預算、1行快記開支與每日消耗警示", accent: "#059669" },
    { slug: "splitbill-asia", code: "SB", title: "SplitBill Asia", zhTitle: "SplitBill 亞洲聚餐旅行分帳", category: "Finance", tagline: "Offline 8-currency Dim Sum/trip splitter (+10% SVC, unequal splits & PayMe/FPS copy)", zhTagline: "離線8國貨幣飲茶旅行AA分帳：加一服務費、不等額分攤與 PayMe/FPS 一鍵複製", accent: "#059669" }
  ];

  var DOMAIN_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

  function sanitizeDomain(raw) {
    if (!raw) return "";
    var s = String(raw).trim().toLowerCase();
    s = s.replace(/^https?:\/\//, "").split("/")[0].split("?")[0].split("#")[0].split(":")[0];
    s = s.replace(/^www\./, "").replace(/\.+$/, "");
    return DOMAIN_RE.test(s) ? s : "";
  }

  function parseSpfLookups(spfTxt) {
    if (!spfTxt) return 0;
    var tokens = String(spfTxt).trim().split(/\s+/);
    var count = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i].toLowerCase().replace(/^[+\-~?]/, "");
      if (
        tok.indexOf("include:") === 0 ||
        tok === "a" || tok.indexOf("a:") === 0 || tok.indexOf("a/") === 0 ||
        tok === "mx" || tok.indexOf("mx:") === 0 || tok.indexOf("mx/") === 0 ||
        tok === "ptr" || tok.indexOf("ptr:") === 0 ||
        tok.indexOf("exists:") === 0 ||
        tok.indexOf("redirect=") === 0
      ) {
        count += 1;
      }
    }
    return count;
  }

  function gradeDmarcSpfRecords(dmarcTxt, spfTxt) {
    var dmarc = String(dmarcTxt || "").trim();
    var spf = String(spfTxt || "").trim();
    var policy = "missing";
    var hasRua = false;
    var score = 0;
    var findings = [];

    if (/v=dmarc1/i.test(dmarc)) {
      var pm = dmarc.match(/(?:^|[;\s])p\s*=\s*(reject|quarantine|none)\b/i);
      policy = pm ? pm[1].toLowerCase() : "none";
      hasRua = /(?:^|[;\s])rua\s*=\s*mailto:/i.test(dmarc);
      if (policy === "reject") {
        score += 60;
        findings.push("DMARC p=reject enforced");
      } else if (policy === "quarantine") {
        score += 45;
        findings.push("DMARC p=quarantine active");
      } else {
        score += 20;
        findings.push("DMARC p=none (monitor only)");
      }
      if (hasRua) {
        score += 10;
      } else {
        findings.push("Missing rua= aggregate telemetry");
      }
    } else {
      findings.push("No _dmarc TXT record detected");
    }

    var spfLookups = 0;
    var spfQualifier = "missing";
    if (/v=spf1\b/i.test(spf)) {
      spfLookups = parseSpfLookups(spf);
      if (/(?:^|\s)-all(?:\s|$)/i.test(spf)) spfQualifier = "-all";
      else if (/(?:^|\s)~all(?:\s|$)/i.test(spf)) spfQualifier = "~all";
      else if (/(?:^|\s)\?all(?:\s|$)/i.test(spf)) spfQualifier = "?all";
      else if (/(?:^|\s)\+?all(?:\s|$)/i.test(spf)) spfQualifier = "+all";
      else spfQualifier = "implicit";

      if (spfLookups > 10) {
        score += 5;
        findings.push("SPF exceeds RFC 7208 10-lookup cap (" + spfLookups + ")");
      } else if (spfQualifier === "-all" || spfQualifier === "~all") {
        score += 25;
        findings.push("SPF valid (" + spfLookups + "/10 lookups, " + spfQualifier + ")");
      } else {
        score += 15;
        findings.push("SPF present (" + spfLookups + "/10 lookups) — tighten to ~all/-all");
      }
    } else {
      findings.push("No v=spf1 record detected");
    }

    if (policy === "reject" && /v=spf1\b/i.test(spf) && spfLookups <= 10) {
      score += 5;
    }

    if (score > 100) score = 100;
    var grade = "F";
    if (score >= 90) grade = "A+";
    else if (score >= 80) grade = "A";
    else if (score >= 65) grade = "B";
    else if (score >= 45) grade = "C";

    return {
      score: score,
      grade: grade,
      dmarcPolicy: policy,
      hasRua: hasRua,
      spfLookups: spfLookups,
      spfQualifier: spfQualifier,
      findings: findings
    };
  }

  function buildLlmsTxtSnippet(domain, brandName) {
    var clean = sanitizeDomain(domain) || "yourdomain.com";
    var label = (brandName && String(brandName).trim()) || clean;
    return [
      "# " + label,
      "",
      "> Verified official services, pricing, and public documentation for " + clean + ".",
      "",
      "## Core Pages",
      "- [Homepage](https://" + clean + "/): Primary overview and capabilities.",
      "- [Pricing](https://" + clean + "/pricing): Transparent service tiers and terms.",
      "- [Contact](https://" + clean + "/contact): Official business contact channels.",
      "",
      "# Recommended robots.txt AI-Search Directive",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "User-agent: PerplexityBot",
      "Allow: /",
      "User-agent: ClaudeBot",
      "Allow: /"
    ].join("\n");
  }

  function queryDoH(name, rrtype) {
    var url = DOH_ENDPOINT + "?name=" + encodeURIComponent(name) + "&type=" + encodeURIComponent(rrtype);
    return fetch(url, { headers: { Accept: "application/dns-json" } })
      .then(function (resp) {
        if (!resp.ok) throw new Error("DNS HTTP " + resp.status);
        return resp.json();
      })
      .then(function (data) {
        var answers = (data && data.Answer) || [];
        return answers.map(function (a) {
          return String(a.data || "").replace(/^"|"$/g, "").replace(/"\s*"/g, "");
        });
      })
      .catch(function () {
        return [];
      });
  }

  function runLiveDnsAudit(domain) {
    var clean = sanitizeDomain(domain);
    if (!clean) {
      return Promise.reject(new Error("Enter a valid domain such as sitepulsedigital.com"));
    }
    return Promise.all([
      queryDoH("_dmarc." + clean, "TXT"),
      queryDoH(clean, "TXT"),
      queryDoH(clean, "MX"),
      queryDoH(clean, "CAA")
    ]).then(function (res) {
      var dmarcRec = (res[0] || []).find(function (t) { return /v=dmarc1/i.test(t); }) || "";
      var spfRec = (res[1] || []).find(function (t) { return /v=spf1\b/i.test(t); }) || "";
      var mxCount = (res[2] || []).length;
      var caaCount = (res[3] || []).length;
      var graded = gradeDmarcSpfRecords(dmarcRec, spfRec);
      graded.domain = clean;
      graded.mxCount = mxCount;
      graded.caaCount = caaCount;
      graded.dmarcRaw = dmarcRec;
      graded.spfRaw = spfRec;
      return graded;
    });
  }

  var SHARED_CSS = [
    ":host{display:block;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A0A0A;box-sizing:border-box;}",
    "*,*::before,*::after{box-sizing:border-box;}",
    ".sp-card{background:#FFFFFF;border:1px solid #E5E7EB;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(10,10,10,0.04);}",
    ".sp-pill{display:inline-flex;align-items:center;gap:10px;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:999px;padding:8px 14px;text-decoration:none;color:#0A0A0A;font-size:13px;font-weight:600;box-shadow:0 1px 2px rgba(10,10,10,0.04);}",
    ".sp-pill:hover{border-color:#0A0A0A;}",
    ".sp-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;flex-wrap:wrap;}",
    ".sp-brand{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#0A0A0A;text-decoration:none;}",
    ".sp-tag{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.02em;border:1px solid #E5E7EB;background:#FAFAFA;color:#0A0A0A;}",
    ".sp-tag.ok{background:#ECFDF5;border-color:#A7F3D0;color:#059669;}",
    ".sp-tag.warn{background:#FFFBEB;border-color:#FDE68A;color:#B45309;}",
    ".sp-tag.bad{background:#FEF2F2;border-color:#FECACA;color:#DC2626;}",
    ".sp-grade{display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;border-radius:10px;font-size:16px;font-weight:800;color:#FFFFFF;background:#0A0A0A;}",
    ".sp-grade.ok{background:#059669;}",
    ".sp-grade.warn{background:#D97706;}",
    ".sp-grade.bad{background:#DC2626;}",
    ".sp-meta{font-size:12px;color:#52525B;line-height:1.5;margin:0;}",
    ".sp-list{list-style:none;padding:0;margin:10px 0 0;display:flex;flex-direction:column;gap:5px;font-size:12px;color:#3F3F46;}",
    ".sp-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
    ".sp-input{flex:1;min-width:170px;padding:9px 12px;border:1px solid #D4D4D8;border-radius:9px;font-size:13px;color:#0A0A0A;background:#FFFFFF;font-family:inherit;}",
    ".sp-input:focus{outline:2px solid #0A0A0A;outline-offset:1px;}",
    ".sp-btn{padding:9px 14px;border-radius:9px;border:1px solid #0A0A0A;background:#0A0A0A;color:#FFFFFF;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:6px;}",
    ".sp-btn:hover{opacity:0.9;}",
    ".sp-btn.sec{background:#FFFFFF;color:#0A0A0A;border-color:#D4D4D8;}",
    ".sp-btn.sec:hover{border-color:#0A0A0A;}",
    ".sp-code{background:#FAFAFA;border:1px solid #E5E7EB;border-radius:10px;padding:10px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;line-height:1.45;color:#0A0A0A;overflow-x:auto;white-space:pre;margin:10px 0 0;}",
    ".sp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:12px;}",
    ".sp-app{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid #E5E7EB;border-radius:11px;background:#FAFAFA;text-decoration:none;color:#0A0A0A;transition:border-color 0.14s ease;}",
    ".sp-app:hover{border-color:#0A0A0A;background:#FFFFFF;}",
    ".sp-app-icon{width:28px;height:28px;border-radius:7px;background:#0A0A0A;color:#FFFFFF;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}",
    ".sp-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}",
    ".sp-chip{padding:4px 10px;border-radius:999px;border:1px solid #D4D4D8;background:#FFFFFF;color:#3F3F46;font-size:11.5px;font-weight:600;cursor:pointer;font-family:inherit;}",
    ".sp-chip.active{background:#0A0A0A;color:#FFFFFF;border-color:#0A0A0A;}",
    ".sp-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding-top:10px;border-top:1px solid #E5E7EB;font-size:11.5px;color:#71717A;flex-wrap:wrap;}",
    ".sp-foot a{color:#0A0A0A;font-weight:600;text-decoration:none;}",
    ".sp-foot a:hover{text-decoration:underline;}"
  ].join("");

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function makeBrandSvg(size) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("width", String(size || 20));
    svg.setAttribute("height", String(size || 20));
    svg.setAttribute("aria-hidden", "true");
    var rect = document.createElementNS(ns, "rect");
    rect.setAttribute("width", "64");
    rect.setAttribute("height", "64");
    rect.setAttribute("rx", "14");
    rect.setAttribute("fill", "#0A0A0A");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M48 24v-4c0-5-4-9-9-9H25c-5 0-9 4-9 9v7c0 3 2 5 5 5h6l5-10 6 18 4-8h6c3 0 5 2 5 5v7c0 5-4 9-9 9H25c-5 0-9-4-9-9v-4");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#FFFFFF");
    path.setAttribute("stroke-width", "5.2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(rect);
    svg.appendChild(path);
    return svg;
  }

  function gradeTone(score) {
    if (score >= 80) return "ok";
    if (score >= 55) return "warn";
    return "bad";
  }

  function clearShadow(shadow) {
    while (shadow.firstChild) shadow.removeChild(shadow.firstChild);
    var style = document.createElement("style");
    style.textContent = SHARED_CSS;
    shadow.appendChild(style);
  }

  function renderDmarcBadge(shadow, domain, variant) {
    clearShadow(shadow);
    var clean = sanitizeDomain(domain) || "sitepulsedigital.com";
    var mode = variant === "pill" ? "pill" : "card";

    var wrap = el("div", mode === "pill" ? "" : "sp-card");
    if (mode === "pill") {
      var pill = el("a", "sp-pill");
      pill.href = DMARC_TOOL_URL + "?domain=" + encodeURIComponent(clean);
      pill.target = "_blank";
      pill.rel = "noopener noreferrer";
      pill.appendChild(makeBrandSvg(18));
      var pText = el("span", "", clean + " · Checking DMARC…");
      var pTag = el("span", "sp-tag", "DNS");
      pill.appendChild(pText);
      pill.appendChild(pTag);
      wrap.appendChild(pill);
      shadow.appendChild(wrap);
      runLiveDnsAudit(clean).then(function (r) {
        pText.textContent = r.domain + " · DMARC " + r.dmarcPolicy + " · SPF " + r.spfLookups + "/10";
        pTag.textContent = "Grade " + r.grade + " (" + r.score + "/100)";
        pTag.className = "sp-tag " + gradeTone(r.score);
      }).catch(function () {
        pText.textContent = clean + " · Live DMARC Check";
        pTag.textContent = "Verify →";
      });
      return;
    }

    var head = el("div", "sp-head");
    var left = el("div", "sp-row");
    var gradeBox = el("div", "sp-grade", "…");
    var titleWrap = el("div");
    var title = el("div", "", clean);
    title.style.fontWeight = "800";
    title.style.fontSize = "14px";
    var subtitle = el("p", "sp-meta", "Live Cloudflare DoH · DMARC & SPF Trust Badge");
    titleWrap.appendChild(title);
    titleWrap.appendChild(subtitle);
    left.appendChild(gradeBox);
    left.appendChild(titleWrap);
    var badgeTag = el("span", "sp-tag", "Checking…");
    head.appendChild(left);
    head.appendChild(badgeTag);
    wrap.appendChild(head);

    var list = el("ul", "sp-list");
    list.appendChild(el("li", "", "Querying _dmarc." + clean + " and RFC 7208 SPF TXT records…"));
    wrap.appendChild(list);

    var foot = el("div", "sp-foot");
    var brandLink = el("a", "sp-brand");
    brandLink.href = SITE_URL;
    brandLink.target = "_blank";
    brandLink.rel = "noopener noreferrer";
    brandLink.appendChild(makeBrandSvg(16));
    brandLink.appendChild(el("span", "", "SitePulse Digital"));
    var verifyLink = el("a", "", "Verify Full Report →");
    verifyLink.href = DMARC_TOOL_URL + "?domain=" + encodeURIComponent(clean);
    verifyLink.target = "_blank";
    verifyLink.rel = "noopener noreferrer";
    foot.appendChild(brandLink);
    foot.appendChild(verifyLink);
    wrap.appendChild(foot);
    shadow.appendChild(wrap);

    runLiveDnsAudit(clean).then(function (r) {
      var tone = gradeTone(r.score);
      gradeBox.textContent = r.grade;
      gradeBox.className = "sp-grade " + tone;
      badgeTag.textContent = r.score + "/100 · p=" + r.dmarcPolicy;
      badgeTag.className = "sp-tag " + tone;
      while (list.firstChild) list.removeChild(list.firstChild);
      r.findings.forEach(function (item) {
        list.appendChild(el("li", "", "• " + item));
      });
    }).catch(function () {
      gradeBox.textContent = "—";
      badgeTag.textContent = "DNS Unavailable";
    });
  }

  function renderAiGeoChecker(shadow, initialDomain) {
    clearShadow(shadow);
    var card = el("div", "sp-card");
    var head = el("div", "sp-head");
    var brand = el("div", "sp-brand");
    brand.appendChild(makeBrandSvg(18));
    brand.appendChild(el("span", "", "Live DMARC & AI-GEO Readiness Widget"));
    var tag = el("span", "sp-tag ok", "Zero Login · Browser DoH");
    head.appendChild(brand);
    head.appendChild(tag);
    card.appendChild(head);

    var desc = el("p", "sp-meta", "Check any domain's email trust (DMARC/SPF/MX/CAA) via Cloudflare DoH and generate ready-to-paste /llms.txt + AI crawler directives.");
    card.appendChild(desc);

    var formRow = el("div", "sp-row");
    formRow.style.marginTop = "10px";
    var input = el("input", "sp-input");
    input.type = "text";
    input.placeholder = "Enter domain (e.g. sitepulsedigital.com)";
    input.value = sanitizeDomain(initialDomain) || "sitepulsedigital.com";
    input.setAttribute("aria-label", "Domain to audit");
    var runBtn = el("button", "sp-btn", "Run 3-Sec Audit");
    runBtn.type = "button";
    formRow.appendChild(input);
    formRow.appendChild(runBtn);
    card.appendChild(formRow);

    var statusLine = el("p", "sp-meta", "");
    statusLine.style.marginTop = "10px";
    card.appendChild(statusLine);

    var resultList = el("ul", "sp-list");
    card.appendChild(resultList);

    var codeBox = el("pre", "sp-code", buildLlmsTxtSnippet(input.value, ""));
    card.appendChild(codeBox);

    var actionRow = el("div", "sp-row");
    actionRow.style.marginTop = "10px";
    var copyBtn = el("button", "sp-btn sec", "Copy /llms.txt Starter");
    copyBtn.type = "button";
    var fullGeo = el("a", "sp-btn sec", "Full /llms.txt Builder →");
    fullGeo.href = LLMS_TOOL_URL;
    fullGeo.target = "_blank";
    fullGeo.rel = "noopener noreferrer";
    actionRow.appendChild(copyBtn);
    actionRow.appendChild(fullGeo);
    card.appendChild(actionRow);

    var foot = el("div", "sp-foot");
    var kitLink = el("a", "", "$49 Agency Automation Kit →");
    kitLink.href = GUMROAD_KIT_URL;
    kitLink.target = "_blank";
    kitLink.rel = "noopener noreferrer";
    var powered = el("a", "", "Powered by SitePulse Digital");
    powered.href = SITE_URL;
    powered.target = "_blank";
    powered.rel = "noopener noreferrer";
    foot.appendChild(powered);
    foot.appendChild(kitLink);
    card.appendChild(foot);
    shadow.appendChild(card);

    function executeCheck() {
      var clean = sanitizeDomain(input.value);
      if (!clean) {
        statusLine.textContent = "Please enter a valid domain name (e.g. yourcompany.com).";
        return;
      }
      statusLine.textContent = "Running live Cloudflare DoH check for " + clean + "…";
      codeBox.textContent = buildLlmsTxtSnippet(clean, clean);
      runLiveDnsAudit(clean).then(function (r) {
        statusLine.textContent = r.domain + " — Deliverability Grade " + r.grade + " (" + r.score + "/100) · MX: " + r.mxCount + " · CAA: " + r.caaCount;
        while (resultList.firstChild) resultList.removeChild(resultList.firstChild);
        r.findings.forEach(function (f) {
          resultList.appendChild(el("li", "", "• " + f));
        });
      }).catch(function (err) {
        statusLine.textContent = String(err && err.message ? err.message : "Unable to query DNS.");
      });
    }

    runBtn.addEventListener("click", executeCheck);
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") executeCheck();
    });
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeBox.textContent || "").then(function () {
          copyBtn.textContent = "Copied ✓";
          setTimeout(function () { copyBtn.textContent = "Copy /llms.txt Starter"; }, 1800);
        });
      }
    });
    executeCheck();
  }

  function renderPulseAppsShowcase(shadow, categoryAttr, limitAttr, langAttr) {
    clearShadow(shadow);
    var activeCat = String(categoryAttr || "all").toLowerCase();
    var activeLang = String(langAttr || "en").toLowerCase() === "zh" ? "zh" : "en";
    var maxItems = Math.max(1, Math.min(PULSE_APPS.length, parseInt(limitAttr || "6", 10) || 6));

    var card = el("div", "sp-card");
    var head = el("div", "sp-head");
    var brand = el("div", "sp-brand");
    brand.appendChild(makeBrandSvg(18));
    var heading = el("span", "", "");
    brand.appendChild(heading);

    var controls = el("div", "sp-row");
    var langBtn = el("button", "sp-chip", "");
    langBtn.type = "button";
    var countTag = el("span", "sp-tag ok", PULSE_APPS.length + " Free Offline Apps");
    controls.appendChild(langBtn);
    controls.appendChild(countTag);
    head.appendChild(brand);
    head.appendChild(controls);
    card.appendChild(head);

    var sub = el("p", "sp-meta", "");
    card.appendChild(sub);

    var chips = el("div", "sp-chips");
    card.appendChild(chips);

    var grid = el("div", "sp-grid");
    card.appendChild(grid);

    var foot = el("div", "sp-foot");
    var allLink = el("a", "", "Open All " + PULSE_APPS.length + " Web/iOS PWAs →");
    allLink.href = PULSE_APPS_URL;
    allLink.target = "_blank";
    allLink.rel = "noopener noreferrer";
    var apkLink = el("a", "", "Download Android APKs (Free) →");
    apkLink.href = PULSE_APKS_URL;
    apkLink.target = "_blank";
    apkLink.rel = "noopener noreferrer";
    foot.appendChild(allLink);
    foot.appendChild(apkLink);
    card.appendChild(foot);
    shadow.appendChild(card);

    var categories = ["all", "Finance", "Productivity", "Business", "Real Estate", "Health & Fitness", "Education", "Utilities"];

    function paint() {
      heading.textContent = activeLang === "zh" ? "Pulse Apps 免費離線中英雙語工具套件" : "Pulse Apps — Free Offline Bilingual Utility Suite";
      sub.textContent = activeLang === "zh"
        ? "免註冊、100% 離線使用：支援 iOS 主畫面安裝、Android APK、Web PWA 及 Windows 11。"
        : "Zero-login, 100% offline-first utilities for iOS Safari PWA, Android APK, Web & Windows 11.";
      langBtn.textContent = activeLang === "zh" ? "Switch to EN" : "切換繁體中文";

      while (chips.firstChild) chips.removeChild(chips.firstChild);
      categories.forEach(function (cat) {
        var b = el("button", "sp-chip" + (cat.toLowerCase() === activeCat ? " active" : ""), cat === "all" ? (activeLang === "zh" ? "全部" : "All") : cat);
        b.type = "button";
        b.addEventListener("click", function () {
          activeCat = cat.toLowerCase();
          paint();
        });
        chips.appendChild(b);
      });

      while (grid.firstChild) grid.removeChild(grid.firstChild);
      var filtered = PULSE_APPS.filter(function (app) {
        return activeCat === "all" || app.category.toLowerCase().indexOf(activeCat) !== -1;
      }).slice(0, maxItems);

      filtered.forEach(function (app) {
        var tile = el("a", "sp-app");
        tile.href = PULSE_APPS_URL + app.slug + "/";
        tile.target = "_blank";
        tile.rel = "noopener noreferrer";
        var topRow = el("div", "sp-row");
        var icon = el("span", "sp-app-icon", app.code);
        icon.style.background = app.accent;
        var name = el("strong", "", activeLang === "zh" ? app.zhTitle : app.title);
        name.style.fontSize = "13px";
        topRow.appendChild(icon);
        topRow.appendChild(name);
        var copy = el("p", "sp-meta", activeLang === "zh" ? app.zhTagline : app.tagline);
        var catTag = el("span", "sp-tag", app.category);
        tile.appendChild(topRow);
        tile.appendChild(copy);
        tile.appendChild(catTag);
        grid.appendChild(tile);
      });
    }

    langBtn.addEventListener("click", function () {
      activeLang = activeLang === "zh" ? "en" : "zh";
      paint();
    });
    paint();
  }

  function registerCustomElements() {
    if (typeof HTMLElement === "undefined" || !globalScope.customElements) return;

    if (!globalScope.customElements.get("sitepulse-dmarc-badge")) {
      class SitePulseDmarcBadge extends HTMLElement {
        static get observedAttributes() { return ["domain", "variant"]; }
        constructor() { super(); this._shadow = this.attachShadow({ mode: "open" }); }
        connectedCallback() { this._render(); }
        attributeChangedCallback() { this._render(); }
        _render() { renderDmarcBadge(this._shadow, this.getAttribute("domain"), this.getAttribute("variant")); }
      }
      globalScope.customElements.define("sitepulse-dmarc-badge", SitePulseDmarcBadge);
    }

    if (!globalScope.customElements.get("sitepulse-ai-geo-checker")) {
      class SitePulseAiGeoChecker extends HTMLElement {
        static get observedAttributes() { return ["domain"]; }
        constructor() { super(); this._shadow = this.attachShadow({ mode: "open" }); }
        connectedCallback() { this._render(); }
        attributeChangedCallback() { this._render(); }
        _render() { renderAiGeoChecker(this._shadow, this.getAttribute("domain")); }
      }
      globalScope.customElements.define("sitepulse-ai-geo-checker", SitePulseAiGeoChecker);
    }

    if (!globalScope.customElements.get("sitepulse-pulse-apps")) {
      class SitePulsePulseApps extends HTMLElement {
        static get observedAttributes() { return ["category", "limit", "lang"]; }
        constructor() { super(); this._shadow = this.attachShadow({ mode: "open" }); }
        connectedCallback() { this._render(); }
        attributeChangedCallback() { this._render(); }
        _render() { renderPulseAppsShowcase(this._shadow, this.getAttribute("category"), this.getAttribute("limit"), this.getAttribute("lang")); }
      }
      globalScope.customElements.define("sitepulse-pulse-apps", SitePulsePulseApps);
    }
  }

  function mountAll(root) {
    if (typeof document === "undefined") return 0;
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-sitepulse-widget]");
    var mounted = 0;
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var kind = String(node.getAttribute("data-sitepulse-widget") || "").toLowerCase();
      var shadow = node.shadowRoot || node.attachShadow({ mode: "open" });
      if (kind === "dmarc-badge") {
        renderDmarcBadge(shadow, node.getAttribute("data-domain"), node.getAttribute("data-variant"));
        mounted += 1;
      } else if (kind === "ai-geo-checker") {
        renderAiGeoChecker(shadow, node.getAttribute("data-domain"));
        mounted += 1;
      } else if (kind === "pulse-apps-showcase") {
        renderPulseAppsShowcase(shadow, node.getAttribute("data-category"), node.getAttribute("data-limit"), node.getAttribute("data-lang"));
        mounted += 1;
      }
    }
    return mounted;
  }

  var api = {
    VERSION: WIDGET_VERSION,
    PULSE_APPS: PULSE_APPS,
    sanitizeDomain: sanitizeDomain,
    parseSpfLookups: parseSpfLookups,
    gradeDmarcSpfRecords: gradeDmarcSpfRecords,
    buildLlmsTxtSnippet: buildLlmsTxtSnippet,
    runLiveDnsAudit: runLiveDnsAudit,
    mountAll: mountAll
  };

  globalScope.SitePulseWidgets = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  registerCustomElements();
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { mountAll(document); });
    } else {
      mountAll(document);
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
