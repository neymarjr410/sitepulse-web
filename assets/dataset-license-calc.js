/* M44 — SitePulse Research Dataset Schema Explorer & Build-vs-License ROI Calculator
 * Pure vanilla ES6, zero external dependencies, deterministic fallback + live JSON hydration.
 */
(function () {
  "use strict";

  var FALLBACK_ROWS = [
    { vertical_id: "saas-b2b", vertical_name: "B2B SaaS & AI Platforms", category: "B2B & SaaS", sample_size: 212, composite_score: 68.4, dmarc_enforced_pct: 54.7, spf_within_10_pct: 71.2, ai_geo_ready_pct: 22.6, wcag_low_risk_pct: 53.3, est_monthly_leak_usd: 4200 },
    { vertical_id: "fintech-advisory", vertical_name: "FinTech & Wealth Advisory", category: "B2B & SaaS", sample_size: 148, composite_score: 63.8, dmarc_enforced_pct: 62.2, spf_within_10_pct: 66.9, ai_geo_ready_pct: 13.5, wcag_low_risk_pct: 47.3, est_monthly_leak_usd: 5800 },
    { vertical_id: "digital-agencies", vertical_name: "Digital & RevOps Agencies", category: "Ecommerce & Agencies", sample_size: 154, composite_score: 61.2, dmarc_enforced_pct: 48.1, spf_within_10_pct: 68.8, ai_geo_ready_pct: 19.5, wcag_low_risk_pct: 49.4, est_monthly_leak_usd: 3600 },
    { vertical_id: "ecommerce-brands", vertical_name: "DTC Ecommerce & Shopify", category: "Ecommerce & Agencies", sample_size: 236, composite_score: 57.5, dmarc_enforced_pct: 44.5, spf_within_10_pct: 64.0, ai_geo_ready_pct: 15.3, wcag_low_risk_pct: 39.8, est_monthly_leak_usd: 4900 },
    { vertical_id: "law-firms", vertical_name: "Law Firms & Legal Practices", category: "Healthcare & Legal", sample_size: 214, composite_score: 52.3, dmarc_enforced_pct: 39.3, spf_within_10_pct: 62.1, ai_geo_ready_pct: 7.9, wcag_low_risk_pct: 35.5, est_monthly_leak_usd: 6400 },
    { vertical_id: "cpa-firms", vertical_name: "CPA, Tax & Accounting Firms", category: "B2B & SaaS", sample_size: 176, composite_score: 49.6, dmarc_enforced_pct: 36.4, spf_within_10_pct: 58.0, ai_geo_ready_pct: 6.8, wcag_low_risk_pct: 38.6, est_monthly_leak_usd: 3900 },
    { vertical_id: "real-estate-brokerages", vertical_name: "Real Estate Brokerages & Property Mgmt", category: "Local Services", sample_size: 118, composite_score: 48.1, dmarc_enforced_pct: 33.9, spf_within_10_pct: 56.8, ai_geo_ready_pct: 5.9, wcag_low_risk_pct: 33.9, est_monthly_leak_usd: 5200 },
    { vertical_id: "dental-clinics", vertical_name: "Dental & Private Clinics", category: "Healthcare & Legal", sample_size: 218, composite_score: 46.2, dmarc_enforced_pct: 29.8, spf_within_10_pct: 55.5, ai_geo_ready_pct: 5.5, wcag_low_risk_pct: 31.7, est_monthly_leak_usd: 4500 },
    { vertical_id: "healthcare-medspa", vertical_name: "Medical Spas & Specialty Clinics", category: "Healthcare & Legal", sample_size: 134, composite_score: 44.5, dmarc_enforced_pct: 27.6, spf_within_10_pct: 53.0, ai_geo_ready_pct: 4.5, wcag_low_risk_pct: 29.1, est_monthly_leak_usd: 4100 },
    { vertical_id: "home-contractors", vertical_name: "Home Contractors, HVAC & Roofing", category: "Local Services", sample_size: 114, composite_score: 42.9, dmarc_enforced_pct: 24.6, spf_within_10_pct: 50.9, ai_geo_ready_pct: 3.5, wcag_low_risk_pct: 28.1, est_monthly_leak_usd: 4700 }
  ];

  var SCHEMAS = {
    dmarc_vertical_benchmarks: {
      cols: [
        ["quarter", "STRING (UTF8)"],
        ["vertical_id", "STRING (UTF8)"],
        ["vertical_name", "STRING (UTF8)"],
        ["category", "STRING (UTF8)"],
        ["sample_size", "INT64"],
        ["composite_score", "DOUBLE"],
        ["p25_score / median_score / p75_score / p90_score", "INT64"],
        ["dmarc_enforced_pct", "DOUBLE"],
        ["spf_within_10_pct", "DOUBLE"],
        ["dkim_aligned_pct", "DOUBLE"],
        ["mta_sts_pct / caa_present_pct", "DOUBLE"],
        ["est_monthly_leak_usd", "INT64"]
      ],
      code:
        "-- DuckDB direct Apache Parquet query (zero ETL)\n" +
        "SELECT vertical_name, sample_size, composite_score,\n" +
        "       dmarc_enforced_pct, est_monthly_leak_usd\n" +
        "FROM 'data/dmarc_vertical_benchmarks.parquet'\n" +
        "ORDER BY dmarc_enforced_pct ASC;"
    },
    dmarc_cohort_records: {
      cols: [
        ["record_id", "STRING (UTF8 · SP-2026Q4-0001..1724)"],
        ["quarter", "STRING (UTF8)"],
        ["vertical_id", "STRING (UTF8)"],
        ["region_cluster", "STRING (UTF8)"],
        ["audit_track", "STRING (UTF8)"],
        ["overall_score", "INT64"],
        ["score_band", "STRING (UTF8)"],
        ["leaks_count", "INT64"],
        ["dmarc_policy", "STRING (reject/quarantine/none/missing)"],
        ["spf_within_10_lookups", "BOOLEAN"],
        ["dkim_aligned", "BOOLEAN"],
        ["mta_sts_enabled", "BOOLEAN"],
        ["est_monthly_leak_usd", "INT64"]
      ],
      code:
        "import pandas as pd\n" +
        "df = pd.read_parquet('data/dmarc_cohort_records.parquet')\n" +
        "print(df.groupby(['vertical_id', 'dmarc_policy'])['overall_score'].mean())"
    },
    ai_geo_readiness_benchmarks: {
      cols: [
        ["quarter", "STRING (UTF8)"],
        ["vertical_id", "STRING (UTF8)"],
        ["sample_size", "INT64"],
        ["ai_geo_ready_pct", "DOUBLE"],
        ["llms_txt_present_pct", "DOUBLE"],
        ["llms_full_present_pct", "DOUBLE"],
        ["allows_gptbot_pct", "DOUBLE"],
        ["allows_oai_searchbot_pct", "DOUBLE"],
        ["allows_claudebot_pct", "DOUBLE"],
        ["allows_perplexitybot_pct", "DOUBLE"],
        ["valid_jsonld_graph_pct", "DOUBLE"],
        ["citation_readiness_score", "DOUBLE"]
      ],
      code:
        "-- DuckDB: Rank industries by AI-Search /llms.txt adoption\n" +
        "SELECT vertical_name, llms_txt_present_pct,\n" +
        "       allows_oai_searchbot_pct, citation_readiness_score\n" +
        "FROM 'data/ai_geo_readiness_benchmarks.parquet'\n" +
        "ORDER BY citation_readiness_score DESC;"
    },
    wcag_ada_risk_benchmarks: {
      cols: [
        ["quarter", "STRING (UTF8)"],
        ["vertical_id", "STRING (UTF8)"],
        ["sample_size", "INT64"],
        ["avg_wcag_score", "DOUBLE"],
        ["wcag_low_risk_pct", "DOUBLE"],
        ["ada_high_or_critical_pct", "DOUBLE"],
        ["eu_ai_act_art50_flag_pct", "DOUBLE"],
        ["missing_alt_images_pct", "DOUBLE"],
        ["unlabeled_forms_pct", "DOUBLE"],
        ["heading_skips_pct", "DOUBLE"],
        ["missing_main_landmark_pct", "DOUBLE"]
      ],
      code:
        "-- DuckDB: Highest ADA Title III & WCAG 2.2 AA legal risk\n" +
        "SELECT vertical_name, ada_high_or_critical_pct,\n" +
        "       unlabeled_forms_pct, eu_ai_act_art50_flag_pct\n" +
        "FROM 'data/wcag_ada_risk_benchmarks.parquet'\n" +
        "ORDER BY ada_high_or_critical_pct DESC;"
    },
    quarterly_trend_series: {
      cols: [
        ["quarter", "STRING (2026Q1..2026Q4)"],
        ["vertical_id", "STRING (UTF8)"],
        ["vertical_name", "STRING (UTF8)"],
        ["sample_size", "INT64"],
        ["composite_score", "DOUBLE"],
        ["dmarc_enforced_pct", "DOUBLE"],
        ["ai_geo_ready_pct", "DOUBLE"],
        ["wcag_low_risk_pct", "DOUBLE"],
        ["qoq_score_delta", "DOUBLE"],
        ["est_monthly_leak_usd", "INT64"]
      ],
      code:
        "-- SQLite 3 Lakehouse View (included in $199 Complete Corpus)\n" +
        "SELECT vertical_name, quarter, composite_score,\n" +
        "       qoq_score_delta, ai_geo_ready_pct\n" +
        "FROM v_quarterly_delta\n" +
        "WHERE quarter IN ('2026Q1', '2026Q4');"
    }
  };

  var activeRows = FALLBACK_ROWS.slice();
  var activeCategory = "all";
  var activeSort = "composite_score";
  var activeSchema = "dmarc_vertical_benchmarks";

  function clearEl(el) {
    while (el && el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  function makeCell(text, bold) {
    var td = document.createElement("td");
    td.textContent = text;
    if (bold) {
      td.style.fontWeight = "700";
      td.style.color = "#0a0a0a";
    }
    return td;
  }

  function renderPreviewTable() {
    var tbody = document.getElementById("datasetPreviewBody");
    if (!tbody) return;
    clearEl(tbody);

    var filtered = activeRows.filter(function (r) {
      return activeCategory === "all" || r.category === activeCategory;
    });
    filtered.sort(function (a, b) {
      return Number(b[activeSort] || 0) - Number(a[activeSort] || 0);
    });

    filtered.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.appendChild(makeCell(r.vertical_name, true));
      tr.appendChild(makeCell(r.category, false));
      tr.appendChild(makeCell(String(r.sample_size), false));
      tr.appendChild(makeCell(Number(r.composite_score).toFixed(1) + "/100", true));
      tr.appendChild(makeCell(Number(r.dmarc_enforced_pct).toFixed(1) + "%", false));
      tr.appendChild(makeCell(Number(r.spf_within_10_pct).toFixed(1) + "%", false));
      tr.appendChild(makeCell(Number(r.ai_geo_ready_pct).toFixed(1) + "%", false));
      tr.appendChild(makeCell(Number(r.wcag_low_risk_pct).toFixed(1) + "%", false));
      tr.appendChild(makeCell("$" + Number(r.est_monthly_leak_usd).toLocaleString(), true));
      tbody.appendChild(tr);
    });
  }

  function renderSchemaTab(key) {
    activeSchema = key;
    var spec = SCHEMAS[key] || SCHEMAS.dmarc_vertical_benchmarks;
    var tbody = document.getElementById("schemaTableBody");
    var codeEl = document.getElementById("schemaCodePreview");
    if (tbody) {
      clearEl(tbody);
      spec.cols.forEach(function (pair) {
        var tr = document.createElement("tr");
        tr.appendChild(makeCell(pair[0], true));
        tr.appendChild(makeCell(pair[1], false));
        tr.appendChild(makeCell("REQUIRED (Non-Null)", false));
        tbody.appendChild(tr);
      });
    }
    if (codeEl) {
      codeEl.textContent = spec.code;
    }
  }

  function updateCalculator() {
    var tierEl = document.getElementById("calcTierSelect");
    var rateEl = document.getElementById("calcHourlyRate");
    var hrsEl = document.getElementById("calcBuildHours");
    if (!tierEl || !rateEl || !hrsEl) return;

    var price = Number(tierEl.value || 199);
    var rate = Number(rateEl.value || 110);
    var hrs = Number(hrsEl.value || 32);

    var rateVal = document.getElementById("calcHourlyRateVal");
    var hrsVal = document.getElementById("calcBuildHoursVal");
    if (rateVal) rateVal.textContent = "$" + rate + "/hr";
    if (hrsVal) hrsVal.textContent = hrs + " hrs";

    var buildCost = rate * hrs;
    var savings = Math.max(0, buildCost - price);
    var roi = (buildCost / Math.max(1, price)).toFixed(1);
    var audits = price === 499 ? 6896 : 1724;
    var perAudit = (price / audits).toFixed(2);

    var formats = price >= 199 ? "Parquet + SQLite + CSV" : "Parquet + CSV + JSONL";
    var tierLabel = tierEl.options[tierEl.selectedIndex] ? tierEl.options[tierEl.selectedIndex].text : "Complete Corpus ($199)";

    var elCost = document.getElementById("outLicenseCost");
    var elPer = document.getElementById("outPerAudit");
    var elBuild = document.getElementById("outBuildCost");
    var elSave = document.getElementById("outNetSavings");
    var elRoi = document.getElementById("outRoiMultiple");
    var elFmt = document.getElementById("outFormats");
    var elMail = document.getElementById("outLicenseMailto");

    if (elCost) elCost.textContent = "$" + price.toLocaleString();
    if (elPer) elPer.textContent = "$" + perAudit + " / anonymized audit";
    if (elBuild) elBuild.textContent = "$" + buildCost.toLocaleString();
    if (elSave) elSave.textContent = "$" + savings.toLocaleString();
    if (elRoi) elRoi.textContent = roi + "x instant payback";
    if (elFmt) elFmt.textContent = formats;

    if (elMail) {
      var subj = encodeURIComponent("Research Dataset License Request: " + tierLabel);
      var body = encodeURIComponent(
        "Hi SitePulse Digital Research,\n\n" +
        "We would like to license: " + tierLabel + ".\n" +
        "Estimated internal build savings: $" + savings.toLocaleString() + " (" + roi + "x).\n\n" +
        "Please send the instant Gumroad checkout or invoice link.\n"
      );
      elMail.href = "mailto:vito@sitepulsedigital.com?subject=" + subj + "&body=" + body;
    }
  }

  function hydrateFromSampleJson() {
    if (typeof window.fetch !== "function") return;
    window.fetch("sample_2026q4_benchmarks.json")
      .then(function (resp) { return resp.ok ? resp.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.vertical_benchmarks)) return;
        var geoById = {};
        var wcagById = {};
        (data.ai_geo_benchmarks || []).forEach(function (g) { geoById[g.vertical_id] = g.ai_geo_ready_pct; });
        (data.wcag_benchmarks || []).forEach(function (w) { wcagById[w.vertical_id] = w.wcag_low_risk_pct; });

        activeRows = data.vertical_benchmarks.map(function (v) {
          return {
            vertical_id: v.vertical_id,
            vertical_name: v.vertical_name,
            category: v.category,
            sample_size: v.sample_size,
            composite_score: v.composite_score,
            dmarc_enforced_pct: v.dmarc_enforced_pct,
            spf_within_10_pct: v.spf_within_10_pct,
            ai_geo_ready_pct: geoById[v.vertical_id] !== undefined ? geoById[v.vertical_id] : 0,
            wcag_low_risk_pct: wcagById[v.vertical_id] !== undefined ? wcagById[v.vertical_id] : 0,
            est_monthly_leak_usd: v.est_monthly_leak_usd
          };
        });
        if (data.summary) {
          var kA = document.getElementById("kpiAudits");
          var kD = document.getElementById("kpiDmarc");
          var kG = document.getElementById("kpiGeo");
          if (kA) kA.textContent = Number(data.summary.total_domains_analyzed).toLocaleString();
          if (kD) kD.textContent = Number(data.summary.avg_dmarc_enforced_pct).toFixed(1) + "%";
          if (kG) kG.textContent = Number(data.summary.avg_ai_geo_ready_pct).toFixed(1) + "%";
        }
        if (data.corpus_sha256) {
          var kH = document.getElementById("kpiHash");
          if (kH) kH.textContent = String(data.corpus_sha256).slice(0, 12);
        }
        renderPreviewTable();
      })
      .catch(function () {});
  }

  function bindEvents() {
    var catBtns = document.querySelectorAll("[data-ds-cat]");
    catBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        catBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-ds-cat") || "all";
        renderPreviewTable();
      });
    });

    var sortEl = document.getElementById("dsSortSelect");
    if (sortEl) {
      sortEl.addEventListener("change", function () {
        activeSort = sortEl.value || "composite_score";
        renderPreviewTable();
      });
    }

    var schemaBtns = document.querySelectorAll("[data-schema-tab]");
    schemaBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        schemaBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderSchemaTab(btn.getAttribute("data-schema-tab") || "dmarc_vertical_benchmarks");
      });
    });

    var copyQueryBtn = document.getElementById("copyQueryBtn");
    if (copyQueryBtn) {
      copyQueryBtn.addEventListener("click", function () {
        var code = (SCHEMAS[activeSchema] || SCHEMAS.dmarc_vertical_benchmarks).code;
        var toast = document.getElementById("copyQueryToast");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            if (toast) toast.textContent = "Query copied to clipboard.";
          }).catch(function () {
            if (toast) toast.textContent = "Select and copy the snippet above.";
          });
        } else if (toast) {
          toast.textContent = "Query ready above.";
        }
      });
    }

    ["calcTierSelect", "calcHourlyRate", "calcBuildHours"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCalculator);
      if (el) el.addEventListener("change", updateCalculator);
    });

    var copyLicBtn = document.getElementById("copyLicenseBriefBtn");
    if (copyLicBtn) {
      copyLicBtn.addEventListener("click", function () {
        var tierEl = document.getElementById("calcTierSelect");
        var outCost = document.getElementById("outLicenseCost");
        var outSave = document.getElementById("outNetSavings");
        var toast = document.getElementById("copyLicenseToast");
        var tierLabel = tierEl && tierEl.options[tierEl.selectedIndex] ? tierEl.options[tierEl.selectedIndex].text : "Complete Corpus ($199)";
        var text =
          "SitePulse Digital Research Dataset Procurement Summary\n" +
          "- Selected License: " + tierLabel + "\n" +
          "- Cost: " + (outCost ? outCost.textContent : "$199") + " | Est. Engineering Savings: " + (outSave ? outSave.textContent : "$3,321") + "\n" +
          "- Formats: Apache Parquet v1.0, RFC-4180 CSV, JSONL, Vector PDF Data Dictionary, SHA-256 Manifest\n" +
          "- Privacy: Strictly Zero-PII (zero raw domains, zero emails)\n" +
          "- Contact: vito@sitepulsedigital.com | https://sitepulsedigital.com/datasets/index.html";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (toast) toast.textContent = "Procurement summary copied to clipboard.";
          }).catch(function () {
            if (toast) toast.textContent = "Summary prepared for procurement email.";
          });
        } else if (toast) {
          toast.textContent = "Summary prepared for procurement email.";
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPreviewTable();
    renderSchemaTab(activeSchema);
    updateCalculator();
    bindEvents();
    hydrateFromSampleJson();
  });
})();
