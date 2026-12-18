/* SitePulse Digital — Real-World Finance, Health, Travel & Business Software Calculator (M50) */
(function () {
  "use strict";

  var CATEGORY_ECONOMICS = {
    finance: { label: "Finance (Wise / Airwallex / IBKR)", cpa: 115.0, mrrPerConv: 0.0, months: 0.0 },
    health: { label: "Health (Garmin / Thorne / Cronometer)", cpa: 32.0, mrrPerConv: 0.0, months: 0.0 },
    travel: { label: "Travel (SafetyWing / Airalo / NordVPN)", cpa: 28.0, mrrPerConv: 4.5, months: 10.0 },
    business: { label: "Business (Notion / HubSpot / FreshBooks)", cpa: 60.0, mrrPerConv: 26.0, months: 12.0 }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function initRealWorldHub() {
    var table = byId("realWorldTable");
    if (!table) return;

    var calcMode = "savings";
    var lastSummaryText = "";

    // 1. Category & payout type filter chips
    var filterBtns = document.querySelectorAll("[data-rw-filter]");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var filterVal = btn.getAttribute("data-rw-filter") || "all";
        table.querySelectorAll("tbody tr").forEach(function (row) {
          var tags = (row.getAttribute("data-tags") || "").split(/\s+/);
          row.style.display = filterVal === "all" || tags.indexOf(filterVal) !== -1 ? "" : "none";
        });
      });
    });

    // DOM bindings
    var panelSavCtrl = byId("panelRwSavingsControls");
    var panelSavOut = byId("panelRwSavingsOutputs");
    var panelAffCtrl = byId("panelRwAffiliateControls");
    var panelAffOut = byId("panelRwAffiliateOutputs");

    var rngFx = byId("rngRwFx");
    var lblFx = byId("lblRwFx");
    var rngTravel = byId("rngRwTravel");
    var lblTravel = byId("lblRwTravel");
    var rngHealth = byId("rngRwHealth");
    var lblHealth = byId("lblRwHealth");
    var rngSeats = byId("rngRwSeats");
    var lblSeats = byId("lblRwSeats");

    var outTotalSav = byId("outRwTotalSavings");
    var outFxSav = byId("outRwFxSavings");
    var outTravelHealth = byId("outRwTravelHealth");
    var outBizSav = byId("outRwBizSavings");

    var rngVisitors = byId("rngRwVisitors");
    var lblVisitors = byId("lblRwVisitors");
    var rngCtr = byId("rngRwCtr");
    var lblCtr = byId("lblRwCtr");
    var rngConv = byId("rngRwConv");
    var lblConv = byId("lblRwConv");

    var outYear1 = byId("outRwYear1Comm");
    var outM12 = byId("outRwM12Payout");
    var outRpm = byId("outRwRpm");
    var outConvs = byId("outRwConversions");

    var ctaEl = byId("rwCalcCta");
    var toastEl = byId("rwCopyToast");
    var copyBtn = byId("btnCopyRwSummary");

    function getSelectedCategories() {
      var cats = [];
      document.querySelectorAll(".rw-prog-chk").forEach(function (cb) {
        if (cb.checked) {
          var key = cb.getAttribute("data-prog") || "";
          if (CATEGORY_ECONOMICS[key]) cats.push(key);
        }
      });
      return cats.length ? cats : ["finance", "health", "travel", "business"];
    }

    function updateCalculator() {
      if (panelSavCtrl && panelSavOut && panelAffCtrl && panelAffOut) {
        panelSavCtrl.style.display = calcMode === "savings" ? "" : "none";
        panelSavOut.style.display = calcMode === "savings" ? "" : "none";
        panelAffCtrl.style.display = calcMode === "affiliate" ? "" : "none";
        panelAffOut.style.display = calcMode === "affiliate" ? "" : "none";
      }

      if (calcMode === "savings") {
        var fxVol = Math.max(0, parseFloat(rngFx.value) || 0);
        var travelDays = Math.max(0, parseInt(rngTravel.value, 10) || 0);
        var healthMembers = Math.max(0, parseInt(rngHealth.value, 10) || 0);
        var seats = Math.max(0, parseInt(rngSeats.value, 10) || 0);

        lblFx.textContent = "$" + fxVol.toLocaleString("en-US") + "/mo";
        lblTravel.textContent = travelDays + " days/yr";
        lblHealth.textContent = healthMembers + " person" + (healthMembers === 1 ? "" : "s");
        lblSeats.textContent = seats + " seat" + (seats === 1 ? "" : "s");

        var fxSavYr = Math.round(fxVol * 12 * 0.03);
        var travelSavYr = Math.round(travelDays * 9.5);
        var healthSavYr = Math.round(healthMembers * 168);
        var bizSavYr = Math.round(seats * 38 * 12);
        var totalSavYr = fxSavYr + travelSavYr + healthSavYr + bizSavYr;

        outTotalSav.textContent = "$" + totalSavYr.toLocaleString("en-US") + "/yr";
        outFxSav.textContent = "$" + fxSavYr.toLocaleString("en-US") + "/yr";
        outTravelHealth.textContent = "$" + (travelSavYr + healthSavYr).toLocaleString("en-US") + "/yr";
        outBizSav.textContent = "$" + bizSavYr.toLocaleString("en-US") + "/yr";

        lastSummaryText =
          "SitePulse Real-World Stack Savings Model\n" +
          "- Monthly Cross-Border FX: $" + fxVol.toLocaleString("en-US") + "/mo -> Save $" + fxSavYr.toLocaleString("en-US") + "/yr (Wise/Airwallex vs 3.5% bank markup)\n" +
          "- Travel Days & Biometrics: " + travelDays + " days/yr + " + healthMembers + " wearable(s) -> Save $" + (travelSavYr + healthSavYr).toLocaleString("en-US") + "/yr\n" +
          "- Lean Business Software (" + seats + " seats): Save $" + bizSavYr.toLocaleString("en-US") + "/yr\n" +
          "- Combined Annual Stack Savings: $" + totalSavYr.toLocaleString("en-US") + "/yr\n" +
          "Full Matrix: https://sitepulsedigital.com/compare/real-world-finance-business-tools.html";

        if (ctaEl) {
          if (fxVol >= 5000 || travelDays >= 20) {
            ctaEl.textContent = "Open APAC Multi-Currency Toolkit ($19–$59) \u2192";
            ctaEl.setAttribute("href", "../apac/index.html");
            ctaEl.removeAttribute("target");
          } else {
            ctaEl.textContent = "Model Landed Cost & FX Margins (Free) \u2192";
            ctaEl.setAttribute("href", "../tools/landed-cost-tariff-margin-calculator.html");
            ctaEl.removeAttribute("target");
          }
        }
      } else {
        var visitors = Math.max(0, parseInt(rngVisitors.value, 10) || 10000);
        var ctrPct = Math.max(0.5, parseFloat(rngCtr.value) || 6.0);
        var convPct = Math.max(0.5, parseFloat(rngConv.value) || 4.0);
        var activeCats = getSelectedCategories();

        lblVisitors.textContent = visitors.toLocaleString("en-US") + " visitors/mo";
        lblCtr.textContent = ctrPct.toFixed(1) + "% partner CTR";
        lblConv.textContent = convPct.toFixed(1) + "% conversion";

        var monthlyClicks = visitors * (ctrPct / 100.0);
        var monthlyConvs = monthlyClicks * (convPct / 100.0);
        var perCatConv = monthlyConvs / activeCats.length;

        var avgCpa = activeCats.reduce(function (acc, c) {
          return acc + CATEGORY_ECONOMICS[c].cpa;
        }, 0) / activeCats.length;

        var m12Mrr = 0;
        activeCats.forEach(function (c) {
          var econ = CATEGORY_ECONOMICS[c];
          m12Mrr += perCatConv * econ.mrrPerConv * Math.min(12.0, econ.months);
        });

        var year1Total = 0;
        for (var m = 1; m <= 12; m += 1) {
          var monthRec = 0;
          activeCats.forEach(function (c) {
            var econ = CATEGORY_ECONOMICS[c];
            monthRec += perCatConv * econ.mrrPerConv * Math.min(m, econ.months);
          });
          year1Total += monthlyConvs * avgCpa + monthRec;
        }

        var year1Rounded = Math.round(year1Total);
        var m12Rounded = Math.round(m12Mrr);
        var rpmUsd = visitors > 0 ? ((year1Total / 12.0) / visitors) * 1000.0 : 0;

        outYear1.textContent = "$" + year1Rounded.toLocaleString("en-US");
        outM12.textContent = "$" + m12Rounded.toLocaleString("en-US") + "/mo";
        outRpm.textContent = "$" + rpmUsd.toFixed(1) + " / 1k";
        outConvs.textContent = monthlyConvs.toFixed(1) + " referrals/mo";

        lastSummaryText =
          "SitePulse Real-World Partner Revenue Forecast\n" +
          "- Categories: " + activeCats.join(", ") + "\n" +
          "- Traffic: " + visitors.toLocaleString("en-US") + "/mo @ " + ctrPct.toFixed(1) + "% CTR x " + convPct.toFixed(1) + "% Conv (" + monthlyConvs.toFixed(1) + " conversions/mo)\n" +
          "- Month-12 Recurring Payout: $" + m12Rounded.toLocaleString("en-US") + "/mo | Year-1 Total: $" + year1Rounded.toLocaleString("en-US") + " | Blended RPM: $" + rpmUsd.toFixed(1) + "\n" +
          "Full Guide: https://sitepulsedigital.com/compare/real-world-finance-business-tools.html";

        if (ctaEl) {
          var subj = encodeURIComponent("Real-World Affiliate & Content Co-Marketing Inquiry (M50)");
          var body = encodeURIComponent(lastSummaryText);
          ctaEl.textContent = "Partner With SitePulse (mailto) \u2192";
          ctaEl.setAttribute("href", "mailto:vito@sitepulsedigital.com?subject=" + subj + "&body=" + body);
          ctaEl.removeAttribute("target");
        }
      }
    }

    document.querySelectorAll("[data-rw-calc-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-rw-calc-mode]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        calcMode = btn.getAttribute("data-rw-calc-mode") || "savings";
        updateCalculator();
      });
    });

    document.querySelectorAll(".rw-prog-chk").forEach(function (cb) {
      cb.addEventListener("change", updateCalculator);
    });
    [rngFx, rngTravel, rngHealth, rngSeats, rngVisitors, rngCtr, rngConv].forEach(function (el) {
      if (el) el.addEventListener("input", updateCalculator);
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(lastSummaryText);
          if (toastEl) toastEl.textContent = "Copied real-world ROI summary to clipboard.";
        } catch (_err) {
          if (toastEl) toastEl.textContent = "Clipboard unavailable; copy metrics directly above.";
        }
      });
    }

    updateCalculator();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRealWorldHub);
  } else {
    initRealWorldHub();
  }
})();
