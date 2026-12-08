import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';

for (const [nivel, minimo, dano] of [[1, 8, 6], [5, 5, 14]]) {
  test(`Repulsor de nivel ${nivel}: umbral, daño, empuje y recarga`, () => {
    const s = new Simulacion({ semilla: 11 });
    s.jugador.armas = { repulsor: nivel };
    s.jugador.cd.repulsor = 0;
    const crear = tipo => s.crear(tipo, s.jugador.x + 2, s.jugador.z);
    const pesado = crear('asteroide'), jefe = crear('nodriza'), fija = crear('torretaS');
    const inicio = pesado.x;
    for (let i = 3; i < minimo - 1; i++) crear('enjambre');
    const lejano = s.crear('dron', s.jugador.x + 25, s.jugador.z);
    s.armar(0.01);
    assert.equal(pesado.hp, pesado.hpMax);
    const debil = crear('enjambre');
    s.armar(0.21);
    assert.equal(debil.automata.estado, 'Destruido');
    assert.equal(pesado.hp, pesado.hpMax - dano);
    assert.ok(pesado.x > inicio);
    assert.equal(jefe.x, inicio);
    assert.equal(fija.x, inicio);
    assert.equal(lejano.hp, lejano.hpMax);
    for (let i = 0; i < minimo; i++) crear('enjambre');
    s.armar(1);
    assert.equal(jefe.hp, jefe.hpMax - dano);
  });
}

test('una fila a la espalda activa la onda fuera del antiguo radio y el borde pierde fuerza', () => {
  const s = new Simulacion({ semilla: 3 });
  const j = s.jugador;
  j.armas = { repulsor: 1 };
  j.cd.repulsor = 0;
  j.dir = 0;
  const fila = [9, 10, 11, 12, 13, 14, 15, 18].map(d => s.crear('dron', j.x, j.z - d));
  s.armar(0.01);
  const primero = fila[0], ultimo = fila[7];
  assert.equal(primero.hpMax - primero.hp, 5);
  assert.equal(ultimo.hpMax - ultimo.hp, 2);
  const empujePrimero = j.z - 9 - primero.z;
  const empujeUltimo = j.z - 18 - ultimo.z;
  assert.ok(empujePrimero > empujeUltimo && empujeUltimo > 0);
});
