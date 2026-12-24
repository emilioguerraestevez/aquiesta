// Sistema de gafetes: categorías, zonas y dibujo del gafete (9.9 × 13.1 cm). Lo usan /acreditacion/ y /gafetes/.
var GF_ZONAS = [
  ['Z1', 'Acceso general y vestíbulo', 'ACCESO'], ['Z2', 'Arena: piso y gradas', 'ARENA'], ['Z3', 'Zona de prensa y mixta', 'PRENSA'], ['Z4', 'Plataforma de cámaras', 'CÁMARAS'],
  ['Z5', 'Backstage y camerinos', 'BACKSTAGE'], ['Z6', 'Producción y logística', 'PRODUCCIÓN'], ['Z7', 'Presídium y área reservada', 'PRESÍDIUM'], ['Z8', 'Seguridad y control', 'SEGURIDAD']
];
var GF_CATS = {
  allaccess: { nombre: 'ALL ACCESS', color: '#101528', zonas: [1, 2, 3, 4, 5, 6, 7, 8], pref: 'AA', linea2: 'Cargo o área' },
  staff:     { nombre: 'STAFF',      color: '#0b7a55', zonas: [1, 2, 5, 6],             pref: 'ST', linea2: 'Área' },
  prensa:    { nombre: 'PRENSA',     color: '#fe0000', zonas: [1, 2, 3, 4],             pref: 'PR', linea2: 'Medio' },
  gabinete:  { nombre: 'GABINETE',   color: '#7a1230', zonas: [1, 2, 5, 7],             pref: 'GA', linea2: 'Cargo' }
};
function gafete(x, cat) {
  var c = GF_CATS[cat || x.cat || 'prensa'], d = document.createElement('div'), z = '';
  d.className = 'gf'; d.style.setProperty('--c', c.color);
  // Posiciones fijas: fila 1 = zonas 1-4, fila 2 = zonas 5-8. Solo se dibujan las autorizadas; las demás dejan el hueco vacío.
  var f1 = '', f2 = '';
  for (var n = 1; n <= 8; n++) { var it = '<i' + (c.zonas.indexOf(n) >= 0 ? '' : ' class="x"') + '><b>' + n + '</b></i>'; if (n <= 4) f1 += it; else f2 += it; }
  z = '<small>ZONAS DE ACCESO</small><div class="r1">' + f1 + '</div>' + (c.zonas.some(function (n) { return n > 4; }) ? '<div class="r2">' + f2 + '</div>' : '');
  if (!c.zonas.some(function (n) { return n > 4; })) d.classList.add('u1');   // una sola fila de zonas: el QR crece
  d.innerHTML = '<div class="top"><img src="../alcaldia.png" alt=""><div class="tt">2º INFORME DE ACTIVIDADES<br>16 ENERO 2027 · ARENA MÉXICO</div><div class="no"></div></div><div class="pr"></div>' +
    '<div class="id"><div class="nm"></div><div class="md"></div><div class="fn"></div><div class="em"></div></div><div class="qw"><canvas></canvas><div class="cd"></div></div>' +
    '<div class="zn">' + z + '</div><div class="pie">PERSONAL E INTRANSFERIBLE · USO ÚNICO EN ACCESO</div>';
  var pr = d.querySelector('.pr'); pr.textContent = c.nombre; pr.style.fontSize = (c.nombre.length <= 7 ? 1.7 : c.nombre.length <= 8 ? 1.5 : 1.2) + 'cm';
  d.querySelector('.no').textContent = x.id || ''; d.querySelector('.nm').textContent = x.nombre || ''; d.querySelector('.md').textContent = x.medio || ''; var fn = d.querySelector('.fn'); if (x.fun) fn.textContent = x.fun; else fn.style.display = 'none'; d.querySelector('.em').textContent = x.mail || ''; d.querySelector('.cd').textContent = x.qr || '';
  dibujarQR(d.querySelector('canvas'), x.qr || 'AQ-0000000000', 600); return d;
}
