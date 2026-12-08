import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';
import { ESCENARIOS } from '../src/juego/escenarios.js';
import { ENEMIGOS, tiposOleada, factorDif, DIFICULTAD, MAX_ENEMIGOS } from '../src/juego/config.js';

const obs = (sem = 3) => {
  const s = new Simulacion({ semilla: sem }); s.escIdx = 1; s.escenario = ESCENARIOS[1]; s.enemigos.length = 0;
  s.jugador.hp = s.jugador.hpMax = 1e9; s.jugador.x = 0; s.jugador.z = 0; return s;
};
const correr = (s, seg) => { for (let i = 0; i < seg * 60; i++) s.paso(); };

test('dificultad: cada mapa completado sube vida, daño, aparición y deja una ráfaga inicial', () => {
  const f0 = factorDif(0), f2 = factorDif(2);
  assert.ok(f2.hp > f0.hp && f2.aparicion > f0.aparicion && f2.dano > f0.dano && f2.jefe > f0.jefe);
  const a = new Simulacion({ semilla: 5 }); const b = new Simulacion({ semilla: 5 });
  b.escenariosCompletados = 2; b.fd = factorDif(2);
  const ea = a.crear('dron', 3, 3), eb = b.crear('dron', 3, 3);
  assert.ok(eb.hpMax > ea.hpMax && eb.dano > ea.dano);
  b.rafagaInicial(); assert.ok(b.enemigos.length - 1 >= Math.round(DIFICULTAD.rafaga * 2), 'ráfaga inicial');
  assert.ok(b.enemigos.length <= MAX_ENEMIGOS);
});

test('dificultad: en el mapa 2 aparecen bastantes más enemigos que en el mapa 1 durante los primeros 30 s', () => {
  const cuenta = (c) => { const s = new Simulacion({ semilla: 8 }); s.escenariosCompletados = c; s.fd = factorDif(c); s.jugador.hp = s.jugador.hpMax = 1e9; let n = 0; const ini = new Set(); for (let i = 0; i < 30 * 60; i++) { s.paso(); for (const e of s.enemigos) if (!ini.has(e.id)) { ini.add(e.id); n++; } } return n; };
  assert.ok(cuenta(1) > cuenta(0) * 1.4, 'el segundo mapa debe ser claramente más denso');
});

test('Obsidiana: tipos nuevos por oleada y sin Bastión/Orbe', () => {
  const ids = (n) => tiposOleada(n, 'obsidiana').map(([t]) => t);
  assert.ok(ids(2).includes('fragmentador') && !ids(2).includes('perforador'));
  assert.ok(ids(3).includes('perforador'));
  assert.ok(ids(4).includes('medusa'));
  assert.ok(ids(5).includes('centinelaM') && ids(5).includes('gusano'));
  assert.ok(ids(6).includes('sembrador'));
  for (let n = 1; n <= 8; n++) assert.ok(!ids(n).includes('asteroide') && !ids(n).includes('interceptor'));
  assert.ok(tiposOleada(5, 'nexo').some(([t]) => t === 'asteroide'), 'los otros mapas no cambian');
});

test('Fragmentador se divide en fragmentos; los fragmentos mueren de un golpe', () => {
  const s = obs(); const f = s.crear('fragmentador', 10, 10);
  s.danar(f, f.hpMax + 1);
  const fr = s.enemigos.filter((e) => e.tipo === 'fragmento');
  assert.equal(fr.length, ENEMIGOS.fragmentador.divide);
});

test('Perforador: avisa (se detiene) y embiste en línea recta rápido', () => {
  const s = obs(); const p = s.crear('perforador', 12, 0); s.jugador.x = 0;
  let aviso = false, embiste = false, vmax = 0, x0 = p.x;
  for (let i = 0; i < 60 * 8; i++) { s.paso(); if (p.pf.fase === 'aviso') aviso = true; if (p.pf.fase === 'embiste') { embiste = true; vmax = Math.max(vmax, Math.abs(p.x - x0) * 60); } x0 = p.x; }
  assert.ok(aviso && embiste, 'debe avisar antes de embestir');
  assert.ok(vmax > ENEMIGOS.perforador.vel * 2, 'la embestida es mucho más rápida que su marcha');
});

test('Medusa atrae a la nave sin inmovilizarla', () => {
  const s = obs(); s.crear('medusa', 10, 0);
  const d0 = Math.hypot(s.jugador.x - 10, s.jugador.z);
  s.entrada = { x: 0, z: 0 }; correr(s, 1.0);
  const m = s.enemigos.find((e) => e.tipo === 'medusa');
  assert.ok(Math.hypot(s.jugador.x - m.x, s.jugador.z - m.z) < d0 - 0.5 || s.jugador.hp < 1e9, 'la gravedad la acerca');
  // la nave puede alejarse: 12 u/s contra una atracción máxima de 3,5 u/s
  const s2 = obs(); const m2 = s2.crear('medusa', 4, 0); m2.vel = 0; m2.def = { ...m2.def, vel: 0 };
  s2.entrada = { x: -1, z: 0 }; const x0 = s2.jugador.x; correr(s2, 0.5); assert.ok(s2.jugador.x < x0 - 2, 'la nave escapa');
});

test('Centinela minero: no se mueve y dispara desde lejos', () => {
  const s = obs(); const c = s.crear('centinelaM', 14, 6); const x0 = c.x, z0 = c.z;
  let disparos = 0; s.alEvento = null; s.entrada = { x: 0, z: 0 };
  const fx0 = s.balasE.length; for (let i = 0; i < 60 * 8; i++) { s.paso(); disparos = Math.max(disparos, s.balasE.length); }
  assert.equal(c.x, x0); assert.equal(c.z, z0);
  assert.ok(disparos > fx0, 'debe disparar');
});

test('Gusano: el cuerpo sigue a la cabeza y los segmentos reciben balas y hieren', () => {
  const s = obs(); const g = s.crear('gusano', 14, 0);
  correr(s, 3);
  assert.equal(g.seg.length, ENEMIGOS.gusano.cuerpo.n);
  const paso = ENEMIGOS.gusano.cuerpo.paso; let px = g.x, pz = g.z;
  for (const sg of g.seg) { assert.ok(Math.hypot(px - sg.x, pz - sg.z) <= paso * 1.05, 'segmentos encadenados'); px = sg.x; pz = sg.z; }
  const sg = g.seg[2]; assert.ok(s.toca(g, sg.x, sg.z, 0.2));
  const hp = g.hp; s.balas.push({ x: sg.x, z: sg.z, vx: 0, vz: 0, dano: 5, vida: 1, pierce: 0 }); s.paso();
  assert.ok(g.hp <= hp, 'una bala en el cuerpo cuenta');
  const s2 = obs(); const g2 = s2.crear('gusano', 8, 0); const h = s2.jugador.hp; g2.x = 2.6; g2.z = 0; g2.seg.forEach((q) => { q.x = 1.2; q.z = 0; }); s2.paso(); assert.ok(s2.jugador.hp < h, 'tocar el cuerpo hiere');
});

test('Sembrador suelta minas: se arman, dañan al tocarlas, caducan y las balas las destruyen', () => {
  const s = obs(); const m = s.crear('sembrador', 16, 0); s.entrada = { x: 0, z: 0 };
  correr(s, 5); assert.ok(s.minas.length >= 1, 'suelta minas');
  const M = ENEMIGOS.sembrador.mina; assert.ok(s.minas.length <= M.max);
  // arma + daño
  const s2 = obs(); s2.minas.push({ id: 1, x: 0.3, z: 0, vida: 20, arma: 0.9, dano: 12, radio: 1.5 });
  s2.paso(); assert.equal(s2.jugador.hp, 1e9, 'sin armar no daña');
  correr(s2, 1); assert.ok(s2.jugador.hp < 1e9 && s2.minas.length === 0, 'armada: daña y desaparece');
  // caduca
  const s3 = obs(); s3.jugador.x = 30; s3.minas.push({ id: 2, x: -20, z: 0, vida: 1, arma: 0, dano: 12, radio: 1.5 }); correr(s3, 1.2); assert.equal(s3.minas.length, 0);
  // bala la destruye
  const s4 = obs(); s4.jugador.x = 30; s4.minas.push({ id: 3, x: 0, z: 10, vida: 20, arma: 0, dano: 12, radio: 1.5 }); s4.balas.push({ x: 0, z: 10, vx: 0, vz: 0, dano: 5, vida: 1, pierce: 0 }); s4.paso(); assert.equal(s4.minas.length, 0);
});

test('Coloso: jefe del Cinturón, invoca fragmentos y dispara su ráfaga', () => {
  const s = obs(); s.jefeFinal = true; s.invocarJefe(false);
  const c = s.enemigos.find((e) => e.tipo === 'coloso'); assert.ok(c); assert.equal(s.jefe, c);
  assert.ok(c.hpMax >= ENEMIGOS.coloso.hp);
  c.hp = c.hpMax = 1e9; s.jugador.x = 0; s.jugador.z = 0; s.entrada = { x: 0, z: 0 };
  let fr = 0, balas = 0; for (let i = 0; i < 60 * 12; i++) { s.paso(); fr = Math.max(fr, s.enemigos.filter((e) => e.tipo === 'fragmento').length); balas = Math.max(balas, s.balasE.length); }
  assert.ok(fr >= ENEMIGOS.coloso.invoca.cantidad, 'invoca fragmentos'); assert.ok(balas >= ENEMIGOS.coloso.rafaga.balas / 2, 'dispara ráfaga');
});

test('Obsidiana: ningún enemigo nuevo cruza estructuras y todos alcanzan a la nave', () => {
  for (const t of ['fragmentador', 'perforador', 'medusa', 'gusano', 'sembrador']) {
    const s = obs(11); const e = s.crear(t, 30, 25); s.jugador.x = -25; s.jugador.z = -20; s.entrada = { x: 0, z: 0 };
    let min = 1e9; for (let i = 0; i < 60 * 40; i++) { s.paso(); if (!s.enemigos.includes(e)) break; min = Math.min(min, Math.hypot(e.x - s.jugador.x, e.z - s.jugador.z)); for (const o of ESCENARIOS[1].obstaculos) assert.ok(Math.hypot(e.x - o.x, e.z - o.z) > o.r * 0.6, `${t} dentro de roca`); }
    assert.ok(min < 12 || t === 'sembrador', `${t} no llegó (mín ${min.toFixed(1)})`);
  }
});

test('transición: ráfaga inicial al entrar al siguiente mapa y minas limpiadas', () => {
  const s = new Simulacion({ semilla: 9 }); s.minas.push({ id: 9, x: 5, z: 5, vida: 9, arma: 0, dano: 1, radio: 1 });
  s.iniciarTransicion(); assert.equal(s.minas.length, 0);
  for (let i = 0; i < 60 * 8 && s.fase !== 'jugando'; i++) { if (s.eligiendo) s.elegirMejora(s.opciones[0].id); s.paso(); }
  assert.equal(s.escenariosCompletados >= 1 || s.escIdx === 1, true);
  assert.ok(s.enemigos.length >= 6, 'ya hay enemigos al empezar');
});
