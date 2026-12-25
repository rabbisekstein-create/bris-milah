/* Counts taps on the phone and WhatsApp buttons by visitors who came from one
   of our Google ads. Included only on the baby and general pages: never on the
   adult pages, the health forms or the privacy page.
   Visitors who did not come from a Google ad: nothing is loaded or stored. */
(function () {
  "use strict";
  var ADS_ID = "AW-18652994282";
  var CALL_LABEL = "PpvzCKr1mtQdEOq1uL5F";      // "Phone button" in Google Ads
  var WHATSAPP_LABEL = "VslKCK31mtQdEOq1uL5F";  // "WhatsApp button" in Google Ads
  if (!ADS_ID || navigator.globalPrivacyControl) return;

  var KEY = "bm_from_ad";
  var fromAd = /[?&](gclid|gbraid|wbraid)=/.test(location.search);
  try {
    if (fromAd) sessionStorage.setItem(KEY, "1");
    else fromAd = sessionStorage.getItem(KEY) === "1";
  } catch (e) {}
  if (!fromAd) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", {
    ad_storage: "granted", ad_user_data: "granted",
    ad_personalization: "denied", analytics_storage: "denied"
  });
  gtag("js", new Date());
  gtag("config", ADS_ID, {
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false // never read what people type in forms
  });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS_ID;
  document.head.appendChild(s);

  var counted = {}; // each button counts once per page view
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    var label = /^tel:/i.test(href) ? CALL_LABEL
      : /^https:\/\/wa\.me\//i.test(href) ? WHATSAPP_LABEL : "";
    if (!label || counted[label]) return;
    counted[label] = true;
    gtag("event", "conversion", { send_to: ADS_ID + "/" + label, transport_type: "beacon" });
  }, true);
})();
