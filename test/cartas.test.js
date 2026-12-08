import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';
import { xpSiguiente, OLEADAS } from '../src/juego/config.js';
import { bot } from './ayudas.js';

test('siempre que hay mejoras pendientes se ofrecen cartas (fase mejora con opciones)', () => {
  const s = new Simulacion({ semilla: 4 });
  let n = 0;
  while (s.fase !== 'derrota' && s.tiempo < 400 && n++ < 200000) {
    if (!s.eligiendo) s.paso();
    else { assert.ok(s.opciones.length > 0, 'hay opciones'); bot(s, 'bueno'); }
    if (s.pendientes > 0 && s.fase === 'jugando') { s.paso(); assert.equal(s.fase, 'mejora'); assert.ok(s.opciones.length > 0); }
  }
});

test('el XP por nivel sube con la oleada: las cartas se reparten a lo largo del mapa', () => {
  for (let w = 1; w < OLEADAS; w++) assert.ok(xpSiguiente(5, 0, w + 1) > xpSiguiente(5, 0, w));
  const s = new Simulacion({ semilla: 2 });
  const antes = s.jugador.xpSig;
  s.cambiarOleada(5);
  assert.ok(s.jugador.xpSig > antes);
});

test('mapa 1: no se llena de cartas (ritmo moderado)', () => {
  const s = new Simulacion({ semilla: 4 });
  let n = 0;
  while (s.fase !== 'derrota' && s.escenariosCompletados < 1 && s.tiempo < 400 && n++ < 400000) { bot(s, 'bueno'); if (!s.eligiendo) s.paso(); }
  assert.ok(s.stats.mejoras.length <= 28, `demasiadas mejoras: ${s.stats.mejoras.length}`);
});
