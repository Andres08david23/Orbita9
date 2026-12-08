// Configuración reutilizable de los escenarios: dimensiones, obstáculos sólidos (círculos), puntos de aparición y estilo visual.
// La lógica de oleadas NO vive aquí: Simulacion.js solo lee `radio`, `obstaculos`, `inicio` y `aparicion`.
// Reglas: todos los obstáculos son círculos (la apariencia coincide con la colisión); dejan un centro despejado
// y caminos de al menos ~11 unidades entre grupos distintos (la nodriza mide 7,2 de diámetro).
const R = 53;
const PARED_PASO = 1.7; // separación entre cilindros de un muro, en radios

// Muro recto hecho con cilindros que se tocan (un solo grupo)
function muro(g, x1, z1, x2, z2, r, tipo) {
  const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(2, Math.round(len / (r * PARED_PASO)) + 1), out = [];
  for (let i = 0; i < n; i++) out.push({ g, tipo, x: +(x1 + ((x2 - x1) * i) / (n - 1)).toFixed(2), z: +(z1 + ((z2 - z1) * i) / (n - 1)).toFixed(2), r });
  return out;
}
const polar = (g, tipo, grados, d, r) => ({ g, tipo, x: +(Math.cos((grados * Math.PI) / 180) * d).toFixed(2), z: +(Math.sin((grados * Math.PI) / 180) * d).toFixed(2), r });

export const ESCENARIOS = [
  {
    id: 'nexo', nombre: 'NEXO DIGITAL', jefe: 'nodriza', radio: R, inicio: { x: 0, z: 0 }, aparicion: { distancia: 30, jefe: 26, libre: 2 },
    obstaculos: [],
    visual: { fondo: 0x03030d, niebla: 0.0105, ambiente: [0x3a4a9a, 1.1], sol: [0x6cc9ff, 0.7], suelo: 0x070b22, rejilla: [0x7a2a9a, 0x20206a, 0.2], borde: 0xff2bd6, bordeJefe: 0xff3b30, pilares: [0x00f0ff, 0xff2bd6], acento: '#ff2bd6' },
  },
  {
    id: 'obsidiana', nombre: 'CINTURÓN DE OBSIDIANA', jefe: 'coloso', radio: R, inicio: { x: 0, z: 0 }, aparicion: { distancia: 30, jefe: 26, libre: 2 },
    obstaculos: [
      { g: 'A', tipo: 'roca', x: -28, z: -16, r: 4.4 }, { g: 'A', tipo: 'roca', x: -23.5, z: -19.8, r: 2.8 },
      { g: 'B', tipo: 'roca', x: 27, z: -24, r: 4.0 }, { g: 'B', tipo: 'roca', x: 31.5, z: -20, r: 2.6 },
      { g: 'C', tipo: 'roca', x: 34, z: 14, r: 4.6 }, { g: 'C', tipo: 'roca', x: 30, z: 19, r: 2.8 },
      { g: 'D', tipo: 'roca', x: -8, z: 32, r: 4.2 }, { g: 'D', tipo: 'roca', x: -14, z: 29, r: 3.0 },
      { g: 'E', tipo: 'roca', x: -32, z: 17, r: 3.6 },
      { g: 'F', tipo: 'roca', x: 6, z: -38, r: 3.4 },
    ],
    visual: { fondo: 0x05040a, niebla: 0.0095, ambiente: [0x7a7698, 1.5], sol: [0xb8a8ff, 0.75], suelo: 0x4a4660, rejilla: null, borde: 0x8a6cc8, bordeJefe: 0xff3b30, pilares: [0x8a6cc8, 0x5a4a88], acento: '#9a7ad8', roca: 0x8a84a0, rocaFondo: 0x191622 },
  },
  {
    id: 'estacion', nombre: 'ESTACIÓN ABANDONADA', jefe: 'guardian', radio: R, inicio: { x: 0, z: 0 }, aparicion: { distancia: 30, jefe: 26, libre: 2 },
    obstaculos: [
      ...muro('W1', -27, -9, -27, 9, 2.0, 'modulo'),
      ...muro('W2', 20, -28, 32, -22, 2.0, 'modulo'),
      ...muro('W3', -18, 28, -6, 36, 2.0, 'modulo'),
      ...muro('W4', 24, 24, 34, 12, 2.0, 'modulo'),
      { g: 'M1', tipo: 'soporte', x: 0, z: -36, r: 3.0 }, { g: 'M2', tipo: 'soporte', x: -34, z: -24, r: 3.0 },
      { g: 'M3', tipo: 'soporte', x: 14, z: 40, r: 3.0 }, { g: 'M4', tipo: 'soporte', x: 38, z: -4, r: 3.0 },
    ],
    visual: { fondo: 0x04060a, niebla: 0.0100, ambiente: [0x8a9ab8, 1.5], sol: [0xc8d8ff, 0.7], suelo: 0xffffff, rejilla: null, borde: 0x2a7acc, bordeJefe: 0xff3b30, pilares: [0x2a7acc, 0xd89a2a], acento: '#d89a2a', luces: [0x2a7acc, 0xd89a2a] },
  },
  {
    id: 'enjambre', nombre: 'NÚCLEO DEL ENJAMBRE', jefe: 'reina', radio: R, inicio: { x: 0, z: 0 }, aparicion: { distancia: 30, jefe: 26, libre: 2 },
    obstaculos: [
      polar('P1', 'hex', 15, 31, 3.4), polar('P2', 'hex', 75, 31, 3.4), polar('P3', 'hex', 135, 31, 3.4),
      polar('P4', 'hex', 195, 31, 3.4), polar('P5', 'hex', 255, 31, 3.4), polar('P6', 'hex', 315, 31, 3.4),
      polar('N1', 'nodo', 45, 38, 4.6), polar('N2', 'nodo', 165, 38, 4.6), polar('N3', 'nodo', 285, 38, 4.6),
    ],
    visual: { fondo: 0x070308, niebla: 0.0105, ambiente: [0x8a5a82, 1.5], sol: [0xff9ac8, 0.55], suelo: 0xffffff, rejilla: null, borde: 0xc0245a, bordeJefe: 0xff3b30, pilares: [0xc0245a, 0x8a1a70], acento: '#e0306a', hex: 0x7a4a70, energia: 0xd0286a },
  },
];

export const escenarioDe = (i) => ESCENARIOS[((i % ESCENARIOS.length) + ESCENARIOS.length) % ESCENARIOS.length];

// ¿hay un obstáculo en este punto (con un margen)?
export function enObstaculo(esc, x, z, margen = 0) {
  for (const o of esc.obstaculos) if (Math.hypot(x - o.x, z - o.z) < o.r + margen) return true;
  return false;
}
