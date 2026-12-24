var EXEC = 'https://script.google.com/macros/s/AKfycbw6vElQIbY4dTt1Azn4M4fqI1byjR2br9To57a82wv-RH0VJAIsZEYE8bzwhRHwAn7L/exec';
var OFICINA = !!document.querySelector('link[href*="office.css"]');          // solo las pantallas internas llevan reintento y barra
var LEE = /(_get|_lista|_ok|_yo|_leer)$|^(panel|puertas|inv|conf|no|scan|rg_lista)$/;
function barra(on) {
  var b = document.getElementById('bfina');
  if (!b) { b = document.createElement('div'); b.id = 'bfina'; b.innerHTML = '<i></i>'; (document.body || document.documentElement).appendChild(b); }
  barra.n = Math.max(0, (barra.n || 0) + (on ? 1 : -1)); b.className = barra.n ? 'on' : '';
}
function sinRed(on) {
  var b = document.getElementById('sinred');
  if (!on) { if (b) b.className = ''; return; }
  if (!b) { b = document.createElement('div'); b.id = 'sinred'; b.innerHTML = 'No se pudo conectar. <button>Reintentar</button>'; b.querySelector('button').onclick = function () { location.reload(); }; (document.body || document.documentElement).appendChild(b); }
  b.className = 'on';
}
function api(p, intento) {
  var q = Object.keys(p).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(p[k]); }).join('&');
  var escribe = OFICINA && !LEE.test(p.a || ''), n = intento || 0;
  if (escribe && !n) barra(true);
  return fetch(EXEC + '?' + q, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (r) { if (escribe && !n) barra(false); if (OFICINA) sinRed(false); return r; }, function (e) {
    if (OFICINA && n < 2) return new Promise(function (ok) { setTimeout(ok, 500 * (n + 1)); }).then(function () { return api(p, n + 1).then(function (r) { if (escribe && !n) barra(false); return r; }, function (e2) { if (escribe && !n) barra(false); throw e2; }); });
    if (OFICINA && n >= 2) sinRed(true); throw e;
  });
}
// Botón ocupado: tres puntos que saltan en lugar del texto; el botón no cambia de ancho.
function ocupado(b, prom) {
  if (!b || !prom || !prom.then) return prom;
  var h = b.innerHTML, w = b.offsetWidth; b.style.minWidth = w + 'px'; b.disabled = true; b.innerHTML = '<span class="pts" aria-label="Trabajando"><i></i><i></i><i></i></span>';
  var fin = function () { b.disabled = false; b.innerHTML = h; b.style.minWidth = ''; };
  prom.then(fin, fin); return prom;
}
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function guardar(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
function leer(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
// Dibuja el QR en un canvas con módulos enteros y zona blanca (para que lo lean bien las cámaras).
function dibujarQR(canvas, texto, px) {
  var qr = qrcode(0, 'M'); qr.addData(texto); qr.make();
  var n = qr.getModuleCount(), quiet = 3, m = Math.max(4, Math.floor((px || 520) / (n + quiet * 2))), t = (n + quiet * 2) * m;
  canvas.width = canvas.height = t;
  var g = canvas.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, t, t); g.fillStyle = '#060b5c';
  for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) g.fillRect((c + quiet) * m, (r + quiet) * m, m, m);
  return canvas;
}
