/* SitePulse Digital — Real-World POD Merch Catalogs & Margin Calculator (M47) */
(function () {
  "use strict";

  var PRODUCT_BASE = {
    tee: { label: "Heavyweight Tee (Bella+Canvas 3001)", baseCost: 10.5, defaultPrice: 32 },
    hoodie: { label: "Pullover Hoodie (Gildan 18500)", baseCost: 22.5, defaultPrice: 54 },
    poster: { label: "Matte Framed Poster (18x24)", baseCost: 9.2, defaultPrice: 34 },
    mug: { label: "White Ceramic Mug (11oz/15oz)", baseCost: 6.1, defaultPrice: 19 }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function initPodHub() {
    var selProd = byId("podProductType");
    var selChan = byId("podChannel");
    var rngPrice = byId("rngPodPrice");
    var rngUnits = byId("rngPodUnits");
    if (!selProd || !selChan || !rngPrice || !rngUnits) return;

    var lblPrice = byId("lblPodPrice");
    var lblUnits = byId("lblPodUnits");
    var outUnitProfit = byId("outPodUnitProfit");
    var outMarginPct = byId("outPodMarginPct");
    var outMonthlyNet = byId("outPodMonthlyNet");
    var outAnnualNet = byId("outPodAnnualNet");
    var outBreakdown = byId("outPodCostBreakdown");
    var copyBtn = byId("podCopyBtn");
    var copyToast = byId("podCopyToast");
    var ctaLink = byId("podCalcCta");

    var lastSummary = "";

    // Category filters
    var filterBtns = document.querySelectorAll("[data-pod-filter]");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-pod-filter") || "all";
        document.querySelectorAll(".pod-card[data-pod-cat]").forEach(function (card) {
          var cardCat = card.getAttribute("data-pod-cat") || "";
          card.style.display = cat === "all" || cardCat === cat ? "" : "none";
        });
      });
    });

    function update() {
      var prod = PRODUCT_BASE[selProd.value] || PRODUCT_BASE.tee;
      var chan = selChan.value || "printify_etsy";
      var price = Math.max(12, parseFloat(rngPrice.value) || prod.defaultPrice);
      var units = Math.max(1, parseInt(rngUnits.value, 10) || 40);

      lblPrice.textContent = "$" + price.toFixed(0);
      lblUnits.textContent = units + " sales/mo";

      var baseCost = prod.baseCost;
      var fees = 0;
      var unitProfit = 0;
      if (chan === "redbubble") {
        unitProfit = price * 0.20;
        fees = Math.max(0, price - unitProfit - baseCost);
      } else if (chan === "amazon_merch") {
        var royaltyPct = selProd.value === "tee" || selProd.value === "hoodie" ? 0.22 : 0.16;
        unitProfit = price * royaltyPct;
        fees = Math.max(0, price - unitProfit - baseCost);
      } else if (chan === "printify_shopify") {
        fees = price * 0.029 + 0.30;
        unitProfit = price - baseCost - fees;
      } else {
        fees = price * 0.095 + 0.45;
        unitProfit = price - baseCost - fees;
      }

      var marginPct = price > 0 ? (unitProfit / price) * 100.0 : 0;
      var monthlyNet = unitProfit * units;
      var annualNet = monthlyNet * 12;

      outUnitProfit.textContent = "$" + unitProfit.toFixed(2) + "/sale";
      outMarginPct.textContent = marginPct.toFixed(1) + "% net margin";
      outMonthlyNet.textContent = "$" + Math.round(monthlyNet).toLocaleString("en-US") + "/mo";
      outAnnualNet.textContent = "$" + Math.round(annualNet).toLocaleString("en-US") + "/yr";
      outBreakdown.textContent =
        "Retail $" + price.toFixed(2) + " - Base Printify $" + baseCost.toFixed(2) +
        " - Channel Fees $" + fees.toFixed(2) + " = $" + unitProfit.toFixed(2) + " ($0 inventory held)";

      lastSummary =
        "SitePulse Real-World POD Profit Model (" + prod.label + ")\n" +
        "- Channel: " + selChan.options[selChan.selectedIndex].text + "\n" +
        "- Volume: " + units + " orders/mo @ $" + price.toFixed(0) + " retail\n" +
        "- Net Profit/Sale: $" + unitProfit.toFixed(2) + " (" + marginPct.toFixed(1) + "% margin)\n" +
        "- Monthly / Annual Net: $" + Math.round(monthlyNet).toLocaleString("en-US") + "/mo ($" + Math.round(annualNet).toLocaleString("en-US") + "/yr)\n" +
        "Packs: https://sitepulsedigital.com/merch/index.html";

      if (ctaLink) {
        var subj = encodeURIComponent("Order M47 POD Master Bundle ($39 / 15 Print-Ready Designs)");
        var body = encodeURIComponent(lastSummary + "\n\nRequesting the All-5 Collections ZIP bundle ($39).");
        ctaLink.setAttribute("href", "mailto:vito@sitepulsedigital.com?subject=" + subj + "&body=" + body);
      }
    }

    selProd.addEventListener("change", function () {
      var prod = PRODUCT_BASE[selProd.value] || PRODUCT_BASE.tee;
      rngPrice.value = String(prod.defaultPrice);
      update();
    });
    selChan.addEventListener("change", update);
    rngPrice.addEventListener("input", update);
    rngUnits.addEventListener("input", update);

    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(lastSummary);
          if (copyToast) copyToast.textContent = "Copied POD profit forecast cleanly.";
        } catch (_err) {
          if (copyToast) copyToast.textContent = "Clipboard unavailable; copy numbers above.";
        }
      });
    }

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPodHub);
  } else {
    initPodHub();
  }
})();
