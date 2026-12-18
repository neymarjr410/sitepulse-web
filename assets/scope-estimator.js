/* SitePulse Digital — Shared Interactive Scope & ROI Estimator ($299 / $499 / $1,500 / $99-500/mo) */
(function () {
  "use strict";

  const SCOPE_TIERS = {
    express299: {
      id: "express299",
      label: "24h Express Deliverability & AI-Search Fix",
      oneTime: 299,
      turnaround: "24 hours (zero-call)",
      liftPct: 0.08,
      summary: "SPF/DKIM/DMARC p=quarantine/reject + /llms.txt + RFC 9309 AI robots.txt + verified before/after proof",
    },
    wcag499: {
      id: "wcag499",
      label: "WCAG 2.2 AA & ADA Code Quick-Fix",
      oneTime: 499,
      turnaround: "48 hours (source-code PR)",
      liftPct: 0.06,
      summary: "True HTML/CSS/ARIA remediation (alt text, labels, contrast, keyboard focus, EU AI Act Art. 50) — zero JS overlay",
    },
    sprint1500: {
      id: "sprint1500",
      label: "48h Full Deliverability + GEO + Schema + CRO Sprint",
      oneTime: 1500,
      turnaround: "48 hours (end-to-end)",
      liftPct: 0.16,
      summary: "Complete DNS auth, /llms.txt + full Organization/Product/FAQ JSON-LD @graph, Core Web Vitals & conversion fixes",
    },
  };

  function getMonitoringTier(domains) {
    if (domains <= 5) {
      return { monthly: 99, label: "Starter Monitoring ($99/mo · up to 5 domains)" };
    }
    if (domains <= 25) {
      return { monthly: 299, label: "Growth Monitoring ($299/mo · up to 25 domains)" };
    }
    return { monthly: 500, label: "Agency White-Label ($500/mo · 100+ domains)" };
  }

  function initScopeEstimator() {
    const root = document.getElementById("scopeEstimator");
    if (!root) return;

    const selPkg = document.getElementById("scopePackage");
    const chkMrr = document.getElementById("scopeIncludeMrr");
    const rngDomains = document.getElementById("scopeDomains");
    const rngLeads = document.getElementById("scopeLeads");
    const rngLtv = document.getElementById("scopeLtv");

    const lblDomains = document.getElementById("scopeDomainsVal");
    const lblLeads = document.getElementById("scopeLeadsVal");
    const lblLtv = document.getElementById("scopeLtvVal");

    const outOneTime = document.getElementById("scopeOutOneTime");
    const outOneTimeNote = document.getElementById("scopeOutOneTimeNote");
    const outMrr = document.getElementById("scopeOutMrr");
    const outMrrNote = document.getElementById("scopeOutMrrNote");
    const outRecovered = document.getElementById("scopeOutRecovered");
    const outPayback = document.getElementById("scopeOutPayback");
    const outAnnualRoi = document.getElementById("scopeOutAnnualRoi");
    const outDeliverables = document.getElementById("scopeOutDeliverables");
    const ctaMail = document.getElementById("scopeBookCta");
    const btnCopy = document.getElementById("scopeCopyBtn");

    if (!selPkg || !chkMrr || !rngDomains || !rngLeads || !rngLtv) return;

    let lastBriefText = "";

    function update() {
      const tier = SCOPE_TIERS[selPkg.value] || SCOPE_TIERS.express299;
      const domains = Math.max(1, parseInt(rngDomains.value, 10) || 1);
      const leads = Math.max(5, parseInt(rngLeads.value, 10) || 40);
      const ltv = Math.max(100, parseInt(rngLtv.value, 10) || 1200);
      const includeMrr = Boolean(chkMrr.checked);
      const mrrTier = getMonitoringTier(domains);

      const oneTimeCost = tier.oneTime;
      const monthlyMrr = includeMrr ? mrrTier.monthly : 0;
      const yearOneCost = oneTimeCost + monthlyMrr * 12;

      // Conservative 25% close rate on recovered/incremental inbound enquiries
      const recoveredLeadsPerMo = Math.max(0.5, leads * tier.liftPct);
      const monthlyRecoveredRev = Math.round(recoveredLeadsPerMo * 0.25 * ltv);
      const annualRecoveredRev = monthlyRecoveredRev * 12;
      const paybackDays = monthlyRecoveredRev > 0
        ? Math.max(1, Math.round((oneTimeCost / monthlyRecoveredRev) * 30))
        : 365;
      const annualRoiPct = yearOneCost > 0
        ? Math.round(((annualRecoveredRev - yearOneCost) / yearOneCost) * 100)
        : 0;

      if (lblDomains) lblDomains.textContent = `${domains} domain${domains > 1 ? "s" : ""}`;
      if (lblLeads) lblLeads.textContent = `${leads.toLocaleString()} leads/mo`;
      if (lblLtv) lblLtv.textContent = `$${ltv.toLocaleString()} LTV`;

      if (outOneTime) outOneTime.textContent = `$${oneTimeCost.toLocaleString()}`;
      if (outOneTimeNote) outOneTimeNote.textContent = `${tier.turnaround}`;
      if (outMrr) outMrr.textContent = includeMrr ? `$${monthlyMrr}/mo` : "$0/mo";
      if (outMrrNote) {
        outMrrNote.textContent = includeMrr
          ? mrrTier.label
          : "Optional — add weekly 8-monitor diff alerts";
      }
      if (outRecovered) outRecovered.textContent = `$${monthlyRecoveredRev.toLocaleString()}/mo`;
      if (outPayback) {
        outPayback.textContent = paybackDays <= 90 ? `~${paybackDays} days` : `${Math.round(paybackDays / 30)} mos`;
      }
      if (outAnnualRoi) {
        outAnnualRoi.textContent = annualRoiPct >= 0 ? `+${annualRoiPct.toLocaleString()}%` : `${annualRoiPct}%`;
      }
      if (outDeliverables) {
        outDeliverables.textContent = tier.summary + (includeMrr ? ` + ${mrrTier.label}` : "");
      }

      const subject = `SitePulse Scope Request: ${tier.label} ($${oneTimeCost})${includeMrr ? ` + $${monthlyMrr}/mo Monitoring` : ""}`;
      lastBriefText = [
        "Hi SitePulse Digital,",
        "",
        `Selected Package: ${tier.label} ($${oneTimeCost} one-time, ${tier.turnaround})`,
        `Weekly Diff Monitoring: ${includeMrr ? mrrTier.label : "Not selected ($0/mo)"}`,
        `Domains in Scope: ${domains}`,
        `Est. Inbound Leads/Month: ${leads} (Avg Client LTV: $${ltv.toLocaleString()})`,
        `Deliverables: ${tier.summary}`,
        "",
        "Primary Domain(s) to audit & fix:",
        "- https://",
      ].join("\n");

      if (ctaMail) {
        ctaMail.href =
          "mailto:vito@sitepulsedigital.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(lastBriefText);
        ctaMail.textContent = includeMrr
          ? `Book $${oneTimeCost.toLocaleString()} Fix + $${monthlyMrr}/mo \u2192`
          : `Book $${oneTimeCost.toLocaleString()} Fixed-Price Scope \u2192`;
      }
    }

    [selPkg, chkMrr, rngDomains, rngLeads, rngLtv].forEach((el) => {
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });

    if (btnCopy) {
      btnCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastBriefText);
          btnCopy.textContent = "Scope Brief Copied \u2713";
          setTimeout(() => {
            btnCopy.textContent = "Copy Scope Brief";
          }, 2000);
        } catch (_err) {
          btnCopy.textContent = "Use Email Button \u2192";
        }
      });
    }

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScopeEstimator);
  } else {
    initScopeEstimator();
  }
})();
