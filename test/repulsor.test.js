import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulacion } from '../src/juego/Simulacion.js';

for (const [nivel, minimo, dano] of [[1, 8, 8], [5, 8, 8]]) {
  test(`Repulsor de nivel ${nivel}: umbral, daño, empuje y recarga`, () => {
    const s = new Simulacion({ semilla: 11 });
    s.jugador.armas = { repulsor: nivel };
    s.jugador.mods.cadencia = 4;
    s.jugador.mods.dano = 3;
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
    assert.equal(s.jugador.cd.repulsor, 300);
    s.armar(299);
    assert.equal(jefe.hp, jefe.hpMax - dano);
    s.armar(1);
    assert.equal(jefe.hp, jefe.hpMax - 2 * dano);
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
  assert.equal(primero.hpMax - primero.hp, 7);
  assert.equal(ultimo.hpMax - ultimo.hp, 3);
  const empujePrimero = j.z - 9 - primero.z;
  const empujeUltimo = j.z - 18 - ultimo.z;
  assert.ok(empujePrimero > empujeUltimo && empujeUltimo > 0);
});

test('la carta y la herencia respetan el nivel único y la carga pendiente', () => {
  const s = new Simulacion({ semilla: 77 });
  s.jugador.armas = { repulsor: 1 };
  for (let i = 0; i < 200; i++) assert.ok(!s.generarOpciones().some(o => o.id === 'arma:repulsor'));
  s.jugador.cd.repulsor = 240;
  s.equiparNave(1);
  s.previo = { armas: { repulsor: 5 } };
  s.armar(10);
  let carta;
  for (let i = 0; i < 200 && !carta; i++) carta = s.generarHerencia().find(o => o.id === 'h:arma:repulsor');
  assert.equal(carta.k, 1);
  s.fase = 'transicion';
  s.transicion = { herencia: true };
  s.opciones = [carta];
  s.pendientes = 1;
  assert.equal(s.elegirMejora(carta.id), true);
  assert.equal(s.jugador.armas.repulsor, 1);
  assert.equal(s.jugador.cd.repulsor, 230);
});
