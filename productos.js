/* Expositor de productos sobre el podio + ficha al hacer clic.
   Textos resumidos de las fichas oficiales de Utsukusy Cosmetics (utsukusycosmetics.es)
   y Mesoestetic (mesoestetic.es). Cada producto lleva su marca; el selector filtra el podio. */
const MARCAS = {
  utsukusy: { nombre: 'Utsukusy Cosmetics', fuente: id => 'https://utsukusycosmetics.es/producto/' + id + '/' },
  meso: { nombre: 'Mesoestetic', fuente: id => 'https://www.mesoestetic.es/' + id + '.html' }
};

const PRODUCTOS = [
  /* Página 1 · Limpia y prepara */
  { marca: 'utsukusy', id: 'agua-micelar', cat: 'Limpieza', nombre: 'Agua Micelar', formato: '250 ml · Uso diario', h: 46, url: 'agua-micelar-uso-diario',
    desc: 'Loción limpiadora y tonificante que retira el maquillaje y las impurezas de rostro, ojos y labios sin necesidad de aclarado. Deja la piel fresca y lista para el resto de la rutina.',
    bloques: [
      ['Activos clave', ['Agua floral de saúco: limpia, hidrata y calma las rojeces.', 'Agua floral de caléndula: calmante y reparadora, ideal para pieles sensibles.', 'Aloe vera: aporta confort y suavidad.']],
      ['Indicado para', ['Todo tipo de piel, también sensible. Hipoalergénica, sin colorantes ni parabenos.']],
      ['Modo de uso', ['Aplicar con un algodón sobre la zona que se quiere limpiar y repetir si hace falta.']]
    ] },
  { marca: 'utsukusy', id: 'bruma-exoskin', cat: 'Bruma facial', nombre: 'Bruma Exoskin', formato: '60 ml · Novedad', h: 40, url: 'bruma-exoskin',
    desc: 'Bruma facial que equilibra, calma e hidrata la piel al instante. Refuerza su barrera frente al estrés ambiental y ayuda a los procesos de reparación.',
    bloques: [
      ['Activo clave', ['Centella Reversa: péptidos de centella asiática que mejoran arrugas, poros y rojeces y protegen las células.']],
      ['Modo de uso', ['Pulverizar a unos 15 cm sobre rostro y cuello, como último paso de la rutina o del maquillaje, en cualquier momento del día. También fija el maquillaje.']]
    ] },
  { marca: 'utsukusy', id: 'basic-milk', cat: 'Limpieza', nombre: 'Basic Milk', formato: 'Leche limpiadora · 250 ml', h: 46, url: 'basic-milk-250-ml',
    desc: 'Leche limpiadora de textura suave y fresca que elimina maquillaje, exceso de sebo y células muertas. Limpiar bien es el primer paso para una piel de más calidad.',
    bloques: [
      ['Activos clave', ['Aceite de almendras dulces: nutre y suaviza.', 'Aloe vera: hidrata y calma.']],
      ['Indicado para', ['Uso diario. No lleva aceites esenciales, por lo que también es adecuada para preparar la piel antes de tratamientos estéticos.']]
    ] },

  /* Página 2 · Serums de tratamiento */
  { marca: 'utsukusy', id: 'sensitive-serum', cat: 'Serum · Piel sensible', nombre: 'Serum Sensitive', formato: '35 ml · Uso diario', h: 46, url: 'serum-sensitive',
    desc: 'Serum calmante para pieles sensibles. Refuerza las defensas de la piel, su microbiota y su función barrera.',
    bloques: [
      ['Beneficios', ['Acción calmante inmediata que reduce el enrojecimiento.', 'Acción regeneradora que fortalece la piel.', 'Protección antioxidante frente a los agentes externos.']],
      ['Modo de uso', ['Con la piel limpia, aplicar en cara, cuello y escote.']]
    ] },
  { marca: 'utsukusy', id: 'nad2-serum', cat: 'Serum · Efecto lifting', nombre: 'NAD2+ Skin Serum', formato: '30 ml · Novedad', h: 44, url: 'nad2-skin-serum',
    desc: 'Serum de efecto lifting y relleno global. Optimiza la energía de las células para un efecto tensor inmediato y una piel visiblemente más firme, densa y uniforme.',
    bloques: [
      ['Activos clave', ['RejuveNAD: extracto de brotes de girasol que restaura los niveles de NAD+, clave para la energía y la reparación de la piel.', 'Derma-Vect NAD: NAD encapsulado para una absorción mucho mayor.', 'Matrixyl y niacinamida: rellenan las arrugas y unifican la textura.']]
    ] },
  { marca: 'utsukusy', id: 'c-retinal-serum', cat: 'Serum · Antiedad', nombre: 'Serum C-Retinal', formato: '30 ml · Uso diario', h: 30, url: 'c-retinal-serum-facial-uso-diario',
    desc: 'Serum contra el fotoenvejecimiento: mejora la elasticidad, reafirma, suaviza las arrugas y unifica el tono. Apto para todo tipo de piel, también sensible.',
    bloques: [
      ['Activos clave', ['Retinal de origen natural: acelera la renovación celular y la producción de colágeno. Actúa hasta 11 veces más rápido que el retinol.', 'Nectaria Lithops: mejora el tono y la textura, ilumina sin brillos e hidrata en profundidad.']],
      ['Indicado para', ['Líneas de expresión, falta de firmeza, manchas y textura irregular.']]
    ] },

  /* Página 3 · Ritual regenerador */
  { marca: 'utsukusy', id: 'dragon-serum', cat: 'Serum · Regenerador', nombre: 'Serum Dragon’s Blood', formato: '35 ml · Uso diario', h: 46, url: 'serum-sangre-de-dragon',
    desc: 'Serum regenerador para el día a día. Protege y fortalece las fibras de colágeno, ayuda a rellenar las arrugas y tiene una potente acción antioxidante.',
    bloques: [
      ['Activo clave', ['Sangre de dragón: resina del árbol Croton lechleri, de la Amazonía, de recolección sostenible.']],
      ['Indicado para', ['Pieles apagadas, arrugas de expresión, pequeñas marcas o cicatrices, o después de un tratamiento facial con aparatología.']],
      ['Modo de uso', ['Con la piel limpia, aplicar en rostro, cuello y escote con un suave masaje hasta que se absorba.']]
    ] },
  { marca: 'utsukusy', id: 'dragon-cream', cat: 'Crema · Regeneradora', nombre: 'Crema Dragon’s Blood', formato: '50 ml · Uso diario', h: 34, url: 'crema-sangre-de-dragon-uso-diario',
    desc: 'Crema facial regeneradora. Protege el colágeno, rellena las arrugas, favorece la cicatrización de la piel y la defiende de los radicales libres.',
    bloques: [
      ['Activo clave', ['Sangre de dragón: extracto orgánico y 100 % natural de la resina del Croton lechleri.']],
      ['Beneficios', ['Regenera la piel.', 'Favorece la formación de colágeno.', 'Mejora la cicatrización.', 'Acción antioxidante.']],
      ['Modo de uso', ['Después del serum, aplicar en rostro, cuello y escote con un masaje ascendente.']]
    ] },
  { marca: 'utsukusy', id: 'oro-serum', cat: 'Serum · Luminosidad', nombre: 'Serum Oro', formato: '35 ml · Uso diario', h: 44, url: 'serum-oro-2',
    desc: 'Hidratación y luminosidad intensas. El oro microactivo protege la piel del estrés, la nutre, la revitaliza y la reafirma mientras aclara el tono poco a poco.',
    bloques: [
      ['Beneficios', ['Hidratación intensa y duradera.', 'Mejora la elasticidad de la piel.', 'Previene la formación de arrugas.', 'Alta protección antioxidante.']],
      ['Modo de uso', ['Mañana y noche, sobre la piel limpia, en cara, cuello y escote. Después, aplicar la crema.']]
    ] },

  /* Página 4 · Cremas */
  { marca: 'utsukusy', id: 'cremi-gel', cat: 'Piel grasa', nombre: 'Cremi-Gel Regulador', formato: '50 ml · Efecto mate', h: 38, url: 'cremi-gel-regulador-2',
    desc: 'Para pieles grasas o con tendencia acneica. Regula la producción de sebo, protege la piel y la deja mate y sin brillos.',
    bloques: [
      ['Activos clave', ['Ácido salicílico: favorece la renovación de la piel.', 'Irgasán: acción antiséptica.', 'Extracto de yogur: regenera y revitaliza.']],
      ['Indicado para', ['Pieles grasas, seborreicas o con tendencia acneica.']]
    ] },
  { marca: 'utsukusy', id: 'sirtuinas-cream', cat: 'Crema · Antiedad', nombre: 'Crema Sirtuina’s', formato: '50 ml · SPF 20', h: 28, y: 26, url: 'crema-sirtuinas-uso-diario',
    desc: 'Crema antioxidante con extracto de vid que activa las sirtuinas, conocidas como el «gen de la longevidad», para retrasar el envejecimiento de las células. Pensada para pieles secas y a partir de los 50 años.',
    bloques: [
      ['Activos clave', ['Resveratrol: potente antioxidante y antiarrugas.', 'Aceite de rosa mosqueta: rico en ácidos grasos.', 'Aloe vera: rehidratación continua.']],
      ['Beneficios', ['Hidratación prolongada.', 'Corrige arrugas, flacidez y pérdida de grosor de la piel.', 'Protección solar SPF 20 UVA/UVB.']],
      ['Modo de uso', ['Día y noche, después del serum, con un suave masaje ascendente.']]
    ] },
  { marca: 'utsukusy', id: 'nad2-cream', cat: 'Crema · Efecto lifting', nombre: 'NAD2+ Skin Cream', formato: '50 ml · Novedad', h: 32, url: 'nad2-skin-cream-vp',
    desc: 'Crema de efecto lifting y relleno, de textura rica y rápida absorción. Reactiva el metabolismo de las células, mejora la firmeza y aporta luminosidad inmediata con un acabado sedoso.',
    bloques: [
      ['Activos clave', ['RejuveNAD: restaura los niveles de NAD+ para devolver energía a la piel.', 'Péptidos mensajeros y NAD: actúan sobre los signos del envejecimiento.']],
      ['Modo de uso', ['Día y noche, después del serum, con un suave masaje ascendente.']]
    ] }
];

/* Mesoestetic */
PRODUCTOS.push(
  /* Limpieza y protección */
  { marca: 'meso', id: 'meso-micellar-biphasic', cat: 'Limpieza · Ojos y labios', nombre: 'Micellar Biphasic', formato: '150 ml · Desmaquillante bifásico', h: 42, url: 'micellar-biphasic-desmaquillante-bifasico',
    desc: 'Desmaquillante bifásico que retira el maquillaje de ojos y labios, también el resistente al agua, sin dejar sensación grasa.',
    bloques: [
      ['Activos clave', ['Micelas: atrapan el maquillaje y la suciedad.', 'Aceite de girasol: disuelve el maquillaje más resistente.', 'Fermento de lactobacillus: respeta el equilibrio de la piel.']],
      ['Modo de uso', ['Agitar, empapar un disco de algodón y pasarlo por ojos y labios con movimientos hacia fuera, mañana y noche.']]
    ] },
  { marca: 'meso', id: 'meso-brightening-foam', cat: 'Limpieza facial', nombre: 'Brightening Foam', formato: '100 ml · Espuma limpiadora', h: 46, url: 'brightening-foam',
    desc: 'Espuma limpiadora cremosa que elimina la grasa, la suciedad y la contaminación del día y deja la piel más luminosa.',
    bloques: [
      ['Activos clave', ['Ácido glicólico: exfolia suavemente y mejora la textura y la luminosidad.', 'Fermento de lactobacillus: cuida el equilibrio de la piel.', 'Urban D-tox: ayuda a proteger frente a la contaminación.']],
      ['Indicado para', ['Pieles normales y mixtas.']],
      ['Modo de uso', ['Sobre la piel húmeda, masajear hasta formar espuma y aclarar con agua, mañana y noche.']]
    ] },
  { marca: 'meso', id: 'meso-mesoprotech-hydra', cat: 'Protección solar', nombre: 'Mesoprotech Hydra Cream', formato: '50 ml · SPF 50+', h: 38, url: 'mesoprotech-hydra-cream',
    desc: 'Protector solar facial de protección muy alta para pieles secas y deshidratadas. Hidrata, aporta confort y refuerza la barrera de la piel.',
    bloques: [
      ['Activos clave', ['Mesoprotech complex: protección de amplio espectro (UVA, UVB, luz visible e infrarroja).', 'Collagen pro-47: ayuda a prevenir el fotoenvejecimiento.', 'Ceramidas: refuerzan la barrera de la piel.']],
      ['Modo de uso', ['Aplicar en cantidad generosa media hora antes de la exposición y renovar a lo largo del día.']]
    ] },

  /* Serums */
  { marca: 'meso', id: 'meso-ha-densimatrix', cat: 'Serum · Hidratación', nombre: 'HA Densimatrix', formato: '30 ml · Ácido hialurónico', h: 44, url: 'ha-densimatrix',
    desc: 'Serum de ácido hialurónico que hidrata en profundidad, rellena y aporta jugosidad. Muy recomendable para mantener los resultados tras tratamientos con ácido hialurónico.',
    bloques: [
      ['Activos clave', ['Ácido hialurónico de varios tamaños: hidrata a distintos niveles de la piel.', 'Antiaging pro complex: estimula el colágeno y la elastina.', 'Anti-hyaluronidase complex: protege el ácido hialurónico de la degradación.']],
      ['Indicado para', ['Todo tipo de pieles: deshidratación, arrugas, líneas de expresión y falta de firmeza.']],
      ['Modo de uso', ['Mañana y noche, 3 o 4 gotas sobre la piel limpia, antes de la crema o el protector solar.']]
    ] },
  { marca: 'meso', id: 'meso-aox-ferulic', cat: 'Serum · Antioxidante', nombre: 'AOX Ferulic', formato: '15 ml · Vitamina C + ácido ferúlico', h: 40, url: 'aox-ferulic',
    desc: 'Serum antioxidante que protege la piel de los procesos que la envejecen, estimula el colágeno y aporta un tono más luminoso y uniforme.',
    bloques: [
      ['Activos clave', ['Vitamina C (ácido ascórbico): neutraliza los radicales libres, da luz y firmeza.', 'Ácido ferúlico: potencia la eficacia de la vitamina C.']],
      ['Indicado para', ['Todo tipo de pieles que quieren prevenir y corregir los signos de la edad.']],
      ['Modo de uso', ['Activar el envase antes del primer uso girando el cuello y mezclando. Aplicar a diario, mañana y/o noche.']]
    ] },
  { marca: 'meso', id: 'meso-melan-tran3x', cat: 'Serum · Manchas', nombre: 'Melan Tran3x Concentrate', formato: '30 ml · Despigmentante', h: 44, url: 'serum-antimanchas-melan-tran3x-concentrate',
    desc: 'Serum despigmentante que atenúa las manchas de cualquier origen y unifica el tono. También ayuda a mantener los resultados de los tratamientos despigmentantes profesionales.',
    bloques: [
      ['Activos clave', ['Ácido tranexámico: reduce las manchas y unifica el tono.', 'Enzymacid complex: ácidos mandélico, salicílico y láctico que eliminan el exceso de melanina superficial.']],
      ['Indicado para', ['Todo tipo de pieles con manchas.']],
      ['Modo de uso', ['Mañana y noche, 3 o 4 gotas sobre la piel limpia y seca, antes de la crema.']]
    ] },

  /* Pieles con necesidades específicas */
  { marca: 'meso', id: 'meso-skin-balance', cat: 'Serum · Piel sensible', nombre: 'Skin Balance', formato: '30 ml · Calmante', h: 34, url: 'skin-balance',
    desc: 'Serum calmante para pieles sensibles o sensibilizadas. Alivia el enrojecimiento, la irritación, el ardor y el picor.',
    bloques: [
      ['Activos clave', ['Aloe vera: calma, hidrata y refuerza la barrera de la piel.', 'Extracto de microalga roja (Rhodosorus marinus): actúa sobre el origen de la inflamación.']],
      ['Modo de uso', ['Mañana y noche, 3 o 4 gotas sobre la piel limpia y seca, con un suave masaje. No aclarar.']]
    ] },
  { marca: 'meso', id: 'meso-blemiderm-treatment', cat: 'Piel con acné', nombre: 'Blemiderm Treatment', formato: '50 ml · Gel-crema de noche', h: 42, url: 'blemiderm-treatment-gel-crema-noche-acne',
    desc: 'Gel-crema de noche para pieles grasas con acné activo. Ayuda a prevenir y controlar las imperfecciones y el exceso de grasa.',
    bloques: [
      ['Activos clave', ['Ácido azelaico: reduce rojeces, imperfecciones y marcas.', 'Ácido shikímico: exfoliante y antibacteriano de origen vegetal.']],
      ['Modo de uso', ['Cada noche sobre la piel limpia y seca, evitando el contorno de ojos.']]
    ] },
  { marca: 'meso', id: 'meso-cosmelan-2', cat: 'Manchas · Tratamiento cosmelan', nombre: 'Cosmelan 2', formato: '30 g · Crema de mantenimiento', h: 28, url: 'cosmelan-2',
    desc: 'Crema que completa en casa el tratamiento despigmentante cosmelan, para reducir las manchas y mantener los resultados.',
    bloques: [
      ['Indicado para', ['Personas en tratamiento cosmelan, como continuación de la sesión en cabina.']],
      ['Modo de uso', ['Seguir la pauta que te indiquemos en el centro, que cambia según la fase del tratamiento.']]
    ] },

  /* Cremas y cuerpo */
  { marca: 'meso', id: 'meso-hydra-vital-factor-k', cat: 'Crema · Nutritiva', nombre: 'Hydra-Vital Factor K', formato: '50 ml · Piel normal y seca', h: 42, url: 'hydra-vital-factor-k',
    desc: 'Crema hidratante y nutritiva para rostro, cuello y escote. Mantiene la piel tersa y elástica y la protege de los radicales libres.',
    bloques: [
      ['Activos clave', ['Urea y ácido láctico: hidratan y suavizan la textura.', 'Alantoína: calma y favorece la regeneración.']],
      ['Modo de uso', ['Mañana y noche sobre la piel limpia, con suaves masajes circulares.']]
    ] },
  { marca: 'meso', id: 'meso-firming-eye-contour', cat: 'Contorno de ojos', nombre: 'Age Element Firming Eye Contour', formato: '15 ml · Reafirmante', h: 32, url: 'age-element-firming-eye-contour-crema-reafirmante-contorno-ojos',
    desc: 'Crema reafirmante para el contorno de ojos que trata la flacidez del párpado superior y los signos de cansancio.',
    bloques: [
      ['Activos clave', ['Biopolímeros tensores y extracto del árbol de la seda: efecto lifting.', '[meso]epigen system: actúa sobre los marcadores del envejecimiento de la piel.']],
      ['Modo de uso', ['Mañana y noche, después del serum. El aplicador cerámico da un efecto frío que potencia el efecto tensor.']]
    ] },
  { marca: 'meso', id: 'meso-bodyshock-celluxpert', cat: 'Corporal · Celulitis', nombre: 'Bodyshock Celluxpert', formato: '200 ml · Crema con cabezal masajeador', h: 46, url: 'bodyshock-celluxpert',
    desc: 'Crema corporal para la celulitis con cabezal de masaje. Ayuda a reducir la grasa localizada y deja la piel más firme y tonificada.',
    bloques: [
      ['Activos clave', ['Cafeína: lipolítica y descongestiva.', 'Extracto de árnica: tonifica y estimula.']],
      ['Modo de uso', ['Mañana y noche: girar el cabezal a ON, aplicar con masajes circulares, volver a OFF y masajear hasta que se absorba.']]
    ] }
);

const POR_PAGINA = 3;
const POSICIONES = ['izq', 'centro', 'der'];
const shelf = document.getElementById('shelf');
const dots = document.getElementById('shelfDots');
let filtro = 'todas';     // 'todas' | 'utsukusy' | 'meso'
let lista = [];           // índices de PRODUCTOS visibles con el filtro actual
let paginas = 1;
let pagina = 0;

PRODUCTOS.forEach((p, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'item';
  b.style.setProperty('--h', p.h + '%');
  if (p.y) b.dataset.y = p.y; // ajuste fino: más bajo = más adelantado sobre el podio
  b.dataset.i = i;
  b.setAttribute('aria-label', 'Ver ficha de ' + p.nombre);
  const src = `productos-${p.id}.webp`;
  b.style.setProperty('--src', `url("${src}")`);
  /* .prod agrupa la foto y la capa de luz (recortada con la silueta del producto) para que se muevan juntas */
  b.innerHTML = `<span class="sombra-proyectada"></span><span class="prod"><img src="${src}" alt="" loading="lazy"><span class="luz"></span></span><span class="item-nombre">${p.nombre}</span>`;
  b.addEventListener('click', () => abrirFicha(i));
  shelf.append(b);
});
const items = [...shelf.querySelectorAll('.item')];

function aplicarFiltro(f) {
  filtro = f;
  const de = m => PRODUCTOS.map((p, i) => i).filter(i => PRODUCTOS[i].marca === m);
  if (f === 'todas') {
    /* Alterna un grupo de cada marca para que se vean las dos desde el principio */
    const u = de('utsukusy'), m = de('meso'); lista = [];
    for (let k = 0; k < Math.max(u.length, m.length); k += POR_PAGINA) lista.push(...u.slice(k, k + POR_PAGINA), ...m.slice(k, k + POR_PAGINA));
  } else lista = de(f);
  paginas = Math.ceil(lista.length / POR_PAGINA);
  dots.innerHTML = '';
  for (let n = 0; n < paginas; n++) {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'dot';
    d.setAttribute('aria-label', 'Ver grupo ' + (n + 1) + ' de ' + paginas);
    d.addEventListener('click', () => irA(n));
    dots.append(d);
  }
  document.querySelectorAll('[data-marca]').forEach(b => b.setAttribute('aria-pressed', b.dataset.marca === f));
  irA(0);
}
function irA(n) {
  pagina = (n + paginas) % paginas;
  const enPagina = lista.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);
  items.forEach(el => {
    const pos = enPagina.indexOf(+el.dataset.i);
    const activo = pos !== -1;
    if (activo) {
      el.className = 'item visible pos-' + POSICIONES[pos];
      el.style.bottom = el.dataset.y ? el.dataset.y + '%' : '';
    } else el.classList.remove('visible');
    el.tabIndex = activo ? 0 : -1;
    el.setAttribute('aria-hidden', !activo);
  });
  dots.querySelectorAll('.dot').forEach((d, i) => d.setAttribute('aria-current', i === pagina));
}
document.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => irA(pagina + +b.dataset.dir)));
document.querySelectorAll('[data-marca]').forEach(b => b.addEventListener('click', () => aplicarFiltro(b.dataset.marca)));
aplicarFiltro('todas');

/* Ficha: recorre los productos del filtro actual */
const ficha = document.getElementById('ficha');
const $f = id => document.getElementById(id);
let actual = 0;
function abrirFicha(i) {
  actual = i;
  const p = PRODUCTOS[i];
  const marca = MARCAS[p.marca];
  const pos = lista.indexOf(i);
  $f('fichaFoto').src = `productos-${p.id}-foto.webp`;
  $f('fichaFoto').alt = p.nombre + ' de ' + marca.nombre;
  $f('fichaCat').textContent = marca.nombre + ' · ' + p.cat;
  $f('fichaNombre').textContent = p.nombre;
  $f('fichaFormato').textContent = p.formato;
  $f('fichaDesc').textContent = p.desc;
  $f('fichaBloques').innerHTML = p.bloques.map(([t, items]) =>
    `<section class="ficha-bloque"><h3>${t}</h3><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('');
  $f('fichaFuente').href = marca.fuente(p.url);
  $f('fichaNum').textContent = (pos + 1) + ' / ' + lista.length;
  ficha.querySelector('.ficha-texto').scrollTop = 0;
  if (!ficha.open && typeof ficha.showModal === 'function') ficha.showModal();
  if (Math.floor(pos / POR_PAGINA) !== pagina) irA(Math.floor(pos / POR_PAGINA));
}
const moverFicha = d => abrirFicha(lista[(lista.indexOf(actual) + d + lista.length) % lista.length]);
document.querySelectorAll('[data-ficha]').forEach(b => b.addEventListener('click', () => moverFicha(+b.dataset.ficha)));
ficha.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') moverFicha(-1);
  if (e.key === 'ArrowRight') moverFicha(1);
});
$f('fichaPreguntar').addEventListener('click', () => {
  const consulta = document.getElementById('consulta');
  const form = consulta.querySelector('form');
  ficha.close();
  form.elements.tratamiento.value = 'Productos';
  form.elements.consulta.value = 'Me interesa el producto ' + PRODUCTOS[actual].nombre + ' (' + MARCAS[PRODUCTOS[actual].marca].nombre + ').';
  consulta.showModal();
});
