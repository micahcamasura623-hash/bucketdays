/* BucketDays cookie consent + Google tag (Consent Mode v2: everything denied until the visitor accepts) */
(function () {
  var ID = 'AW-18507412210', KEY = 'bd_cookie_consent';
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; d.head.appendChild(s);
    w.gtag('js', new Date()); w.gtag('config', ID);
  }
  function grant(v) {
    var g = v ? 'granted' : 'denied';
    w.gtag('consent', 'update', { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g });
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'granted') { grant(true); return; }
  if (saved === 'denied') return;
  function show() {
    var b = d.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie consent');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:560px;margin:0 auto;background:#fff;color:#1d1d1f;border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.2);padding:16px 18px;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
    b.innerHTML = '<div style="margin-bottom:12px">We use cookies to measure how our adverts perform. Nothing is set unless you accept. <a href="/privacy.html" style="color:#ff5a4d">Privacy &amp; cookies</a></div><div style="display:flex;gap:10px"><button id="bd-ok" style="flex:1;background:#ff5a4d;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:600;cursor:pointer">Accept</button><button id="bd-no" style="flex:1;background:#f1f1f3;color:#1d1d1f;border:0;border-radius:999px;padding:10px 16px;font-weight:600;cursor:pointer">Decline</button></div>';
    d.body.appendChild(b);
    function done(v) { try { localStorage.setItem(KEY, v ? 'granted' : 'denied'); } catch (e) {} if (v) grant(true); b.remove(); }
    d.getElementById('bd-ok').onclick = function () { done(true); };
    d.getElementById('bd-no').onclick = function () { done(false); };
  }
  if (d.body) show(); else d.addEventListener('DOMContentLoaded', show);
})();
