/* Piezas de interfaz compartidas por las pantallas internas (taste 24-dic-2026):
   diálogo de confirmación centrado, tooltips de vidrio y contador que sube. */
(function () {
  if (!document.querySelector('link[href*="office.css"]')) return;
  var mov = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* Diálogo centrado: confirmar({titulo, texto, ok}) -> Promise<boolean>. Lo destructivo nunca es el botón principal. */
  window.confirmar = function (o) {
    return new Promise(function (res) {
      var f = document.createElement('div'); f.className = 'dlg-f';
      f.innerHTML = '<div class="dlg" role="alertdialog" aria-modal="true"><b></b><p></p><div><button class="btn peq sec" data-r="0">Cancelar</button><button class="btn peq mal" data-r="1"></button></div></div>';
      f.querySelector('b').textContent = o.titulo || '¿Seguro?'; f.querySelector('p').textContent = o.texto || ''; f.querySelector('.mal').textContent = o.ok || 'Aceptar';
      var prev = document.activeElement;
      function cierra(v) { document.removeEventListener('keydown', tecla, true); f.classList.add('sale'); setTimeout(function () { f.remove(); if (prev && prev.focus) prev.focus(); }, 160); res(v); }
      function tecla(e) { if (e.key === 'Escape') { e.preventDefault(); cierra(false); } }
      f.addEventListener('click', function (e) { var b = e.target.closest('button[data-r]'); if (b) cierra(b.dataset.r === '1'); else if (e.target === f) cierra(false); });
      document.addEventListener('keydown', tecla, true); document.body.appendChild(f); f.querySelector('[data-r="0"]').focus();
    });
  };
  /* Progreso de acción larga con Cancelar: p = progreso('Generando gafetes', total, alCancelar); p.set(n); p.cierra() */
  window.progreso = function (titulo, total, alCancelar) {
    var f = document.createElement('div'); f.className = 'dlg-f';
    f.innerHTML = '<div class="dlg" role="alertdialog" aria-modal="true"><b></b><div class="pgb"><i></i></div><span class="pgt"></span><div style="margin-top:14px"><button class="btn peq sec">Cancelar</button></div></div>';
    f.querySelector('b').textContent = titulo; var barra = f.querySelector('.pgb i'), tx = f.querySelector('.pgt');
    f.querySelector('button').onclick = function () { if (alCancelar) alCancelar(); };
    document.body.appendChild(f); f.querySelector('button').focus();
    return { set: function (n) { barra.style.width = Math.round(n / total * 100) + '%'; tx.textContent = n + ' de ' + total + ' · ' + Math.round(n / total * 100) + ' %'; }, cierra: function () { f.classList.add('sale'); setTimeout(function () { f.remove(); }, 160); } };
  };
  /* Tooltips de vidrio: cualquier [title] pasa a verse como etiqueta de vidrio (solo texto, sin atajos). */
  var tt = document.createElement('div'); tt.id = 'tt'; document.body.appendChild(tt); var tm = 0, cur = null;
  function oculta() { clearTimeout(tm); tt.classList.remove('on'); cur = null; }
  document.addEventListener('mouseover', function (e) {
    var el = e.target.closest && e.target.closest('[title],[data-tip]'); if (!el || el === cur) return;
    if (el.hasAttribute('title')) { el.setAttribute('data-tip', el.getAttribute('title')); el.removeAttribute('title'); }
    var t = el.getAttribute('data-tip'); if (!t) return; cur = el; clearTimeout(tm);
    tm = setTimeout(function () {
      tt.textContent = t; tt.classList.add('on'); var r = el.getBoundingClientRect(), w = tt.offsetWidth, h = tt.offsetHeight;
      var x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)), y = r.top - h - 8; if (y < 8) y = r.bottom + 8;
      tt.style.left = x + 'px'; tt.style.top = y + 'px';
    }, 500);
  });
  document.addEventListener('mouseout', function (e) { if (cur && !(e.relatedTarget && cur.contains(e.relatedTarget))) oculta(); });
  document.addEventListener('pointerdown', oculta); document.addEventListener('scroll', oculta, true);
  /* Contador que sube: contar(elemento, número) anima de 0 (o del valor actual) al nuevo en 400 ms. */
  window.contar = function (el, n, suf) {
    if (!el) return; suf = suf || ''; var a = parseInt(el.dataset.v || '0', 10) || 0; n = +n || 0; el.dataset.v = n;
    if (!mov || a === n) { el.textContent = n.toLocaleString('es-MX') + suf; return; }
    var t0 = performance.now(), d = 400; cancelAnimationFrame(+el.dataset.raf || 0);
    (function paso(t) { var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(a + (n - a) * e).toLocaleString('es-MX') + suf; if (p < 1) el.dataset.raf = requestAnimationFrame(paso); })(t0);
  };
})();
