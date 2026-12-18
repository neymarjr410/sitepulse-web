/* SitePulse Digital — Interactive Monitoring MRR ROI Estimator ($99 / $299 / $500/mo)
 * Parity-locked to ventures/monitoring_mrr/plans.py (3 tiers, 8 zero-proxy monitors).
 */
(function () {
  "use strict";

  const MRR_PLANS = {
    starter: {
      slug: "starter",
      name: "Starter Monitoring",
      priceUsd: 99,
      maxTargets: 5,
      checkIntervalHours: 168,
      cadenceLabel: "Weekly (168h)",
      alertThreshold: "CRITICAL",
      webhookAlerts: false,
      whiteLabel: false,
      allowedMonitors: ["dmarc", "security", "wcag", "rdap", "ai_crawlers"],
      summary: "Up to 5 targets monitored weekly across DMARC, SSL/SOC2, WCAG, RDAP & AI Crawler policy + instant CRITICAL email alerts.",
    },
    growth: {
      slug: "growth",
      name: "Growth Monitoring",
      priceUsd: 299,
      maxTargets: 25,
      checkIntervalHours: 24,
      cadenceLabel: "Daily (24h)",
      alertThreshold: "HIGH+",
      webhookAlerts: true,
      whiteLabel: false,
      allowedMonitors: ["dmarc", "security", "pricing", "changelog", "wcag", "rdap", "ai_crawlers", "status_sla"],
      summary: "Up to 25 targets monitored daily across all 8 monitors (incl. Competitor Pricing, Changelog & Status SLA) + signed HTTPS webhooks.",
    },
    agency: {
      slug: "agency",
      name: "Agency White-Label",
      priceUsd: 500,
      maxTargets: 100,
      checkIntervalHours: 6,
      cadenceLabel: "Every 6h (4x/day)",
      alertThreshold: "HIGH+",
      webhookAlerts: true,
      whiteLabel: true,
      allowedMonitors: ["dmarc", "security", "pricing", "changelog", "wcag", "rdap", "ai_crawlers", "status_sla"],
      summary: "Up to 100 client/competitor targets monitored every 6h across all 8 monitors + white-label Concept B digests, client portal & signed webhooks.",
    },
  };

  const MONITOR_LABELS = {
    dmarc: "DMARC & Email Deliverability",
    security: "SSL & SOC2 Security Headers",
    wcag: "WCAG 2.2 AA & ADA Risk",
    rdap: "RDAP Domain Expiry & Registrar",
    ai_crawlers: "AI Crawler & /llms.txt Policy",
    pricing: "SaaS Pricing & Packaging",
    changelog: "SaaS Product Changelog",
    status_sla: "Vendor Status Page & SLA",
  };

  const GROWTH_ONLY_MONITORS = new Set(["pricing", "changelog", "status_sla"]);

  function fmtUsd(amount) {
    return "$" + Math.round(amount).toLocaleString("en-US");
  }

  function initMonitoringMrrEstimator() {
    const root = document.getElementById("mrrEstimatorRoot");
    if (!root) return;

    const btnInHouse = document.getElementById("mrrModeInHouse");
    const btnAgency = document.getElementById("mrrModeAgency");
    const rngTargets = document.getElementById("mrrTargets");
    const rngRate = document.getElementById("mrrHourlyRate");
    const rngRisk = document.getElementById("mrrRiskExposure");
    const rngResale = document.getElementById("mrrResalePrice");
    const chkWebhook = document.getElementById("mrrNeedWebhook");
    const chkWhiteLabel = document.getElementById("mrrNeedWhiteLabel");

    const rowInHouseRate = document.getElementById("mrrRowInHouseRate");
    const rowInHouseRisk = document.getElementById("mrrRowInHouseRisk");
    const rowAgencyResale = document.getElementById("mrrRowAgencyResale");

    const valTargets = document.getElementById("mrrTargetsVal");
    const valRate = document.getElementById("mrrHourlyRateVal");
    const valRisk = document.getElementById("mrrRiskExposureVal");
    const valResale = document.getElementById("mrrResalePriceVal");

    const outPlanBadge = document.getElementById("mrrOutPlanBadge");
    const outPlanName = document.getElementById("mrrOutPlanName");
    const outPlanPrice = document.getElementById("mrrOutPlanPrice");
    const outPlanMeta = document.getElementById("mrrOutPlanMeta");
    const outPrimaryLabel = document.getElementById("mrrOutPrimaryLabel");
    const outPrimaryBig = document.getElementById("mrrOutPrimaryBig");
    const outAnnualSub = document.getElementById("mrrOutAnnualSub");
    const outStat1Label = document.getElementById("mrrOutStat1Label");
    const outStat1Val = document.getElementById("mrrOutStat1Val");
    const outStat2Label = document.getElementById("mrrOutStat2Label");
    const outStat2Val = document.getElementById("mrrOutStat2Val");
    const outStat3Label = document.getElementById("mrrOutStat3Label");
    const outStat3Val = document.getElementById("mrrOutStat3Val");
    const outStat4Label = document.getElementById("mrrOutStat4Label");
    const outStat4Val = document.getElementById("mrrOutStat4Val");
    const outTierReason = document.getElementById("mrrOutTierReason");
    const outBookCta = document.getElementById("mrrBookCta");
    const outCopyBtn = document.getElementById("mrrCopyBriefBtn");

    const monitorChecks = Array.from(root.querySelectorAll('input[name="mrrMonitor"]'));
    const tierCards = {
      starter: document.getElementById("mrrTierCardStarter"),
      growth: document.getElementById("mrrTierCardGrowth"),
      agency: document.getElementById("mrrTierCardAgency"),
    };

    if (!rngTargets || !rngRate || !rngRisk || !rngResale) return;

    let mode = "inhouse";
    let lastBrief = "";

    function getSelectedMonitors() {
      const checked = monitorChecks.filter((el) => el.checked).map((el) => el.value);
      return checked.length ? checked : ["dmarc"];
    }

    function recommendPlan(targets, selectedMonitors, needWebhook, needWhiteLabel) {
      const hasGrowthMonitor = selectedMonitors.some((m) => GROWTH_ONLY_MONITORS.has(m));
      if (mode === "agency" || needWhiteLabel || targets > 25) {
        let reason = "Selected Agency ($500/mo): ";
        if (mode === "agency" || needWhiteLabel) {
          reason += "unlocks white-label Concept B digests, client portal, 6h cadence & up to 100 targets.";
        } else {
          reason += `${targets} targets exceeds Growth's 25-target limit (up to 100 targets, 6h cadence).`;
        }
        return { plan: MRR_PLANS.agency, reason };
      }
      if (targets > 5 || needWebhook || hasGrowthMonitor) {
        const triggers = [];
        if (targets > 5) triggers.push(`${targets} targets (>5 Starter limit)`);
        if (hasGrowthMonitor) triggers.push("Competitor Pricing / Changelog / Status SLA monitors");
        if (needWebhook) triggers.push("signed HTTPS Slack/PagerDuty webhooks");
        return {
          plan: MRR_PLANS.growth,
          reason: `Selected Growth ($299/mo): required for ${triggers.join(" + ")} with daily 24h checks.`,
        };
      }
      return {
        plan: MRR_PLANS.starter,
        reason: `Selected Starter ($99/mo): covers ${targets} target${targets > 1 ? "s" : ""} across core compliance monitors with weekly 168h digests + CRITICAL instant alerts.`,
      };
    }

    function setMode(nextMode) {
      mode = nextMode;
      if (btnInHouse) btnInHouse.className = mode === "inhouse" ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
      if (btnAgency) btnAgency.className = mode === "agency" ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
      if (rowInHouseRate) rowInHouseRate.style.display = mode === "inhouse" ? "" : "none";
      if (rowInHouseRisk) rowInHouseRisk.style.display = mode === "inhouse" ? "" : "none";
      if (rowAgencyResale) rowAgencyResale.style.display = mode === "agency" ? "" : "none";
      if (mode === "agency") {
        if (chkWhiteLabel) chkWhiteLabel.checked = true;
        if (parseInt(rngTargets.value, 10) < 12) rngTargets.value = "20";
      }
      update();
    }

    function update() {
      const targets = Math.max(1, Math.min(100, parseInt(rngTargets.value, 10) || 5));
      const hourlyRate = Math.max(40, parseInt(rngRate.value, 10) || 120);
      const riskExposure = Math.max(2000, parseInt(rngRisk.value, 10) || 18000);
      const resalePrice = Math.max(29, parseInt(rngResale.value, 10) || 99);
      const needWebhook = Boolean(chkWebhook && chkWebhook.checked);
      const needWhiteLabel = Boolean(chkWhiteLabel && chkWhiteLabel.checked);
      const selectedMonitors = getSelectedMonitors();

      const { plan, reason } = recommendPlan(targets, selectedMonitors, needWebhook, needWhiteLabel);

      if (valTargets) {
        valTargets.textContent = mode === "agency"
          ? `${targets} client domain${targets > 1 ? "s" : ""}`
          : `${targets} target${targets > 1 ? "s" : ""}`;
      }
      if (valRate) valRate.textContent = `${fmtUsd(hourlyRate)} / hr`;
      if (valRisk) valRisk.textContent = `${fmtUsd(riskExposure)} / incident`;
      if (valResale) valResale.textContent = `${fmtUsd(resalePrice)} / client / mo`;

      if (outPlanBadge) outPlanBadge.textContent = `${plan.cadenceLabel} • ${plan.alertThreshold} Alerts`;
      if (outPlanName) outPlanName.textContent = plan.name;
      if (outPlanPrice) outPlanPrice.textContent = `${fmtUsd(plan.priceUsd)}/mo`;
      if (outPlanMeta) outPlanMeta.textContent = `Up to ${plan.maxTargets} targets • ${plan.allowedMonitors.length} zero-proxy monitors • ${plan.webhookAlerts ? "Signed Webhooks" : "Email Alerts"}`;
      if (outTierReason) outTierReason.textContent = reason;

      Object.keys(tierCards).forEach((slug) => {
        const card = tierCards[slug];
        if (!card) return;
        if (slug === plan.slug) card.classList.add("featured");
        else card.classList.remove("featured");
      });

      const monitorNames = selectedMonitors.map((k) => MONITOR_LABELS[k] || k).join(", ");
      const annualCost = plan.priceUsd * 12;

      if (mode === "inhouse") {
        // Conservative manual ops effort: ~18 min/target/month across selected monitors
        const manualHoursPerMo = Math.max(1.5, targets * selectedMonitors.length * 0.12);
        const manualOpsCostPerMo = manualHoursPerMo * hourlyRate;
        // Enterprise SaaS equivalent (DMARC + Security + WCAG + Pricing tools): ~$45/target/mo floor $350
        const enterpriseToolCostPerMo = Math.max(350, targets * 45);
        // Conservative expected silent-regression risk prevented (1.5 incidents/yr * 55% faster MTTR capture)
        const expectedIncidentAvoidedPerMo = (riskExposure * 1.5 * 0.55) / 12;
        const totalMonthlyValue = manualOpsCostPerMo + expectedIncidentAvoidedPerMo;
        const netAnnualSavings = Math.max(0, (manualOpsCostPerMo + enterpriseToolCostPerMo * 0.5 - plan.priceUsd) * 12);
        const roiMultiple = Math.max(1, (totalMonthlyValue / plan.priceUsd)).toFixed(1);

        if (outPrimaryLabel) outPrimaryLabel.textContent = "Monthly Ops & Risk Value Protected";
        if (outPrimaryBig) outPrimaryBig.textContent = `${fmtUsd(totalMonthlyValue)} / mo`;
        if (outAnnualSub) outAnnualSub.textContent = `${fmtUsd(totalMonthlyValue * 12)} / yr protected vs ${fmtUsd(annualCost)} / yr SitePulse fee`;

        if (outStat1Label) outStat1Label.textContent = "Manual QA Replaced";
        if (outStat1Val) outStat1Val.textContent = `${manualHoursPerMo.toFixed(1)} hrs (${fmtUsd(manualOpsCostPerMo)}/mo)`;
        if (outStat2Label) outStat2Label.textContent = "Expected Risk Avoided";
        if (outStat2Val) outStat2Val.textContent = `${fmtUsd(expectedIncidentAvoidedPerMo)}/mo`;
        if (outStat3Label) outStat3Label.textContent = "Annual Tool/Ops Savings";
        if (outStat3Val) outStat3Val.textContent = `${fmtUsd(netAnnualSavings)}/yr`;
        if (outStat4Label) outStat4Label.textContent = "Value-to-Fee Multiple";
        if (outStat4Val) outStat4Val.textContent = `${roiMultiple}x`;

        const subject = `SitePulse ${plan.name} Enrollment ($${plan.priceUsd}/mo · ${targets} targets)`;
        lastBrief = [
          "Hi SitePulse Digital,",
          "",
          `Enrollment Plan: ${plan.name} ($${plan.priceUsd}/mo · ${plan.cadenceLabel})`,
          `Mode: In-House / Brand Monitoring`,
          `Monitored Targets: ${targets} (Max plan capacity: ${plan.maxTargets})`,
          `Selected Monitors (${selectedMonitors.length}): ${monitorNames}`,
          `Signed HTTPS Webhook Alerts: ${needWebhook || plan.webhookAlerts ? "Yes" : "Email only"}`,
          `Estimated Monthly Value Protected: ${fmtUsd(totalMonthlyValue)}/mo (${roiMultiple}x fee)`,
          "",
          "Domains / URLs to enroll first:",
          "- https://",
        ].join("\n");

        if (outBookCta) {
          outBookCta.href =
            "mailto:vito@sitepulsedigital.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(lastBrief);
          outBookCta.textContent = `Start ${plan.name} ($${plan.priceUsd}/mo) \u2192`;
        }
      } else {
        // Agency White-Label Resale Mode
        const grossMrr = targets * resalePrice;
        const netProfitMo = grossMrr - plan.priceUsd;
        const annualNetProfit = netProfitMo * 12;
        const grossMarginPct = grossMrr > 0 ? Math.round((netProfitMo / grossMrr) * 100) : 0;
        const breakEvenClients = Math.max(1, Math.ceil(plan.priceUsd / resalePrice));

        if (outPrimaryLabel) outPrimaryLabel.textContent = "Net Agency White-Label Profit";
        if (outPrimaryBig) outPrimaryBig.textContent = `${fmtUsd(netProfitMo)} / mo`;
        if (outAnnualSub) outAnnualSub.textContent = `${fmtUsd(annualNetProfit)} / yr net recurring profit (${fmtUsd(grossMrr)}/mo gross MRR)`;

        if (outStat1Label) outStat1Label.textContent = "Gross Agency MRR";
        if (outStat1Val) outStat1Val.textContent = `${fmtUsd(grossMrr)}/mo`;
        if (outStat2Label) outStat2Label.textContent = "SitePulse Wholesale Fee";
        if (outStat2Val) outStat2Val.textContent = `${fmtUsd(plan.priceUsd)}/mo`;
        if (outStat3Label) outStat3Label.textContent = "Agency Gross Margin";
        if (outStat3Val) outStat3Val.textContent = `${grossMarginPct}%`;
        if (outStat4Label) outStat4Label.textContent = "Break-Even Clients";
        if (outStat4Val) outStat4Val.textContent = `${breakEvenClients} client${breakEvenClients > 1 ? "s" : ""}`;

        const subject = `SitePulse Agency White-Label Monitoring ($500/mo · ${targets} client domains)`;
        lastBrief = [
          "Hi SitePulse Digital,",
          "",
          `Enrollment Plan: ${plan.name} ($${plan.priceUsd}/mo · up to ${plan.maxTargets} targets · Every 6h)`,
          `Mode: Agency / MSP White-Label Resale`,
          `Target Client Portfolio: ${targets} client domains @ ${fmtUsd(resalePrice)}/client/mo`,
          `Projected Agency Net Profit: ${fmtUsd(netProfitMo)}/mo (${grossMarginPct}% gross margin)`,
          `Selected Monitors (${selectedMonitors.length}): ${monitorNames}`,
          `White-Label Brand Name for Digests & Portal: [Your Agency Name]`,
          "",
          "First batch of client domains:",
          "- https://",
        ].join("\n");

        if (outBookCta) {
          outBookCta.href =
            "mailto:vito@sitepulsedigital.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(lastBrief);
          outBookCta.textContent = `Launch Agency White-Label ($${plan.priceUsd}/mo) \u2192`;
        }
      }
    }

    if (btnInHouse) btnInHouse.addEventListener("click", () => setMode("inhouse"));
    if (btnAgency) btnAgency.addEventListener("click", () => setMode("agency"));

    [rngTargets, rngRate, rngRisk, rngResale, chkWebhook, chkWhiteLabel].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });
    monitorChecks.forEach((el) => el.addEventListener("change", update));

    if (outCopyBtn) {
      outCopyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastBrief);
          outCopyBtn.textContent = "Monitoring Brief Copied \u2713";
          setTimeout(() => {
            outCopyBtn.textContent = "Copy Enrollment Brief";
          }, 2000);
        } catch (_err) {
          outCopyBtn.textContent = "Use Email Button \u2192";
        }
      });
    }

    setMode("inhouse");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMonitoringMrrEstimator);
  } else {
    initMonitoringMrrEstimator();
  }
})();
