(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.SitePulseRevOps = api;
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function clampNonNeg(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function roundN(v, digits) {
    const p = Math.pow(10, digits);
    return Math.round((v + Number.EPSILON) * p) / p;
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtUsd(v, decimals) {
    const d = decimals == null ? 0 : decimals;
    const neg = v < 0;
    const abs = Math.abs(Number(v) || 0).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });
    return (neg ? "-$" : "$") + abs;
  }

  function computeAgencyUtilization(opts) {
    const o = opts || {};
    const headcount = Math.max(1, Math.round(Number(o.team_size != null ? o.team_size : 6)));
    const weeklyHrs = Math.max(1, Number(o.weekly_hours_per_person != null ? o.weekly_hours_per_person : 40));
    const billRate = clampNonNeg(o.billable_rate_usd != null ? o.billable_rate_usd : 165);
    const loadedCost = clampNonNeg(o.loaded_hourly_cost_usd != null ? o.loaded_hourly_cost_usd : 68);
    const actualUtil = Math.min(100, clampNonNeg(o.actual_utilization_pct != null ? o.actual_utilization_pct : 68));
    const targetUtil = Math.min(100, clampNonNeg(o.target_utilization_pct != null ? o.target_utilization_pct : 80));
    const retainerRev = clampNonNeg(o.monthly_retainer_revenue_usd != null ? o.monthly_retainer_revenue_usd : 72000);
    const creepPct = Math.min(100, clampNonNeg(o.scope_creep_pct != null ? o.scope_creep_pct : 14));

    const monthlyCapacityHours = headcount * weeklyHrs * (52 / 12);
    const billableHoursActual = monthlyCapacityHours * (actualUtil / 100);
    const billableHoursTarget = monthlyCapacityHours * (targetUtil / 100);
    const unbilledCreepHours = billableHoursActual * (creepPct / 100);
    const totalDeliveryHours = billableHoursActual + unbilledCreepHours;

    const monthlyPayrollCost = monthlyCapacityHours * loadedCost;
    const deliveryCost = totalDeliveryHours * loadedCost;

    const effectiveHourlyRate = totalDeliveryHours > 0 ? retainerRev / totalDeliveryHours : 0;
    const deliveryGrossProfit = retainerRev - deliveryCost;
    const deliveryGrossMarginPct = retainerRev > 0 ? (deliveryGrossProfit / retainerRev) * 100 : 0;

    const netOperatingProfit = retainerRev - monthlyPayrollCost;
    const netOperatingMarginPct = retainerRev > 0 ? (netOperatingProfit / retainerRev) * 100 : 0;

    const monthlyScopeCreepLeakUsd = unbilledCreepHours * billRate;
    const annualScopeCreepLeakUsd = monthlyScopeCreepLeakUsd * 12;

    const extraBillableHours = Math.max(0, billableHoursTarget - billableHoursActual);
    const monthlyCapacityUpsideUsd = extraBillableHours * billRate;
    const annualCapacityUpsideUsd = monthlyCapacityUpsideUsd * 12;

    let healthGrade = "D";
    if (deliveryGrossMarginPct >= 55 && actualUtil >= 75) {
      healthGrade = "A";
    } else if (deliveryGrossMarginPct >= 45 && actualUtil >= 65) {
      healthGrade = "B";
    } else if (deliveryGrossMarginPct >= 30) {
      healthGrade = "C";
    }

    return {
      monthly_capacity_hours: roundN(monthlyCapacityHours, 1),
      billable_hours_actual: roundN(billableHoursActual, 1),
      unbilled_creep_hours: roundN(unbilledCreepHours, 1),
      total_delivery_hours: roundN(totalDeliveryHours, 1),
      monthly_payroll_cost_usd: roundN(monthlyPayrollCost, 2),
      delivery_cost_usd: roundN(deliveryCost, 2),
      effective_hourly_rate_usd: roundN(effectiveHourlyRate, 2),
      delivery_gross_profit_usd: roundN(deliveryGrossProfit, 2),
      delivery_gross_margin_pct: roundN(deliveryGrossMarginPct, 1),
      net_operating_profit_usd: roundN(netOperatingProfit, 2),
      net_operating_margin_pct: roundN(netOperatingMarginPct, 1),
      monthly_scope_creep_leak_usd: roundN(monthlyScopeCreepLeakUsd, 2),
      annual_scope_creep_leak_usd: roundN(annualScopeCreepLeakUsd, 2),
      monthly_capacity_upside_usd: roundN(monthlyCapacityUpsideUsd, 2),
      annual_capacity_upside_usd: roundN(annualCapacityUpsideUsd, 2),
      health_grade: healthGrade,
    };
  }

  function computeSaasMrrCohorts(opts) {
    const o = opts || {};
    const startMrr = clampNonNeg(o.starting_mrr_usd != null ? o.starting_mrr_usd : 48000);
    const newMrr = clampNonNeg(o.new_mrr_usd != null ? o.new_mrr_usd : 9500);
    const expMrr = clampNonNeg(o.expansion_mrr_usd != null ? o.expansion_mrr_usd : 3800);
    const conMrr = clampNonNeg(o.contraction_mrr_usd != null ? o.contraction_mrr_usd : 1100);
    const chrMrr = clampNonNeg(o.churned_mrr_usd != null ? o.churned_mrr_usd : 1900);
    const gm = Math.min(100, clampNonNeg(o.gross_margin_pct != null ? o.gross_margin_pct : 82)) / 100;
    const smSpend = clampNonNeg(o.monthly_sales_marketing_usd != null ? o.monthly_sales_marketing_usd : 14000);
    const newCust = Math.max(1, Math.round(Number(o.new_customers != null ? o.new_customers : 12)));
    const actCust = Math.max(1, Math.round(Number(o.active_customers != null ? o.active_customers : 96)));

    const netNewMrr = newMrr + expMrr - conMrr - chrMrr;
    const endingMrr = Math.max(0, startMrr + netNewMrr);
    const endingArr = endingMrr * 12;

    const monthlyNrr = startMrr > 0 ? (startMrr + expMrr - conMrr - chrMrr) / startMrr : 1;
    const monthlyGrr = startMrr > 0 ? Math.max(0, Math.min(1, (startMrr - conMrr - chrMrr) / startMrr)) : 1;
    const annualizedNrrPct = Math.pow(monthlyNrr, 12) * 100;
    const annualizedGrrPct = Math.pow(monthlyGrr, 12) * 100;

    const losses = conMrr + chrMrr;
    const quickRatio = losses > 0 ? (newMrr + expMrr) / losses : 99;

    const monthlyGrossChurnRate = startMrr > 0 ? (conMrr + chrMrr) / startMrr : 0;
    const arpa = endingMrr / actCust;
    const cac = smSpend / newCust;
    const monthlyGrossProfitPerAcct = arpa * gm;
    const cacPaybackMonths = monthlyGrossProfitPerAcct > 0 ? cac / monthlyGrossProfitPerAcct : 99;

    const effectiveChurnFloor = Math.max(0.005, monthlyGrossChurnRate);
    const ltv = monthlyGrossProfitPerAcct / effectiveChurnFloor;
    const ltvToCac = cac > 0 ? ltv / cac : 99;

    const monthlyGrowthRate = startMrr > 0 ? netNewMrr / startMrr : 0;
    const projected12mMrr = endingMrr * Math.pow(1 + Math.max(-0.25, Math.min(0.35, monthlyGrowthRate)), 12);
    const projected12mArr = projected12mMrr * 12;

    let healthGrade = "D";
    if (annualizedNrrPct >= 105 && quickRatio >= 4 && ltvToCac >= 3) {
      healthGrade = "A";
    } else if (annualizedNrrPct >= 95 && quickRatio >= 2.5 && ltvToCac >= 2.5) {
      healthGrade = "B";
    } else if (quickRatio >= 1.5) {
      healthGrade = "C";
    }

    return {
      net_new_mrr_usd: roundN(netNewMrr, 2),
      ending_mrr_usd: roundN(endingMrr, 2),
      ending_arr_usd: roundN(endingArr, 2),
      monthly_nrr_pct: roundN(monthlyNrr * 100, 2),
      annualized_nrr_pct: roundN(annualizedNrrPct, 1),
      annualized_grr_pct: roundN(annualizedGrrPct, 1),
      quick_ratio: roundN(quickRatio, 2),
      arpa_usd: roundN(arpa, 2),
      cac_usd: roundN(cac, 2),
      ltv_usd: roundN(ltv, 2),
      ltv_to_cac: roundN(ltvToCac, 2),
      cac_payback_months: roundN(cacPaybackMonths, 1),
      projected_12m_arr_usd: roundN(projected12mArr, 2),
      health_grade: healthGrade,
    };
  }

  function computeEcomUnitEconomics(opts) {
    const o = opts || {};
    const aov = clampNonNeg(o.aov_usd != null ? o.aov_usd : 88);
    const disc = Math.min(90, clampNonNeg(o.discount_pct != null ? o.discount_pct : 8)) / 100;
    const cogs = clampNonNeg(o.cogs_usd != null ? o.cogs_usd : 21);
    const ship = clampNonNeg(o.shipping_pick_pack_usd != null ? o.shipping_pick_pack_usd : 9.5);
    const feeRate = Math.min(50, clampNonNeg(o.payment_channel_fee_pct != null ? o.payment_channel_fee_pct : 3.2)) / 100;
    const refundRate = Math.min(50, clampNonNeg(o.refund_return_pct != null ? o.refund_return_pct : 5)) / 100;
    const orders = Math.max(1, Math.round(Number(o.monthly_orders != null ? o.monthly_orders : 850)));
    const adSpend = clampNonNeg(o.monthly_ad_spend_usd != null ? o.monthly_ad_spend_usd : 18500);
    const fixedOpex = clampNonNeg(o.monthly_fixed_opex_usd != null ? o.monthly_fixed_opex_usd : 7500);

    const netRevenuePerOrder = aov * (1 - disc) * (1 - refundRate);
    const paymentFeePerOrder = aov * (1 - disc) * feeRate + 0.30;
    const variableCostPerOrder = cogs + ship + paymentFeePerOrder;
    const contributionMarginUsd = netRevenuePerOrder - variableCostPerOrder;
    const contributionMarginPct = netRevenuePerOrder > 0 ? (contributionMarginUsd / netRevenuePerOrder) * 100 : 0;

    const breakEvenRoas = contributionMarginUsd > 0 ? netRevenuePerOrder / contributionMarginUsd : 99;
    const maxProfitableCpaUsd = Math.max(0, contributionMarginUsd);

    const monthlyNetRevenue = netRevenuePerOrder * orders;
    const monthlyContributionBeforeAds = contributionMarginUsd * orders;
    const monthlyContributionAfterAds = monthlyContributionBeforeAds - adSpend;
    const monthlyEbitda = monthlyContributionAfterAds - fixedOpex;
    const actualMer = adSpend > 0 ? monthlyNetRevenue / adSpend : 99;
    const actualCpa = adSpend / orders;
    const ebitdaMarginPct = monthlyNetRevenue > 0 ? (monthlyEbitda / monthlyNetRevenue) * 100 : 0;

    let healthGrade = "D";
    if (contributionMarginPct >= 50 && ebitdaMarginPct >= 15) {
      healthGrade = "A";
    } else if (contributionMarginPct >= 38 && monthlyEbitda > 0) {
      healthGrade = "B";
    } else if (monthlyContributionAfterAds > 0) {
      healthGrade = "C";
    }

    return {
      net_revenue_per_order_usd: roundN(netRevenuePerOrder, 2),
      payment_fee_per_order_usd: roundN(paymentFeePerOrder, 2),
      variable_cost_per_order_usd: roundN(variableCostPerOrder, 2),
      contribution_margin_usd: roundN(contributionMarginUsd, 2),
      contribution_margin_pct: roundN(contributionMarginPct, 1),
      break_even_roas: roundN(breakEvenRoas, 2),
      max_profitable_cpa_usd: roundN(maxProfitableCpaUsd, 2),
      actual_cpa_usd: roundN(actualCpa, 2),
      actual_mer: roundN(actualMer, 2),
      monthly_net_revenue_usd: roundN(monthlyNetRevenue, 2),
      monthly_contribution_before_ads_usd: roundN(monthlyContributionBeforeAds, 2),
      monthly_contribution_after_ads_usd: roundN(monthlyContributionAfterAds, 2),
      monthly_ebitda_usd: roundN(monthlyEbitda, 2),
      ebitda_margin_pct: roundN(ebitdaMarginPct, 1),
      health_grade: healthGrade,
    };
  }

  function buildBarSvg(bars, titleText) {
    const W = 560;
    const H = 200;
    const padL = 16;
    const padR = 16;
    const padT = 32;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxVal = Math.max(1, ...bars.map(function (b) { return Math.abs(b.value); }));
    const colW = chartW / Math.max(1, bars.length);

    let body = '<svg viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escHtml(titleText) + '">';
    body += '<rect width="' + W + '" height="' + H + '" rx="12" fill="#FAFAFA" stroke="#E5E7EB"/>';
    body += '<text x="18" y="21" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#52525B">' + escHtml(titleText) + "</text>";

    bars.forEach(function (b, idx) {
      const bw = Math.min(72, colW * 0.56);
      const x = padL + idx * colW + (colW - bw) / 2;
      const bh = Math.max(6, (Math.abs(b.value) / maxVal) * (chartH - 18));
      const y = padT + chartH - bh;
      const fill = b.accent === "emerald" ? "#059669" : b.accent === "muted" ? "#A1A1AA" : "#0A0A0A";
      body += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="6" fill="' + fill + '"/>';
      body += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0A0A0A">' + escHtml(b.display) + "</text>";
      body += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#52525B">' + escHtml(b.label) + "</text>";
    });
    body += "</svg>";
    return body;
  }

  function getSheetsFormulas(mode) {
    if (mode === "agency") {
      return [
        "Effective Hourly Rate: =IFERROR(Retainer_USD / (Scoped_Hrs + Scope_Creep_Hrs), 0)",
        "Delivery Gross Margin %: =IFERROR((Retainer_USD - (Actual_Hrs * Loaded_Cost_Hr)) / Retainer_USD, 0)",
        "Annual Scope Creep Bleed: =SUM(Scope_Creep_Hrs) * Billable_Rate * 12",
      ].join("\n");
    }
    if (mode === "saas") {
      return [
        "Monthly NRR %: =IFERROR((Start_MRR + Expansion - Contraction - Churned) / Start_MRR, 0)",
        "SaaS Quick Ratio: =IFERROR((New_MRR + Expansion_MRR) / (Contraction_MRR + Churned_MRR), 0)",
        "CAC Payback (Months): =IFERROR(CAC / (ARPA * Gross_Margin_Pct), 0)",
      ].join("\n");
    }
    return [
      "Unit Contribution Margin ($): =(AOV*(1-Disc)*(1-Refund)) - (COGS + Ship_3PL + AOV*(1-Disc)*Fee + 0.30)",
      "Break-Even ROAS: =IFERROR(Net_Rev_Per_Order / Contribution_Margin_USD, 0)",
      "Blended MER: =IFERROR(Monthly_Net_Revenue / Monthly_Ad_Spend, 0)",
    ].join("\n");
  }

  function buildCsvExport(mode, result) {
    const rows = [["vertical", "metric", "value"]];
    Object.keys(result).forEach(function (k) {
      rows.push([mode, k, String(result[k])]);
    });
    return "\ufeff" + rows.map(function (r) { return r.join(","); }).join("\n") + "\n";
  }

  function initBrowserUi() {
    if (typeof document === "undefined") return;
    const tabs = document.querySelectorAll("[data-revops-tab]");
    if (!tabs.length) return;

    let activeMode = "agency";
    const panels = {
      agency: document.getElementById("panel-agency"),
      saas: document.getElementById("panel-saas"),
      ecom: document.getElementById("panel-ecom"),
    };

    function numVal(id, fallback) {
      const el = document.getElementById(id);
      if (!el) return fallback;
      const v = Number(el.value);
      return Number.isFinite(v) ? v : fallback;
    }

    function runCalc() {
      let res;
      let kpis;
      let bars;
      let summaryLines;
      if (activeMode === "agency") {
        res = computeAgencyUtilization({
          team_size: numVal("ag_team", 6),
          weekly_hours_per_person: numVal("ag_wkhrs", 40),
          billable_rate_usd: numVal("ag_rate", 165),
          loaded_hourly_cost_usd: numVal("ag_cost", 68),
          actual_utilization_pct: numVal("ag_util", 68),
          target_utilization_pct: numVal("ag_target", 80),
          monthly_retainer_revenue_usd: numVal("ag_rev", 72000),
          scope_creep_pct: numVal("ag_creep", 14),
        });
        kpis = [
          { label: "Delivery Gross Margin", val: res.delivery_gross_margin_pct + "%", sub: "Grade " + res.health_grade + " · EHR " + fmtUsd(res.effective_hourly_rate_usd, 2) + "/hr" },
          { label: "Annual Scope-Creep Leak", val: fmtUsd(res.annual_scope_creep_leak_usd, 0), sub: res.unbilled_creep_hours + " unbilled hrs/mo" },
          { label: "Annual Capacity Upside", val: fmtUsd(res.annual_capacity_upside_usd, 0), sub: "At target utilization" },
          { label: "Monthly Operating Profit", val: fmtUsd(res.net_operating_profit_usd, 0), sub: res.net_operating_margin_pct + "% net margin" },
        ];
        bars = [
          { label: "Retainer Rev", value: numVal("ag_rev", 72000), display: fmtUsd(numVal("ag_rev", 72000), 0), accent: "ink" },
          { label: "Delivery Cost", value: res.delivery_cost_usd, display: fmtUsd(res.delivery_cost_usd, 0), accent: "muted" },
          { label: "Gross Profit", value: res.delivery_gross_profit_usd, display: fmtUsd(res.delivery_gross_profit_usd, 0), accent: "emerald" },
          { label: "Creep Leak/mo", value: res.monthly_scope_creep_leak_usd, display: fmtUsd(res.monthly_scope_creep_leak_usd, 0), accent: "ink" },
        ];
        summaryLines = [
          "### Agency Utilization & Margin Snapshot (SitePulse RevOps)",
          "- Effective Hourly Rate: " + fmtUsd(res.effective_hourly_rate_usd, 2) + "/hr",
          "- Delivery Gross Margin: " + res.delivery_gross_margin_pct + "% (Grade " + res.health_grade + ")",
          "- Annual Scope-Creep Bleed: " + fmtUsd(res.annual_scope_creep_leak_usd, 0),
          "- Annual Capacity Upside: " + fmtUsd(res.annual_capacity_upside_usd, 0),
        ];
      } else if (activeMode === "saas") {
        res = computeSaasMrrCohorts({
          starting_mrr_usd: numVal("sa_start", 48000),
          new_mrr_usd: numVal("sa_new", 9500),
          expansion_mrr_usd: numVal("sa_exp", 3800),
          contraction_mrr_usd: numVal("sa_con", 1100),
          churned_mrr_usd: numVal("sa_chr", 1900),
          gross_margin_pct: numVal("sa_gm", 82),
          monthly_sales_marketing_usd: numVal("sa_sm", 14000),
          new_customers: numVal("sa_ncust", 12),
          active_customers: numVal("sa_acust", 96),
        });
        kpis = [
          { label: "Ending Run-Rate ARR", val: fmtUsd(res.ending_arr_usd, 0), sub: "Net New MRR " + fmtUsd(res.net_new_mrr_usd, 0) },
          { label: "Annualized NRR / GRR", val: res.annualized_nrr_pct + "%", sub: "GRR " + res.annualized_grr_pct + "% · Grade " + res.health_grade },
          { label: "SaaS Quick Ratio", val: res.quick_ratio + "x", sub: "Target >= 4.0x top quartile" },
          { label: "CAC Payback & LTV:CAC", val: res.cac_payback_months + " mos", sub: "LTV:CAC " + res.ltv_to_cac + "x · CAC " + fmtUsd(res.cac_usd, 0) },
        ];
        bars = [
          { label: "Start MRR", value: numVal("sa_start", 48000), display: fmtUsd(numVal("sa_start", 48000), 0), accent: "muted" },
          { label: "New+Exp", value: numVal("sa_new", 9500) + numVal("sa_exp", 3800), display: fmtUsd(numVal("sa_new", 9500) + numVal("sa_exp", 3800), 0), accent: "emerald" },
          { label: "Con+Churn", value: numVal("sa_con", 1100) + numVal("sa_chr", 1900), display: fmtUsd(numVal("sa_con", 1100) + numVal("sa_chr", 1900), 0), accent: "ink" },
          { label: "Ending MRR", value: res.ending_mrr_usd, display: fmtUsd(res.ending_mrr_usd, 0), accent: "emerald" },
        ];
        summaryLines = [
          "### B2B SaaS MRR & Cohort Snapshot (SitePulse RevOps)",
          "- Ending ARR: " + fmtUsd(res.ending_arr_usd, 0) + " (Projected 12M ARR: " + fmtUsd(res.projected_12m_arr_usd, 0) + ")",
          "- Annualized NRR: " + res.annualized_nrr_pct + "% | GRR: " + res.annualized_grr_pct + "%",
          "- SaaS Quick Ratio: " + res.quick_ratio + "x | LTV:CAC: " + res.ltv_to_cac + "x | Payback: " + res.cac_payback_months + " mos",
        ];
      } else {
        res = computeEcomUnitEconomics({
          aov_usd: numVal("ec_aov", 88),
          discount_pct: numVal("ec_disc", 8),
          cogs_usd: numVal("ec_cogs", 21),
          shipping_pick_pack_usd: numVal("ec_ship", 9.5),
          payment_channel_fee_pct: numVal("ec_fee", 3.2),
          refund_return_pct: numVal("ec_ref", 5),
          monthly_orders: numVal("ec_orders", 850),
          monthly_ad_spend_usd: numVal("ec_ads", 18500),
          monthly_fixed_opex_usd: numVal("ec_opex", 7500),
        });
        kpis = [
          { label: "Contribution Margin", val: res.contribution_margin_pct + "%", sub: fmtUsd(res.contribution_margin_usd, 2) + "/order · Grade " + res.health_grade },
          { label: "Break-Even ROAS", val: res.break_even_roas + "x", sub: "Max CPA " + fmtUsd(res.max_profitable_cpa_usd, 2) },
          { label: "Blended MER", val: res.actual_mer + "x", sub: "Actual CPA " + fmtUsd(res.actual_cpa_usd, 2) },
          { label: "Monthly EBITDA", val: fmtUsd(res.monthly_ebitda_usd, 0), sub: res.ebitda_margin_pct + "% net margin" },
        ];
        bars = [
          { label: "Net Rev", value: res.monthly_net_revenue_usd, display: fmtUsd(res.monthly_net_revenue_usd, 0), accent: "ink" },
          { label: "Pre-Ad CM", value: res.monthly_contribution_before_ads_usd, display: fmtUsd(res.monthly_contribution_before_ads_usd, 0), accent: "muted" },
          { label: "Post-Ad CM", value: res.monthly_contribution_after_ads_usd, display: fmtUsd(res.monthly_contribution_after_ads_usd, 0), accent: "emerald" },
          { label: "EBITDA", value: res.monthly_ebitda_usd, display: fmtUsd(res.monthly_ebitda_usd, 0), accent: "emerald" },
        ];
        summaryLines = [
          "### Ecommerce Unit Economics Snapshot (SitePulse RevOps)",
          "- Contribution Margin: " + fmtUsd(res.contribution_margin_usd, 2) + "/order (" + res.contribution_margin_pct + "%)",
          "- Break-Even ROAS: " + res.break_even_roas + "x | Actual Blended MER: " + res.actual_mer + "x",
          "- Monthly Post-Ad Profit: " + fmtUsd(res.monthly_contribution_after_ads_usd, 0) + " | EBITDA: " + fmtUsd(res.monthly_ebitda_usd, 0),
        ];
      }

      const kpiWrap = document.getElementById("revopsKpiStrip");
      if (kpiWrap) {
        kpiWrap.innerHTML = kpis
          .map(function (k) {
            return (
              '<div class="kpi-mini"><small>' +
              escHtml(k.label) +
              "</small><strong>" +
              escHtml(k.val) +
              '</strong><div class="kpi-sub">' +
              escHtml(k.sub) +
              "</div></div>"
            );
          })
          .join("");
      }

      const svgWrap = document.getElementById("revopsSvgChart");
      if (svgWrap) {
        svgWrap.innerHTML = buildBarSvg(bars, activeMode.toUpperCase() + " LIVE ECONOMICS WATERFALL");
      }

      const formulaBox = document.getElementById("revopsFormulaBox");
      if (formulaBox) {
        formulaBox.textContent = getSheetsFormulas(activeMode);
      }

      window.__lastRevOpsState = {
        mode: activeMode,
        result: res,
        markdown: summaryLines.join("\n"),
      };
    }

    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeMode = btn.getAttribute("data-revops-tab") || "agency";
        tabs.forEach(function (t) {
          t.classList.toggle("active", t === btn);
        });
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].style.display = k === activeMode ? "block" : "none";
        });
        runCalc();
      });
    });

    document.querySelectorAll(".revops-input").forEach(function (inp) {
      inp.addEventListener("input", runCalc);
    });

    const toast = document.getElementById("revopsToast");
    function setToast(msg) {
      if (toast) toast.textContent = msg;
    }

    const csvBtn = document.getElementById("btnDownloadRevOpsCsv");
    if (csvBtn) {
      csvBtn.addEventListener("click", function () {
        const st = window.__lastRevOpsState;
        if (!st) return;
        const blob = new Blob([buildCsvExport(st.mode, st.result)], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sitepulse_" + st.mode + "_revops_snapshot.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setToast("Downloaded UTF-8 BOM CSV for Google Sheets / Excel / Notion.");
      });
    }

    const formulaBtn = document.getElementById("btnCopyFormulas");
    if (formulaBtn) {
      formulaBtn.addEventListener("click", function () {
        const txt = getSheetsFormulas(activeMode);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt);
        }
        setToast("Copied live Google Sheets formulas to clipboard.");
      });
    }

    const mdBtn = document.getElementById("btnCopyMarkdown");
    if (mdBtn) {
      mdBtn.addEventListener("click", function () {
        const st = window.__lastRevOpsState;
        if (st && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(st.markdown);
        }
        setToast("Copied Markdown executive summary to clipboard.");
      });
    }

    runCalc();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initBrowserUi);
    } else {
      initBrowserUi();
    }
  }

  return {
    computeAgencyUtilization: computeAgencyUtilization,
    computeSaasMrrCohorts: computeSaasMrrCohorts,
    computeEcomUnitEconomics: computeEcomUnitEconomics,
    buildBarSvg: buildBarSvg,
    getSheetsFormulas: getSheetsFormulas,
    buildCsvExport: buildCsvExport,
    escHtml: escHtml,
  };
});
