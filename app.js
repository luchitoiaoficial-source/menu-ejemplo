const $ = s => document.querySelector(s), esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), usd = n => '$' + n.toFixed(2);
const platos = Object.entries(MENU).flatMap(([sec, l]) => l.map(([nombre, desc, precio, agotado, foto]) => ({ sec, nombre, desc, precio, agotado, foto })));
const mesa = (/^[\w-]{1,10}$/.exec(new URLSearchParams(location.search).get('mesa') || '') || [''])[0]; // cada mesa abre con ?mesa=4
const CLAVE = 'pedido-' + LOCAL.nombre;
let pedido = {}; // nombre del plato -> cantidad. Se conserva si se recarga la página
try { pedido = JSON.parse(sessionStorage.getItem(CLAVE)) || {}; } catch {}
const lineas = () => platos.filter(p => !p.agotado && pedido[p.nombre] > 0).map(p => ({ ...p, n: pedido[p.nombre] }));
const total = () => lineas().reduce((s, p) => s + p.n * p.precio, 0);

document.title = `Menú de ${LOCAL.nombre}`;
if (LOCAL.logo) { $('#logo').src = LOCAL.logo; $('#logo').hidden = false; }
$('#nombre').textContent = LOCAL.nombre; $('#lema').textContent = LOCAL.lema; $('#datos').textContent = `${LOCAL.horario}. ${LOCAL.direccion}`;
if (LOCAL.portada) { $('#portada').src = LOCAL.portada; $('#portada').hidden = false; } $('#creditos').textContent = LOCAL.creditos || '';
$('#ejemplo').hidden = !LOCAL.ejemplo; if (LOCAL.mapa) { $('#mapa').href = LOCAL.mapa; $('#mapa').hidden = false; }
if (mesa) { $('#mesa').textContent = `Mesa ${mesa}`; $('#mesa').hidden = false; $('#entrega').hidden = $('#lNombre').hidden = $('#enviar').hidden = true; $('#ayuda').textContent = 'Muestra esta pantalla a quien te atiende para confirmar el pedido.'; }
$('#secciones').innerHTML = Object.keys(MENU).map((s, i) => `<a href="#s${i}">${esc(s)}</a>`).join('');
$('#menu').innerHTML = Object.keys(MENU).map((s, i) => `<section id="s${i}"><h2>${esc(s)}</h2><ul>${platos.map((p, k) => p.sec !== s ? '' : `<li class="${p.agotado ? 'agotado' : ''}">${p.foto ? `<button class="foto" data-ver="${k}" aria-label="Ver ${esc(p.nombre)} en grande"><img src="${esc(p.foto)}" alt="" width="104" height="104" loading="lazy"></button>` : ''}<div class="info"><h3>${esc(p.nombre)}</h3>${p.desc ? `<p>${esc(p.desc)}</p>` : ''}<p class="precio">${usd(p.precio)}</p></div><div class="cant" data-k="${k}"></div></li>`).join('')}</ul></section>`).join('');

const control = (p, k) => p.agotado ? '<span>Agotado</span>' : pedido[p.nombre] ? `<button data-k="${k}" data-d="-1" aria-label="Quitar ${esc(p.nombre)}">−</button><output>${pedido[p.nombre]}</output><button data-k="${k}" data-d="1" aria-label="Agregar otro ${esc(p.nombre)}">+</button>` : `<button class="agregar" data-k="${k}" data-d="1" aria-label="Agregar ${esc(p.nombre)}">+</button>`;
function pintar() {
  document.querySelectorAll('.cant[data-k]').forEach(e => e.innerHTML = control(platos[e.dataset.k], e.dataset.k));
  const l = lineas(), n = l.reduce((s, p) => s + p.n, 0);
  $('#barra').hidden = !n; $('#verPedido').textContent = `Ver pedido (${n}) · ${usd(total())}`; $('#total').textContent = usd(total());
  $('#lineas').innerHTML = l.map(p => { const k = platos.findIndex(x => x.nombre === p.nombre); return `<li><span>${esc(p.nombre)}<br><small>${usd(p.precio * p.n)}</small></span><div class="cant">${control(p, k)}</div></li>`; }).join('');
  if (!n && $('#pedido').open) $('#pedido').close();
  try { sessionStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch {}
}
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-d]'); if (!b) return;
  const { k, d } = b.dataset, p = platos[k], dentro = b.closest('dialog') ? `#${b.closest('dialog').id} ` : '#menu ';
  pedido[p.nombre] = Math.min(50, Math.max(0, (pedido[p.nombre] || 0) + Number(d))); if (!pedido[p.nombre]) delete pedido[p.nombre];
  pintar(); (document.querySelector(`${dentro}button[data-k="${k}"][data-d="${d}"]`) || document.querySelector(`${dentro}button[data-k="${k}"]`))?.focus();
});
// Tocar la foto abre el plato en grande
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-ver]'); if (!b) return;
  const k = b.dataset.ver, p = platos[k];
  $('#gFoto').src = p.foto; $('#gFoto').alt = p.nombre; $('#gNombre').textContent = p.nombre; $('#gDesc').textContent = p.desc; $('#gPrecio').textContent = usd(p.precio);
  $('#gCant').innerHTML = control(p, k); $('#gCant').dataset.k = k; $('#plato').classList.toggle('agotado', !!p.agotado); $('#plato').showModal();
});
$('#gCerrar').addEventListener('click', () => $('#plato').close());
$('#plato').addEventListener('click', e => { if (e.target === $('#plato')) $('#plato').close(); });
// Marca la sección que se está viendo
const enlaces = [...document.querySelectorAll('#secciones a')], partes = [...document.querySelectorAll('#menu section')];
let va = -1;
function marcar() {
  let k = partes.findLastIndex(x => x.getBoundingClientRect().top < 150); if (k < 0) k = 0;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY) k = partes.length - 1;
  if (k === va) return; va = k; enlaces.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const n = $('#secciones'), a = enlaces[k]; n.scrollTo({ left: a.offsetLeft - n.offsetLeft - 16 });
}
addEventListener('scroll', marcar, { passive: true }); addEventListener('resize', marcar);
$('#verPedido').addEventListener('click', () => $('#pedido').showModal());
$('#cerrar').addEventListener('click', () => $('#pedido').close());
const modo = () => document.querySelector('[name=modo]:checked').value, domicilio = () => modo() === 'A domicilio';
$('#entrega').addEventListener('change', () => $('#lDir').hidden = !domicilio());
function mensaje() {
  const t = id => $(id).value.trim();
  return [`Hola, quiero hacer un pedido a ${LOCAL.nombre}:`, '', ...lineas().map(p => `${p.n} x ${p.nombre}: ${usd(p.n * p.precio)}`), '', `Total: ${usd(total())}${domicilio() ? ' (sin contar el envío)' : ''}`, `Nombre: ${t('#cliente')}`, modo() + (domicilio() ? `: ${t('#dir')}` : ''), ...(t('#nota') ? [`Nota: ${t('#nota')}`] : [])].join('\n');
}
const enlaceWA = () => `https://wa.me/${LOCAL.whatsapp}?text=${encodeURIComponent(mensaje())}`;
$('#datosPedido').addEventListener('submit', e => {
  e.preventDefault(); if (mesa) return;
  const falta = !$('#cliente').value.trim() ? ['#cliente', 'Escribe tu nombre.'] : domicilio() && !$('#dir').value.trim() ? ['#dir', 'Escribe la dirección de entrega.'] : null;
  $('#error').textContent = falta ? falta[1] : ''; if (falta) return $(falta[0]).focus();
  window.open(enlaceWA(), '_blank', 'noopener');
});
pintar(); marcar();
