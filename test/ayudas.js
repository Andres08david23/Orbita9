// Jugador automático para probar el balance: huye de los enemigos, rodea, esquiva y elige mejoras.
import { Simulacion } from '../src/juego/Simulacion.js';
import { ARENA } from '../src/juego/config.js';

const PRIORIDAD = ['arma:pulso', 'arma:laser', 'arma:orbitas', 'arma:riel', 'p:vida', 'p:dano', 'p:cadencia', 'p:esquive', 'p:vel', 'p:regen', 'p:iman', 'p:curar'];

export function bot(sim, modo = 'bueno') {
  const j = sim.jugador;
  if (sim.eligiendo) {
    const o = sim.opciones.map((x) => x.id);
    const base = (x) => x.replace(/^h:/, '');
    const elegida = modo === 'azar' ? o[Math.floor(Math.random() * o.length)] : PRIORIDAD.map((p) => o.find((x) => base(x) === p || base(x).startsWith(p))).find(Boolean) || o[0];
    sim.elegirMejora(elegida);
    return;
  }
  if (modo === 'quieto') { sim.entrada = { x: 0, z: 0 }; return; }
  let fx = 0, fz = 0, cerca = 0;
  for (const e of sim.enemigos) {
    const dx = j.x - e.x, dz = j.z - e.z, d = Math.hypot(dx, dz) || 1;
    if (d < 11) { const w = (e.def.radio + 1) / (d * d); fx += (dx / d) * w * 40; fz += (dz / d) * w * 40; cerca++; }
  }
  for (const g of sim.gemas) { const dx = g.x - j.x, dz = g.z - j.z, d = Math.hypot(dx, dz); if (d < 9 && cerca < 4) { fx += (dx / (d || 1)) * 0.5; fz += (dz / (d || 1)) * 0.5; } }
  for (const b of sim.balasE) { const dx = j.x - b.x, dz = j.z - b.z, d = Math.hypot(dx, dz) || 1; if (d < 5) { fx += -dz / d * 2; fz += dx / d * 2; } }
  const r = Math.hypot(j.x, j.z);
  if (r > ARENA.radio * 0.68) { fx -= (j.x / r) * 2; fz -= (j.z / r) * 2; }
  if (cerca === 0 && sim.gemas.length === 0) { fx += -j.z * 0.02; fz += j.x * 0.02; }
  const l = Math.hypot(fx, fz);
  sim.entrada = l > 0.01 ? { x: fx / l, z: fz / l } : { x: 0, z: 0 };
  if (cerca >= 4 && j.inv <= 0 && modo === 'bueno') sim.pedirEsquive();
}

export function partida({ semilla = 1, modo = 'bueno', maxT = 700 } = {}) {
  const sim = new Simulacion({ semilla });
  let n = 0;
  while ((sim.fase === 'jugando' || sim.fase === 'mejora' || sim.fase === 'transicion') && sim.tiempo < maxT && n++ < 300000) {
    bot(sim, modo);
    if (!sim.eligiendo) sim.paso();
  }
  return sim;
}
