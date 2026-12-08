import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';
import { ESCENARIOS, enObstaculo } from '../src/juego/escenarios.js';
import { NAVE_CFG } from '../src/juego/config.js';

const dentro = (e, esc, extra = 0) => esc.obstaculos.some((o) => Math.hypot(e.x - o.x, e.z - o.z) < o.r + (e.def ? e.def.radio : extra) - 0.35);

test('escenarios: centro despejado, caminos anchos y todo dentro de la arena', () => {
  assert.equal(ESCENARIOS.length, 4);
  for (const esc of ESCENARIOS) {
    const O = esc.obstaculos;
    for (const o of O) {
      assert.ok(Math.hypot(o.x, o.z) - o.r >= 15, `${esc.id}: obstáculo en la zona central`);
      assert.ok(Math.hypot(o.x, o.z) + o.r <= esc.radio - 7, `${esc.id}: obstáculo pegado al borde`);
    }
    for (let i = 0; i < O.length; i++) for (let k = i + 1; k < O.length; k++) {
      if (O[i].g === O[k].g) continue;
      assert.ok(Math.hypot(O[i].x - O[k].x, O[i].z - O[k].z) - O[i].r - O[k].r >= 11, `${esc.id}: camino estrecho entre grupos ${O[i].g}/${O[k].g}`);
    }
  }
});

test('el jugador no atraviesa obstáculos (ni con esquive)', () => {
  for (let k = 1; k < 4; k++) {
    const s = new Simulacion({ semilla: 5 }); s.escIdx = k; s.escenario = ESCENARIOS[k]; s.enemigos.length = 0;
    const o = ESCENARIOS[k].obstaculos[0];
    s.jugador.x = o.x * 0.6; s.jugador.z = o.z * 0.6; s.jugador.hp = s.jugador.hpMax = 1e9;
    const dx = o.x - s.jugador.x, dz = o.z - s.jugador.z, l = Math.hypot(dx, dz);
    s.entrada = { x: dx / l, z: dz / l };
    let min = 1e9;
    for (let i = 0; i < 60 * 8; i++) { if (i % 90 === 0) s.pedirEsquive(); s.paso(); for (const q of ESCENARIOS[k].obstaculos) min = Math.min(min, Math.hypot(s.jugador.x - q.x, s.jugador.z - q.z) - q.r); }
    assert.ok(min >= NAVE_CFG.radio - 0.05, `${ESCENARIOS[k].id}: la nave se metió ${min}`);
  }
});

test('los enemigos rodean los obstáculos, alcanzan al jugador y no se atascan (todos los mapas)', () => {
  const puestos = [[0, 0], [-40, 12], [22, -33], [-6, 38], [36, 8]];
  for (let k = 0; k < 4; k++) for (const [px, pz] of puestos) {
    const s = new Simulacion({ semilla: 3 }); s.escIdx = k; s.escenario = ESCENARIOS[k];
    const esc = ESCENARIOS[k];
    s.reloj.cola = s.reloj.cola || undefined; // sin apariciones aleatorias: solo los enemigos de la prueba
    s.jugador.x = px; s.jugador.z = pz; s.jugador.hp = s.jugador.hpMax = 1e9; s.jugador.inv = 1e9;
    const tipos = ['dron', 'enjambre', 'asteroide', 'interceptor'], lista = [];
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, T = tipos[i % 4]; if (enObstaculo(esc, Math.cos(a) * 47, Math.sin(a) * 47, 3)) continue; const e = s.crear(T, Math.cos(a) * 47, Math.sin(a) * 47); e.hp = e.hpMax = 1e9; lista.push([e, 1e9]); }
    s.cierre = { t: -1e9 }; // evita nuevas apariciones
    for (let i = 0; i < 60 * 60; i++) {
      s.paso();
      for (const par of lista) { const e = par[0]; par[1] = Math.min(par[1], Math.hypot(e.x - s.jugador.x, e.z - s.jugador.z)); assert.ok(!dentro(e, esc), `${esc.id}: enemigo ${e.tipo} dentro de un obstáculo`); }
    }
    for (const [e, d] of lista) assert.ok(d < (e.def.distancia || 3) + 4, `${esc.id} (${px},${pz}): ${e.tipo} no llegó (mín ${d.toFixed(1)})`);
  }
});

test('La Matriz se mueve y ataca en todos los mapas sin atravesar estructuras', () => {
  for (let k = 0; k < 4; k++) {
    const s = new Simulacion({ semilla: 8 }); s.escIdx = k; s.escenario = ESCENARIOS[k]; s.enemigos.length = 0;
    s.jugador.x = -30; s.jugador.z = 6; s.jugador.hp = s.jugador.hpMax = 1e9; s.jugador.inv = 1e9; s.cierre = { t: -1e9 };
    s.invocarJefe(false); const b = s.jefe; b.hp = b.hpMax = 1e9;
    assert.ok(!dentro(b, ESCENARIOS[k]), 'la Matriz no aparece dentro de un obstáculo');
    let min = 1e9, disparos = 0;
    for (let i = 0; i < 60 * 70; i++) { s.paso(); min = Math.min(min, Math.hypot(b.x - s.jugador.x, b.z - s.jugador.z)); if (s.balasE.length > 10) disparos++; assert.ok(!dentro(b, ESCENARIOS[k]), `${ESCENARIOS[k].id}: la Matriz atravesó una estructura`); }
    assert.ok(min < 16, `${ESCENARIOS[k].id}: la Matriz no se acercó (${min.toFixed(1)})`);
    assert.ok(disparos > 0, 'la Matriz dispara');
  }
});

test('los proyectiles (jugador y enemigos) se detienen en los obstáculos; el riel los atraviesa', () => {
  const s = new Simulacion({ semilla: 2 }); s.escIdx = 1; s.escenario = ESCENARIOS[1]; s.enemigos.length = 0;
  const o = ESCENARIOS[1].obstaculos[0];
  s.balas.push({ x: o.x, z: o.z, vx: 0, vz: 0, dano: 1, vida: 5 });
  s.balasE.push({ x: o.x, z: o.z, vx: 0, vz: 0, dano: 1, vida: 5 });
  s.balas.push({ x: 0, z: 0, vx: 0, vz: 0, dano: 1, vida: 5 });
  s.paso();
  assert.equal(s.balas.length, 1); assert.equal(s.balasE.length, 0);
});

test('las apariciones nunca caen dentro de obstáculos', () => {
  for (let k = 1; k < 4; k++) {
    const s = new Simulacion({ semilla: 12 }); s.escIdx = k; s.escenario = ESCENARIOS[k]; s.enemigos.length = 0;
    for (const [px, pz] of [[0, 0], [-30, -10], [25, 25], [10, -35]]) {
      s.jugador.x = px; s.jugador.z = pz;
      for (let i = 0; i < 150; i++) { s.enemigos.length = 0; s.aparecer(); for (const e of s.enemigos) assert.ok(!dentro(e, ESCENARIOS[k]), `${ESCENARIOS[k].id}: aparición dentro de un obstáculo`); }
    }
  }
});

test('ciclo de cuatro escenarios: después del último se vuelve al primero', () => {
  const s = new Simulacion({ semilla: 4 });
  for (let n = 0; n < 5; n++) {
    s.enemigos.length = 0; const b = s.crear('nodriza', 5, 5, { hp: 1 }); s.jefeFinal = true; s.danar(b, 5);
    for (let i = 0; i < 60 * 20 && !(s.escenariosCompletados === n + 1 && s.fase === 'jugando'); i++) { if (s.eligiendo) s.elegirMejora(s.opciones[0].id); s.paso(); }
    assert.equal(s.escenariosCompletados, n + 1);
  }
  assert.equal(s.escenario.id, 'obsidiana'); // 5 cambios: nexo→obs→est→enj→nexo→obs
});
