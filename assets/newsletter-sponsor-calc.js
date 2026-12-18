/**
 * SitePulse Digital — M41 Newsletter Sponsor ROI & CPM Estimator
 * Pure vanilla JS ($0 server cost), parity-locked to ventures/newsletter_engine/sponsor_manager.py
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SitePulseSponsorCalc = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SPONSOR_TIERS = {
    primary_headline: {
      id: "primary_headline",
      name: "Primary Issue Sponsor",
      priceUsd: 499,
      issues: 1,
      defaultCtrPct: 2.8,
      placement: "Top-of-issue hero spotlight + UTM button + Web/RSS archive",
    },
    deep_dive_tool: {
      id: "deep_dive_tool",
      name: "Tool & API Spotlight",
      priceUsd: 299,
      issues: 1,
      defaultCtrPct: 1.9,
      placement: "Mid-issue placement beside SaaS Pricing Diffs",
    },
    classified_link: {
      id: "classified_link",
      name: "Classified Link Slot",
      priceUsd: 199,
      issues: 1,
      defaultCtrPct: 1.2,
      placement: "40-word high-intent link below 8-vertical benchmark table",
    },
    monthly_takeover: {
      id: "monthly_takeover",
      name: "4-Issue Monthly Takeover",
      priceUsd: 1499,
      issues: 4,
      defaultCtrPct: 3.1,
      placement: "4x consecutive Primary Issue placements (saves $497)",
    },
  };

  function calculateSponsorRoi(opts) {
    const tier = SPONSOR_TIERS[opts.tierId] || SPONSOR_TIERS.primary_headline;
    const impressionsPerIssue = Math.max(500, Math.min(250000, Number(opts.impressionsPerIssue) || 5000));
    const ctrPct = Math.max(0.3, Math.min(12.0, Number(opts.ctrPct) || tier.defaultCtrPct));
    const landingConvPct = Math.max(0.5, Math.min(30.0, Number(opts.landingConvPct) || 6.0));
    const customerLtvUsd = Math.max(50, Math.min(100000, Number(opts.customerLtvUsd) || 1200));

    const totalImpressions = impressionsPerIssue * tier.issues;
    const estClicks = Math.max(1, Math.round(totalImpressions * (ctrPct / 100)));
    const estLeads = Math.max(1, Math.round(estClicks * (landingConvPct / 100)));
    const estCustomers = Math.max(0.2, Number((estLeads * 0.2).toFixed(2)));
    const estRevenueUsd = Math.round(estCustomers * customerLtvUsd);
    const effectiveCpm = Number(((tier.priceUsd / totalImpressions) * 1000).toFixed(2));
    const effectiveCpc = Number((tier.priceUsd / estClicks).toFixed(2));
    const roiMultiple = Number((estRevenueUsd / tier.priceUsd).toFixed(2));
    const breakEvenDeals = Number((tier.priceUsd / customerLtvUsd).toFixed(2));

    const subject = encodeURIComponent(
      `SitePulse Data Briefing Sponsorship — ${tier.name} ($${tier.priceUsd})`
    );
    const body = encodeURIComponent(
      `Hi SitePulse Digital,\n\nWe would like to book the ${tier.name} ($${tier.priceUsd}) placement.\n` +
        `Target audience reach modeled: ${totalImpressions.toLocaleString()} impressions across ${tier.issues} issue(s).\n` +
        `Brand URL:\nPreferred issue week:\nOne-line product pitch:\n`
    );

    return {
      tierId: tier.id,
      tierName: tier.name,
      priceUsd: tier.priceUsd,
      issues: tier.issues,
      totalImpressions,
      estClicks,
      estLeads,
      estCustomers,
      estRevenueUsd,
      effectiveCpm,
      effectiveCpc,
      roiMultiple,
      breakEvenDeals,
      mailtoHref: `mailto:vito@sitepulsedigital.com?subject=${subject}&body=${body}`,
    };
  }

  function mount() {
    if (typeof document === "undefined") return;
    const tierEl = document.getElementById("spTier");
    const impEl = document.getElementById("spImpressions");
    const ctrEl = document.getElementById("spCtr");
    const convEl = document.getElementById("spConv");
    const ltvEl = document.getElementById("spLtv");
    if (!tierEl || !impEl || !ctrEl || !convEl || !ltvEl) return;

    function sync(updateCtrFromTier) {
      const tier = SPONSOR_TIERS[tierEl.value] || SPONSOR_TIERS.primary_headline;
      if (updateCtrFromTier) {
        ctrEl.value = String(tier.defaultCtrPct);
      }
      const res = calculateSponsorRoi({
        tierId: tierEl.value,
        impressionsPerIssue: impEl.value,
        ctrPct: ctrEl.value,
        landingConvPct: convEl.value,
        customerLtvUsd: ltvEl.value,
      });

      const setText = function (id, val) {
        const node = document.getElementById(id);
        if (node) node.textContent = val;
      };
      setText("spImpressionsVal", Number(impEl.value).toLocaleString());
      setText("spCtrVal", `${Number(ctrEl.value).toFixed(1)}%`);
      setText("spConvVal", `${Number(convEl.value).toFixed(1)}%`);
      setText("spLtvVal", `$${Number(ltvEl.value).toLocaleString()}`);

      setText("outPrice", `$${res.priceUsd.toLocaleString()}`);
      setText("outClicks", res.estClicks.toLocaleString());
      setText("outCpc", `$${res.effectiveCpc.toFixed(2)}`);
      setText("outCpm", `$${res.effectiveCpm.toFixed(2)}`);
      setText("outLeads", res.estLeads.toLocaleString());
      setText("outRevenue", `$${res.estRevenueUsd.toLocaleString()}`);
      setText("outRoi", `${res.roiMultiple.toFixed(1)}x`);
      setText("outBreakEven", `${res.breakEvenDeals.toFixed(2)} deals`);

      const cta = document.getElementById("spBookCta");
      if (cta) {
        cta.setAttribute("href", res.mailtoHref);
        cta.textContent = `Reserve ${res.tierName} ($${res.priceUsd.toLocaleString()}) →`;
      }
    }

    tierEl.addEventListener("change", function () { sync(true); });
    [impEl, ctrEl, convEl, ltvEl].forEach(function (el) {
      el.addEventListener("input", function () { sync(false); });
    });
    sync(true);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount);
    } else {
      mount();
    }
  }

  return { SPONSOR_TIERS, calculateSponsorRoi, mount };
});
