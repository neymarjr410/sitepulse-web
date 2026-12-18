/* SitePulse Digital — Browser-Side SOC 2, GDPR & EU AI Act Policy Generators (M53)
 * Pure client-side engine: zero server calls, zero telemetry, zero external runtime dependencies.
 * Exports `window.SitePulseCompliance` in browsers and `module.exports` in Node.js for unit testing.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.SitePulseCompliance = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SOC2_CONTROLS = [
    { id: "mfa", criteria: "CC6.1", weight: 14, label: "MFA/SSO enforced across Git, Cloud, DNS, Email & Billing" },
    { id: "encryption", criteria: "CC6.6", weight: 12, label: "TLS 1.2+ (HSTS) in transit & AES-256 encryption at rest" },
    { id: "access_review", criteria: "CC6.2", weight: 10, label: "Quarterly user access review & 24h offboarding revocation" },
    { id: "change_mgmt", criteria: "CC8.1", weight: 12, label: "Protected main branch, PR reviews & automated CI test gate" },
    { id: "incident_ir", criteria: "CC7.4", weight: 10, label: "Written Incident Response Playbook & annual tabletop drill" },
    { id: "logging", criteria: "CC7.2", weight: 10, label: "Centralized security/uptime monitoring & alerting active" },
    { id: "backups", criteria: "A1.2", weight: 10, label: "Automated encrypted daily backups & quarterly restore test" },
    { id: "vendor_risk", criteria: "CC9.2", weight: 8, label: "Subprocessor register & annual critical vendor SOC 2 review" },
    { id: "infosec_policy", criteria: "CC1.1", weight: 8, label: "Executive-approved InfoSec, Access & Change policies" },
    { id: "security_txt", criteria: "CC6.7", weight: 6, label: "External hygiene: DMARC p=reject + /.well-known/security.txt" },
  ];

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanDomain(raw) {
    let s = String(raw || "").trim().toLowerCase();
    s = s.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0].split("?")[0].split("#")[0];
    s = s.replace(/[^a-z0-9.-]/g, "");
    return s || "example.com";
  }

  function cleanText(raw, fallback) {
    const s = String(raw || "").replace(/[\r\n]+/g, " ").trim();
    return s || fallback;
  }

  function cleanEmail(raw, fallbackDomain, prefix) {
    const s = String(raw || "").trim();
    if (/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(s)) {
      return s;
    }
    return `${prefix}@${cleanDomain(fallbackDomain)}`;
  }

  function isoDateToday(overrideDate) {
    if (overrideDate && /^\d{4}-\d{2}-\d{2}$/.test(String(overrideDate))) {
      return String(overrideDate);
    }
    const d = new Date();
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function scoreToGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 65) return "C";
    if (score >= 50) return "D";
    return "F";
  }

  function evaluateSoc2Readiness(input) {
    const cfg = input || {};
    const company = cleanText(cfg.company, "Acme Cloud Inc.");
    const domain = cleanDomain(cfg.domain || "acmecloud.io");
    const securityEmail = cleanEmail(cfg.securityEmail, domain, "security");
    const ownerRole = cleanText(cfg.ownerRole, "CTO / Security Lead");
    const cloudStack = cleanText(cfg.cloudStack, "Cloudflare + AWS/Vultr + GitHub + Stripe");
    const reviewDate = isoDateToday(cfg.reviewDate);
    const controlsMap = cfg.controls || {};

    let score = 0;
    const passed = [];
    const missing = [];
    for (const ctl of SOC2_CONTROLS) {
      if (controlsMap[ctl.id]) {
        score += ctl.weight;
        passed.push(ctl);
      } else {
        missing.push(ctl);
      }
    }

    const grade = scoreToGrade(score);
    let timelineWeeks = "2–4 weeks to Type I auditor readiness";
    let statusBand = "Audit-Ready Trajectory";
    if (score < 50) {
      timelineWeeks = "10–14 weeks (foundational IAM, CI & policy gaps)";
      statusBand = "Critical Gaps";
    } else if (score < 80) {
      timelineWeeks = "5–8 weeks (close remaining evidence & policy gaps)";
      statusBand = "In Progress";
    }

    const gapListMd = missing.length
      ? missing.map((m) => `- [ ] **${m.criteria}** — ${m.label} (${m.weight} pts)`).join("\n")
      : "- [x] All 10 core SOC 2 Type I baseline controls checked. Maintain weekly drift monitoring and quarterly evidence logs.";

    const policyMarkdown = [
      `# ${company} — Information Security & SOC 2 Type I Readiness Policy`,
      "",
      "> **Operational Readiness Template:** Prepared via SitePulse Digital SOC 2 Policy Builder. Review with your internal security lead and independent CPA auditor prior to formal SOC 2 Type I examination.",
      "",
      `- **Organization:** ${company}`,
      `- **Primary Domain:** https://${domain}`,
      `- **Security Contact:** ${securityEmail}`,
      `- **Executive Policy Owner:** ${ownerRole}`,
      `- **Core Infrastructure Stack:** ${cloudStack}`,
      `- **Self-Assessment Score:** ${score}/100 (Grade ${grade} — ${statusBand})`,
      `- **Effective Date:** ${reviewDate}`,
      "",
      "## 1. Core Security & Governance Commitments (CC1 / CC6)",
      `1. **Least-Privilege IAM:** Production access across ${cloudStack} is role-restricted, protected with phishing-resistant MFA/TOTP, and reviewed every 90 days.`,
      "2. **Encryption Standards:** All customer and internal traffic is encrypted using TLS 1.2+ with HSTS; primary databases and encrypted backups use AES-256 at rest.",
      "3. **Change Management (CC8.1):** Production repositories enforce protected main branches, documented peer review, and automated regression testing prior to deployment.",
      `4. **Incident Response (CC7.3–7.4):** Confirmed SEV-1 security incidents trigger immediate containment, credential rotation, customer notification within 48–72 hours, and a written post-mortem within 5 business days.`,
      "5. **Vendor & Subprocessor Oversight (CC9.2):** Critical subprocessors are reviewed annually for current SOC 2 Type II / ISO 27001 attestations and executed DPAs.",
      "",
      "## 2. Priority Remediation Checklist Before Type I Audit",
      gapListMd,
      "",
      "## 3. External Verification & Disclosure",
      `- Responsible Disclosure Endpoint: \`https://${domain}/.well-known/security.txt\``,
      `- Automated External Hygiene Audit: DMARC \`p=reject\`, OWASP Security Headers, and TLS enforcement verified continuously.`,
      "",
    ].join("\n");

    const securityTxt = [
      `# RFC 9116 Security Disclosure Policy for ${company}`,
      `Contact: mailto:${securityEmail}`,
      `Expires: ${Number(reviewDate.slice(0, 4)) + 1}-12-31T23:59:00.000Z`,
      "Preferred-Languages: en",
      `Canonical: https://${domain}/.well-known/security.txt`,
      `Policy: https://${domain}/security`,
      "",
    ].join("\n");

    const passedHtml = passed
      .map(
        (c) =>
          `<li><strong style="color:#059669;">[Active]</strong> <code>${escHtml(c.criteria)}</code> — ${escHtml(c.label)}</li>`
      )
      .join("\n      ");
    const missingHtml = missing
      .map(
        (c) =>
          `<li><strong style="color:#0A0A0A;">[In Progress]</strong> <code>${escHtml(c.criteria)}</code> — ${escHtml(c.label)}</li>`
      )
      .join("\n      ");

    const trustCenterHtml = [
      `<!-- ${escHtml(company)} — Pure-White Concept B Trust & Security Summary -->`,
      `<section aria-label="Security and Trust Overview" style="max-width:780px;margin:24px auto;padding:24px;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:14px;font-family:Inter,system-ui,sans-serif;color:#0A0A0A;">`,
      `  <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#059669;">SECURITY &amp; TRUST CENTER &bull; UPDATED ${escHtml(reviewDate)}</div>`,
      `  <h2 style="margin:6px 0 8px;font-size:22px;letter-spacing:-0.02em;">${escHtml(company)} Security Posture</h2>`,
      `  <p style="margin:0 0 14px;font-size:14px;color:#52525B;">Infrastructure: ${escHtml(cloudStack)} &bull; Self-Assessment Score: <strong>${score}/100 (Grade ${escHtml(grade)})</strong> &bull; Security Contact: <a href="mailto:${escHtml(securityEmail)}" style="color:#0A0A0A;">${escHtml(securityEmail)}</a></p>`,
      `  <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.7;color:#27272A;">`,
      passedHtml ? `      ${passedHtml}` : "",
      missingHtml ? `      ${missingHtml}` : "",
      `  </ul>`,
      `  <p style="margin:14px 0 0;font-size:12px;color:#71717A;">Self-reported engineering readiness summary. Independent SOC 2 reports are issued solely by licensed CPA firms.</p>`,
      `</section>`,
    ]
      .filter(Boolean)
      .join("\n");

    return {
      company,
      domain,
      securityEmail,
      ownerRole,
      cloudStack,
      reviewDate,
      score,
      grade,
      statusBand,
      timelineWeeks,
      passedCount: passed.length,
      totalControls: SOC2_CONTROLS.length,
      passed,
      missing,
      policyMarkdown,
      securityTxt,
      trustCenterHtml,
    };
  }

  function evaluateGdprAndEuAiAct(input) {
    const cfg = input || {};
    const company = cleanText(cfg.company, "Acme Digital Ltd.");
    const domain = cleanDomain(cfg.domain || "acmedigital.io");
    const privacyEmail = cleanEmail(cfg.privacyEmail, domain, "privacy");
    const supportEmail = cleanEmail(cfg.supportEmail, domain, "support");
    const jurisdiction = cleanText(cfg.jurisdiction, "Global (EU / UK / US / APAC)");
    const reviewDate = isoDateToday(cfg.reviewDate);

    const flags = {
      servesEuUk: cfg.servesEuUk !== false,
      usesAiChatbot: Boolean(cfg.usesAiChatbot),
      generatesSyntheticMedia: Boolean(cfg.generatesSyntheticMedia),
      usesAutomatedScoring: Boolean(cfg.usesAutomatedScoring),
      trainsOnCustomerData: Boolean(cfg.trainsOnCustomerData),
      usesAnalyticsAds: Boolean(cfg.usesAnalyticsAds),
      priorConsentEnabled: Boolean(cfg.priorConsentEnabled),
      publishedAiDisclosure: Boolean(cfg.publishedAiDisclosure),
      signedVendorDpas: Boolean(cfg.signedVendorDpas),
      dsarProcessReady: Boolean(cfg.dsarProcessReady),
    };

    const processors = Array.isArray(cfg.processors) && cfg.processors.length
      ? cfg.processors.map((p) => cleanText(p, "")).filter(Boolean)
      : ["Cloudflare", "Stripe", "Zoho Mail"];

    const aiProviders = Array.isArray(cfg.aiProviders) && cfg.aiProviders.length
      ? cfg.aiProviders.map((p) => cleanText(p, "")).filter(Boolean)
      : ["OpenAI API (Zero-Retention)", "Anthropic API"];

    // Compute practical compliance readiness score (0..100) and obligation tags
    let score = 100;
    const obligations = [];
    const gaps = [];

    if (flags.usesAiChatbot) {
      obligations.push("EU AI Act Art. 50(1): Mandatory user-facing AI interaction notice");
    }
    if (flags.generatesSyntheticMedia) {
      obligations.push("EU AI Act Art. 50(2)/(4): Synthetic media & AI-assisted content provenance labeling");
    }
    if (flags.usesAutomatedScoring) {
      obligations.push("GDPR Art. 22 + EU AI Act Review: Documented human-in-the-loop appeal path");
    }
    if (flags.servesEuUk) {
      obligations.push("GDPR Art. 13/14 & Art. 30: Transparent Privacy Notice, RoPA & 30-day DSAR SLA");
    }
    if (flags.servesEuUk && flags.usesAnalyticsAds) {
      obligations.push("ePrivacy & Google Consent Mode v2: Strict prior-consent default-denied state");
    }

    if (flags.servesEuUk && flags.usesAnalyticsAds && !flags.priorConsentEnabled) {
      score -= 24;
      gaps.push("Non-essential analytics/ad tags risk firing before explicit EEA/UK opt-in consent.");
    }
    if ((flags.usesAiChatbot || flags.generatesSyntheticMedia) && !flags.publishedAiDisclosure) {
      score -= 22;
      gaps.push("Missing public EU AI Act Art. 50 transparency notice & /.well-known/ai-disclosure.json.");
    }
    if (!flags.signedVendorDpas) {
      score -= 18;
      gaps.push("Subprocessor DPAs & international transfer mechanisms (SCCs/IDTA) not yet archived.");
    }
    if (flags.servesEuUk && !flags.dsarProcessReady) {
      score -= 16;
      gaps.push("30-day DSAR access/erasure runbook not yet documented or tested.");
    }
    if (flags.trainsOnCustomerData) {
      score -= 14;
      gaps.push("Customer inputs used for model training require explicit opt-in consent & enterprise opt-out.");
    }
    if (flags.usesAutomatedScoring) {
      score -= 6;
      gaps.push("Automated profiling/scoring requires human review escalation & bias/risk documentation.");
    }
    score = Math.max(10, Math.min(100, score));
    const grade = scoreToGrade(score);

    const riskTier = flags.usesAutomatedScoring
      ? "Elevated Review (Art. 22 / High-Risk Screening Needed)"
      : flags.usesAiChatbot || flags.generatesSyntheticMedia
        ? "Limited Risk — Art. 50 Transparency Obligations Apply"
        : "Minimal Risk — Baseline GDPR & Security Hygiene";

    const processorListMd = processors.map((p) => `- ${p}`).join("\n");
    const aiListMd = aiProviders.map((p) => `- ${p}`).join("\n");

    const aiDisclosureMarkdown = [
      `# ${company} — EU AI Act Article 50 Transparency & AI Disclosure`,
      "",
      "> **Operational Readiness Template:** Customize and review with legal counsel before publishing externally.",
      "",
      `- **Organization:** ${company} (https://${domain})`,
      `- **Jurisdictions Served:** ${jurisdiction}`,
      `- **AI Governance / Privacy Contact:** ${privacyEmail}`,
      `- **Human Escalation Inbox:** ${supportEmail}`,
      `- **Risk Profile:** ${riskTier}`,
      `- **Last Reviewed:** ${reviewDate}`,
      "",
      "## 1. User-Facing AI Interaction & Content Notices",
      flags.usesAiChatbot
        ? `- **Direct AI Interaction (Art. 50(1)):** Automated chat, search, or support tools on ${domain} are clearly labeled as AI-assisted systems. Users may request human assistance anytime via ${supportEmail}.`
        : `- **Direct AI Interaction (Art. 50(1)):** ${company} does not currently operate deceptive or unlabeled customer-facing AI chatbots.`,
      flags.generatesSyntheticMedia
        ? "- **AI-Generated Content & Media (Art. 50(2) & 50(4)):** AI-assisted summaries, images, or synthetic media are visibly labeled and retain provenance metadata where supported."
        : "- **Synthetic Media (Art. 50(2)):** Synthetic audio/video deepfakes are not published without explicit editorial disclosure.",
      "",
      "## 2. Upstream Model Providers & Data Training Policy",
      aiListMd,
      "",
      flags.trainsOnCustomerData
        ? "- **Training Policy:** Customer data is only used to improve models where explicit opt-in consent has been obtained; opt-out is honored via " + privacyEmail + "."
        : "- **Zero-Training Commitment:** Paid API customer prompts and audit outputs are excluded from upstream foundation-model training under signed vendor DPAs.",
      "- **Prohibited Practices (Art. 5):** Zero emotion recognition, biometric categorization, or social scoring is deployed.",
      "",
      `## 3. Machine-Readable Verification`,
      `Verify this disclosure programmatically at \`https://${domain}/.well-known/ai-disclosure.json\`.`,
      "",
    ].join("\n");

    const gdprNoticeMarkdown = [
      `# ${company} — Privacy, Cookie & Subprocessor Notice (GDPR / UK GDPR)`,
      "",
      "> **Operational Readiness Template:** Review with privacy counsel to align with your exact production data flows.",
      "",
      `- **Data Controller:** ${company} (https://${domain})`,
      `- **Privacy & DSAR Contact:** ${privacyEmail}`,
      `- **Jurisdiction Footprint:** ${jurisdiction}`,
      `- **Effective Date:** ${reviewDate}`,
      "",
      "## 1. Lawful Bases & Retention",
      "- **Contract & Billing (Art. 6(1)(b)/(c)):** Retained during active engagement plus statutory accounting windows (up to 7 years).",
      "- **Security & Abuse Prevention (Art. 6(1)(f)):** DNS, TLS, and firewall logs retained up to 90 days.",
      flags.usesAnalyticsAds
        ? "- **Optional Analytics & Ads Cookies (Art. 6(1)(a)):** Blocked by default (`denied`) until explicit affirmative visitor consent via Consent Mode v2."
        : "- **Zero Third-Party Ad Trackers:** Only strictly necessary security/session storage is used; no third-party advertising pixels fire.",
      "",
      "## 2. Authorized Subprocessors",
      processorListMd,
      "",
      "## 3. Data Subject Rights (30-Day SLA)",
      `Request access, correction, portability, erasure, or consent withdrawal anytime via ${privacyEmail}. Requests are fulfilled within 30 calendar days.`,
      "",
    ].join("\n");

    const aiDisclosureJson = JSON.stringify(
      {
        schema_version: "1.0",
        regulation: "EU AI Act (Regulation (EU) 2024/1689) Article 50",
        organization: company,
        domain: domain,
        privacy_contact: privacyEmail,
        human_escalation_email: supportEmail,
        risk_classification: riskTier,
        customer_facing_ai_interactions: flags.usesAiChatbot,
        synthetic_media_labeling: flags.generatesSyntheticMedia,
        automated_scoring_human_review: flags.usesAutomatedScoring,
        trains_on_customer_data: flags.trainsOnCustomerData,
        prohibited_art5_practices: false,
        ai_providers: aiProviders,
        disclosure_url: `https://${domain}/ai-disclosure`,
        last_reviewed_utc: reviewDate,
      },
      null,
      2
    );

    const consentModeJson = JSON.stringify(
      {
        schema_version: "2.0",
        controller: company,
        domain: domain,
        eea_uk_strict_prior_consent: flags.servesEuUk,
        gtag_consent_default: {
          security_storage: "granted",
          functionality_storage: "granted",
          analytics_storage: flags.usesAnalyticsAds ? "denied" : "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          wait_for_update: 500,
        },
        subprocessors: processors,
        dsar_contact: privacyEmail,
      },
      null,
      2
    );

    return {
      company,
      domain,
      privacyEmail,
      supportEmail,
      jurisdiction,
      reviewDate,
      score,
      grade,
      riskTier,
      obligations,
      gaps,
      processors,
      aiProviders,
      aiDisclosureMarkdown,
      gdprNoticeMarkdown,
      aiDisclosureJson,
      consentModeJson,
    };
  }

  return {
    SOC2_CONTROLS,
    escHtml,
    cleanDomain,
    evaluateSoc2Readiness,
    evaluateGdprAndEuAiAct,
  };
});
