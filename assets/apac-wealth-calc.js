/* SitePulse Digital — APAC Bilingual Wealth & Property Yield Calculator (M49) */
(function () {
  "use strict";

  var CURRENCIES = {
    HKD: { code: "HKD", sym: "HK$", fxFromUsd: 7.78, region: "HK", label: "香港 HKD" },
    SGD: { code: "SGD", sym: "S$", fxFromUsd: 1.34, region: "SG", label: "新加坡 SGD" },
    TWD: { code: "TWD", sym: "NT$", fxFromUsd: 32.5, region: "TW", label: "台灣 TWD" },
    USD: { code: "USD", sym: "US$", fxFromUsd: 1.0, region: "HK", label: "美元 USD" }
  };

  var WEALTH_PRESETS = {
    HKD: { init: 300000, monthly: 15000, ret: 7.2, inf: 2.5, yrs: 20, note: "MPF TVC + 2800.HK / Global ETF" },
    SGD: { init: 60000, monthly: 2800, ret: 6.8, inf: 2.4, yrs: 20, note: "CPF OA/SA + SRS + ES3.SI / VWRA" },
    TWD: { init: 1000000, monthly: 32000, ret: 7.5, inf: 2.2, yrs: 20, note: "勞退自提 6% + 0050.TW / 全球 ETF" },
    USD: { init: 40000, monthly: 2000, ret: 7.2, inf: 2.5, yrs: 20, note: "USD T-Bills + Global UCITS Core" }
  };

  var PROPERTY_PRESETS = {
    HKD: { price: 6800000, ltv: 70, rate: 3.625, tenure: 30, rent: 23500, opex: 3200, stamp: 3.75 },
    SGD: { price: 1450000, ltv: 75, rate: 2.95, tenure: 30, rent: 4600, opex: 680, stamp: 4.0 },
    TWD: { price: 16500000, ltv: 80, rate: 2.25, tenure: 30, rent: 36000, opex: 4800, stamp: 1.5 },
    USD: { price: 850000, ltv: 70, rate: 4.1, tenure: 30, rent: 3200, opex: 480, stamp: 3.0 }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtMoney(sym, val) {
    var sign = val < 0 ? "-" : "";
    return sign + sym + Math.abs(Math.round(val)).toLocaleString("en-US");
  }

  function calcMonthlyMortgage(loan, ratePct, years) {
    if (loan <= 0) return 0;
    var r = ratePct / 100 / 12;
    var n = Math.max(1, years * 12);
    if (r === 0) return loan / n;
    return loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  function initApacHub() {
    var currSel = byId("apacCurrency");
    var tabWealthBtn = byId("tabBtnWealth");
    var tabPropBtn = byId("tabBtnProperty");
    var panelWealth = byId("panelWealth");
    var panelProp = byId("panelProperty");
    if (!currSel || !panelWealth || !panelProp) return;

    var activeTab = "wealth";
    var latestSummary = "";

    function updateSkuPrices(currKey) {
      var meta = CURRENCIES[currKey] || CURRENCIES.HKD;
      var priceEls = document.querySelectorAll("[data-usd-price]");
      for (var i = 0; i < priceEls.length; i++) {
        var el = priceEls[i];
        var usd = Number(el.getAttribute("data-usd-price")) || 0;
        var approxEl = el.querySelector("[data-fx-approx]");
        if (approxEl) {
          if (meta.code === "USD") {
            approxEl.textContent = "即時全球英文/中文下載";
          } else {
            approxEl.textContent = "約 " + fmtMoney(meta.sym, usd * meta.fxFromUsd) + " " + meta.code;
          }
        }
      }
    }

    function applyPresets(currKey) {
      var wp = WEALTH_PRESETS[currKey] || WEALTH_PRESETS.HKD;
      var pp = PROPERTY_PRESETS[currKey] || PROPERTY_PRESETS.HKD;
      if (byId("wInit")) byId("wInit").value = wp.init;
      if (byId("wMonthly")) byId("wMonthly").value = wp.monthly;
      if (byId("wReturn")) byId("wReturn").value = wp.ret;
      if (byId("wInflation")) byId("wInflation").value = wp.inf;
      if (byId("wYears")) byId("wYears").value = wp.yrs;
      if (byId("pPrice")) byId("pPrice").value = pp.price;
      if (byId("pLtv")) byId("pLtv").value = pp.ltv;
      if (byId("pRate")) byId("pRate").value = pp.rate;
      if (byId("pTenure")) byId("pTenure").value = pp.tenure;
      if (byId("pRent")) byId("pRent").value = pp.rent;
      if (byId("pOpex")) byId("pOpex").value = pp.opex;
      if (byId("pStamp")) byId("pStamp").value = pp.stamp;
    }

    function renderCalculations() {
      var currKey = currSel.value || "HKD";
      var meta = CURRENCIES[currKey] || CURRENCIES.HKD;
      var wp = WEALTH_PRESETS[currKey] || WEALTH_PRESETS.HKD;

      updateSkuPrices(currKey);

      if (activeTab === "wealth") {
        var p0 = Math.max(0, Number(byId("wInit").value) || 0);
        var pm = Math.max(0, Number(byId("wMonthly").value) || 0);
        var annRet = Math.max(0, Number(byId("wReturn").value) || 0) / 100;
        var annInf = Math.max(0, Number(byId("wInflation").value) || 0) / 100;
        var yrs = Math.max(1, Math.min(50, Math.round(Number(byId("wYears").value) || 20)));
        var rMonth = annRet / 12;
        var bal = p0;
        for (var y = 0; y < yrs; y++) {
          for (var m = 0; m < 12; m++) {
            bal = bal * (1 + rMonth) + pm;
          }
        }
        var totalPrin = p0 + pm * 12 * yrs;
        var realEnd = bal / Math.pow(1 + annInf, yrs);
        var swrMonthly = (realEnd * 0.04) / 12;

        byId("outWNominal").textContent = fmtMoney(meta.sym, bal);
        byId("outWReal").textContent = fmtMoney(meta.sym, realEnd);
        byId("outWPrincipal").textContent = fmtMoney(meta.sym, totalPrin);
        byId("outWPassive").textContent = fmtMoney(meta.sym, swrMonthly) + "/月";
        byId("outWContext").textContent = meta.label + " · " + wp.note + " (" + yrs + " 年)";

        latestSummary =
          "SitePulse APAC 財富試算摘要 (" + meta.code + "):\n" +
          "- 初始資本 / Initial: " + fmtMoney(meta.sym, p0) + "\n" +
          "- 每月定投 / Monthly: " + fmtMoney(meta.sym, pm) + " (" + yrs + " 年 @ " + (annRet * 100).toFixed(1) + "%)\n" +
          "- 期末名目資產 / Nominal FV: " + fmtMoney(meta.sym, bal) + "\n" +
          "- 通脹後實質購買力 / Real FV: " + fmtMoney(meta.sym, realEnd) + "\n" +
          "- 4% 永續提領被動月現金流 / 4% SWR: " + fmtMoney(meta.sym, swrMonthly) + "/月";
      } else {
        var price = Math.max(1000, Number(byId("pPrice").value) || 0);
        var ltv = Math.max(0, Math.min(90, Number(byId("pLtv").value) || 0)) / 100;
        var rate = Math.max(0, Number(byId("pRate").value) || 0);
        var ten = Math.max(5, Number(byId("pTenure").value) || 30);
        var rent = Math.max(0, Number(byId("pRent").value) || 0);
        var opex = Math.max(0, Number(byId("pOpex").value) || 0);
        var stamp = Math.max(0, Number(byId("pStamp").value) || 0) / 100;

        var loan = price * ltv;
        var cashReq = price * (1 - ltv) + price * stamp;
        var pmt = calcMonthlyMortgage(loan, rate, ten);
        var pmtStress = calcMonthlyMortgage(loan, rate + 2.0, ten);
        var grossYield = (rent * 12 / price) * 100;
        var netYield = (Math.max(0, (rent - opex) * 12) / price) * 100;
        var monthlyCf = rent - opex - pmt;

        byId("outPGross").textContent = grossYield.toFixed(2) + "%";
        byId("outPNet").textContent = netYield.toFixed(2) + "%";
        byId("outPPmt").textContent = fmtMoney(meta.sym, pmt) + "/月";
        byId("outPStress").textContent = fmtMoney(meta.sym, pmtStress) + "/月";
        byId("outPCash").textContent = fmtMoney(meta.sym, cashReq);
        byId("outPCf").textContent = fmtMoney(meta.sym, monthlyCf) + "/月";

        latestSummary =
          "SitePulse APAC 房產壓力測試摘要 (" + meta.code + "):\n" +
          "- 物業估值 / Price: " + fmtMoney(meta.sym, price) + " (LTV " + Math.round(ltv * 100) + "%)\n" +
          "- 毛回報 / 淨回報 Yield: " + grossYield.toFixed(2) + "% / " + netYield.toFixed(2) + "%\n" +
          "- 現行月供 vs +200bps 壓測: " + fmtMoney(meta.sym, pmt) + " vs " + fmtMoney(meta.sym, pmtStress) + "\n" +
          "- 總首期連印花稅 / Total Cash: " + fmtMoney(meta.sym, cashReq) + "\n" +
          "- 每月淨現金流 / Net Cashflow: " + fmtMoney(meta.sym, monthlyCf);
      }

      var mailBtn = byId("apacCalcMailto");
      if (mailBtn) {
        var subject = "APAC 雙語全能工具包諮詢 (" + meta.code + " / M49 Master Bundle)";
        mailBtn.href =
          "mailto:vito@sitepulsedigital.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(latestSummary + "\n\n請告知您需要獨立套裝 ($19-$39) 或三合一大全套 ($59) / Please reply with your preferred tier.");
      }
    }

    function switchTab(nextTab) {
      activeTab = nextTab;
      if (nextTab === "wealth") {
        panelWealth.style.display = "block";
        panelProp.style.display = "none";
        if (tabWealthBtn) tabWealthBtn.className = "chip-btn active";
        if (tabPropBtn) tabPropBtn.className = "chip-btn";
      } else {
        panelWealth.style.display = "none";
        panelProp.style.display = "block";
        if (tabWealthBtn) tabWealthBtn.className = "chip-btn";
        if (tabPropBtn) tabPropBtn.className = "chip-btn active";
      }
      renderCalculations();
    }

    currSel.addEventListener("change", function () {
      applyPresets(currSel.value);
      renderCalculations();
    });
    if (tabWealthBtn) tabWealthBtn.addEventListener("click", function () { switchTab("wealth"); });
    if (tabPropBtn) tabPropBtn.addEventListener("click", function () { switchTab("property"); });

    var allInputs = document.querySelectorAll("[data-apac-input]");
    for (var idx = 0; idx < allInputs.length; idx++) {
      allInputs[idx].addEventListener("input", renderCalculations);
      allInputs[idx].addEventListener("change", renderCalculations);
    }

    var copyBtn = byId("apacCopySummaryBtn");
    var toast = byId("apacCopyToast");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestSummary).then(function () {
            if (toast) toast.textContent = "已複製雙語試算結果 ✓ Bilingual summary copied";
            setTimeout(function () { if (toast) toast.textContent = ""; }, 2600);
          });
        }
      });
    }

    applyPresets(currSel.value || "HKD");
    switchTab("wealth");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApacHub);
  } else {
    initApacHub();
  }
})();
