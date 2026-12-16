import { contador } from './ui/Contador.js';
import { iniciarPiloto, aceptarNombre } from './ui/Pilotos.js';
import { Simulacion } from './juego/Simulacion.js';
import { Escena } from './escena/Escena.js';
import { Hud } from './ui/Hud.js';
import { Sonido } from './audio/Sonido.js';

const $ = (id) => document.getElementById(id);
const opcionesModo = document.querySelectorAll('input[name="modo"]');
const retrato = matchMedia('(orientation: portrait)');
function elegirModo(modo) {
  document.documentElement.dataset.modo = modo;
  for (const opcion of opcionesModo) opcion.checked = opcion.value === modo;
  $('b-jugar').disabled = modo === 'celular' && retrato.matches;
}
elegirModo(matchMedia('(pointer: coarse)').matches ? 'celular' : 'computador');
for (const opcion of opcionesModo) opcion.onchange = () => elegirModo(opcion.value);
retrato.addEventListener('change', () => elegirModo(document.documentElement.dataset.modo));
const sonido = new Sonido();
let sim = new Simulacion({ semilla: (Date.now() % 100000) + 1 });
let hud;
const escena = new Escena($('escena'), sim, { sonido: (t, x) => sonido.tocar(t, x), alGolpe: () => hud && hud.destello() });
hud = new Hud(sim, escena, sonido);
window.__orbita = { sim, escena, hud };

function reiniciar() {
  sim = new Simulacion({ semilla: (Date.now() % 100000) + 1 });
  escena.vincular(sim); hud.vincular(sim);
  $('b-pausa').textContent = '⏸';
  $('fin').className = 'pantalla oculto';
  window.__orbita = { sim, escena, hud };
}
hud.alReiniciar = reiniciar;

try { const m = Number(localStorage.getItem('orbita9-mejor') || 0); if (m) $('mejor').textContent = `Tu mejor puntaje: ${m}`; } catch { /* sin almacenamiento */ }

iniciarPiloto();
const registrarEntrada = contador();
let jugando = false;
const raiz = document.documentElement;
const admitePantalla = document.fullscreenEnabled && typeof raiz.requestFullscreen === 'function';
$('opcion-pantalla').hidden = $('b-pantalla').hidden = !admitePantalla;
async function cambiarPantalla() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await raiz.requestFullscreen();
  } catch {
    hud.pista('El navegador no permitió la pantalla completa.', 3000);
  }
}
$('b-pantalla').onclick = cambiarPantalla;
document.addEventListener('fullscreenchange', () => {
  const etiqueta = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  $('b-pantalla').setAttribute('aria-label', etiqueta);
  $('b-pantalla').title = etiqueta;
});
$('b-jugar').onclick = () => {
  if (!aceptarNombre()) return;
  hud.pista('');
  if (hud.movil) {
    if (admitePantalla && $('pedir-pantalla').checked && !document.fullscreenElement) cambiarPantalla();
    escena.setBloom(false);
    $('b-bloom').style.opacity = 0.45;
  }
  sonido.iniciar();
  $('titulo').classList.add('oculto');
  $('hud').classList.remove('oculto');
  jugando = true;
  registrarEntrada($('alias').value);
};
window.addEventListener('pointerdown', () => sonido.iniciar(), { once: true });

let previo = performance.now();
function bucle(ahora) {
  const dt = Math.min(0.1, (ahora - previo) / 1000); previo = ahora;
  if (jugando) { hud.sim.avanzar(dt); hud.actualizar(dt); }
  escena.actualizar(dt);
  requestAnimationFrame(bucle);
}
requestAnimationFrame(bucle);
