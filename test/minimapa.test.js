import test from 'node:test';
import assert from 'node:assert/strict';
import { aMapa, anguloFlecha } from '../src/ui/minimapa.js';

test('minimapa: el centro del mundo es el centro del mapa y -z queda arriba', () => {
  assert.deepEqual(aMapa(0, 0, 53, 150), { x: 75, y: 75 });
  assert.ok(aMapa(0, -30, 53, 150).y < 75);
  assert.ok(aMapa(30, 0, 53, 150).x > 75);
});
test('minimapa: el borde de la arena cae en el aro y lo de fuera se recorta al aro', () => {
  const p = aMapa(53, 0, 53, 150), q = aMapa(200, 0, 53, 150);
  assert.ok(Math.abs(p.x - 144) < 1e-9 && Math.abs(q.x - 144) < 1e-9);
});
test('minimapa: la flecha apunta hacia donde mira la nave', () => {
  // dir=0 mira a +z (abajo en pantalla) → la flecha (dibujada hacia arriba) gira 180°
  assert.ok(Math.abs(anguloFlecha(0) - Math.PI) < 1e-9);
  assert.ok(Math.abs(anguloFlecha(Math.PI) - 0) < 1e-9);
});
