/* SitePulse Digital — High-Commission B2B Stack & Partner Commission Calculator (M43) */
(function () {
  "use strict";

  const MODULES = {
    apify: {
      name: "Apify Cloud + SitePulse PPE",
      leanBase: 19,
      leanPerBrand: 3,
      legacyPerBrand: 149,
      recurPct: 0.20,
      cpaUsd: 0,
    },
    beehiiv: {
      name: "Beehiiv Data Newsletter",
      leanBase: 39,
      leanPerBrand: 2,
      legacyPerBrand: 99,
      recurPct: 0.50,
      cpaUsd: 0,
    },
    n8n: {
      name: "n8n Workflow Automation",
      leanBase: 20,
      leanPerBrand: 0,
      legacyPerBrand: 69,
      recurPct: 0.30,
      cpaUsd: 0,
    },
    shopify: {
      name: "Shopify + App Store (0% <$1M)",
      leanBase: 29,
      leanPerBrand: 29,
      legacyPerBrand: 199,
      recurPct: 0.20,
      cpaUsd: 0,
    },
    vultr: {
      name: "Vultr 24/7 Cloud Compute",
      leanBase: 12,
      leanPerBrand: 2,
      legacyPerBrand: 60,
      recurPct: 0,
      cpaUsd: 100,
    },
    zoho: {
      name: "Zoho Authenticated Email",
      leanBase: 1.25,
      leanPerBrand: 1.25,
      legacyPerBrand: 18,
      recurPct: 0.15,
      cpaUsd: 0,
    },
    cloudflare: {
      name: "Cloudflare Edge & DNS ($0)",
      leanBase: 0,
      leanPerBrand: 0,
      legacyPerBrand: 45,
      recurPct: 0,
      cpaUsd: 0,
    },
    printify: {
      name: "Printify POD Fulfillment ($0 Inv)",
      leanBase: 0,
      leanPerBrand: 0,
      legacyPerBrand: 85,
      recurPct: 0.05,
      cpaUsd: 0,
    },
  };

  function initStackPartnersHub() {
    const partnerTable = document.getElementById("partnerTable");
    if (!partnerTable) return;

    let calcMode = "buyer";
    let lastSummaryText = "";

    // 1. Matrix category filter chips
    const filterButtons = document.querySelectorAll("[data-partner-filter]");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filterVal = btn.getAttribute("data-partner-filter") || "all";
        partnerTable.querySelectorAll("tbody tr").forEach((row) => {
          const tags = (row.getAttribute("data-tags") || "").split(/\s+/);
          row.style.display = filterVal === "all" || tags.includes(filterVal) ? "" : "none";
        });
      });
    });

    // DOM lookups for dual-mode calculator
    const panelBuyerCtrl = document.getElementById("panelBuyerControls");
    const panelBuyerOut = document.getElementById("panelBuyerOutputs");
    const panelPartnerCtrl = document.getElementById("panelPartnerControls");
    const panelPartnerOut = document.getElementById("panelPartnerOutputs");

    const rngBrands = document.getElementById("rngStackBrands");
    const lblBrands = document.getElementById("lblStackBrands");
    const outLean = document.getElementById("outLeanMonthly");
    const outLegacy = document.getElementById("outLegacyMonthly");
    const outSavings = document.getElementById("outAnnualSavings");
    const outSavePct = document.getElementById("outSavingsPct");

    const rngRef = document.getElementById("rngRefPerMonth");
    const lblRef = document.getElementById("lblRefPerMonth");
    const rngSpend = document.getElementById("rngAvgSpend");
    const lblSpend = document.getElementById("lblAvgSpend");
    const rngRet = document.getElementById("rngRetentionMo");
    const lblRet = document.getElementById("lblRetentionMo");

    const outYear1 = document.getElementById("outYear1Comm");
    const outM12 = document.getElementById("outM12Mrr");
    const outLtv = document.getElementById("outLtvPayout");
    const outRate = document.getElementById("outBlendedRate");

    const ctaEl = document.getElementById("stackCalcCta");
    const toastEl = document.getElementById("stackCopyToast");
    const copyBtn = document.getElementById("btnCopyStackSummary");

    function getSelectedModules() {
      const selected = [];
      document.querySelectorAll(".stack-mod-chk").forEach((cb) => {
        if (cb.checked) {
          const key = cb.getAttribute("data-mod") || "";
          if (MODULES[key]) selected.push({ key, ...MODULES[key] });
        }
      });
      return selected.length ? selected : [{ key: "apify", ...MODULES.apify }];
    }

    function updateCalculator() {
      const mods = getSelectedModules();
      const modNames = mods.map((m) => m.name).join(" + ");

      if (panelBuyerCtrl && panelBuyerOut && panelPartnerCtrl && panelPartnerOut) {
        panelBuyerCtrl.style.display = calcMode === "buyer" ? "" : "none";
        panelBuyerOut.style.display = calcMode === "buyer" ? "" : "none";
        panelPartnerCtrl.style.display = calcMode === "partner" ? "" : "none";
        panelPartnerOut.style.display = calcMode === "partner" ? "" : "none";
      }

      if (calcMode === "buyer") {
        const brands = Math.max(1, parseInt(rngBrands.value, 10) || 1);
        lblBrands.textContent = `${brands} domain${brands > 1 ? "s" : ""} / brand${brands > 1 ? "s" : ""}`;

        let leanMo = 0;
        let legacyMo = 0;
        mods.forEach((m) => {
          leanMo += m.leanBase + Math.max(0, brands - 1) * m.leanPerBrand;
          legacyMo += brands * m.legacyPerBrand;
        });

        const leanRounded = Math.round(leanMo);
        const legacyRounded = Math.max(leanRounded, Math.round(legacyMo));
        const annualSaved = Math.max(0, (legacyRounded - leanRounded) * 12);
        const pct = legacyRounded > 0 ? Math.round(((legacyRounded - leanRounded) / legacyRounded) * 100) : 0;

        outLean.textContent = `$${leanRounded.toLocaleString()}/mo`;
        outLegacy.textContent = `$${legacyRounded.toLocaleString()}/mo`;
        outSavings.textContent = `$${annualSaved.toLocaleString()}/yr`;
        outSavePct.textContent = `${pct}% lean cost reduction`;

        lastSummaryText =
          `SitePulse Lean Partner Stack (${brands} domains)\n` +
          `Selected Stack: ${modNames}\n` +
          `Lean Monthly Stack: $${leanRounded.toLocaleString()}/mo vs Legacy SaaS $${legacyRounded.toLocaleString()}/mo\n` +
          `Estimated Annual Savings: $${annualSaved.toLocaleString()}/yr (${pct}% reduction)\n` +
          `Full Guide: https://sitepulsedigital.com/compare/stack-partners.html`;

        if (ctaEl) {
          if (mods.some((m) => m.key === "n8n" || m.key === "apify")) {
            ctaEl.textContent = "Deploy $49 Agency Automation Kit \u2192";
            ctaEl.setAttribute("href", "https://sitepulsedigital.gumroad.com/l/ai-lead-audit-kit");
            ctaEl.setAttribute("target", "_blank");
          } else {
            ctaEl.textContent = "Launch 23 Zero-Proxy Apify APIs \u2192";
            ctaEl.setAttribute("href", "https://apify.com/sitepulsedigital");
            ctaEl.setAttribute("target", "_blank");
          }
        }
      } else {
        const refPerMo = Math.max(1, parseInt(rngRef.value, 10) || 4);
        const avgSpend = Math.max(19, parseInt(rngSpend.value, 10) || 99);
        const retention = Math.max(3, parseInt(rngRet.value, 10) || 12);

        lblRef.textContent = `${refPerMo} referral${refPerMo > 1 ? "s" : ""} / mo`;
        lblSpend.textContent = `$${avgSpend}/mo avg stack spend`;
        lblRet.textContent = `${retention} months retention`;

        const recurMods = mods.filter((m) => m.recurPct > 0);
        const blendedPct = recurMods.length
          ? recurMods.reduce((sum, m) => sum + m.recurPct, 0) / recurMods.length
          : 0.20;
        const cpaPerRef = mods.reduce((sum, m) => sum + m.cpaUsd, 0);

        const activeClientsM12 = Math.min(retention, 12) * refPerMo;
        const m12Mrr = Math.round(activeClientsM12 * avgSpend * blendedPct);

        let year1Total = 0;
        for (let m = 1; m <= 12; m += 1) {
          const activeInMonth = Math.min(m, retention) * refPerMo;
          year1Total += activeInMonth * avgSpend * blendedPct + refPerMo * cpaPerRef;
        }
        year1Total = Math.round(year1Total);
        const ltvPerClient = Math.round(avgSpend * blendedPct * retention + cpaPerRef);
        const pctLabel = Math.round(blendedPct * 100);

        outYear1.textContent = `$${year1Total.toLocaleString()}`;
        outM12.textContent = `$${m12Mrr.toLocaleString()}/mo`;
        outLtv.textContent = `$${ltvPerClient.toLocaleString()}`;
        outRate.textContent = `${pctLabel}% recurring + $${cpaPerRef} CPA`;

        lastSummaryText =
          `SitePulse Partner Recurring Commission Model\n` +
          `Programs: ${modNames}\n` +
          `Volume: ${refPerMo}/mo @ $${avgSpend}/mo avg spend (${retention}m retention)\n` +
          `Month-12 Recurring Payout: $${m12Mrr.toLocaleString()}/mo | Year-1 Total: $${year1Total.toLocaleString()} | LTV/Referral: $${ltvPerClient.toLocaleString()}\n` +
          `Compare Matrix: https://sitepulsedigital.com/compare/stack-partners.html`;

        if (ctaEl) {
          const subj = encodeURIComponent(`Partner Stack Co-Marketing & Affiliate Brief (${pctLabel}% avg recurring)`);
          const body = encodeURIComponent(lastSummaryText);
          ctaEl.textContent = "Partner With SitePulse (mailto) \u2192";
          ctaEl.setAttribute("href", `mailto:vito@sitepulsedigital.com?subject=${subj}&body=${body}`);
          ctaEl.removeAttribute("target");
        }
      }
    }

    document.querySelectorAll("[data-calc-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-calc-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        calcMode = btn.getAttribute("data-calc-mode") || "buyer";
        updateCalculator();
      });
    });

    document.querySelectorAll(".stack-mod-chk").forEach((cb) => {
      cb.addEventListener("change", updateCalculator);
    });
    [rngBrands, rngRef, rngSpend, rngRet].forEach((el) => {
      if (el) el.addEventListener("input", updateCalculator);
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastSummaryText);
          if (toastEl) toastEl.textContent = "Copied stack & ROI summary to clipboard.";
        } catch (_err) {
          if (toastEl) toastEl.textContent = "Clipboard unavailable; copy metrics directly above.";
        }
      });
    }

    updateCalculator();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStackPartnersHub);
  } else {
    initStackPartnersHub();
  }
})();
