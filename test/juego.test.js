import test from 'node:test';
import assert from 'node:assert/strict';
import { NAVES } from '../src/juego/config.js';
import { Simulacion } from '../src/juego/Simulacion.js';
import { ARENA, OLEADAS, DURACION_OLEADA, SELECTOR } from '../src/juego/config.js';
import { partida } from './ayudas.js';

test('mismo semilla ⇒ misma partida (determinista)', () => {
  const a = partida({ semilla: 7, maxT: 90 }), b = partida({ semilla: 7, maxT: 90 });
  assert.equal(a.totalBajas(), b.totalBajas());
  assert.equal(Math.round(a.jugador.hp), Math.round(b.jugador.hp));
});

test('el jugador se mueve y no sale de la arena', () => {
  const s = new Simulacion();
  s.entrada = { x: 1, z: 0 };
  for (let i = 0; i < 60 * 10; i++) s.paso();
  assert.ok(s.jugador.x > 5);
  assert.ok(Math.hypot(s.jugador.x, s.jugador.z) <= ARENA.radio);
});

test('esquive: gasta carga, da invulnerabilidad y se recarga con el tiempo', () => {
  const s = new Simulacion();
  assert.equal(s.energia().cargas, 2);
  assert.equal(s.pedirEsquive(), true);
  assert.equal(s.energia().cargas, 1);
  assert.ok(s.jugador.inv > 0.3);
  assert.equal(s.energia().invariante, true);
  for (let i = 0; i < 60 * 4; i++) s.paso();
  assert.equal(s.energia().cargas, 2);
});

test('esquive: sin cargas no se puede usar', () => {
  const s = new Simulacion();
  s.pedirEsquive(); for (let i = 0; i < 20; i++) s.paso();
  s.pedirEsquive();
  for (let i = 0; i < 20; i++) s.paso();
  assert.equal(s.pedirEsquive(), false);
});

test('recibir golpes cambia el autómata de la nave y puede destruirla', () => {
  const s = new Simulacion();
  s.jugador.inv = 0;
  s.herir(40);
  assert.equal(s.jugador.automata.estado, 'Danada');
  s.jugador.inv = 0; s.herir(40);
  assert.equal(s.jugador.automata.estado, 'Critica');
  s.jugador.inv = 0; s.herir(40);
  assert.equal(s.fase, 'derrota');
  assert.equal(s.jugador.automata.estado, 'Destruida');
});

test('invulnerabilidad: un segundo golpe inmediato no cuenta', () => {
  const s = new Simulacion();
  s.herir(10); const hp = s.jugador.hp;
  assert.equal(s.herir(10), false);
  assert.equal(s.jugador.hp, hp);
});

test('el láser dispara solo y mata enemigos; estos sueltan cristales', () => {
  const s = new Simulacion({ semilla: 2 });
  const e = s.crear('dron', 8, 0);
  for (let i = 0; i < 60 * 3; i++) s.paso();
  assert.equal(e.automata.estado, 'Destruido');
  assert.ok(s.stats.bajas.dron >= 1);
  assert.ok(s.gemas.length >= 1 || s.jugador.xp > 0);
});

test('subir de nivel ralentiza (no pausa) el juego y ofrece 3 mejoras distintas; elegir reanuda', () => {
  const s = new Simulacion({ semilla: 3 });
  s.ganarXp(s.jugador.xpSig);
  s.paso();
  assert.equal(s.fase, 'mejora');
  assert.equal(s.opciones.length, 3);
  assert.equal(new Set(s.opciones.map((o) => o.id)).size, 3);
  for (const o of s.opciones) assert.ok(o.cat && o.icono && o.beneficio, 'cada tarjeta lleva categoría, icono y beneficio');
  const t = s.tiempo; s.paso();
  assert.ok(s.tiempo > t, 'el combate sigue (más lento) durante la elección');
  let u = 0; for (let i = 0; i < 120; i++) s.avanzar(1 / 60);
  assert.ok(Math.abs(s.escalaTiempo - SELECTOR.lentitud) < 0.02, `escala ${s.escalaTiempo}`);
  assert.equal(s.elegirMejora(s.opciones[0].id), true);
  assert.equal(s.fase, 'jugando');
  assert.equal(s.elegirMejora('p:vel'), false, 'una sola selección válida');
  for (let i = 0; i < 120; i++) s.avanzar(1 / 60);
  assert.ok(s.escalaTiempo > 0.95, 'la velocidad vuelve a la normalidad');
  assert.equal(s.jugador.nivel, 2);
  void u;
});

test('varias subidas seguidas se encolan y se muestran de una en una', () => {
  const s = new Simulacion({ semilla: 3 });
  s.ganarXp(s.jugador.xpSig); s.ganarXp(s.jugador.xpSig);
  s.paso();
  assert.equal(s.pendientes, 2);
  s.elegirMejora(s.opciones[0].id);
  assert.equal(s.fase, 'mejora'); assert.equal(s.pendientes, 1);
  s.elegirMejora(s.opciones[0].id);
  assert.equal(s.fase, 'jugando'); assert.equal(s.pendientes, 0);
});

test('morir durante la elección cierra la selección y termina la partida', () => {
  const s = new Simulacion({ semilla: 3 });
  s.ganarXp(s.jugador.xpSig); s.paso();
  assert.equal(s.fase, 'mejora');
  s.herir(1e9);
  assert.equal(s.fase, 'derrota');
  assert.equal(s.elegirMejora(s.opciones[0]?.id), false);
});

test('textos de las mejoras coinciden con su efecto real', () => {
  const s = new Simulacion({ semilla: 3 });
  const j = s.jugador;
  const vel = j.mods.vel; s.fase = 'mejora'; s.opciones = [{ id: 'p:vel', titulo: 'x', cat: 'MOVILIDAD', icono: 'vel', beneficio: '+12 % de velocidad' }]; s.pendientes = 1; s.elegirMejora('p:vel');
  assert.ok(Math.abs(j.mods.vel / vel - 1.12) < 1e-9);
  const ops = s.generarOpciones(); void ops;
  const laser = s.beneficioArma('laser', 1); // nivel 1→2: +3 de daño sobre 9 = +33 %
  assert.equal(laser.beneficio, '+33 % daño');
  assert.equal(s.beneficioArma('laser', 2).beneficio, '+1 proyectil');
});

test('mejora de esquive extra aumenta la capacidad y conserva el invariante', () => {
  const s = new Simulacion();
  s.fase = 'mejora'; s.pendientes = 1; s.opciones = [{ id: 'p:esquive', titulo: 'x' }];
  s.elegirMejora('p:esquive');
  assert.equal(s.cargasMax, 3);
  assert.equal(s.energia().cargas, 3);
  assert.equal(s.energia().invariante, true);
});

test('las oleadas avanzan cada 40 s y aparecen jefes en la 4 y la 8', () => {
  const s = new Simulacion({ semilla: 5 });
  s.jugador.hp = s.jugador.hpMax = 1e9;
  while (s.tiempo < DURACION_OLEADA * 3 + 1) { if (s.eligiendo) s.elegirMejora(s.opciones[0].id); else s.paso(); }
  assert.equal(s.oleada, 4);
  assert.ok(s.enemigos.some((e) => e.tipo === 'nodriza' && e.mini));
  assert.equal(OLEADAS, 8);
});

test('derrotar al jefe final cierra el escenario y pasa al siguiente con una nave nueva', () => {
  const s = new Simulacion({ semilla: 9 });
  s.jugador.hp = 61; s.jugador.armas.pulso = 2; s.jugador.mods.dano = 1.3; s.stats.mejoras.push('a', 'b');
  const j = s.crear('nodriza', 5, 5, { hp: 1 });
  s.jefeFinal = true;
  s.danar(j, 10);
  assert.ok(s.cierre, 'no hay victoria inmediata: se cierra el escenario');
  let fases = new Set(), herencias = 0;
  for (let i = 0; i < 60 * 40 && s.fase !== 'derrota'; i++) { if (s.eligiendo) { if (s.fase === 'transicion') herencias++; s.elegirMejora(s.opciones[0].id); } s.paso(); fases.add(s.fase); if (s.fase === 'jugando' && s.escIdx === 1) break; }
  assert.ok(fases.has('transicion'));
  assert.equal(s.escIdx, 1);
  assert.equal(s.escenario.id, 'obsidiana');
  assert.equal(s.fase, 'jugando');
  assert.equal(herencias, 2, 'eliges 2 mejoras de la nave anterior');
  assert.equal(s.nave.id, 'vanguardia');
  assert.ok(s.jugador.hpMax >= 150 && s.jugador.hp >= 150, 'nave nueva con su propia vida');
  assert.ok(s.jugador.nivel <= 2, 'el nivel se reinicia');
  assert.ok(s.jugador.armas.pulso >= 2 && s.jugador.armas.laser >= 1, 'arsenal de la Vanguardia');
  assert.equal(s.oleada, 1);
});

test('cada mapa tiene su nave y empieza con su arsenal y estadísticas', () => {
  assert.equal(NAVES.length, 4);
  for (const [i, n] of NAVES.entries()) {
    const s = new Simulacion({ semilla: 4 }); s.equiparNave(i);
    assert.equal(s.jugador.hpMax, n.hp); assert.deepEqual(s.jugador.armas, n.armas); assert.equal(s.cargasMax, n.esquives);
    assert.equal(s.energia().cargas, n.esquives); assert.ok(s.energia().invariante);
    assert.equal(s.jugador.nivel, 1); assert.equal(s.stats.mejoras.length, 0);
  }
  assert.ok(new Set(NAVES.map((n) => n.id)).size === 4);
});

test('herencia: las opciones salen de la nave anterior, no se repiten y el arma heredada llega a nivel limitado', () => {
  const s = new Simulacion({ semilla: 5 });
  s.previo = { armas: { riel: 5, laser: 4, orbitas: 1 } }; s.equiparNave(1); s.transicion = { herencia: true }; s.fase = 'transicion'; s.pendientes = 2;
  s.opciones = s.generarHerencia();
  assert.ok(s.opciones.length === 3 && s.opciones.every((o) => o.id.startsWith('h:') && o.cat === 'HERENCIA'));
  const arma = s.opciones.find((o) => o.id === 'h:arma:riel') || { id: null };
  const ids = new Set(s.opciones.map((o) => o.id)); assert.equal(ids.size, 3);
  assert.ok(s.eligiendo);
  const primera = s.opciones[0].id; s.elegirMejora(primera);
  assert.ok(!s.opciones.some((o) => o.id === primera), 'no se repite la ya elegida');
  assert.equal(s.pendientes, 1);
  s.elegirMejora(s.opciones[0].id);
  assert.equal(s.pendientes, 0); assert.ok(!s.eligiendo); assert.equal(s.transicion.herencia, false);
  s.previo = { armas: { riel: 5 } }; const t = new Simulacion({ semilla: 6 }); t.previo = s.previo; t.equiparNave(0); t.transicion = { herencia: true }; t.fase = 'transicion'; t.pendientes = 1;
  t.opciones = [{ id: 'h:arma:riel', titulo: 'x', k: 3, cat: 'HERENCIA' }]; t.elegirMejora('h:arma:riel'); assert.equal(t.jugador.armas.riel, 3, 'el arma se hereda como máximo a nivel 3');
});

test('quedarse quieto pierde pronto; jugar con el bot rinde mucho más', () => {
  const quieto = partida({ semilla: 4, modo: 'quieto' });
  assert.equal(quieto.fase, 'derrota');
  assert.ok(quieto.tiempo < 60);
  const bueno = partida({ semilla: 4, modo: 'bueno' });
  assert.ok(bueno.tiempo > 120);
});

test('informe incluye puntos, bajas y mejoras elegidas', () => {
  const s = partida({ semilla: 6, modo: 'bueno', maxT: 80 });
  const i = s.informe();
  assert.ok(i.puntos > 0);
  assert.ok(i.mejoras.length >= 1);
  assert.equal(i.totalBajas, Object.values(i.bajas).reduce((a, b) => a + b, 0));
});

test('arena +15 %: un enemigo del borde opuesto alcanza al jugador', () => {
  const s = new Simulacion();
  s.jugador.x = -ARENA.radio * 0.9; s.jugador.z = 0; s.jugador.hp = 1e9; s.jugador.hpMax = 1e9;
  const e = s.crear('dron', ARENA.radio * 0.95, 0); e.hp = e.hpMax = 1e9;
  let d = 1e9;
  for (let i = 0; i < 60 * 40; i++) { s.paso(); d = Math.min(d, Math.hypot(e.x - s.jugador.x, e.z - s.jugador.z)); }
  assert.ok(d < 3, `distancia mínima ${d}`);
  assert.ok(Math.hypot(e.x, e.z) <= ARENA.radio + 1);
});

test('La Matriz: las balas salen de uno de sus 4 cañones (dentro de su cuerpo)', () => {
  const s = new Simulacion();
  const m = s.crear('nodriza', 0, -20); m.t2 = 0.01; m.t1 = 99;
  for (let i = 0; i < 10 && !s.balasE.length; i++) s.paso();
  assert.ok(s.balasE.length >= 14);
  for (const b of s.balasE) assert.ok(Math.hypot(b.x - m.x, b.z - m.z) <= m.def.canones.radio + 0.5);
});
