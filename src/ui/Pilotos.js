import { guia, historia } from './Guia.js';
const id = key => document.getElementById(key);
let piloto = '';
let alTeclado;

function elemento(tag, texto, padre) {
  const el = document.createElement(tag);
  el.textContent = texto;
  padre.append(el);
  return el;
}
function boton(texto, padre, accion) {
  const el = elemento('button', texto, padre);
  el.onclick = accion;
  return el;
}
function panel(titulo) {
  alTeclado = null;
  id('tema').textContent = titulo;
  id('contenido').replaceChildren();
  if (!id('panel').open) id('panel').showModal();
  id('cerrar').focus();
  return elemento('section', '', id('contenido'));
}
export function aceptarNombre() {
  const campo = id('alias');
  const nombre = campo.value.trim().normalize('NFC');
  campo.setCustomValidity(/^[\p{L}\p{N}_ .-]{1,20}$/u.test(nombre) ? '' : 'Escribe un apodo de 1 a 20 caracteres con letras, números, espacios, puntos o guiones.');
  if (!campo.reportValidity()) return false;
  piloto = campo.value = nombre;
  try { localStorage.setItem('orbita9-piloto', piloto); } catch {}
  return true;
}
function tutorial(paso = 0) {
  const movil = document.documentElement.dataset.modo === 'celular';
  const titulos = ['Mueve la nave', 'Esquiva un golpe', 'Elige una mejora', 'Listo para jugar'];
  const zona = panel(titulos[paso]);
  elemento('small', paso < 3 ? 'PRÁCTICA · ' + (paso + 1) + ' DE 3' : 'PRÁCTICA COMPLETADA', zona);
  const textos = [
    movil ? 'Desliza el dedo sobre la pista. En la partida moverás la nave con el joystick izquierdo.' : 'Pulsa una flecha o una tecla WASD para mover la nave de práctica.',
    movil ? 'Toca » para esquivar. Gastas una carga y eres invulnerable un instante.' : 'Pulsa espacio para esquivar. Gastas una carga y eres invulnerable un instante.',
    'Las armas disparan solas. Recoge cristales de los enemigos para subir de nivel. Prueba a elegir una tarjeta.',
    'En cada escenario te esperan ocho oleadas y un jefe. Vigila tu vida y deja que se recarguen tus esquives.'
  ];
  elemento('p', textos[paso], zona);
  if (paso === 3) { boton('Volver al inicio', zona, () => id('panel').close()); return; }
  const aviso = elemento('p', '', zona);
  aviso.setAttribute('aria-live', 'polite');
  const siguiente = boton('Continuar', zona, () => tutorial(paso + 1));
  siguiente.disabled = true;
  function completar(texto) { aviso.textContent = texto; siguiente.disabled = false; }
  if (paso === 2) {
    for (const opcion of ['Potencia', 'Imán', 'Motores']) {
      const b = boton(opcion, zona, () => completar('Mejora de práctica elegida: ' + opcion + '.'));
      zona.insertBefore(b, aviso);
    }
    return;
  }
  const pista = elemento('div', '', zona);
  pista.id = 'pista-demo'; zona.insertBefore(pista, aviso);
  const nave = elemento('span', '➤', pista); nave.id = 'mini-nave';
  function mover(x, y) {
    nave.style.left = (42 + x * 18) + '%'; nave.style.top = (23 + y * 18) + 'px';
    completar('Movimiento completado.');
  }
  function esquivar() { nave.style.left = '82%'; nave.style.color = '#ff8eeb'; completar('¡Esquive completado!'); }
  if (paso === 1 && movil) zona.insertBefore(boton('» Esquivar', zona, esquivar), aviso);
  let inicio;
  pista.onpointerdown = e => { inicio = [e.clientX, e.clientY]; pista.setPointerCapture(e.pointerId); };
  pista.onpointermove = e => {
    if (!inicio || paso !== 0) return;
    const dx = e.clientX - inicio[0], dy = e.clientY - inicio[1];
    if (Math.hypot(dx, dy) >= 8) mover(Math.sign(dx), Math.sign(dy));
  };
  pista.onpointerup = pista.onpointercancel = () => { inicio = null; };
  const mov = {a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0],w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1]};
  alTeclado = e => {
    const dir = mov[e.key.toLowerCase()];
    if (paso === 0 && dir) { e.preventDefault(); mover(...dir); }
    if (paso === 1 && e.key === ' ' && siguiente.disabled) { e.preventDefault(); esquivar(); }
  };
}
async function ranking() {
  const zona = panel('Ranking global');
  const estado = elemento('p', 'Consultando puntajes…', zona);
  try {
    const respuesta = await fetch('/api/ranking', {cache:'no-store', signal:AbortSignal.timeout(8000)});
    if (!respuesta.ok) throw Error();
    const filas = await respuesta.json();
    if (!Array.isArray(filas)) throw Error();
    estado.textContent = filas.length ? 'Mejor puntaje por apodo. Los empates comparten puesto.' : 'Aún no hay puntajes. Termina una partida para aparecer aquí.';
    if (!filas.length) return;
    const tabla = elemento('table', '', zona);
    const cab = tabla.createTHead().insertRow();
    for (const titulo of ['Puesto', 'Piloto', 'Puntos']) elemento('th', titulo, cab);
    let puesto = 0;
    filas.forEach((fila, i) => {
      if (!i || filas[i-1].puntos !== fila.puntos) puesto = i+1;
      const tr = tabla.insertRow();
      for (const valor of [puesto, fila.nombre, fila.puntos]) elemento('td', valor, tr);
    });
  } catch { estado.textContent = 'Ranking sin conexión. Abre el juego desde el servidor de Órbita 9 y vuelve a consultar.'; boton('Actualizar', zona, ranking); }
}
export function registrarFinal(puntos, botones) {
  boton('Ranking global', botones, ranking).className = 'clasificacion';
  boton('Cambiar piloto', botones, () => location.reload()).className = 'clasificacion';
  const msg = elemento('p', '', botones.parentElement);
  const reintentar = boton('Reintentar envío', botones.parentElement, enviar);
  async function enviar() {
    reintentar.hidden = true;
    msg.textContent = 'Enviando puntaje de ' + piloto + '…';
    try {
      const resp = await fetch('/api/ranking', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({nombre:piloto,puntos}), signal:AbortSignal.timeout(8000)});
      if (!resp.ok || !(await resp.json()).guardado) throw Error();
      msg.textContent = piloto + ' · ' + puntos + ' puntos. El ranking conserva tu mejor partida.';
    } catch { msg.textContent = 'Puntaje pendiente. Reintenta antes de salir de este resultado.'; reintentar.hidden = false; }
  }
  enviar();
}
export function iniciarPiloto() {
  try { id('alias').value = localStorage.getItem('orbita9-piloto') || ''; } catch {}
  id('alias').oninput = () => id('alias').setCustomValidity('');
  id('tabla').onclick = ranking;
  id('tutorial').onclick = () => guia(panel('Cómo jugar'), () => tutorial());
  id('historia').onclick = () => historia(panel('La última señal'));
  id('cerrar').onclick = () => id('panel').close();
  id('panel').addEventListener('keydown', e => alTeclado?.(e));
}
