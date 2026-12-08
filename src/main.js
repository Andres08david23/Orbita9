import { Simulacion } from './juego/Simulacion.js';
import { Escena } from './escena/Escena.js';
import { Hud } from './ui/Hud.js';
import { Sonido } from './audio/Sonido.js';

const $ = (id) => document.getElementById(id);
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

let jugando = false;
$('b-jugar').onclick = () => { sonido.iniciar(); $('titulo').classList.add('oculto'); $('hud').classList.remove('oculto'); jugando = true; };
window.addEventListener('pointerdown', () => sonido.iniciar(), { once: true });

let previo = performance.now();
function bucle(ahora) {
  const dt = Math.min(0.1, (ahora - previo) / 1000); previo = ahora;
  if (jugando) { hud.sim.avanzar(dt); hud.actualizar(dt); }
  escena.actualizar(dt);
  requestAnimationFrame(bucle);
}
requestAnimationFrame(bucle);
