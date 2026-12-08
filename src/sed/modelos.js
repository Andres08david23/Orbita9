// Modelos formales de ORBITA-9 (datos puros). Los consumen Automata y RedPetri.
const ev = (id, codigo, controlable) => ({ id, codigo, controlable, observable: true });

// ── Nave del jugador: salud ─────────────────────────────────────────────────────────────────────
// Q = {Intacta, Danada, Critica, Destruida}. golpe es no controlable; curar (recoger botiquín / mejora) es controlable.
export const NAVE = {
  nombre: 'Nave',
  estados: ['Intacta', 'Danada', 'Critica', 'Destruida'],
  inicial: 'Intacta',
  marcados: ['Intacta'],
  eventos: [ev('golpe', 'G', false), ev('curar', 'C', true)],
  transiciones: [
    ['Intacta', 'golpe', 'Danada'],
    ['Danada', 'golpe', 'Critica'],
    ['Critica', 'golpe', 'Destruida'],
    ['Danada', 'curar', 'Intacta'],
    ['Critica', 'curar', 'Danada'],
  ],
};

// ── Enemigo ─────────────────────────────────────────────────────────────────────────────────────
export const ENEMIGO = {
  nombre: 'Enemigo',
  estados: ['Persiguiendo', 'Aturdido', 'Destruido'],
  inicial: 'Persiguiendo',
  marcados: ['Destruido'],
  eventos: [ev('aturdir', 'U', false), ev('recuperar', 'V', false), ev('destruir', 'K', false)],
  transiciones: [
    ['Persiguiendo', 'aturdir', 'Aturdido'],
    ['Aturdido', 'recuperar', 'Persiguiendo'],
    ['Persiguiendo', 'destruir', 'Destruido'],
    ['Aturdido', 'destruir', 'Destruido'],
  ],
};

// ── Red de Petri del esquive (dash) ─────────────────────────────────────────────────────────────
// Lugares: Carga (esquives disponibles) y Recargando. t_esquivar consume una carga; t_recargar la devuelve
// después de un tiempo (evento programado en el Reloj). P-invariante: Carga + Recargando = C.
export function redEsquive(C = 2) {
  return {
    nombre: `Esquive (C=${C})`,
    lugares: [
      { id: 'p1', nombre: 'Carga', m0: C, k: C, capacidad: 'estricta' },
      { id: 'p2', nombre: 'Recargando', m0: 0, k: C, capacidad: 'estricta' },
    ],
    transiciones: [{ id: 't1', nombre: 't_esquivar' }, { id: 't2', nombre: 't_recargar' }],
    pre: [[1, 0], [0, 1]],
    post: [[0, 1], [1, 0]],
  };
}
