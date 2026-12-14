/* gate.js: login screen shown before any page.
   Load synchronously (no defer/async) near the top of <head> so nothing paints first.
   This only keeps casual visitors out: the site is static, so page source and
   files stay reachable to anyone who goes looking. */
(function () {
  var KEY = 'rb-gate';
  var HASHES = ['f4c44266a2dfad9847930615218f2811c5ee3248c6df3d3921a6d2b8e67c8bf6']; // SHA-256 of each accepted password
  var HASH = HASHES[0]; // value kept in storage after sign-in

  // Login lasts until the tab is closed. Change these two to change that.
  function isUnlocked() {
    try { return HASHES.indexOf(sessionStorage.getItem(KEY)) !== -1; } catch (e) { return false; }
  }
  function remember() {
    try { sessionStorage.setItem(KEY, HASH); } catch (e) { /* storage blocked: ask again next page */ }
  }

  if (isUnlocked()) return;

  // crypto.subtle exists only on secure origins.
  if (!(window.crypto && window.crypto.subtle) && location.protocol === 'http:') {
    location.replace('https:' + location.href.slice(5));
  }

  var style = document.createElement('style');
  style.textContent =
    'html.rb-locked{overflow:hidden!important}' +
    'html.rb-locked body{visibility:hidden!important}' +
    'html.rb-locked body *{visibility:hidden!important}' +
    '#rb-gate{position:fixed;inset:0;z-index:2147483647;display:flex;overflow:auto;padding:24px;' +
      'background:var(--bg,#070b12);color:var(--fg,#e9eef7);cursor:auto;' +
      'font:16px/1.5 "DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}' +
    '#rb-gate *{box-sizing:border-box}' +
    // cursor.js hides the system cursor with !important; win back on the gate.
    'html #rb-gate,html #rb-gate *{cursor:auto!important}' +
    'html #rb-gate input{cursor:text!important}html #rb-gate button{cursor:pointer!important}' +
    'html.rb-cursor-on #rb-gate,html.rb-cursor-on #rb-gate *{cursor:auto!important}' +
    'html.rb-cursor-on #rb-gate input{cursor:text!important}' +
    'html.rb-cursor-on #rb-gate button{cursor:pointer!important}' +
    '#rb-gate form{margin:auto;width:100%;max-width:380px;display:flex;flex-direction:column;gap:8px}' +
    // Self-intro above the form: who you're signing in for, in the site's own
    // display/mono/voice tiers. Sized in relative units so it survives small screens.
    '#rb-gate .rb-intro{margin:0 0 20px}' +
    '#rb-gate .rb-intro-kicker{margin:0 0 10px;font:600 11px/1.4 "JetBrains Mono","SF Mono",ui-monospace,monospace;letter-spacing:0.14em;text-transform:uppercase;color:var(--ac2,#7dd3c0)}' +
    '#rb-gate .rb-intro-name{margin:0 0 8px;font:600 26px/1.2 "Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-0.02em;color:inherit}' +
    '#rb-gate .rb-intro-bio{margin:0;font-size:14px;line-height:1.55;color:var(--fg2,#8593a8)}' +
    '#rb-gate h1{margin:0 0 16px;font:600 24px/1.25 inherit;font-family:inherit;color:inherit}' +
    '#rb-gate label{font-size:14px}' +
    '#rb-gate input{min-height:44px;padding:8px 12px;margin-bottom:8px;border-radius:8px;font:inherit;' +
      'border:1px solid var(--fg3,#7d889b);background:transparent;color:inherit}' +
    '#rb-gate button{min-height:44px;border:0;border-radius:8px;font:600 16px inherit;font-family:inherit;' +
      'background:var(--ac2,#5eead4);color:var(--bg,#070b12)}' +
    '#rb-gate :focus-visible{outline:2px solid var(--ac2,#5eead4);outline-offset:2px}' +
    '#rb-gate p{margin:8px 0 0;font-size:14px}' +
    '#rb-gate .rb-intro + h1{margin-top:24px}';
  var gate = document.createElement('div');
  gate.id = 'rb-gate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.setAttribute('aria-labelledby', 'rb-gate-title');
  gate.innerHTML =
    '<form novalidate>' +
      '<div class="rb-intro">' +
        '<p class="rb-intro-kicker">Private portfolio</p>' +
        '<p class="rb-intro-name">Robert Babiarz</p>' +
        '<p class="rb-intro-bio">Senior product designer &amp; UX leader — a decade of high-consequence work across enterprise SaaS, connected lighting, and fintech. Sign in to explore the case studies.</p>' +
      '</div>' +
      '<h1 id="rb-gate-title">Sign in to view this portfolio</h1>' +
      '<label for="rb-pass">Password</label>' +
      '<input id="rb-pass" name="password" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false">' +
      '<button type="submit">Sign in</button>' +
      '<p role="alert" aria-live="polite"></p>' +
    '</form>';

  // Some bundled pages replace the whole document after loading, so
  // put the gate back whenever it goes missing.
  function mount() {
    var root = document.documentElement;
    if (!root) return;
    if (!style.isConnected) (document.head || root).appendChild(style);
    if (!root.classList.contains('rb-locked')) root.classList.add('rb-locked');
    if (gate.parentNode !== root) root.appendChild(gate);
    if (document.body && !document.body.inert) document.body.inert = true;
  }
  mount();
  var watcher = new MutationObserver(mount);
  watcher.observe(document, { childList: true, subtree: true });

  var pass = gate.querySelector('#rb-pass');
  var msg = gate.querySelector('p');

  // Keep page shortcuts and game controls from reacting while locked.
  function swallow(e) { e.stopImmediatePropagation(); }
  var KEYS = ['keydown', 'keyup', 'keypress'];
  KEYS.forEach(function (t) { window.addEventListener(t, swallow, true); });

  function unlock() {
    KEYS.forEach(function (t) { window.removeEventListener(t, swallow, true); });
    window.removeEventListener('storage', onStorage);
    watcher.disconnect();
    document.documentElement.classList.remove('rb-locked');
    gate.remove();
    style.remove();
    if (document.body) document.body.inert = false;
  }

  // An embedded page unlocks when the page around it does.
  function onStorage(e) { if (e.key === KEY && HASHES.indexOf(e.newValue) !== -1) unlock(); }
  window.addEventListener('storage', onStorage);

  function ready() {
    if (!gate.isConnected) return;
    mount();
    if (window.parent === window) pass.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  gate.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var text = pass.value.trim().toLowerCase();
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      var h = hex(buf);
      if (HASHES.indexOf(h) !== -1) { HASH = h; remember(); unlock(); return; }
      msg.textContent = 'That password does not match. Try again.';
      pass.value = '';
      pass.focus();
    }).catch(function () {
      msg.textContent = 'Sign-in could not run here. Open the site over https and try again.';
    });
  });
})();
