// Parámetros y balance de ORBITA-9 (arena de supervivencia).
export const ARENA = { radio: 53 }; // +15 % respecto a la versión anterior (46)
export const PASO = 1 / 60;
export const DURACION_OLEADA = 40; // segundos
export const OLEADAS = 8;
export const NAVE_CFG = { hp: 100, velocidad: 12, iman: 5.5, radio: 0.9, invulnerable: 0.7, regen: 0 };
export const ESQUIVE = { distancia: 9, duracion: 0.22, invulnerable: 0.45, recarga: 3.2, cargas: 2, maxCargas: 4 };

export const ARMAS = {
  laser: { id: 'laser', nombre: 'Láser', css: '#00f0ff', icono: '⚡', desc: 'Dispara solo al enemigo más cercano.' },
  pulso: { id: 'pulso', nombre: 'Pulso', css: '#ff2bd6', icono: '◎', desc: 'Onda alrededor de ti que empuja y daña.' },
  orbitas: { id: 'orbitas', nombre: 'Órbitas', css: '#c6ff00', icono: '✦', desc: 'Esferas que giran y golpean al contacto.' },
  repulsor: { id: 'repulsor', nombre: 'Repulsor', css: '#4de8ff', icono: '◍', desc: 'Con 8 enemigos a 18 unidades o menos, lanza una onda. Cerca golpea por 6 y empuja más fuerte.' },
  riel: { id: 'riel', nombre: 'Riel', css: '#ffd400', icono: '➤', desc: 'Disparo que atraviesa a todos en línea.' },
};
export const MAX_NIVEL_ARMA = 5;

// estadísticas de cada arma según su nivel (n >= 1)
export const statsArma = {
  laser: (n, m) => ({ cada: 0.55 / (1 + 0.14 * (n - 1)) / m.cadencia, balas: 1 + Math.floor((n - 1) / 2), dano: (9 + 3 * (n - 1)) * m.dano, vel: 34, rango: 24 }),
  pulso: (n, m) => ({ cada: Math.max(1.4, 3.2 - 0.35 * (n - 1)) / m.cadencia, radio: 5.5 + 0.9 * (n - 1), dano: (12 + 5 * (n - 1)) * m.dano, empuje: 4 + n }),
  orbitas: (n, m) => ({ cantidad: n + 1, radio: 4.2 + 0.2 * n, vel: 2.6 + 0.15 * n, dano: (7 + 2.5 * (n - 1)) * m.dano, golpe: 0.45 }),
  repulsor: (n, m) => ({ cada: (6.5 - 0.6 * (n - 1)) / m.cadencia, radio: 18 + 1.5 * (n - 1), minimo: Math.max(5, 9 - n), dano: 6 + 2 * (n - 1), empuje: 5 + 1.2 * n }),
  riel: (n, m) => ({ cada: Math.max(1.5, 3.4 - 0.4 * (n - 1)) / m.cadencia, dano: (45 + 18 * (n - 1)) * m.dano, ancho: 1.3, largo: 40 }),
};

export const ENEMIGOS = {
  dron: { id: 'dron', nombre: 'Centinela', hp: 14, vel: 6.4, dano: 8, xp: 1, radio: 0.8, color: 0xff3b30 },
  enjambre: { id: 'enjambre', nombre: 'Avispa', hp: 6, vel: 9.2, dano: 5, xp: 1, radio: 0.55, color: 0xff8a1a },
  asteroide: { id: 'asteroide', nombre: 'Bastión', hp: 95, vel: 3.4, dano: 18, xp: 4, radio: 1.9, color: 0xb04dff, divide: 3 },
  interceptor: { id: 'interceptor', nombre: 'Orbe', hp: 36, vel: 5.2, dano: 6, xp: 3, radio: 1.0, color: 0x8f7bff, distancia: 15, dispara: { cada: 2.3, vel: 15, dano: 10 } },
  nodriza: { id: 'nodriza', nombre: 'La Matriz', hp: 3400, vel: 2.4, dano: 24, xp: 40, radio: 3.6, color: 0xff1f55, jefe: true, canones: { n: 4, fase: Math.PI / 4, radio: 2.6 }, invoca: { cada: 5.5, cantidad: 4 }, rafaga: { cada: 4.2, balas: 14, vel: 13, dano: 9 } },
  // ── Cinturón de Obsidiana (mapa 2) ──
  fragmentador: { id: 'fragmentador', nombre: 'Fragmentador', hp: 75, vel: 3.0, dano: 14, xp: 4, radio: 1.7, color: 0xff8a1a, divide: 3, divideTipo: 'fragmento' },
  fragmento: { id: 'fragmento', nombre: 'Fragmento', hp: 8, vel: 8.0, dano: 5, xp: 1, radio: 0.5, color: 0xff8a1a },
  perforador: { id: 'perforador', nombre: 'Perforador', hp: 42, vel: 5.0, dano: 14, xp: 3, radio: 1.2, color: 0xffb800, embiste: { alcance: 15, aviso: 0.7, vel: 20, dur: 0.6, espera: 2.4 } },
  medusa: { id: 'medusa', nombre: 'Medusa gravitacional', hp: 85, vel: 2.6, dano: 10, xp: 4, radio: 1.7, color: 0xe8d8ff, gravedad: { radio: 13, fuerza: 3.5 } },
  centinelaM: { id: 'centinelaM', nombre: 'Centinela minero', hp: 60, vel: 0, dano: 8, xp: 4, radio: 1.5, color: 0xff6a1a, fijo: true, dispara: { cada: 2.6, vel: 16, dano: 9, alcance: 30 } },
  gusano: { id: 'gusano', nombre: 'Gusano de obsidiana', hp: 90, vel: 5.2, dano: 12, xp: 5, radio: 1.1, color: 0xff4a2a, cuerpo: { n: 5, paso: 1.5, radio: 0.9 } },
  sembrador: { id: 'sembrador', nombre: 'Sembrador de minas', hp: 75, vel: 3.4, dano: 10, xp: 5, radio: 1.7, color: 0xffd040, distancia: 16, mina: { cada: 3.2, vida: 14, dano: 12, radio: 1.5, arma: 0.9, max: 14 } },
  coloso: { id: 'coloso', nombre: 'Coloso de obsidiana', hp: 3400, vel: 2.0, dano: 26, xp: 45, radio: 4.2, color: 0xff8a1a, jefe: true, canones: { n: 6, fase: Math.PI / 6, radio: 3.6 }, invoca: { cada: 6.5, cantidad: 4, tipo: 'fragmento' }, rafaga: { cada: 4.6, balas: 12, vel: 12, dano: 11 } },
  // ── Estación Abandonada ──
  mantenimiento: { id: 'mantenimiento', nombre: 'Dron de mantenimiento', hp: 30, vel: 5.4, dano: 9, xp: 2, radio: 1.0, color: 0xffb020, repara: { radio: 8, ritmo: 5 } },
  soldador: { id: 'soldador', nombre: 'Soldador', hp: 26, vel: 6.0, dano: 12, xp: 3, radio: 0.95, color: 0x6ad0ff, embiste: { alcance: 11, aviso: 0.55, vel: 17, dur: 0.45, espera: 2.0 } },
  torretaS: { id: 'torretaS', nombre: 'Torreta de seguridad', hp: 70, vel: 0, dano: 8, xp: 4, radio: 1.4, color: 0x30b8ff, fijo: true, dispara: { cada: 2.4, vel: 17, dano: 8, alcance: 30, doble: true } },
  carguero: { id: 'carguero', nombre: 'Carguero blindado', hp: 170, vel: 3.0, dano: 20, xp: 6, radio: 1.9, color: 0xffc820, divide: 3, divideTipo: 'dron' },
  arana: { id: 'arana', nombre: 'Araña de cables', hp: 32, vel: 7.0, dano: 10, xp: 3, radio: 0.9, color: 0x40a8ff, zigzag: { amp: 0.9, freq: 5.5 } },
  escudero: { id: 'escudero', nombre: 'Escudero', hp: 60, vel: 4.2, dano: 10, xp: 4, radio: 1.1, color: 0x4ac8ff, escudo: { arco: Math.PI * 0.85, reduce: 0.25 } },
  guardian: { id: 'guardian', nombre: 'Guardián de la Estación', hp: 3400, vel: 1.8, dano: 26, xp: 45, radio: 4.0, color: 0x2aa0ff, jefe: true, canones: { n: 4, fase: 0, radio: 3.9 }, invoca: { cada: 6.0, cantidad: 3, tipo: 'mantenimiento' }, rafaga: { cada: 4.4, balas: 16, vel: 12, dano: 10 } },
  // ── Núcleo del Enjambre ──
  larva: { id: 'larva', nombre: 'Larva', hp: 10, vel: 4.6, dano: 5, xp: 1, radio: 0.7, color: 0xff6aa0, grupo: 4 },
  zangano: { id: 'zangano', nombre: 'Zángano', hp: 8, vel: 10.0, dano: 6, xp: 1, radio: 0.6, color: 0xff2a55, zigzag: { amp: 0.6, freq: 8 } },
  escupidor: { id: 'escupidor', nombre: 'Escupidor', hp: 45, vel: 4.0, dano: 8, xp: 3, radio: 1.2, color: 0xff3a8a, distancia: 14, dispara: { cada: 2.6, vel: 10, dano: 9 } },
  acorazado: { id: 'acorazado', nombre: 'Acorazado', hp: 150, vel: 3.2, dano: 16, xp: 5, radio: 1.6, color: 0xff6a90, divide: 2, divideTipo: 'larva' },
  tejedor: { id: 'tejedor', nombre: 'Tejedor', hp: 40, vel: 4.8, dano: 9, xp: 4, radio: 1.0, color: 0xff4a90, red: { radio: 9, lentitud: 0.6 } },
  incubadora: { id: 'incubadora', nombre: 'Incubadora', hp: 85, vel: 2.6, dano: 8, xp: 5, radio: 1.6, color: 0xff3a78, incuba: { cada: 4.5, cantidad: 2, tipo: 'larva', max: 14 } },
  reina: { id: 'reina', nombre: 'Reina del Enjambre', hp: 3600, vel: 2.0, dano: 26, xp: 48, radio: 4.4, color: 0xff3a78, jefe: true, canones: { n: 4, fase: Math.PI / 4, radio: 3.8 }, invoca: { cada: 5.5, cantidad: 5, tipo: 'zangano' }, rafaga: { cada: 4.6, balas: 14, vel: 12, dano: 10 } },
};
export const MINIJEFE_HP = 1200;

// Tiempo medio entre apariciones (exponencial) según oleada, y tipos disponibles.
export const mediaAparicion = (n) => Math.max(0.2, 0.85 - 0.08 * n);
export function tiposOleada(n, esc = 'nexo') {
  if (esc === 'enjambre') { // el panal: criaturas del enjambre en lugar de las máquinas del Nexo
    const h = [['larva', 10]];
    if (n >= 2) h.push(['zangano', 5]);
    if (n >= 3) h.push(['escupidor', 2.5]);
    if (n >= 4) h.push(['acorazado', 2.5]);
    if (n >= 5) h.push(['tejedor', 1.6]);
    if (n >= 6) h.push(['incubadora', 1.5]);
    return h;
  }
  const t = [['dron', 10]];
  if (n >= 2) t.push(['enjambre', 5]);
  if (esc === 'obsidiana') { // las máquinas mineras sustituyen a Bastión y Orbe en este mapa
    if (n >= 2) t.push(['fragmentador', 2.5]);
    if (n >= 3) t.push(['perforador', 3]);
    if (n >= 4) t.push(['medusa', 1.5]);
    if (n >= 5) t.push(['centinelaM', 1.3], ['gusano', 1.6]);
    if (n >= 6) t.push(['sembrador', 1.6]);
    return t;
  }
  if (esc === 'estacion') { // máquinas de la estación; Bastión y Orbe no aparecen aquí
    if (n >= 2) t.push(['mantenimiento', 4]);
    if (n >= 3) t.push(['soldador', 4], ['escudero', 3]);
    if (n >= 4) t.push(['torretaS', 1.8]);
    if (n >= 5) t.push(['carguero', 2.2]);
    if (n >= 6) t.push(['arana', 3]);
    return t;
  }
  if (n >= 3) t.push(['asteroide', 2 + n * 0.2]);
  if (n >= 4) t.push(['interceptor', 3]);
  return t;
}
// Máximo de enemigos especiales vivos a la vez (para que no se acumulen y siga siendo legible)
export const LIMITE_TIPO = { centinelaM: 3, medusa: 3, sembrador: 3, gusano: 3, perforador: 8, mantenimiento: 6, soldador: 8, torretaS: 3, carguero: 4, escudero: 8, arana: 10, escupidor: 6, acorazado: 6, tejedor: 3, incubadora: 3 };
// Dificultad al avanzar de escenario (c = escenarios completados): la partida NO se reinicia en facilidad.
// Cada mapa completado sube: vida de enemigos, frecuencia de aparición (y se adelanta el tipo de enemigos como si fuera una oleada posterior), vida del jefe y daño.
// `rafaga` = enemigos que ya están en el campo al empezar el mapa nuevo (por mapa completado). Todo ajustable aquí.
export const DIFICULTAD = { hp: 0.8, aparicion: 0.9, adelanto: 3, jefe: 2.0, dano: 0.2, rafaga: 10, minIntervalo: 0.12 };
export const factorDif = (c) => ({ hp: 1 + DIFICULTAD.hp * c, jefe: 1 + DIFICULTAD.jefe * c, dano: 1 + DIFICULTAD.dano * c, aparicion: 1 + DIFICULTAD.aparicion * c });
// El XP necesario sube con la oleada (los enemigos dan cada vez más XP) y con cada mapa completado (c): así las cartas llegan a un ritmo parejo a lo largo de las 8 oleadas.
// (antes) El XP necesario sube con cada mapa completado (c): más enemigos dan más XP y, sin esto, la nave se llenaría de mejoras enseguida.
export const xpSiguiente = (nivel, c = 0, oleada = 1) => Math.round((6 + 2 * nivel) * (0.4 + 0.6 * oleada) * (1 + 0.5 * c));
// ── Naves: una por mapa. Al cambiar de mapa se cambia de nave, se reinician nivel y mejoras y se eligen HERENCIA.elecciones mejoras del viaje anterior.
// vel/iman/dano/cadencia son multiplicadores iniciales; paleta = colores de la nave en pantalla.
export const NAVES = [
  { id: 'centella', nombre: 'Centella', rol: 'Equilibrada', nota: 'Láser rápido. Ideal para empezar.', hp: 100, vel: 1, iman: 1, dano: 1, cadencia: 1, regen: 0, esquives: 2, armas: { laser: 1 }, paleta: { glow: 0x00f0ff, ala: 0xff2bd6, acento: 0xffd400, cuerpo: 0x0a1030 } },
  { id: 'vanguardia', nombre: 'Vanguardia', rol: 'Tanque', nota: 'Más vida y repara el casco. Empieza con Pulso.', hp: 150, vel: 0.9, iman: 1, dano: 1.05, cadencia: 1, regen: 0.5, esquives: 2, armas: { pulso: 2, laser: 1 }, paleta: { glow: 0xff8a1a, ala: 0xff5a1a, acento: 0xffd400, cuerpo: 0x2a1408 } },
  { id: 'espectro', nombre: 'Espectro', rol: 'Veloz', nota: 'Muy rápida, 3 esquives y Riel. Poca vida.', hp: 85, vel: 1.22, iman: 1.2, dano: 1, cadencia: 1.1, regen: 0, esquives: 3, armas: { riel: 2, laser: 2 }, paleta: { glow: 0x7aff9c, ala: 0x2aff9c, acento: 0xffffff, cuerpo: 0x082a1c } },
  { id: 'colmena', nombre: 'Colmena', rol: 'Orbital', nota: 'Aros que giran a tu alrededor, imán grande.', hp: 120, vel: 1.05, iman: 1.6, dano: 1.05, cadencia: 1, regen: 0.3, esquives: 2, armas: { orbitas: 3, laser: 1 }, paleta: { glow: 0xff5ab4, ala: 0xb050ff, acento: 0xffe0f0, cuerpo: 0x2a0a2a } },
];
export const naveDe = (i) => NAVES[((i % NAVES.length) + NAVES.length) % NAVES.length];
export const HERENCIA = { elecciones: 2, armaMax: 3 }; // cuántas mejoras conservas y a qué nivel como máximo se hereda un arma
export const MAX_ENEMIGOS = 240;

// Selector de mejoras: el juego NO se pausa. `lentitud` = velocidad durante la elección (1 = normal; 0.2 = al 20 %).
export const SELECTOR = { lentitud: 1, suavidad: 8, guardia: 0.45 };
// Cambio de escenario (segundos): fundido de salida, fundido de entrada y cuenta atrás.
export const TRANSICION = { salida: 0.9, entrada: 0.9, cuenta: 3, limpieza: 14 };
