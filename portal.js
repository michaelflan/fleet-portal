/*
 * Xtract Fleet Activation Portal
 * Self-contained bundle: styles + markup + logic
 * Hosted externally; Webflow contains only a loader snippet.
 * Version: 2.0.0 — 2026-07-07
 */
(function () {
  "use strict";

  // ── 1. Inject styles ──────────────────────────────
  var XTR_CSS = "/* \u2500\u2500 Reset & Base \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n.xtr-portal { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; line-height: 1.5; padding: 2rem 1rem; }\n.xtr-portal * { box-sizing: border-box; }\n\n/* \u2500\u2500 Layout \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-center { max-width: 42rem; margin: 0 auto; }\n.xtr-narrow { max-width: 36rem; margin: 0 auto; }\n\n/* \u2500\u2500 Header \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-header { text-align: center; margin-bottom: 2rem; padding-top: 2rem; }\n.xtr-badge { display: inline-flex; align-items: center; gap: 0.5rem; background: #fff; border-radius: 9999px; padding: 0.375rem 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.06); border: 1px solid #f3f4f6; margin-bottom: 1rem; font-size: 0.75rem; font-weight: 500; color: #4b5563; }\n.xtr-dot { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: #22c55e; animation: xtr-pulse 2s infinite; }\n@keyframes xtr-pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }\n.xtr-title { font-size: 1.875rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem; }\n.xtr-subtitle { color: #6b7280; max-width: 28rem; margin: 0 auto; }\n\n/* \u2500\u2500 Cards \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }\n@media (max-width: 640px) { .xtr-grid { grid-template-columns: 1fr; } }\n.xtr-card { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.06); padding: 1.5rem; text-align: left; border: 1px solid #f3f4f6; cursor: pointer; transition: all 0.15s; }\n.xtr-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.08); border-color: #e5e7eb; transform: translateY(-1px); }\n.xtr-card-logo { height: 2.25rem; max-width: 8.75rem; object-fit: contain; object-position: left; margin-bottom: 0.75rem; }\n.xtr-card-desc { font-size: 0.875rem; color: #6b7280; line-height: 1.5; margin-bottom: 0.5rem; }\n.xtr-card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 0.75rem; }\n.xtr-card-cta { font-size: 0.875rem; font-weight: 500; color: #2563eb; transition: transform 0.15s; }\n.xtr-card:hover .xtr-card-cta { transform: translateX(4px); }\n.xtr-card-auth { display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; color: #2563eb; font-weight: 500; }\n.xtr-copy-btn { font-size: 0.75rem; color: #9ca3af; background: none; border: none; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 0.25rem; transition: all 0.15s; }\n.xtr-copy-btn:hover { color: #2563eb; background: #eff6ff; }\n.xtr-footer-note { margin-top: 2rem; text-align: center; font-size: 0.75rem; color: #9ca3af; }\n\n/* \u2500\u2500 Form Panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-panel { background: #fff; border-radius: 1rem; box-shadow: 0 4px 16px rgba(0,0,0,0.08); overflow: hidden; }\n.xtr-panel-header { padding: 1.5rem; border-bottom: 1px solid; }\n.xtr-panel-header-inner { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; margin-bottom: 0.75rem; }\n.xtr-panel-logo { height: 2.25rem; max-width: 10rem; object-fit: contain; }\n.xtr-panel-title { font-size: 1.25rem; font-weight: 700; color: #111827; }\n.xtr-panel-step { font-size: 0.875rem; color: #9ca3af; }\n.xtr-instructions { background: #eff6ff; border: 1px solid #dbeafe; border-radius: 0.5rem; padding: 0.75rem; margin-top: 0.75rem; font-size: 0.875rem; color: #1e40af; line-height: 1.5; }\n.xtr-instructions ol { list-style: decimal; }\n.xtr-instructions li { margin-bottom: 0.25rem; }\n.xtr-panel-body { padding: 1.5rem; }\n\n/* \u2500\u2500 Back link \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-back { display: inline-flex; align-items: center; gap: 0.25rem; color: #9ca3af; font-size: 0.875rem; cursor: pointer; background: none; border: none; transition: color 0.15s; }\n.xtr-back:hover { color: #4b5563; }\n.xtr-panel-back-row { padding: 1rem 1.5rem 0; }\n\n/* \u2500\u2500 Steps indicator \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-steps { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1.5rem; }\n.xtr-step { display: flex; align-items: center; gap: 0.375rem; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 500; transition: all 0.2s; }\n.xtr-step--active { background: #dbeafe; color: #1d4ed8; outline: 1px solid #bfdbfe; }\n.xtr-step--done { background: #f0fdf4; color: #15803d; }\n.xtr-step--pending { background: #f3f4f6; color: #9ca3af; }\n.xtr-step-num { width: 1rem; height: 1rem; border-radius: 50%; border: 1px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 0.625rem; }\n.xtr-step-connector { width: 1.5rem; height: 1px; background: #e5e7eb; }\n.xtr-step-connector--done { background: #86efac; }\n\n/* \u2500\u2500 Form fields \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-field { margin-bottom: 1rem; }\n.xtr-label { display: block; font-size: 0.875rem; font-weight: 500; color: #374151; margin-bottom: 0.25rem; }\n.xtr-required { color: #ef4444; }\n.xtr-input, .xtr-select { width: 100%; border: 1px solid #d1d5db; border-radius: 0.5rem; padding: 0.5rem 0.75rem; font-size: 0.875rem; transition: all 0.15s; background: #fff; font-family: inherit; }\n.xtr-input:focus, .xtr-select:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }\n.xtr-help { font-size: 0.75rem; color: #9ca3af; margin-top: 0.25rem; }\n.xtr-pw-wrap { position: relative; }\n.xtr-pw-toggle { position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%); font-size: 0.75rem; color: #6b7280; background: #f3f4f6; border: none; border-radius: 0.25rem; padding: 0.25rem 0.5rem; cursor: pointer; }\n\n/* \u2500\u2500 Shield note \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-shield { display: flex; align-items: flex-start; gap: 0.5rem; margin-top: 0.5rem; padding: 0.75rem; background: #f9fafb; border-radius: 0.5rem; }\n.xtr-shield-text { font-size: 0.75rem; color: #6b7280; }\n\n/* \u2500\u2500 Buttons \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-btn { width: 100%; color: #fff; font-weight: 600; font-size: 1rem; padding: 0.75rem; border-radius: 0.5rem; border: none; cursor: pointer; margin-top: 1rem; transition: opacity 0.15s, transform 0.1s; font-family: inherit; }\n.xtr-btn:hover { opacity: 0.9; }\n.xtr-btn:active { transform: scale(0.99); }\n.xtr-btn--disabled { background: #e5e7eb !important; color: #9ca3af !important; cursor: not-allowed; }\n.xtr-btn--disabled:hover { opacity: 1; }\n\n/* \u2500\u2500 Consent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-consent-header { padding: 1.5rem; border-bottom: 1px solid #dbeafe; background: rgba(239,246,255,0.5); }\n.xtr-consent-ref { font-size: 0.75rem; color: #9ca3af; font-family: monospace; }\n.xtr-consent-desc { font-size: 0.875rem; color: #6b7280; margin-top: 0.5rem; }\n.xtr-detail-block { background: #f9fafb; border-radius: 0.5rem; padding: 1rem; margin-bottom: 1.25rem; }\n.xtr-detail-label { font-size: 0.75rem; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 500; margin-bottom: 0.5rem; }\n.xtr-detail-row { display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 0.25rem; }\n.xtr-detail-key { font-size: 0.75rem; color: #9ca3af; width: 5rem; flex-shrink: 0; }\n.xtr-detail-val { font-size: 0.875rem; font-weight: 500; color: #1f2937; }\n.xtr-consent-body { border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1rem; max-height: 16rem; overflow-y: auto; background: #fff; margin-bottom: 1.25rem; font-size: 0.875rem; color: #374151; line-height: 1.6; white-space: pre-line; }\n.xtr-sig-block { border: 1px solid #bfdbfe; border-radius: 0.5rem; padding: 1.25rem; background: rgba(239,246,255,0.3); margin-bottom: 1.25rem; }\n.xtr-sig-title { font-size: 0.875rem; font-weight: 600; color: #1f2937; margin-bottom: 0.75rem; }\n.xtr-sig-note { font-size: 0.75rem; color: #6b7280; margin-bottom: 1rem; }\n.xtr-checkbox-wrap { display: flex; align-items: flex-start; gap: 0.75rem; margin-top: 1rem; cursor: pointer; }\n.xtr-checkbox-wrap input[type=\"checkbox\"] { margin-top: 0.125rem; width: 1rem; height: 1rem; accent-color: #2563eb; }\n.xtr-checkbox-label { font-size: 0.875rem; color: #374151; line-height: 1.4; }\n\n/* \u2500\u2500 Success \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-success { background: #fff; border-radius: 1rem; box-shadow: 0 4px 16px rgba(0,0,0,0.08); padding: 2rem; max-width: 32rem; margin: 0 auto; text-align: center; }\n.xtr-success-icon { width: 3rem; height: 3rem; margin: 0 auto 1rem; }\n.xtr-success-title { font-size: 1.5rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem; }\n.xtr-success-desc { color: #6b7280; margin-bottom: 1.5rem; }\n.xtr-success-details { background: #f9fafb; border-radius: 0.75rem; padding: 1.25rem; text-align: left; margin-bottom: 1.5rem; }\n.xtr-success-details > div { margin-bottom: 0.75rem; }\n.xtr-success-details .xtr-detail-label { font-size: 0.625rem; }\n.xtr-success-ref { font-family: monospace; font-size: 0.875rem; font-weight: 700; color: #1f2937; }\n.xtr-success-fleet { font-size: 0.875rem; font-weight: 600; color: #1f2937; }\n.xtr-success-next { font-size: 0.875rem; color: #374151; margin-top: 0.25rem; }\n.xtr-success-auth { display: flex; align-items: center; gap: 0.375rem; }\n.xtr-success-auth-text { font-size: 0.875rem; color: #15803d; font-weight: 500; }\n.xtr-success-auth-time { font-size: 0.75rem; color: #9ca3af; margin-top: 0.125rem; }\n.xtr-reset-btn { background: none; border: none; color: #2563eb; font-size: 0.875rem; font-weight: 500; cursor: pointer; font-family: inherit; }\n\n/* \u2500\u2500 Hidden \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.xtr-hidden { display: none !important; }";
  var styleEl = document.createElement("style");
  styleEl.id = "xtr-portal-styles";
  styleEl.textContent = XTR_CSS;
  document.head.appendChild(styleEl);

  // ── 2. Inject markup ──────────────────────────────
  var XTR_HTML = "<div class=\"xtr-portal\" id=\"xtrPortal\">\n\n  <!-- \u2550\u2550\u2550 PROVIDER SELECT \u2550\u2550\u2550 -->\n  <div id=\"viewSelect\">\n    <div class=\"xtr-center\">\n      <div class=\"xtr-header\">\n        <h1 class=\"xtr-title\">Fleet Activation</h1>\n        <p class=\"xtr-subtitle\">Select your telematics/dashcam provider below to connect your fleet to Xtract.</p>\n      </div>\n      <div class=\"xtr-grid\" id=\"providerGrid\"></div>\n      <p class=\"xtr-footer-note\">Don't see your provider? Contact your Xtract account manager for assistance.</p>\n    </div>\n  </div>\n\n  <!-- \u2550\u2550\u2550 FORM \u2550\u2550\u2550 -->\n  <div id=\"viewForm\" class=\"xtr-hidden\">\n    <div class=\"xtr-narrow\">\n      <div id=\"stepsForm\"></div>\n      <div class=\"xtr-panel\">\n        <div class=\"xtr-panel-back-row\"><button class=\"xtr-back\" onclick=\"goBack('form')\">&#x276E; Back to providers</button></div>\n        <div class=\"xtr-panel-header\" id=\"formHeader\"></div>\n        <div class=\"xtr-panel-body\">\n          <div id=\"formFields\"></div>\n          <div class=\"xtr-shield\">\n            <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\"><path d=\"M8 1L2 4v4c0 3.5 2.6 6.4 6 7 3.4-.6 6-3.5 6-7V4L8 1z\" stroke=\"#6B7280\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M5.5 8l2 2 3-3\" stroke=\"#6B7280\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></svg>\n            <p class=\"xtr-shield-text\">Your credentials are transmitted securely and stored encrypted. They are only used to connect your fleet to the Xtract platform.</p>\n          </div>\n          <button class=\"xtr-btn\" id=\"formSubmitBtn\" onclick=\"handleFormNext()\">Submit Activation Request</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- \u2550\u2550\u2550 CONSENT (Lytx) \u2550\u2550\u2550 -->\n  <div id=\"viewConsent\" class=\"xtr-hidden\">\n    <div class=\"xtr-narrow\">\n      <div id=\"stepsConsent\"></div>\n      <div class=\"xtr-panel\">\n        <div class=\"xtr-panel-back-row\"><button class=\"xtr-back\" onclick=\"goBack('consent')\">&#x276E; Back to details</button></div>\n        <div class=\"xtr-consent-header\" id=\"consentHeader\"></div>\n        <div class=\"xtr-panel-body\" id=\"consentBody\"></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- \u2550\u2550\u2550 SUCCESS \u2550\u2550\u2550 -->\n  <div id=\"viewSuccess\" class=\"xtr-hidden\">\n    <div class=\"xtr-success\" id=\"successContent\"></div>\n  </div>\n\n</div>";
  function mountPortal() {
    var root = document.getElementById("xtr-portal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "xtr-portal-root";
      var scriptTag = document.currentScript;
      if (scriptTag && scriptTag.parentNode) {
        scriptTag.parentNode.insertBefore(root, scriptTag);
      } else {
        document.body.appendChild(root);
      }
    }
    root.innerHTML = XTR_HTML;
    initPortal();
  }

  // ── 3. Portal logic ───────────────────────────────
  function initPortal() {
(function(){
  /* ── Data ─────────────────────────────────────── */
  var XTRACT = { name:"Xtract360 Ltd.", address:"3 Lloyds Ave, London, EC3N 3DS, United Kingdom", email:"support@xtract360.com" };

  var PROVIDERS = [
    { id:"samsara", name:"Samsara", color:"#1A1A2E", desc:"API token with Camera & Vehicle scopes",
      fields:[
        {n:"fleet_name",l:"Fleet / Company Name",t:"text",r:true,p:"e.g. Acme Logistics"},
        {n:"api_token",l:"Samsara API Token",t:"password",r:true,p:"Paste your API token here",h:"Create in Samsara portal → Settings → API Tokens. Required scopes: Camera & Safety (Read All), Vehicles (Read All)"},
        {n:"insurance_company",l:"Insurance Company Name",t:"text",r:true,p:"e.g. Allianz, AXA, Intact"},
        {n:"region",l:"Region",t:"select",r:true,o:["Select region...","North America","Europe"]},
        {n:"contact_name",l:"Contact Name",t:"text",r:true,p:"Primary contact"},
        {n:"contact_email",l:"Contact Email",t:"email",r:true,p:"email@company.com"}
      ],
      instructions:"<strong>How to get your API token</strong><ol style='margin:0.5rem 0 0 1.25rem;padding:0;'><li>Log into your <strong>Samsara portal</strong></li><li>Go to <strong>Settings → Developer → API Tokens</strong></li><li>Click <strong>Create Token</strong></li><li>Enable Read access for <strong>Camera &amp; Safety</strong> and <strong>Vehicles</strong></li><li>Copy the token — you won't see it again (paste it below)</li></ol>",
      consent:null },
    { id:"lytx", name:"Lytx", color:"#0066CC", desc:"API credentials + third party authorization",
      fields:[
        {n:"fleet_name",l:"Fleet / Company Name",t:"text",r:true,p:"e.g. Acme Logistics"},
        {n:"also_geotab",l:"Is this fleet also using Geotab for telematics?",t:"select",r:true,o:["Select...","Yes — Lytx for video/event enrichment alongside Geotab","No — Lytx is the sole telematics provider"],h:"This determines how your fleet is configured in Xtract"},
        {n:"insurance_company",l:"Insurance Company Name",t:"text",r:true,p:"e.g. Allianz, AXA, Intact"},
        {n:"region",l:"Region",t:"select",r:true,o:["Select region...","North America","Europe"]},
        {n:"contact_name",l:"Contact Name",t:"text",r:true,p:"Primary contact"},
        {n:"contact_title",l:"Title / Role",t:"text",r:true,p:"e.g. Fleet Manager, VP Operations"},
        {n:"contact_email",l:"Contact Email",t:"email",r:true,p:"email@company.com"}
      ],
      instructions:"Lytx requires a <strong>Third Party Authorization</strong> before granting API access. After you complete this form, we handle everything — submit the signed authorization to Lytx, and they provision the credentials. <strong>You do not need to provide API credentials yourself.</strong>",
      consent:{
        title:"Lytx Third Party Data Access Authorization", ref:"CATA-STD-002",
        body:"The undersigned client (\"Client\") desires to grant the individual or organization listed below (\"Third Party\") access to Client's DriveCam Online / Lytx Account, including access to Client Data, and hereby authorizes Lytx, Inc. (\"Lytx\") to provide such access, which may include the creation of a user account and/or API credentials, to such Third Party.\n\n\"Client Data\" means the information, data and content captured or retained by Lytx relating to Client use of Lytx products and services.\n\nClient acknowledges and agrees that the Third Party will have full access to the Client Data and the ability to add and/or modify Client Data. Lytx shall not be liable for any actions, access or activity of the Third Party.\n\nClient shall ensure such Third Party only accesses Client Data on behalf of Client and for no other purpose. Client represents and warrants Client has all necessary rights and permissions to grant the access contemplated herein to the Third Party.\n\nClient shall defend, indemnify and hold Lytx, its officers, directors, employees, agents, affiliates, suppliers, subcontractors, vendors and licensors harmless from all losses, claims and costs, including reasonable attorneys' fees, arising from this authorization or the Third Party's access to Client Data, including without limitation any misuse of Client Data, or the violation by Client or Third Party of applicable federal or state laws, statutes or regulations.",
        tp:[{k:"Name",v:XTRACT.name},{k:"Address",v:XTRACT.address},{k:"Email",v:XTRACT.email}],
        sig:[
          {n:"consent_signer_name",l:"Full Name",t:"text",r:true,p:"Your full name"},
          {n:"consent_signer_title",l:"Title / Role",t:"text",r:true,p:"e.g. Fleet Manager, VP Operations"},
          {n:"consent_signer_email",l:"Email Address",t:"email",r:true,p:"email@company.com"}
        ]
      }
    },
    { id:"netradyne", name:"Netradyne", color:"#FF6B00", desc:"API key + tenant ID (max 2 tokens)",
      fields:[
        {n:"fleet_name",l:"Fleet / Company Name",t:"text",r:true,p:"e.g. Northeast DSP Fleet"},
        {n:"api_key",l:"Netradyne API Key",t:"password",r:true,p:"Your Netradyne API key",h:"Important: Netradyne only allows 2 active tokens. Ensure this key is dedicated for Xtract use."},
        {n:"insurance_company",l:"Insurance Company Name",t:"text",r:true,p:"e.g. Allianz, AXA, Intact"},
        {n:"tenant_id",l:"Tenant ID",t:"text",r:true,p:"Your Netradyne tenant identifier"},
        {n:"org_structure",l:"Organisation Structure",t:"select",r:true,o:["Select...","Single Fleet (one API key)","Parent + Children (multiple fleets under one account)"]},
        {n:"region",l:"Region",t:"select",r:true,o:["Select region...","North America","Europe"]},
        {n:"subscription",l:"Netradyne Subscription Level",t:"select",r:true,o:["Select...","Full (GPS + Accelerometer + Video + Events)","Basic (Events + Video only)"],h:"GPS and accelerometer are only available on certain subscriptions"},
        {n:"contact_name",l:"Contact Name",t:"text",r:true,p:"Primary contact"},
        {n:"contact_email",l:"Contact Email",t:"email",r:true,p:"email@company.com"}
      ],
      instructions:"<strong>How to get your API key &amp; tenant ID</strong><ol style='margin:0.5rem 0 0 1.25rem;padding:0;'><li>Log into your <strong>Netradyne portal</strong></li><li>Locate your <strong>API key</strong> and <strong>Tenant ID</strong></li><li>Paste both below</li></ol><p style='margin-top:0.5rem;font-size:0.8rem;opacity:0.85;'>⚠️ Netradyne only supports <strong>2 active tokens</strong> — please dedicate one for Xtract. For parent/child orgs, a single parent-level key covers all child fleets.</p>",
      consent:null },
    { id:"geotab", name:"Geotab", color:"#00A651", desc:"Database name + region configuration",
      fields:[
        {n:"fleet_name",l:"Fleet / Company Name",t:"text",r:true,p:"e.g. Acme Logistics"},
        {n:"database_name",l:"Geotab Database Name",t:"text",r:true,p:"e.g. acmelogistics_db",h:"Found in your Geotab admin panel URL"},
        {n:"insurance_company",l:"Insurance Company Name",t:"text",r:true,p:"e.g. Allianz, AXA, Intact"},
        {n:"region",l:"Region",t:"select",r:true,o:["Select region...","North America","Europe"]},
        {n:"contact_name",l:"Contact Name",t:"text",r:true,p:"Primary contact for setup"},
        {n:"contact_email",l:"Contact Email",t:"email",r:true,p:"email@company.com"}
      ],
      instructions:"Provide your <strong>Geotab database name</strong> below. You can find this in your admin URL (e.g. <strong>my.geotab.com/your_database</strong>). <strong>Our team will be in touch to complete setup.</strong>",
      consent:null }
  ];

  /* Logo URLs — using provider name text as fallback if base64 too large for embed */
  var LOGOS = {};
LOGOS.geotab = "data:image/jpeg;base64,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";
  LOGOS.samsara = "data:image/jpeg;base64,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";
  LOGOS.lytx = "data:image/jpeg;base64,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";
  LOGOS.netradyne = "data:image/jpeg;base64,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";

  /* ── State ─────────────────────────────────────── */
  var state = { provider:null, formData:{}, consentData:{}, consentChecked:false, consentTimestamp:null, pwVisible:{} };

  function getProvider() { return PROVIDERS.find(function(p){ return p.id === state.provider; }); }
  function hasConsent() { var p = getProvider(); return p && p.consent !== null; }

  /* ── View switching ─────────────────────────────── */
  function showView(id) {
    ['viewSelect','viewForm','viewConsent','viewSuccess'].forEach(function(v){
      document.getElementById(v).classList.add('xtr-hidden');
    });
    document.getElementById(id).classList.remove('xtr-hidden');
  }

  /* ── Steps indicator ────────────────────────────── */
  function renderSteps(containerId, steps, current) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var html = '<div class="xtr-steps">';
    steps.forEach(function(s,i){
      var cls = i === current ? 'xtr-step--active' : (i < current ? 'xtr-step--done' : 'xtr-step--pending');
      html += '<div class="xtr-step ' + cls + '">';
      if (i < current) {
        html += '<svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="#10B981"/><path d="M3.5 6l2 2 3-3" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>';
      } else {
        html += '<span class="xtr-step-num">' + (i+1) + '</span>';
      }
      html += ' ' + s + '</div>';
      if (i < steps.length - 1) html += '<div class="xtr-step-connector' + (i < current ? ' xtr-step-connector--done' : '') + '"></div>';
    });
    html += '</div>';
    el.innerHTML = html;
  }

  /* ── Provider grid ──────────────────────────────── */
  function renderGrid() {
    var grid = document.getElementById('providerGrid');
    var html = '';
    PROVIDERS.forEach(function(p){
      html += '<div class="xtr-card" data-provider="' + p.id + '" onclick="selectProvider(\'' + p.id + '\')">';
      html += '<img class="xtr-card-logo" src="' + LOGOS[p.id] + '" alt="' + p.name + '">';
      html += '<p class="xtr-card-desc">' + p.desc + '</p>';
      if (p.consent) html += '<div class="xtr-card-auth"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="1" width="12" height="16" rx="2" stroke="#0066CC" stroke-width="1.5" fill="none"/><path d="M6 6h6M6 9h6M6 12h4" stroke="#0066CC" stroke-width="1.2" stroke-linecap="round"/></svg> Includes authorization step</div>';
      html += '<div class="xtr-card-footer"><span class="xtr-card-cta">Get started →</span>';
      html += '<button class="xtr-copy-btn" onclick="event.stopPropagation();copyLink(\'' + p.id + '\',this)">📋 Copy link</button>';
      html += '</div></div>';
    });
    grid.innerHTML = html;
  }

  /* ── Build form fields ──────────────────────────── */
  function renderFormFields() {
    var p = getProvider();
    if (!p) return;
    /* Header */
    var hdr = document.getElementById('formHeader');
    hdr.style.borderBottomColor = p.color + '20';
    hdr.innerHTML = '<div class="xtr-panel-header-inner"><img class="xtr-panel-logo" src="' + LOGOS[p.id] + '" alt="' + p.name + '"><div><div class="xtr-panel-title">Activate Your Fleet</div><div class="xtr-panel-step">Step 1: Provide your fleet details</div></div></div>' +
      '<div class="xtr-instructions">' + p.instructions + '</div>';

    /* Fields */
    var container = document.getElementById('formFields');
    var html = '';
    p.fields.forEach(function(f){
      html += '<div class="xtr-field">';
      html += '<label class="xtr-label">' + f.l + (f.r ? ' <span class="xtr-required">*</span>' : '') + '</label>';
      if (f.t === 'select') {
        html += '<select class="xtr-select" data-field="' + f.n + '" onchange="updateForm(this)">';
        f.o.forEach(function(opt,i){ html += '<option value="' + (i===0?'':opt) + '">' + opt + '</option>'; });
        html += '</select>';
      } else if (f.t === 'password') {
        html += '<div class="xtr-pw-wrap"><input class="xtr-input" type="password" data-field="' + f.n + '" placeholder="' + (f.p||'') + '" oninput="updateForm(this)" id="pw_' + f.n + '"><button class="xtr-pw-toggle" type="button" onclick="togglePw(\'' + f.n + '\',this)">Show</button></div>';
      } else {
        html += '<input class="xtr-input" type="' + f.t + '" data-field="' + f.n + '" placeholder="' + (f.p||'') + '" oninput="updateForm(this)">';
      }
      if (f.h) html += '<p class="xtr-help">' + f.h + '</p>';
      html += '</div>';
    });
    container.innerHTML = html;

    /* Button text */
    var btn = document.getElementById('formSubmitBtn');
    btn.textContent = hasConsent() ? 'Next: Review Authorization →' : 'Submit Activation Request';
    btn.style.backgroundColor = p.color;

    /* Steps */
    var steps = hasConsent() ? ['Details','Authorization','Submit'] : ['Details','Submit'];
    renderSteps('stepsForm', steps, 0);
  }

  /* ── Consent view ───────────────────────────────── */
  function renderConsent() {
    var p = getProvider();
    if (!p || !p.consent) return;
    var c = p.consent;

    /* Pre-fill from form */
    if (!state.consentData.consent_signer_name && state.formData.contact_name) state.consentData.consent_signer_name = state.formData.contact_name;
    if (!state.consentData.consent_signer_title && state.formData.contact_title) state.consentData.consent_signer_title = state.formData.contact_title;
    if (!state.consentData.consent_signer_email && state.formData.contact_email) state.consentData.consent_signer_email = state.formData.contact_email;

    /* Header */
    var hdr = document.getElementById('consentHeader');
    hdr.innerHTML = '<div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.25rem;"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="1" width="12" height="16" rx="2" stroke="#0066CC" stroke-width="1.5" fill="none"/><path d="M6 6h6M6 9h6M6 12h4" stroke="#0066CC" stroke-width="1.2" stroke-linecap="round"/></svg><div><div style="font-size:1.125rem;font-weight:700;color:#111827;">' + c.title + '</div><div class="xtr-consent-ref">' + c.ref + '</div></div></div><p class="xtr-consent-desc">Your details have been captured. Please review the authorization below and sign to complete your activation request.</p>';

    /* Body */
    var body = document.getElementById('consentBody');
    var html = '';

    /* Fleet details recap */
    html += '<div class="xtr-detail-block"><div class="xtr-detail-label">Your Fleet Details</div>';
    if (state.formData.fleet_name) html += '<div class="xtr-detail-row"><span class="xtr-detail-key">Fleet:</span><span class="xtr-detail-val">' + state.formData.fleet_name + '</span></div>';
    if (state.formData.contact_name) html += '<div class="xtr-detail-row"><span class="xtr-detail-key">Contact:</span><span class="xtr-detail-val">' + state.formData.contact_name + '</span></div>';
    if (state.formData.contact_title) html += '<div class="xtr-detail-row"><span class="xtr-detail-key">Title:</span><span class="xtr-detail-val">' + state.formData.contact_title + '</span></div>';
    if (state.formData.contact_email) html += '<div class="xtr-detail-row"><span class="xtr-detail-key">Email:</span><span class="xtr-detail-val">' + state.formData.contact_email + '</span></div>';
    html += '</div>';

    /* Third party */
    html += '<div class="xtr-detail-block"><div class="xtr-detail-label">Third Party Receiving Access</div>';
    c.tp.forEach(function(f){ html += '<div class="xtr-detail-row"><span class="xtr-detail-key" style="width:4rem;">' + f.k + ':</span><span class="xtr-detail-val">' + f.v + '</span></div>'; });
    html += '</div>';

    /* Legal body */
    html += '<div class="xtr-consent-body">' + c.body + '</div>';

    /* Signature block */
    html += '<div class="xtr-sig-block"><div class="xtr-sig-title">Client Signature</div>';
    html += '<div class="xtr-sig-note">By completing these fields, I certify that I have all necessary rights and authority to grant this authorization on behalf of <strong>' + (state.formData.fleet_name || 'the Client') + '</strong>.</div>';
    c.sig.forEach(function(f){
      html += '<div class="xtr-field"><label class="xtr-label">' + f.l + ' <span class="xtr-required">*</span></label>';
      html += '<input class="xtr-input" type="' + f.t + '" data-consent="' + f.n + '" placeholder="' + (f.p||'') + '" value="' + (state.consentData[f.n]||'') + '" oninput="updateConsent(this)"></div>';
    });
    html += '<label class="xtr-checkbox-wrap"><input type="checkbox" id="consentCheck" ' + (state.consentChecked?'checked':'') + ' onchange="state.consentChecked=this.checked;updateConsentBtn()"><span class="xtr-checkbox-label">I have read and agree to the above Client Authorization for Third Party Access to Client Data. I authorize Lytx, Inc. to provide <strong>Xtract360 Ltd.</strong> with access to our account and data as described above.</span></label>';
    html += '</div>';

    /* Submit */
    html += '<button class="xtr-btn" id="consentSubmitBtn" style="background:#2563eb;" onclick="handleConsentSubmit()">Sign & Submit Activation Request</button>';
    html += '<div class="xtr-shield" style="margin-top:0.75rem;"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L2 4v4c0 3.5 2.6 6.4 6 7 3.4-.6 6-3.5 6-7V4L8 1z" stroke="#6B7280" stroke-width="1.2" fill="none"/><path d="M5.5 8l2 2 3-3" stroke="#6B7280" stroke-width="1.2" stroke-linecap="round"/></svg><p class="xtr-shield-text">A timestamped record of this authorization will be stored securely and provided to Lytx as part of the access request process.</p></div>';

    body.innerHTML = html;

    renderSteps('stepsConsent', ['Details','Authorization','Submit'], 1);
    updateConsentBtn();
  }

  /* ── Success view ───────────────────────────────── */
  function renderSuccess() {
    var p = getProvider();
    var refId = 'XTR-' + Date.now().toString(36).toUpperCase().slice(-6);
    var html = '<svg class="xtr-success-icon" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="#10B981" stroke-width="3" fill="#ECFDF5"/><path d="M15 24l7 7 12-12" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    html += '<h2 class="xtr-success-title">Activation Request Submitted</h2>';
    html += '<p class="xtr-success-desc">Your <strong style="color:' + p.color + '">' + p.name + '</strong> fleet activation request has been received.</p>';
    html += '<div class="xtr-success-details">';
    html += '<div><div class="xtr-detail-label">Reference</div><div class="xtr-success-ref">' + refId + '</div></div>';
    html += '<div><div class="xtr-detail-label">Fleet</div><div class="xtr-success-fleet">' + (state.formData.fleet_name||'—') + '</div></div>';
    if (hasConsent() && state.consentTimestamp) {
      html += '<div><div class="xtr-detail-label">Lytx Authorization</div>';
      html += '<div class="xtr-success-auth"><svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="7" fill="#10B981"/><path d="M4 7l2.5 2.5L10 5" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg><span class="xtr-success-auth-text">Signed by ' + (state.consentData.consent_signer_name||'') + '</span></div>';
      html += '<div class="xtr-success-auth-time">' + new Date(state.consentTimestamp).toLocaleString('en-GB',{dateStyle:'long',timeStyle:'short'}) + ' UTC</div></div>';
    }
    html += '<div style="padding-top:0.75rem;border-top:1px solid #e5e7eb;"><div class="xtr-detail-label">Next Steps</div><div class="xtr-success-next">Our operations team will validate your credentials and configure your fleet within 24 hours. You\'ll receive confirmation at <strong>' + (state.formData.contact_email||'') + '</strong>.</div></div>';
    html += '</div>';
    html += '<button class="xtr-reset-btn" onclick="resetAll()">← Submit another fleet</button>';
    document.getElementById('successContent').innerHTML = html;
  }

  /* ── Event handlers ─────────────────────────────── */
  window.selectProvider = function(id) {
    state.provider = id;
    state.formData = {};
    state.consentData = {};
    state.consentChecked = false;
    state.pwVisible = {};
    renderFormFields();
    showView('viewForm');
  };

  window.goBack = function(from) {
    if (from === 'consent') { showView('viewForm'); }
    else if (from === 'form') { state.provider = null; state.formData = {}; state.consentData = {}; state.consentChecked = false; showView('viewSelect'); }
  };

  window.updateForm = function(el) {
    state.formData[el.getAttribute('data-field')] = el.value;
  };

  window.updateConsent = function(el) {
    state.consentData[el.getAttribute('data-consent')] = el.value;
    updateConsentBtn();
  };

  function updateConsentBtn() {
    var btn = document.getElementById('consentSubmitBtn');
    if (!btn) return;
    var p = getProvider();
    if (!p || !p.consent) return;
    var allFilled = p.consent.sig.every(function(f){ return (state.consentData[f.n]||'').trim().length > 0; });
    var ok = state.consentChecked && allFilled;
    if (ok) { btn.classList.remove('xtr-btn--disabled'); btn.disabled = false; }
    else { btn.classList.add('xtr-btn--disabled'); btn.disabled = true; }
  }

  function submitToWebhook(callback) {
    var payload = { provider: state.provider, timestamp: new Date().toISOString() };
    var p = getProvider();
    p.fields.forEach(function(f){ if (state.formData[f.n]) payload[f.n] = (f.t === 'password') ? '***PROVIDED***' : state.formData[f.n]; });
    if (hasConsent() && state.consentChecked) {
      payload.consent_signed = true;
      payload.consent_signer_name = state.consentData.consent_signer_name || '';
      payload.consent_signer_title = state.consentData.consent_signer_title || '';
      payload.consent_signer_email = state.consentData.consent_signer_email || '';
      payload.consent_timestamp = state.consentTimestamp;
    }
    fetch('https://hooks.zapier.com/hooks/catch/9113441/u0s261n/', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)
    }).then(function(){ if (callback) callback(); }).catch(function(){ if (callback) callback(); });
  }

  window.handleFormNext = function() {
    if (hasConsent()) { renderConsent(); showView('viewConsent'); }
    else { state.consentTimestamp = new Date().toISOString(); submitToWebhook(function(){ renderSuccess(); showView('viewSuccess'); }); }
  };

  window.handleConsentSubmit = function() {
    state.consentTimestamp = new Date().toISOString();
    submitToWebhook(function(){ renderSuccess(); showView('viewSuccess'); });
  };

  window.resetAll = function() {
    state = { provider:null, formData:{}, consentData:{}, consentChecked:false, consentTimestamp:null, pwVisible:{} };
    showView('viewSelect');
  };

  window.togglePw = function(fieldName, btn) {
    var inp = document.getElementById('pw_' + fieldName);
    if (inp.type === 'password') { inp.type = 'text'; btn.textContent = 'Hide'; }
    else { inp.type = 'password'; btn.textContent = 'Show'; }
  };

  window.copyLink = function(id, btn) {
    var url = window.location.origin + window.location.pathname + '?provider=' + id;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function(){
        btn.textContent = '✓ Copied!'; btn.style.color = '#16a34a';
        setTimeout(function(){ btn.textContent = '📋 Copy link'; btn.style.color = ''; }, 2000);
      });
    }
  };

  /* ── URL param auto-select ──────────────────────── */
  function checkUrlParam() {
    var params = new URLSearchParams(window.location.search);
    var pid = params.get('provider');
    if (pid && PROVIDERS.find(function(p){ return p.id === pid; })) {
      selectProvider(pid);
    }
  }

  /* ── Init ───────────────────────────────────────── */
  renderGrid();
  checkUrlParam();

})();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPortal);
  } else {
    mountPortal();
  }
})();
