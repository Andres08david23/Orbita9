// Grafo de alcanzabilidad por búsqueda en anchura (para redes acotadas). Devuelve los marcados alcanzables y las
// propiedades que se muestran en el panel: acotada, k-segura, sin deadlock y reversible.
const clave = (M) => M.join(',');

export function grafoAlcanzabilidad(red, M0 = red.M0, maxNodos = 5000) {
  const idx = new Map([[clave(M0), 0]]);
  const marcados = [[...M0]];
  const aristas = [];
  const cola = [0];
  while (cola.length && marcados.length < maxNodos) {
    const i = cola.shift();
    for (const t of red.habilitadasEn(marcados[i])) {
      const M2 = red.siguienteMarcado(marcados[i], t);
      const k = clave(M2);
      if (!idx.has(k)) { idx.set(k, marcados.length); marcados.push(M2); cola.push(marcados.length - 1); }
      aristas.push([i, t, idx.get(k)]);
    }
  }
  const muertos = marcados.map((M, i) => (red.esMuertoEn(M) ? i : -1)).filter((i) => i >= 0);
  const k = Math.max(...marcados.flat());
  // reversible: desde cada marcado se puede volver a M0
  const inversa = marcados.map(() => []);
  for (const [a, , b] of aristas) inversa[b].push(a);
  const vistos = new Set([0]);
  const pila = [0];
  while (pila.length) { const n = pila.pop(); for (const p of inversa[n]) if (!vistos.has(p)) { vistos.add(p); pila.push(p); } }
  return {
    marcados, aristas, muertos, k,
    acotada: marcados.length < maxNodos,
    sinDeadlock: muertos.length === 0,
    reversible: vistos.size === marcados.length,
  };
}
