import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';
import { ESCENARIOS } from '../src/juego/escenarios.js';
import { ENEMIGOS, tiposOleada } from '../src/juego/config.js';

const mapa = (idx, sem = 3) => {
  const s = new Simulacion({ semilla: sem }); s.escIdx = idx; s.escenario = ESCENARIOS[idx]; s.enemigos.length = 0;
  s.jugador.hp = s.jugador.hpMax = 1e9; s.jugador.x = 0; s.jugador.z = 0; s.entrada = { x: 0, z: 0 }; return s;
};
const correr = (s, seg) => { for (let i = 0; i < seg * 60; i++) s.paso(); };
const ids = (n, esc) => tiposOleada(n, esc).map(([t]) => t);

test('oleadas: Estación y Núcleo tienen sus propios enemigos (sin Bastión/Orbe)', () => {
  assert.ok(ids(2, 'estacion').includes('mantenimiento') && ids(3, 'estacion').includes('soldador') && ids(3, 'estacion').includes('escudero'));
  assert.ok(ids(4, 'estacion').includes('torretaS') && ids(5, 'estacion').includes('carguero') && ids(6, 'estacion').includes('arana'));
  assert.deepEqual(ids(1, 'enjambre'), ['larva']);
  assert.ok(ids(2, 'enjambre').includes('zangano') && ids(3, 'enjambre').includes('escupidor') && ids(4, 'enjambre').includes('acorazado'));
  assert.ok(ids(5, 'enjambre').includes('tejedor') && ids(6, 'enjambre').includes('incubadora'));
  for (const e of ['estacion', 'enjambre']) for (let n = 1; n <= 8; n++) assert.ok(!ids(n, e).includes('asteroide') && !ids(n, e).includes('interceptor'));
  assert.equal(ESCENARIOS[2].jefe, 'guardian'); assert.equal(ESCENARIOS[3].jefe, 'reina');
});

test('Dron de mantenimiento repara a los demás, pero no a los jefes', () => {
  const s = mapa(2); const m = s.crear('mantenimiento', 20, 0); const c = s.crear('carguero', 24, 0); c.hp = 10; m.def = { ...m.def, vel: 0 };
  correr(s, 1.5); assert.ok(c.hp > 10 + 3, 'repara');
  const g = s.crear('guardian', 20, 6); g.hp = 100; g.hpMax = 1e6; correr(s, 1); assert.ok(g.hp <= 100, 'no cura jefes');
});

test('Soldador avisa y embiste; Torreta de seguridad dispara doble y no se mueve', () => {
  const s = mapa(2); const so = s.crear('soldador', 10, 0); let aviso = false, emb = false;
  for (let i = 0; i < 60 * 6; i++) { s.paso(); if (so.pf.fase === 'aviso') aviso = true; if (so.pf.fase === 'embiste') emb = true; }
  assert.ok(aviso && emb);
  const s2 = mapa(2); const t = s2.crear('torretaS', 14, 6); const x0 = t.x; let maxB = 0;
  for (let i = 0; i < 60 * 6; i++) { s2.paso(); maxB = Math.max(maxB, s2.balasE.length); }
  assert.equal(t.x, x0); assert.ok(maxB >= 2, 'dos cañones');
});

test('Escudero: de frente recibe poco daño; por detrás, el normal', () => {
  const s = mapa(2); const e = s.crear('escudero', 10, 0); e.def = { ...e.def, vel: 0 }; s.paso();
  const hp0 = e.hp; s.balas.push({ x: 8.9, z: 0, vx: 0, vz: 0, dano: 10, vida: 1, pierce: 0 }); s.moverBalas(0.001);
  const frente = hp0 - e.hp; assert.ok(frente > 0 && frente <= 10 * ENEMIGOS.escudero.escudo.reduce + 1e-6, 'de frente: reducido');
  const hp1 = e.hp; s.balas.push({ x: 11.1, z: 0, vx: 0, vz: 0, dano: 10, vida: 1, pierce: 0 }); s.moverBalas(0.001);
  assert.ok(Math.abs((hp1 - e.hp) - 10) < 1e-6, 'por la espalda: normal');
});

test('Carguero blindado suelta Centinelas; Araña de cables llega rápido en zigzag', () => {
  const s = mapa(2); const c = s.crear('carguero', 10, 10); s.danar(c, c.hpMax + 1);
  assert.equal(s.enemigos.filter((e) => e.tipo === 'dron').length, ENEMIGOS.carguero.divide);
  const s2 = mapa(2); const a = s2.crear('arana', 20, 0); a.hp = a.hpMax = 1e9; let t = 0; while (t < 5 * 60 && Math.hypot(a.x - s2.jugador.x, a.z - s2.jugador.z) > 3) { s2.paso(); t++; }
  assert.ok(t < 5 * 60, 'llega');
});

test('Núcleo: las larvas aparecen en grupo y la Incubadora pone larvas', () => {
  const s = mapa(3); s.oleada = 1; for (let i = 0; i < 40; i++) s.aparecer();
  assert.ok(s.enemigos.length >= 4 && s.enemigos.every((e) => e.tipo === 'larva'));
  const s2 = mapa(3); const inc = s2.crear('incubadora', 20, 0); inc.def = { ...inc.def, vel: 0 }; correr(s2, 10);
  assert.ok(s2.enemigos.filter((e) => e.tipo === 'larva').length >= 2, 'incuba');
});

test('Escupidor mantiene distancia y dispara; Tejedor ralentiza a la nave', () => {
  const s = mapa(3); const e = s.crear('escupidor', 25, 0); let balas = 0, dmin = 1e9;
  for (let i = 0; i < 60 * 10; i++) { s.paso(); balas = Math.max(balas, s.balasE.length); dmin = Math.min(dmin, Math.hypot(e.x, e.z)); }
  assert.ok(balas >= 1 && dmin > 6, 'dispara sin pegarse');
  const s2 = mapa(3); s2.crear('tejedor', 4, 0).def = { ...ENEMIGOS.tejedor, vel: 0 }; s2.entrada = { x: 0, z: 1 }; correr(s2, 1);
  const s3 = mapa(3); s3.entrada = { x: 0, z: 1 }; correr(s3, 1);
  assert.ok(s2.jugador.z < s3.jugador.z * 0.8, 'más lenta dentro de la red');
});

test('Jefes: Guardián y Reina atacan e invocan en sus mapas', () => {
  for (const [idx, tipo, inv] of [[2, 'guardian', 'mantenimiento'], [3, 'reina', 'zangano']]) {
    const s = mapa(idx); s.jefeFinal = true; s.invocarJefe(false);
    const c = s.enemigos.find((e) => e.tipo === tipo); assert.ok(c, tipo); c.hp = c.hpMax = 1e9;
    let fr = 0, balas = 0; for (let i = 0; i < 60 * 12; i++) { s.paso(); fr = Math.max(fr, s.enemigos.filter((e) => e.tipo === inv).length); balas = Math.max(balas, s.balasE.length); }
    assert.ok(fr >= ENEMIGOS[tipo].invoca.cantidad, `${tipo} invoca`); assert.ok(balas >= ENEMIGOS[tipo].rafaga.balas / 2, `${tipo} dispara`);
  }
});

test('Estación y Núcleo: los enemigos nuevos alcanzan a la nave sin cruzar estructuras', () => {
  for (const [idx, lista] of [[2, ['mantenimiento', 'soldador', 'carguero', 'arana', 'escudero']], [3, ['larva', 'zangano', 'acorazado', 'tejedor', 'incubadora']]]) {
    for (const t of lista) {
      const s = mapa(idx, 11); const e = s.crear(t, 30, 25); s.jugador.x = -25; s.jugador.z = -20;
      let min = 1e9; for (let i = 0; i < 60 * 40; i++) { s.paso(); if (!s.enemigos.includes(e)) break; min = Math.min(min, Math.hypot(e.x - s.jugador.x, e.z - s.jugador.z)); for (const o of ESCENARIOS[idx].obstaculos) assert.ok(Math.hypot(e.x - o.x, e.z - o.z) > o.r * 0.6, `${t} dentro de estructura`); }
      assert.ok(min < 12, `${t} no llegó (${min.toFixed(1)})`);
    }
  }
});
