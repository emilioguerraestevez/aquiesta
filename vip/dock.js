/* Dock de inicio: botón fijo en la esquina inferior izquierda, por encima de todo. Lleva al hub. */
(function () {
  if (document.getElementById('dock-home')) return;
  var st = document.createElement('style');
  st.textContent = '#dock-home{position:fixed;left:calc(16px + env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));z-index:2147483647;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;text-decoration:none;background:rgba(255,255,255,.72);-webkit-backdrop-filter:saturate(180%) blur(18px);backdrop-filter:saturate(180%) blur(18px);box-shadow:0 0 0 1px rgba(0,0,0,.10),0 6px 20px rgba(0,0,0,.18);transition:transform .22s cubic-bezier(.3,.9,.3,1),box-shadow .22s;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation}' +
    '#dock-home svg{width:24px;height:24px;display:block}#dock-home svg *{stroke:#1d1d1f;fill:none;stroke-width:1.6}' +
    '#dock-home:hover{transform:scale(1.12);box-shadow:0 0 0 1px rgba(0,0,0,.12),0 10px 28px rgba(0,0,0,.26)}#dock-home:active{transform:scale(.94)}' +
    '#dock-home:after{content:attr(data-t);position:absolute;left:56px;white-space:nowrap;font:600 12px Montserrat,-apple-system,sans-serif;color:#fff;background:rgba(29,29,31,.88);padding:6px 11px;border-radius:999px;opacity:0;transform:translateX(-4px);transition:.2s;pointer-events:none}' +
    '#dock-home:hover:after{opacity:1;transform:none}' +
    '@media print{#dock-home{display:none!important}}';
  document.head.appendChild(st);
  var a = document.createElement('a');
  a.id = 'dock-home'; a.href = '../hub/'; a.setAttribute('aria-label', 'Inicio'); a.setAttribute('data-t', 'Inicio');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2"/><rect x="8" y="8" width="8" height="8" rx="2"/></svg>';
  a.addEventListener('dragstart', function (e) { e.preventDefault(); });
  (document.body || document.documentElement).appendChild(a);
})();
