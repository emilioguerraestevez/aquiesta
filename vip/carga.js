/* Pantalla de carga general: evita el parpadeo de la pantalla de clave al entrar o volver al hub.
   Si hay sesión guardada, cubre la página hasta que la app esté lista (o la clave falle). */
(function () {
  var CL = ['hubK', 'adK', 'rpK', 'puK', 'acK'];
  function hay() { try { return CL.some(function (k) { return sessionStorage.getItem(k); }); } catch (e) { return false; } }
  var esHub = /\/hub\/?$/.test(location.pathname) || /\/hub\/index\.html$/.test(location.pathname);
  if (!hay() && !esHub) return;                       // sin sesión: se ve la clave de inmediato
  if (!hay()) return;
  var st = document.createElement('style');
  st.textContent = '#pc{position:fixed;inset:0;z-index:2147483646;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;transition:opacity .2s cubic-bezier(.2,.8,.2,1)}' +
    '#pc.fuera{opacity:0;pointer-events:none}#pc svg{width:44px;height:44px}#pc svg *{stroke:#c7c7cc;fill:none;stroke-width:1.5}' +
    '#pc i{display:block;width:96px;height:3px;border-radius:2px;background:#e8e8ed;overflow:hidden;position:relative}' +
    '#pc i:after{content:"";position:absolute;top:0;bottom:0;width:40%;border-radius:2px;background:#0088ff;animation:pcb 1.1s cubic-bezier(.4,0,.2,1) infinite}' +
    '@keyframes pcb{0%{left:-40%}100%{left:100%}}@media(prefers-reduced-motion:reduce){#pc i:after{animation:none;width:100%;opacity:.5}}@media print{#pc{display:none}}';
  document.head.appendChild(st);
  var d = document.createElement('div'); d.id = 'pc'; d.setAttribute('role', 'status'); d.setAttribute('aria-label', 'Cargando');
  d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2"/><rect x="8" y="8" width="8" height="8" rx="2"/></svg><i></i>';
  document.documentElement.appendChild(d);
  var t0 = Date.now(), listo = false;
  function quitar() { if (listo) return; listo = true; d.classList.add('fuera'); setTimeout(function () { d.remove(); }, 260); }
  function visible(e) { return e && !e.classList.contains('oculto') && getComputedStyle(e).display !== 'none'; }
  var iv = setInterval(function () {
    var el = document.getElementById('login'), cargado = document.readyState !== 'loading';
    if (!cargado) return;
    var ok = el ? !visible(el) : (document.readyState === 'complete' && Date.now() - t0 > 450);
    if (!ok && !hay() && Date.now() - t0 > 300) ok = true;       // la clave se rechazó: que se vea la pantalla de clave
    if (ok || Date.now() - t0 > 5000) { clearInterval(iv); quitar(); }
  }, 60);
})();
