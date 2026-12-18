/* SitePulse Digital — Cross-Border Landed Cost, Tariff & 6-Marketplace Margin Engine (M56)
 * 100% client-side, zero telemetry, parity-locked to Apify Actor #24 (cross-border-landed-cost-tariff-margin-auditor).
 */
(function () {
  "use strict";

  const CATEGORY_PROFILES = {
    apparel: { label: "Apparel & Knitwear", hs: "HS 61-62", baseMfn: 12.0 },
    footwear: { label: "Footwear", hs: "HS 64", baseMfn: 14.5 },
    electronics: { label: "Consumer Electronics", hs: "HS 85", baseMfn: 2.5 },
    beauty: { label: "Cosmetics & Skincare", hs: "HS 33", baseMfn: 3.5 },
    home_goods: { label: "Home & Kitchen", hs: "HS 94 / 73", baseMfn: 5.0 },
    supplements: { label: "Nutritional Supplements", hs: "HS 21", baseMfn: 6.4 },
    toys: { label: "Toys, Games & Fitness", hs: "HS 95", baseMfn: 2.0 },
    accessories: { label: "Bags, Eyewear & Accessories", hs: "HS 42 / 71", baseMfn: 8.5 },
    general: { label: "General Consumer Goods", hs: "HS 99", baseMfn: 5.0 }
  };

  const DEST_RULES = {
    US: {
      label: "United States (US)",
      vatPct: 0.0,
      deMinimisUsd: 800.0,
      mpfPct: 0.3464,
      minBrokerage: 1.25,
      basis: "fob",
      note: "US Section 321 ($800) excludes CN/HK origin shipments; formal/informal entry & MPF (0.3464%) apply."
    },
    UK: {
      label: "United Kingdom (UK)",
      vatPct: 20.0,
      deMinimisUsd: 170.0,
      mpfPct: 0.0,
      minBrokerage: 1.50,
      basis: "cif_plus_duty",
      note: "UK charges 20% VAT from GBP 0; customs duty applies above GBP 135 (~$170)."
    },
    EU: {
      label: "European Union (EU IOSS)",
      vatPct: 21.0,
      deMinimisUsd: 162.0,
      mpfPct: 0.0,
      minBrokerage: 1.75,
      basis: "cif_plus_duty",
      note: "EU IOSS collects ~21% avg VAT from EUR 0; customs duty applies above EUR 150 (~$162)."
    },
    CA: {
      label: "Canada (CA)",
      vatPct: 5.0,
      deMinimisUsd: 15.0,
      mpfPct: 0.0,
      minBrokerage: 1.75,
      basis: "cif_plus_duty",
      note: "Canada 5% federal GST & duty apply above CAD 20 (higher USMCA courier relief for US/MX)."
    },
    AU: {
      label: "Australia (AU)",
      vatPct: 10.0,
      deMinimisUsd: 650.0,
      mpfPct: 0.0,
      minBrokerage: 1.25,
      basis: "cif_plus_duty",
      note: "Australia charges 10% GST on low-value imports; customs duty generally starts above AUD 1,000 (~$650)."
    },
    HK: {
      label: "Hong Kong (HK)",
      vatPct: 0.0,
      deMinimisUsd: 999999.0,
      mpfPct: 0.0,
      minBrokerage: 0.50,
      basis: "cif",
      note: "Hong Kong is a free port with 0% general customs duty and 0% VAT/GST."
    },
    SG: {
      label: "Singapore (SG)",
      vatPct: 9.0,
      deMinimisUsd: 295.0,
      mpfPct: 0.0,
      minBrokerage: 1.00,
      basis: "cif_plus_duty",
      note: "Singapore applies 9% GST on low-value imported goods; general consumer goods carry 0% duty."
    },
    JP: {
      label: "Japan (JP)",
      vatPct: 10.0,
      deMinimisUsd: 66.0,
      mpfPct: 0.0,
      minBrokerage: 1.25,
      basis: "cif_plus_duty",
      note: "Japan 10% consumption tax & applicable duties apply above JPY 10,000 (~$66)."
    }
  };

  const CORRIDOR_SURCHARGE = {
    "CN->US": 25.0,
    "HK->US": 20.0,
    "VN->US": 2.0,
    "IN->US": 3.0,
    "EU->US": 2.0,
    "JP->US": 1.0,
    "KR->US": -4.0,
    "MX->US": -12.0,
    "US->US": -100.0,
    "EU->EU": -100.0,
    "CN->EU": 2.5,
    "CN->UK": 1.5,
    "CN->CA": 4.0,
    "CN->AU": -3.0,
    "US->CA": -10.0,
    "MX->CA": -10.0
  };

  const CHANNELS = {
    dtc_shopify: { label: "DTC Shopify Store", refPct: 0.0, payPct: 2.9, payFix: 0.30, fulfillFix: 5.80, adMult: 1.00 },
    amazon_fba: { label: "Amazon FBA", refPct: 15.0, payPct: 0.0, payFix: 0.00, fulfillFix: 5.40, adMult: 0.65 },
    tiktok_shop: { label: "TikTok Shop", refPct: 6.0, payPct: 2.9, payFix: 0.30, fulfillFix: 5.60, adMult: 0.90 },
    etsy: { label: "Etsy Marketplace", refPct: 6.5, payPct: 3.0, payFix: 0.45, fulfillFix: 5.90, adMult: 0.55 },
    walmart: { label: "Walmart WFS", refPct: 15.0, payPct: 0.0, payFix: 0.00, fulfillFix: 5.15, adMult: 0.60 },
    ebay: { label: "eBay Store", refPct: 13.25, payPct: 0.0, payFix: 0.40, fulfillFix: 6.10, adMult: 0.50 }
  };

  const PRESETS = {
    apparel_cn_us: {
      origin: "CN", dest: "US", category: "apparel", channel: "dtc_shopify",
      price: 78, fob: 18, freight: 4.5, prep: 1.5, returnPct: 8, adSpend: 16, shockPct: 0
    },
    elec_cn_eu: {
      origin: "CN", dest: "EU", category: "electronics", channel: "amazon_fba",
      price: 129, fob: 34, freight: 6.5, prep: 2.0, returnPct: 5, adSpend: 18, shockPct: 0
    },
    beauty_kr_us: {
      origin: "KR", dest: "US", category: "beauty", channel: "tiktok_shop",
      price: 48, fob: 8.5, freight: 2.8, prep: 1.2, returnPct: 3, adSpend: 11, shockPct: 0
    },
    home_vn_uk: {
      origin: "VN", dest: "UK", category: "home_goods", channel: "dtc_shopify",
      price: 95, fob: 22, freight: 6.0, prep: 2.0, returnPct: 4, adSpend: 18, shockPct: 0
    },
    acc_in_au: {
      origin: "IN", dest: "AU", category: "accessories", channel: "etsy",
      price: 68, fob: 15, freight: 4.2, prep: 1.4, returnPct: 4, adSpend: 10, shockPct: 0
    }
  };

  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  function fmtUsd(n) {
    const sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(n).toFixed(2);
  }

  function numVal(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function computeModel(inp, extraShockPct) {
    const origin = inp.origin;
    const dest = inp.dest;
    const cat = CATEGORY_PROFILES[inp.category] ? inp.category : "general";
    const rule = DEST_RULES[dest] || DEST_RULES.US;
    const price = Math.max(1, inp.price);
    const fob = Math.max(0, inp.fob);
    const freight = Math.max(0, inp.freight);
    const prep = Math.max(0, inp.prep);
    const returnPct = Math.max(0, Math.min(50, inp.returnPct));
    const adSpendBase = Math.max(0, inp.adSpend);
    const shock = Math.max(0, inp.shockPct + (extraShockPct || 0));

    const insurance = r2((fob + freight) * 0.005);
    const freightIns = r2(freight + insurance);
    const cif = r2(fob + freightIns);

    let rawDutyPct = 0;
    if (dest !== "HK" && dest !== "SG" && origin !== dest) {
      const adj = CORRIDOR_SURCHARGE[origin + "->" + dest] || 0;
      rawDutyPct = Math.max(0, CATEGORY_PROFILES[cat].baseMfn + adj);
    }
    rawDutyPct = r2(rawDutyPct + shock);

    let deMinimisEligible = false;
    if (dest === "US" && (origin === "CN" || origin === "HK")) {
      deMinimisEligible = false;
    } else if (origin === dest) {
      deMinimisEligible = true;
    } else {
      deMinimisEligible = price <= rule.deMinimisUsd;
    }

    let effDutyPct = (deMinimisEligible && ["US", "UK", "EU", "AU", "CA", "JP"].indexOf(dest) >= 0) ? 0 : rawDutyPct;
    if (origin === dest || dest === "HK" || dest === "SG") {
      effDutyPct = 0;
    }

    const dutyBasis = rule.basis === "fob" ? fob : cif;
    const dutyUsd = r2(dutyBasis * (effDutyPct / 100));

    let brokerageMpf = 0;
    if (origin !== dest) {
      const mpfVar = dutyBasis * (rule.mpfPct / 100);
      brokerageMpf = r2(Math.max(rule.minBrokerage, mpfVar));
    }

    let vatPct = origin === dest ? 0 : rule.vatPct;
    if ((dest === "JP" || dest === "CA") && deMinimisEligible) {
      vatPct = 0;
    }
    const vatUsd = r2((cif + dutyUsd) * (vatPct / 100));

    const totalLanded = r2(fob + freightIns + prep + dutyUsd + brokerageMpf + vatUsd);
    const returnLossUsd = r2(price * (returnPct / 100) * 0.45);
    const landedPct = r2((totalLanded / price) * 100);

    const channels = {};
    let bestKey = inp.channel;
    let bestMargin = -9999;

    Object.keys(CHANNELS).forEach(function (k) {
      const ch = CHANNELS[k];
      const refFee = r2(price * (ch.refPct / 100));
      const payFee = r2(price * (ch.payPct / 100) + ch.payFix);
      const fulfillFee = r2(ch.fulfillFix);
      const totalFees = r2(refFee + payFee + fulfillFee);
      const preAd = r2(price - totalLanded - returnLossUsd - totalFees);
      const adCost = r2(adSpendBase * ch.adMult);
      const netProfit = r2(preAd - adCost);
      const netMarginPct = r2((netProfit / price) * 100);
      const beRoas = preAd > 0.01 ? r2(price / preAd) : null;
      const maxCpa = r2(Math.max(0, preAd));

      channels[k] = {
        key: k,
        label: ch.label,
        refFee: refFee,
        payFee: payFee,
        fulfillFee: fulfillFee,
        totalFees: totalFees,
        adCost: adCost,
        preAd: preAd,
        netProfit: netProfit,
        netMarginPct: netMarginPct,
        beRoas: beRoas,
        maxCpa: maxCpa
      };

      if (netMarginPct > bestMargin) {
        bestMargin = netMarginPct;
        bestKey = k;
      }
    });

    return {
      origin: origin,
      dest: dest,
      category: cat,
      hsChapter: CATEGORY_PROFILES[cat].hs,
      ruleNote: rule.note,
      price: price,
      fob: fob,
      freightIns: freightIns,
      prep: prep,
      cif: cif,
      deMinimisEligible: deMinimisEligible,
      effDutyPct: effDutyPct,
      dutyUsd: dutyUsd,
      vatPct: vatPct,
      vatUsd: vatUsd,
      brokerageMpf: brokerageMpf,
      returnLossUsd: returnLossUsd,
      totalLanded: totalLanded,
      landedPct: landedPct,
      channels: channels,
      primary: channels[inp.channel] || channels.dtc_shopify,
      best: channels[bestKey]
    };
  }

  function renderWaterfallSvg(m) {
    const svg = document.getElementById("waterfallSvg");
    if (!svg) return;
    const ch = m.primary;
    const segments = [
      { label: "FOB + Prep", val: m.fob + m.prep, color: "#0a0a0a" },
      { label: "Freight + Ins.", val: m.freightIns, color: "#374151" },
      { label: "Duty + VAT + MPF", val: m.dutyUsd + m.vatUsd + m.brokerageMpf, color: "#6b7280" },
      { label: "Channel Fees", val: ch.totalFees + m.returnLossUsd, color: "#9ca3af" },
      { label: "Ad CPA", val: ch.adCost, color: "#d1d5db" },
      { label: "Net Profit", val: Math.max(0, ch.netProfit), color: "#059669" }
    ];
    const total = segments.reduce(function (acc, s) { return acc + Math.max(0, s.val); }, 0) || 1;
    const barW = 560;
    let x = 20;
    let rects = "";
    let legend = "";

    segments.forEach(function (s, idx) {
      const w = Math.max(0, (Math.max(0, s.val) / total) * barW);
      if (w > 0.5) {
        rects += '<rect x="' + x.toFixed(1) + '" y="22" width="' + w.toFixed(1) + '" height="34" fill="' + s.color + '" />';
      }
      x += w;
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const lx = 20 + col * 192;
      const ly = 78 + row * 24;
      legend += '<rect x="' + lx + '" y="' + (ly - 9) + '" width="10" height="10" rx="2" fill="' + s.color + '" />';
      legend += '<text x="' + (lx + 15) + '" y="' + ly + '" font-family="Inter,system-ui,sans-serif" font-size="11" fill="#374151">'
        + s.label + ': ' + fmtUsd(s.val) + '</text>';
    });

    svg.innerHTML =
      '<rect x="0" y="0" width="600" height="122" rx="10" fill="#fafafa" stroke="#e5e7eb" />' +
      '<clipPath id="barClip"><rect x="20" y="22" width="560" height="34" rx="6" /></clipPath>' +
      '<g clip-path="url(#barClip)">' + rects + '</g>' +
      legend;
  }

  function readInputs() {
    return {
      origin: (document.getElementById("lcOrigin") || {}).value || "CN",
      dest: (document.getElementById("lcDest") || {}).value || "US",
      category: (document.getElementById("lcCategory") || {}).value || "apparel",
      channel: (document.getElementById("lcChannel") || {}).value || "dtc_shopify",
      price: numVal("lcPrice", 78),
      fob: numVal("lcFob", 18),
      freight: numVal("lcFreight", 4.5),
      prep: numVal("lcPrep", 1.5),
      returnPct: numVal("lcReturnPct", 8),
      adSpend: numVal("lcAdSpend", 16),
      shockPct: numVal("lcShockPct", 0)
    };
  }

  let lastModel = null;
  let lastShockModel = null;

  function render() {
    const inp = readInputs();
    const shockLabel = document.getElementById("lcShockVal");
    if (shockLabel) shockLabel.textContent = "+" + inp.shockPct.toFixed(0) + "%";

    const m = computeModel(inp, 0);
    const mShock10 = computeModel(inp, 10);
    lastModel = m;
    lastShockModel = mShock10;

    const setText = function (id, txt) {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("kpiLanded", fmtUsd(m.totalLanded));
    setText("kpiLandedPct", m.landedPct.toFixed(1) + "% of retail");
    setText("kpiMargin", m.primary.netMarginPct.toFixed(1) + "%");
    setText("kpiProfit", fmtUsd(m.primary.netProfit) + " / unit (" + m.primary.label + ")");
    setText("kpiRoas", m.primary.beRoas ? m.primary.beRoas.toFixed(2) + "x" : "Unprofitable");
    setText("kpiMaxCpa", "Max CPA: " + fmtUsd(m.primary.maxCpa));
    setText("kpiShock10", mShock10.primary.netMarginPct.toFixed(1) + "%");
    setText("kpiBestCh", "Best: " + m.best.label + " (" + m.best.netMarginPct.toFixed(1) + "%)");

    const marginEl = document.getElementById("kpiMargin");
    if (marginEl) {
      marginEl.style.color = m.primary.netMarginPct >= 15 ? "#059669" : (m.primary.netMarginPct < 0 ? "#dc2626" : "#0a0a0a");
    }

    const corrBox = document.getElementById("corridorSummary");
    if (corrBox) {
      corrBox.textContent =
        m.origin + " -> " + m.dest + " | " + m.hsChapter +
        " | Eff. Duty: " + m.effDutyPct.toFixed(2) + "% (" + fmtUsd(m.dutyUsd) + ")" +
        " | Import VAT/GST: " + m.vatPct.toFixed(1) + "% (" + fmtUsd(m.vatUsd) + ")" +
        " | Brokerage/MPF: " + fmtUsd(m.brokerageMpf) +
        " | De Minimis: " + (m.deMinimisEligible ? "ELIGIBLE" : "NOT ELIGIBLE") +
        " — " + m.ruleNote;
    }

    const tbody = document.getElementById("channelTableBody");
    if (tbody) {
      tbody.innerHTML = "";
      Object.keys(m.channels).forEach(function (k) {
        const ch = m.channels[k];
        const tr = document.createElement("tr");
        if (k === m.best.key) tr.className = "best-row";
        const badge = k === m.best.key ? ' <span class="best-tag">BEST</span>' : "";
        const marginColor = ch.netMarginPct >= 15 ? "#059669" : (ch.netMarginPct < 0 ? "#dc2626" : "#0a0a0a");
        tr.innerHTML =
          "<td><strong>" + ch.label + "</strong>" + badge + "</td>" +
          "<td>" + fmtUsd(ch.refFee + ch.payFee) + "</td>" +
          "<td>" + fmtUsd(ch.fulfillFee) + "</td>" +
          "<td>" + fmtUsd(ch.adCost) + "</td>" +
          "<td><strong>" + fmtUsd(ch.netProfit) + "</strong></td>" +
          '<td style="font-weight:800;color:' + marginColor + ';">' + ch.netMarginPct.toFixed(1) + "%</td>" +
          "<td>" + (ch.beRoas ? ch.beRoas.toFixed(2) + "x" : "N/A") + "</td>" +
          "<td>" + fmtUsd(ch.maxCpa) + "</td>";
        tbody.appendChild(tr);
      });
    }

    renderWaterfallSvg(m);
  }

  function showToast(msg) {
    const el = document.getElementById("lcToast");
    if (el) el.textContent = msg;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    if (!lastModel) return;
    const m = lastModel;
    const lines = [
      "Channel,Origin,Destination,HS_Chapter,Retail_USD,Total_Landed_USD,Duty_USD,VAT_GST_USD,Channel_Fees_USD,Ad_CPA_USD,Net_Profit_USD,Net_Margin_Pct,Breakeven_ROAS,Max_CPA_USD"
    ];
    Object.keys(m.channels).forEach(function (k) {
      const ch = m.channels[k];
      lines.push([
        '"' + ch.label + '"',
        m.origin,
        m.dest,
        '"' + m.hsChapter + '"',
        m.price.toFixed(2),
        m.totalLanded.toFixed(2),
        m.dutyUsd.toFixed(2),
        m.vatUsd.toFixed(2),
        ch.totalFees.toFixed(2),
        ch.adCost.toFixed(2),
        ch.netProfit.toFixed(2),
        ch.netMarginPct.toFixed(2),
        ch.beRoas ? ch.beRoas.toFixed(2) : "N/A",
        ch.maxCpa.toFixed(2)
      ].join(","));
    });
    downloadFile("sitepulse-landed-cost-margin-matrix.csv", "\uFEFF" + lines.join("\n") + "\n", "text/csv;charset=utf-8");
    showToast("Downloaded UTF-8 BOM CSV (Excel-ready).");
  }

  function exportMarkdown() {
    if (!lastModel || !lastShockModel) return;
    const m = lastModel;
    const md = [
      "# Cross-Border Landed Cost & Channel Margin Memo",
      "",
      "- **Corridor:** " + m.origin + " -> " + m.dest + " (" + m.hsChapter + ")",
      "- **Retail Price:** " + fmtUsd(m.price) + " | **Total Landed Cost:** " + fmtUsd(m.totalLanded) + " (" + m.landedPct.toFixed(1) + "%)",
      "- **Duty:** " + m.effDutyPct.toFixed(2) + "% (" + fmtUsd(m.dutyUsd) + ") | **Import VAT/GST:** " + m.vatPct.toFixed(1) + "% (" + fmtUsd(m.vatUsd) + ") | **Brokerage/MPF:** " + fmtUsd(m.brokerageMpf),
      "- **Primary Channel:** " + m.primary.label + " — Net Profit " + fmtUsd(m.primary.netProfit) + " (" + m.primary.netMarginPct.toFixed(1) + "%) | Break-Even ROAS: " + (m.primary.beRoas ? m.primary.beRoas.toFixed(2) + "x" : "N/A"),
      "- **+10pp Tariff Shock Margin:** " + lastShockModel.primary.netMarginPct.toFixed(1) + "% | **Best Channel:** " + m.best.label + " (" + m.best.netMarginPct.toFixed(1) + "%)",
      "",
      "> Planning estimates generated locally via SitePulse Digital (https://sitepulsedigital.com/tools/landed-cost-tariff-margin-calculator.html). Not formal customs brokerage or tax advice."
    ].join("\n");
    downloadFile("sitepulse-sourcing-margin-memo.md", md + "\n", "text/markdown;charset=utf-8");
    showToast("Downloaded Markdown Sourcing Memo.");
  }

  function copyJson() {
    if (!lastModel || !lastShockModel) return;
    const payload = JSON.stringify({
      corridor: lastModel.origin + "->" + lastModel.dest,
      hs_chapter: lastModel.hsChapter,
      retail_price_usd: lastModel.price,
      total_landed_cost_usd: lastModel.totalLanded,
      estimated_duty_rate_pct: lastModel.effDutyPct,
      import_vat_gst_rate_pct: lastModel.vatPct,
      primary_channel: lastModel.primary,
      best_channel: lastModel.best.key,
      tariff_shock_plus_10pct_margin_pct: lastShockModel.primary.netMarginPct,
      channels: lastModel.channels
    }, null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(function () {
        showToast("Copied JSON model to clipboard.");
      }).catch(function () {
        showToast("Clipboard unavailable; use CSV/Markdown export.");
      });
    } else {
      showToast("Clipboard unavailable; use CSV/Markdown export.");
    }
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    const map = {
      lcOrigin: p.origin,
      lcDest: p.dest,
      lcCategory: p.category,
      lcChannel: p.channel,
      lcPrice: p.price,
      lcFob: p.fob,
      lcFreight: p.freight,
      lcPrep: p.prep,
      lcReturnPct: p.returnPct,
      lcAdSpend: p.adSpend,
      lcShockPct: p.shockPct
    };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.value = String(map[id]);
    });
    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-preset") === key);
    });
    render();
  }

  function init() {
    const ids = ["lcOrigin", "lcDest", "lcCategory", "lcChannel", "lcPrice", "lcFob", "lcFreight", "lcPrep", "lcReturnPct", "lcAdSpend", "lcShockPct"];
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", render);
        el.addEventListener("change", render);
      }
    });
    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyPreset(btn.getAttribute("data-preset"));
      });
    });
    const csvBtn = document.getElementById("btnExportCsv");
    if (csvBtn) csvBtn.addEventListener("click", exportCsv);
    const mdBtn = document.getElementById("btnExportMd");
    if (mdBtn) mdBtn.addEventListener("click", exportMarkdown);
    const jsonBtn = document.getElementById("btnCopyJson");
    if (jsonBtn) jsonBtn.addEventListener("click", copyJson);

    render();
  }

  if (typeof window !== "undefined") {
    window.SitePulseLandedCost = { computeModel: computeModel, CATEGORY_PROFILES: CATEGORY_PROFILES, DEST_RULES: DEST_RULES, CHANNELS: CHANNELS };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
