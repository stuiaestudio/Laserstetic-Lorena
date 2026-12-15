/* Expositor de productos sobre el podio + ficha al hacer clic.
   Textos resumidos de las fichas oficiales de Utsukusy Cosmetics (utsukusycosmetics.es). */
const FUENTE = 'https://utsukusycosmetics.es/producto/';

const PRODUCTOS = [
  /* Página 1 · Limpia y prepara */
  { id: 'agua-micelar', cat: 'Limpieza', nombre: 'Agua Micelar', formato: '250 ml · Uso diario', h: 46, url: 'agua-micelar-uso-diario',
    desc: 'Loción limpiadora y tonificante que retira el maquillaje y las impurezas de rostro, ojos y labios sin necesidad de aclarado. Deja la piel fresca y lista para el resto de la rutina.',
    bloques: [
      ['Activos clave', ['Agua floral de saúco: limpia, hidrata y calma las rojeces.', 'Agua floral de caléndula: calmante y reparadora, ideal para pieles sensibles.', 'Aloe vera: aporta confort y suavidad.']],
      ['Indicado para', ['Todo tipo de piel, también sensible. Hipoalergénica, sin colorantes ni parabenos.']],
      ['Modo de uso', ['Aplicar con un algodón sobre la zona que se quiere limpiar y repetir si hace falta.']]
    ] },
  { id: 'bruma-exoskin', cat: 'Bruma facial', nombre: 'Bruma Exoskin', formato: '60 ml · Novedad', h: 40, url: 'bruma-exoskin',
    desc: 'Bruma facial que equilibra, calma e hidrata la piel al instante. Refuerza su barrera frente al estrés ambiental y ayuda a los procesos de reparación.',
    bloques: [
      ['Activo clave', ['Centella Reversa: péptidos de centella asiática que mejoran arrugas, poros y rojeces y protegen las células.']],
      ['Modo de uso', ['Pulverizar a unos 15 cm sobre rostro y cuello, como último paso de la rutina o del maquillaje, en cualquier momento del día. También fija el maquillaje.']]
    ] },
  { id: 'basic-milk', cat: 'Limpieza', nombre: 'Basic Milk', formato: 'Leche limpiadora · 250 ml', h: 46, url: 'basic-milk-250-ml',
    desc: 'Leche limpiadora de textura suave y fresca que elimina maquillaje, exceso de sebo y células muertas. Limpiar bien es el primer paso para una piel de más calidad.',
    bloques: [
      ['Activos clave', ['Aceite de almendras dulces: nutre y suaviza.', 'Aloe vera: hidrata y calma.']],
      ['Indicado para', ['Uso diario. No lleva aceites esenciales, por lo que también es adecuada para preparar la piel antes de tratamientos estéticos.']]
    ] },

  /* Página 2 · Serums de tratamiento */
  { id: 'sensitive-serum', cat: 'Serum · Piel sensible', nombre: 'Serum Sensitive', formato: '35 ml · Uso diario', h: 46, url: 'serum-sensitive',
    desc: 'Serum calmante para pieles sensibles. Refuerza las defensas de la piel, su microbiota y su función barrera.',
    bloques: [
      ['Beneficios', ['Acción calmante inmediata que reduce el enrojecimiento.', 'Acción regeneradora que fortalece la piel.', 'Protección antioxidante frente a los agentes externos.']],
      ['Modo de uso', ['Con la piel limpia, aplicar en cara, cuello y escote.']]
    ] },
  { id: 'nad2-serum', cat: 'Serum · Efecto lifting', nombre: 'NAD2+ Skin Serum', formato: '30 ml · Novedad', h: 44, url: 'nad2-skin-serum',
    desc: 'Serum de efecto lifting y relleno global. Optimiza la energía de las células para un efecto tensor inmediato y una piel visiblemente más firme, densa y uniforme.',
    bloques: [
      ['Activos clave', ['RejuveNAD: extracto de brotes de girasol que restaura los niveles de NAD+, clave para la energía y la reparación de la piel.', 'Derma-Vect NAD: NAD encapsulado para una absorción mucho mayor.', 'Matrixyl y niacinamida: rellenan las arrugas y unifican la textura.']]
    ] },
  { id: 'c-retinal-serum', cat: 'Serum · Antiedad', nombre: 'Serum C-Retinal', formato: '30 ml · Uso diario', h: 30, url: 'c-retinal-serum-facial-uso-diario',
    desc: 'Serum contra el fotoenvejecimiento: mejora la elasticidad, reafirma, suaviza las arrugas y unifica el tono. Apto para todo tipo de piel, también sensible.',
    bloques: [
      ['Activos clave', ['Retinal de origen natural: acelera la renovación celular y la producción de colágeno. Actúa hasta 11 veces más rápido que el retinol.', 'Nectaria Lithops: mejora el tono y la textura, ilumina sin brillos e hidrata en profundidad.']],
      ['Indicado para', ['Líneas de expresión, falta de firmeza, manchas y textura irregular.']]
    ] },

  /* Página 3 · Ritual regenerador */
  { id: 'dragon-serum', cat: 'Serum · Regenerador', nombre: 'Serum Dragon’s Blood', formato: '35 ml · Uso diario', h: 46, url: 'serum-sangre-de-dragon',
    desc: 'Serum regenerador para el día a día. Protege y fortalece las fibras de colágeno, ayuda a rellenar las arrugas y tiene una potente acción antioxidante.',
    bloques: [
      ['Activo clave', ['Sangre de dragón: resina del árbol Croton lechleri, de la Amazonía, de recolección sostenible.']],
      ['Indicado para', ['Pieles apagadas, arrugas de expresión, pequeñas marcas o cicatrices, o después de un tratamiento facial con aparatología.']],
      ['Modo de uso', ['Con la piel limpia, aplicar en rostro, cuello y escote con un suave masaje hasta que se absorba.']]
    ] },
  { id: 'dragon-cream', cat: 'Crema · Regeneradora', nombre: 'Crema Dragon’s Blood', formato: '50 ml · Uso diario', h: 34, url: 'crema-sangre-de-dragon-uso-diario',
    desc: 'Crema facial regeneradora. Protege el colágeno, rellena las arrugas, favorece la cicatrización de la piel y la defiende de los radicales libres.',
    bloques: [
      ['Activo clave', ['Sangre de dragón: extracto orgánico y 100 % natural de la resina del Croton lechleri.']],
      ['Beneficios', ['Regenera la piel.', 'Favorece la formación de colágeno.', 'Mejora la cicatrización.', 'Acción antioxidante.']],
      ['Modo de uso', ['Después del serum, aplicar en rostro, cuello y escote con un masaje ascendente.']]
    ] },
  { id: 'oro-serum', cat: 'Serum · Luminosidad', nombre: 'Serum Oro', formato: '35 ml · Uso diario', h: 44, url: 'serum-oro-2',
    desc: 'Hidratación y luminosidad intensas. El oro microactivo protege la piel del estrés, la nutre, la revitaliza y la reafirma mientras aclara el tono poco a poco.',
    bloques: [
      ['Beneficios', ['Hidratación intensa y duradera.', 'Mejora la elasticidad de la piel.', 'Previene la formación de arrugas.', 'Alta protección antioxidante.']],
      ['Modo de uso', ['Mañana y noche, sobre la piel limpia, en cara, cuello y escote. Después, aplicar la crema.']]
    ] },

  /* Página 4 · Cremas */
  { id: 'cremi-gel', cat: 'Piel grasa', nombre: 'Cremi-Gel Regulador', formato: '50 ml · Efecto mate', h: 38, url: 'cremi-gel-regulador-2',
    desc: 'Para pieles grasas o con tendencia acneica. Regula la producción de sebo, protege la piel y la deja mate y sin brillos.',
    bloques: [
      ['Activos clave', ['Ácido salicílico: favorece la renovación de la piel.', 'Irgasán: acción antiséptica.', 'Extracto de yogur: regenera y revitaliza.']],
      ['Indicado para', ['Pieles grasas, seborreicas o con tendencia acneica.']]
    ] },
  { id: 'sirtuinas-cream', cat: 'Crema · Antiedad', nombre: 'Crema Sirtuina’s', formato: '50 ml · SPF 20', h: 28, y: 26, url: 'crema-sirtuinas-uso-diario',
    desc: 'Crema antioxidante con extracto de vid que activa las sirtuinas, conocidas como el «gen de la longevidad», para retrasar el envejecimiento de las células. Pensada para pieles secas y a partir de los 50 años.',
    bloques: [
      ['Activos clave', ['Resveratrol: potente antioxidante y antiarrugas.', 'Aceite de rosa mosqueta: rico en ácidos grasos.', 'Aloe vera: rehidratación continua.']],
      ['Beneficios', ['Hidratación prolongada.', 'Corrige arrugas, flacidez y pérdida de grosor de la piel.', 'Protección solar SPF 20 UVA/UVB.']],
      ['Modo de uso', ['Día y noche, después del serum, con un suave masaje ascendente.']]
    ] },
  { id: 'nad2-cream', cat: 'Crema · Efecto lifting', nombre: 'NAD2+ Skin Cream', formato: '50 ml · Novedad', h: 32, url: 'nad2-skin-cream-vp',
    desc: 'Crema de efecto lifting y relleno, de textura rica y rápida absorción. Reactiva el metabolismo de las células, mejora la firmeza y aporta luminosidad inmediata con un acabado sedoso.',
    bloques: [
      ['Activos clave', ['RejuveNAD: restaura los niveles de NAD+ para devolver energía a la piel.', 'Péptidos mensajeros y NAD: actúan sobre los signos del envejecimiento.']],
      ['Modo de uso', ['Día y noche, después del serum, con un suave masaje ascendente.']]
    ] }
];

const POR_PAGINA = 3;
const POSICIONES = ['izq', 'centro', 'der'];
const shelf = document.getElementById('shelf');
const dots = document.getElementById('shelfDots');
const paginas = Math.ceil(PRODUCTOS.length / POR_PAGINA);
let pagina = 0;

PRODUCTOS.forEach((p, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'item pos-' + POSICIONES[i % POR_PAGINA];
  b.style.setProperty('--h', p.h + '%');
  if (p.y) b.style.bottom = p.y + '%'; // ajuste fino: más bajo = más adelantado sobre el podio
  b.dataset.i = i;
  b.setAttribute('aria-label', 'Ver ficha de ' + p.nombre);
  const src = `productos-${p.id}.webp`;
  b.style.setProperty('--src', `url("${src}")`);
  /* .prod agrupa la foto y la capa de luz (recortada con la silueta del producto) para que se muevan juntas */
  b.innerHTML = `<span class="sombra-proyectada"></span><span class="prod"><img src="${src}" alt="" loading="lazy"><span class="luz"></span></span><span class="item-nombre">${p.nombre}</span>`;
  b.addEventListener('click', () => abrirFicha(i));
  shelf.append(b);
});
for (let i = 0; i < paginas; i++) {
  const d = document.createElement('button');
  d.type = 'button'; d.className = 'dot';
  d.setAttribute('aria-label', 'Ver grupo ' + (i + 1) + ' de ' + paginas);
  d.addEventListener('click', () => irA(i));
  dots.append(d);
}
function irA(n) {
  pagina = (n + paginas) % paginas;
  shelf.querySelectorAll('.item').forEach(el => {
    const activo = Math.floor(el.dataset.i / POR_PAGINA) === pagina;
    el.classList.toggle('visible', activo);
    el.tabIndex = activo ? 0 : -1;
    el.setAttribute('aria-hidden', !activo);
  });
  dots.querySelectorAll('.dot').forEach((d, i) => d.setAttribute('aria-current', i === pagina));
}
document.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => irA(pagina + +b.dataset.dir)));
irA(0);

/* Ficha */
const ficha = document.getElementById('ficha');
const $f = id => document.getElementById(id);
let actual = 0;
function abrirFicha(i) {
  actual = (i + PRODUCTOS.length) % PRODUCTOS.length;
  const p = PRODUCTOS[actual];
  $f('fichaFoto').src = `productos-${p.id}-foto.webp`;
  $f('fichaFoto').alt = p.nombre + ' de Utsukusy Cosmetics';
  $f('fichaCat').textContent = p.cat;
  $f('fichaNombre').textContent = p.nombre;
  $f('fichaFormato').textContent = p.formato;
  $f('fichaDesc').textContent = p.desc;
  $f('fichaBloques').innerHTML = p.bloques.map(([t, items]) =>
    `<section class="ficha-bloque"><h3>${t}</h3><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('');
  $f('fichaFuente').href = FUENTE + p.url + '/';
  $f('fichaNum').textContent = (actual + 1) + ' / ' + PRODUCTOS.length;
  ficha.querySelector('.ficha-texto').scrollTop = 0;
  if (!ficha.open && typeof ficha.showModal === 'function') ficha.showModal();
  if (Math.floor(actual / POR_PAGINA) !== pagina) irA(Math.floor(actual / POR_PAGINA));
}
document.querySelectorAll('[data-ficha]').forEach(b => b.addEventListener('click', () => abrirFicha(actual + +b.dataset.ficha)));
ficha.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') abrirFicha(actual - 1);
  if (e.key === 'ArrowRight') abrirFicha(actual + 1);
});
$f('fichaPreguntar').addEventListener('click', () => {
  const consulta = document.getElementById('consulta');
  const form = consulta.querySelector('form');
  ficha.close();
  form.elements.tratamiento.value = 'Productos';
  form.elements.consulta.value = 'Me interesa el producto ' + PRODUCTOS[actual].nombre + '.';
  consulta.showModal();
});
