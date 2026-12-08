import test from 'node:test';
import assert from 'node:assert/strict';
import { Automata, RedPetri, NAVE, ENEMIGO, redEsquive } from '../src/sed/index.js';
import { grafoAlcanzabilidad } from '../src/sed/alcanzabilidad.js';

test('nave: golpes llevan Intacta → Danada → Critica → Destruida; curar es controlable', () => {
  const a = new Automata(NAVE);
  for (const e of ['golpe', 'golpe', 'golpe']) a.ejecutar(e);
  assert.equal(a.estado, 'Destruida');
  assert.equal(NAVE.eventos.find((e) => e.id === 'curar').controlable, true);
  assert.equal(NAVE.eventos.find((e) => e.id === 'golpe').controlable, false);
});

test('nave: δ no definida lanza error (no se cura estando Intacta)', () => {
  assert.throws(() => new Automata(NAVE).ejecutar('curar'), /no está definida/);
});

test('enemigo: aturdir y recuperar; Destruido es absorbente', () => {
  const a = new Automata(ENEMIGO);
  a.ejecutar('aturdir'); a.ejecutar('recuperar'); a.ejecutar('destruir');
  assert.equal(a.estado, 'Destruido');
  assert.deepEqual(a.eventosActivos(), []);
});

test('esquive: red de Petri respeta el P-invariante Carga + Recargando = C', () => {
  const r = new RedPetri(redEsquive(3));
  const inv = () => r.M[0] + r.M[1];
  assert.equal(inv(), 3);
  r.disparar('t_esquivar'); r.disparar('t_esquivar');
  assert.deepEqual(r.M, [1, 2]);
  assert.equal(inv(), 3);
  r.disparar('t_recargar');
  assert.equal(inv(), 3);
});

test('esquive: no se puede esquivar sin cargas y no se recarga de más', () => {
  const r = new RedPetri(redEsquive(1));
  r.disparar('t_esquivar');
  assert.equal(r.habilitada('t_esquivar'), false);
  assert.throws(() => r.disparar('t_esquivar'), /no está habilitada/);
  r.disparar('t_recargar');
  assert.equal(r.habilitada('t_recargar'), false);
});

test('esquive: red acotada, sin deadlock y reversible', () => {
  const g = grafoAlcanzabilidad(new RedPetri(redEsquive(3)));
  assert.equal(g.marcados.length, 4);
  assert.equal(g.acotada, true);
  assert.equal(g.sinDeadlock, true);
  assert.equal(g.reversible, true);
});
