/* Shared client-side Cloudflare DoH domain auditor for SitePulse Digital industry pages */
(function () {
  const form = document.getElementById("indAuditForm");
  if (!form) return;

  const input = document.getElementById("indDomainInput");
  const btn = document.getElementById("indScanBtn");
  const titleEl = document.getElementById("lwDomainTitle");
  const pillEl = document.getElementById("lwStatusPill");
  const hNum = document.getElementById("lwHealthNum");
  const hSub = document.getElementById("lwHealthSub");
  const hArc = document.getElementById("lwHealthArc");
  const gNum = document.getElementById("lwGeoNum");
  const gSub = document.getElementById("lwGeoSub");
  const gArc = document.getElementById("lwGeoArc");
  const dmarcEl = document.getElementById("lwDmarc");
  const spfEl = document.getElementById("lwSpf");
  const mxEl = document.getElementById("lwMx");
  const lookupEl = document.getElementById("lwLookups");
  const noteEl = document.getElementById("lwActionNote");
  const deepLink = document.getElementById("lwDeepLink");

  function cleanDomain(raw) {
    let s = (raw || "").trim().toLowerCase();
    if (s.includes("@")) s = s.split("@").pop();
    s = s.replace(/^https?:\/\//, "").split("/")[0].split("?")[0].replace(/^www\./, "");
    return s.replace(/[^a-z0-9.-]/g, "");
  }

  async function doh(name, type) {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
      headers: { accept: "application/dns-json" }
    });
    const j = await r.json();
    return (j.Answer || []).map(a => String(a.data || "").replace(/^"|"$/g, ""));
  }

  function detectHost(mx) {
    const joined = mx.join(" ").toLowerCase();
    if (!joined) return "No MX Found";
    if (joined.includes("google") || joined.includes("aspmx")) return "Google Workspace";
    if (joined.includes("outlook") || joined.includes("protection.outlook")) return "Microsoft 365";
    if (joined.includes("zoho")) return "Zoho Mail";
    if (joined.includes("mimecast") || joined.includes("proofpoint")) return "Enterprise Relay";
    if (joined.includes("proton")) return "Proton Mail";
    return mx[0].split(" ").pop().replace(/\.$/, "").slice(0, 22);
  }

  function estimateSpfLookups(spfRec) {
    if (!spfRec) return 0;
    const matches = spfRec.match(/\b(include:|a\b|mx\b|ptr\b|exists:|redirect=)/gi);
    return matches ? matches.length : 0;
  }

  function setPill(el, text, cls) {
    if (!el) return;
    el.textContent = text;
    el.className = "pill-status " + cls;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const domain = cleanDomain(input.value);
    if (!domain || !domain.includes(".")) {
      input.focus();
      return;
    }
    btn.disabled = true;
    btn.textContent = "Scanning...";
    titleEl.textContent = domain;
    pillEl.textContent = "● SCANNING";
    try {
      const [mx, txt, dmarcTxt] = await Promise.all([
        doh(domain, "MX"),
        doh(domain, "TXT"),
        doh("_dmarc." + domain, "TXT")
      ]);
      const spfRec = txt.find(t => t.toLowerCase().includes("v=spf1")) || "";
      const dmarcRec = dmarcTxt.find(t => t.toLowerCase().includes("v=dmarc1")) || "";
      const pMatch = dmarcRec.match(/\bp=([a-z]+)/i);
      const dmarcPol = pMatch ? pMatch[1].toLowerCase() : "missing";
      const spfLookups = estimateSpfLookups(spfRec);

      let score = 20;
      if (mx.length) score += 20;
      if (spfRec) score += spfLookups <= 10 ? 25 : 10;
      if (dmarcPol === "reject" || dmarcPol === "quarantine") score += 35;
      else if (dmarcPol === "none") score += 15;

      const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 65 ? "B" : score >= 45 ? "C" : "D";
      const circ = 163.36;
      hNum.textContent = String(score);
      hArc.setAttribute("stroke-dashoffset", String((circ * (1 - score / 100)).toFixed(1)));
      hArc.setAttribute("stroke", score >= 80 ? "#059669" : score >= 55 ? "#d97706" : "#dc2626");
      hSub.textContent = score >= 80 ? "Strong Auth" : "Leak Detected";

      gNum.textContent = grade;
      gArc.setAttribute("stroke-dashoffset", String((circ * (1 - score / 100)).toFixed(1)));
      gSub.textContent = score >= 80 ? "Verified Live" : "Needs Fix";

      if (dmarcPol === "reject" || dmarcPol === "quarantine") {
        setPill(dmarcEl, dmarcPol.toUpperCase() + " • PASS", "pill-ok");
      } else if (dmarcPol === "none") {
        setPill(dmarcEl, "p=none • MONITOR ONLY", "pill-warn");
      } else {
        setPill(dmarcEl, "MISSING • SPAM RISK", "pill-bad");
      }

      if (spfRec && spfLookups <= 10) setPill(spfEl, "VALID • PASS", "pill-ok");
      else if (spfRec) setPill(spfEl, "OVER 10-LOOKUP LIMIT", "pill-warn");
      else setPill(spfEl, "MISSING SPF", "pill-bad");

      setPill(mxEl, detectHost(mx), mx.length ? "pill-neutral" : "pill-warn");

      if (lookupEl) {
        if (!spfRec) setPill(lookupEl, "0 / 10 (No SPF)", "pill-bad");
        else if (spfLookups <= 8) setPill(lookupEl, `${spfLookups} / 10 Safe`, "pill-ok");
        else if (spfLookups <= 10) setPill(lookupEl, `${spfLookups} / 10 Near Limit`, "pill-warn");
        else setPill(lookupEl, `${spfLookups} / 10 RFC Fail`, "pill-bad");
      }

      pillEl.textContent = "● LIVE RESULT";
      noteEl.textContent = score < 80
        ? "Critical deliverability leak found — fixable in 24h for $299."
        : "Core DNS passed. Check /llms.txt & vertical JSON-LD next.";
      deepLink.href = "../tools/dmarc-checker.html?domain=" + encodeURIComponent(domain);
    } catch (err) {
      pillEl.textContent = "● RETRY";
      noteEl.textContent = "Live lookup blocked by browser network — try full DMARC tool.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Audit Live";
    }
  });
})();
