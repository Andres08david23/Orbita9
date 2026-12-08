// Diseño visual de "El enjambre del vacío". Solo dibuja: no toca colisiones, daño ni reglas.
// Todo se ajusta desde DISENO (colores, brillo, velocidad de animación).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ENEMIGOS } from '../juego/config.js';

export const DISENO = {
  global: { brillo: 1.0, velAnim: 1.0, autoluz: 0.5 },
  dron:        { armadura: 0xb04058 },   // Centinela
  enjambre:    { armadura: 0xc07a40 },   // Avispa
  asteroide:   { armadura: 0x8450d0 },   // Bastión
  interceptor: { armadura: 0x6c68d8 },   // Orbe
  // Cinturón de Obsidiana: armadura = roca violeta; el resto de claves se usan por pieza (c = armadura, g = luz)
  fragmentador: { armadura: 0x7a5aa8 },
  fragmento:    { armadura: 0x6a4c98 },
  perforador:   { armadura: 0x8a93a8, taladro: 0xe0a020, luzB: 0xff8a1a },
  medusa:       { armadura: 0x7a4ac8, tentaculo: 0x5a3aa0, luzB: 0xb890ff },
  centinelaM:   { armadura: 0x6a4c98, torre: 0x8890a4 },
  gusano:       { armadura: 0x6a4a8c, luzB: 0xff3a22 },
  gusanoSeg:    { armadura: 0x5e4282 },
  sembrador:    { armadura: 0xd4a81c, gris: 0x7a8294, luzB: 0xff2a2a, luzC: 0xfff0c0 },
  mina:         { armadura: 0x5c6274, luzB: 0xff2a2a },
  coloso: { cuerpo: 0x3a2860, placaA: 0x7a54b0, placaB: 0x5a3c92, fragmento: 0x6c4aa0, nucleo: 0xff8a1a, grieta: 0xffa030, calido: 0xfff0d0 },
  // Estación Abandonada: acero gris azulado, amarillo de advertencia, óxido, luces azules/ámbar/rojas
  mantenimiento: { armadura: 0x8a96aa, franja: 0xe0b020, luzB: 0xffb020 },
  soldador:      { armadura: 0x8590a4, franja: 0xe0b020, luzB: 0xff8a2a, luzC: 0xbff0ff },
  torretaS:      { armadura: 0x7a8498, oxido: 0x8a5a3a, canon: 0x4a5264 },
  carguero:      { armadura: 0x7a8496, franja: 0xe0b020, oscuro: 0x4a5264, luzB: 0xff3a30 },
  arana:         { armadura: 0x8a94a8, cable: 0x3a404e, luzB: 0xff3a30 },
  escudero:      { armadura: 0x8590a4, franja: 0xe0b020, luzB: 0xffb020, luzC: 0x4ac8ff },
  guardian: { acero: 0x7a8498, acero2: 0x646e82, franja: 0xe0b020, nucleo: 0x2aa0ff, alarma: 0xff3030, canon: 0x4a5264 },
  // Núcleo del Enjambre: carmesí, rosa, hueso
  larva:      { armadura: 0xd868a0, luzB: 0xff3a3a },
  zangano:    { armadura: 0xa02050, ala: 0xd060a8, luzB: 0xff3050 },
  escupidor:  { armadura: 0xa02050, hueso: 0xd8c8b0, luzB: 0xff3a90 },
  acorazado:  { armadura: 0x9a2050, hueso: 0xd8c8b0, luzB: 0xff5a80, luzC: 0xff3a3a },
  tejedor:    { armadura: 0x9a2050, hueso: 0xd8c8b0, luzB: 0xff5aa0 },
  incubadora: { armadura: 0x9a2050, hueso: 0xd8c8b0, luzB: 0xff4a90 },
  reina: { cuerpo: 0xa02a64, hueso: 0xd8c8b0, apendice: 0x8a3a90, nucleo: 0xff3a78, huevo: 0xff4a90, cristal: 0xff6aa0 },
  matriz: { cuerpo: 0x4a1830, placaA: 0xb03560, placaB: 0x7a2040, canon: 0x8c3a58, ojo: 0xff2a55, aro: 0xff2b6d, punta: 0xff8a1a },
};

// Armadura con un poco de luz propia (según su color) para que la silueta se lea sin brillar como los detalles.
function autoluz(m) {
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * ${DISENO.global.autoluz.toFixed(2)};`); };
  return m;
}
const V3 = THREE.Vector3, PI = Math.PI;
const blanco = new THREE.Color(0xffffff);

// ── utilidades de geometría ─────────────────────────────────────────────────────────────────────
function unir(lista) {
  const gs = lista.map(([g, t = {}]) => {
    const c = (g.index ? g.toNonIndexed() : g.clone());
    c.applyMatrix4(new THREE.Matrix4().compose(new V3(...(t.p || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(t.r || [0, 0, 0]))), new V3(...(t.s || [1, 1, 1]))));
    c.deleteAttribute('uv');
    return c;
  });
  return mergeGeometries(gs);
}
const caja = (w, h, l, p, r, s) => [new THREE.BoxGeometry(w, h, l), { p, r, s }];
const octa = (sx, sy, sz, p) => [new THREE.OctahedronGeometry(1, 0), { p, s: [sx, sy, sz] }];

// Placa trapezoidal de un anillo de placas (vista desde arriba). a = ángulo central.
function placa(a, rIn, rOut, hueco, prof, bisel = 0.05) {
  const ho = PI / 6 - hueco, hi = PI / 6 - hueco * 2.2;
  const sh = new THREE.Shape();
  sh.moveTo(rIn * Math.cos(a - hi), rIn * Math.sin(a - hi));
  sh.lineTo(rOut * Math.cos(a - ho), rOut * Math.sin(a - ho));
  sh.lineTo(rOut * Math.cos(a + ho), rOut * Math.sin(a + ho));
  sh.lineTo(rIn * Math.cos(a + hi), rIn * Math.sin(a + hi));
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: prof, bevelEnabled: true, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 1 });
  g.rotateX(-PI / 2); g.translate(0, -prof / 2, 0);
  return g;
}
// Cuánto reacciona cada enemigo al daño (los pesados casi no se mueven)
const REACCION = { dron: 1, enjambre: 1.2, asteroide: 0.3, interceptor: 0.7, fragmentador: 0.4, fragmento: 1, mantenimiento: 0.7, soldador: 0.9, torretaS: 0.2, carguero: 0.3, arana: 0.9, escudero: 0.5, larva: 1, zangano: 1.1, escupidor: 0.6, acorazado: 0.3, tejedor: 0.6, incubadora: 0.3, perforador: 0.6, medusa: 0.3, centinelaM: 0.2, gusano: 0.4, gusanoSeg: 0.4, sembrador: 0.3, mina: 0 };
const unidad = (a, b, t) => Math.min(1, Math.max(0, (a - b) / t));

// ── piezas de los enemigos pequeños ─────────────────────────────────────────────────────────────
// Cada pieza: tipo 'a' (armadura, con luz) o 'b' (brillo, color del enemigo), anim opcional (transformación local).
function piezasCentinela() {
  const plataG = () => unir([[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]].slice(1).map(([sx, sz]) => [new THREE.BoxGeometry(0.9, 0.5, 0.9), { p: [sx * 0.56, 0, sz * 0.56], r: [0.1 * sz, 0, -0.1 * sx] }]));
  return [
    { tipo: 'a', geo: () => unir([caja(0.62, 0.5, 0.62, [0, -0.06, 0])]) },
    { tipo: 'a', geo: plataG, anim: (p) => { const k = 1 - 0.13 * p.a; return { sx: k, sy: 1, sz: k }; } },
    { tipo: 'b', luz: (p) => 1.1 + 1.4 * p.a, geo: () => unir([octa(0.32, 0.2, 0.32, [0, 0.34, 0]), caja(1.9, 0.05, 0.07, [0, 0.27, 0]), caja(0.07, 0.05, 1.9, [0, 0.27, 0]),
      ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => caja(0.16, 0.12, 0.16, [x * 1.02, -0.1, z * 1.02]))]) },
  ];
}

function piezasAvispa() {
  const ala = (lado) => { // triángulo plano barrido hacia atrás
    const g = new THREE.BufferGeometry(), s = lado;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([s * 0.22, 0, 0.2, s * 1.25, 0, -0.95, s * 0.3, 0, -0.7]), 3));
    g.computeVertexNormals(); return g;
  };
  const alasG = () => unir([[ala(1)], [ala(-1)]]);
  const bordes = () => unir([caja(0.06, 0.05, 1.54, [0.735, 0.03, -0.375], [0, 2.41, 0]), caja(0.06, 0.05, 1.54, [-0.735, 0.03, -0.375], [0, -2.41, 0]),
    caja(0.14, 0.1, 0.3, [1.18, 0, -0.88]), caja(0.14, 0.1, 0.3, [-1.18, 0, -0.88])]);
  const plegar = (p) => ({ sx: 1 - 0.45 * p.a, sy: 1, sz: 1 });
  return [
    { tipo: 'a', geo: () => unir([[new THREE.ConeGeometry(0.5, 2.0, 3), { r: [PI / 2, 0, 0], s: [1, 1, 0.7] }]]) },
    { tipo: 'a', dobleCara: true, geo: alasG, anim: plegar },
    { tipo: 'b', luz: (p) => 1.1 + 1.6 * p.a, geo: () => unir([octa(0.2, 0.14, 0.3, [0, 0.2, 0.35]), caja(0.14, 0.12, 0.22, [0.22, 0, -0.95]), caja(0.14, 0.12, 0.22, [-0.22, 0, -0.95])]) },
    { tipo: 'b', luz: (p) => 1.0 + 1.0 * p.a, geo: bordes, anim: plegar },
  ];
}

function piezasBastion() {
  const placas = () => unir(Array.from({ length: 6 }, (_, k) => [placa((k * PI) / 3, 0.34, 1.0, 0.06, 0.5)]));
  const grietas = () => unir(Array.from({ length: 6 }, (_, k) => { const f = (k * PI) / 3 + PI / 6, x = Math.cos(f) * 0.68, z = -Math.sin(f) * 0.68; return caja(0.08, 0.06, 0.62, [x, 0.14, z], [0, Math.atan2(x, z), 0]); }));
  return [
    { tipo: 'a', geo: placas },
    { tipo: 'b', luz: () => 1.5, geo: () => unir([[new THREE.CylinderGeometry(0.3, 0.3, 0.12, 6), { p: [0, 0.02, 0] }], octa(0.28, 0.2, 0.28, [0, 0.3, 0])]) },
    { tipo: 'b', luz: (p) => 0.7 + 1.8 * p.dmg, geo: grietas },
  ];
}

function piezasOrbe() {
  const casco = (k) => [new THREE.SphereGeometry(0.97, 8, 6, 0, 1.15, 0.5, 2.1), { r: [0.35 * (k - 1), (k * 2 * PI) / 3, 0.2 * (k - 1)] }];
  return [
    { tipo: 'a', geo: () => unir([[new THREE.IcosahedronGeometry(0.58, 1)]]) },
    { tipo: 'a', dobleCara: true, geo: () => unir([casco(0), casco(1), casco(2)]), anim: (p) => ({ ry: p.t * (1.5 + 3.6 * p.a) * DISENO.global.velAnim + p.id, sx: 1, sy: 1, sz: 1 }) },
    { tipo: 'b', luz: (p) => 1.3 + 1.6 * p.a, geo: () => unir([octa(0.3, 0.2, 0.46, [0, 0.5, 0.18])]) },
  ];
}


// ── Cinturón de Obsidiana ───────────────────────────────────────────────────────────────────────
// 'c' = clave de color de la armadura en DISENO[tipo]; 'g' = clave de color de la luz (por defecto, el color del enemigo).
function piezasFragmentador() {
  const grietas = () => unir([[0, 0.5], [1.05, 0.5], [2.1, 0.5], [3.15, 0.5], [4.2, 0.5]].map(([a, y], k) => caja(0.09, 0.07, 1.25, [Math.sin(a) * 0.55, 0.52, Math.cos(a) * 0.55], [0, a + (k % 2 ? 0.25 : -0.2), 0])));
  const trozos = () => unir([[0.4, 1.35, 0.4], [2.5, 1.3, 0.34], [4.4, 1.4, 0.3]].map(([a, r, e]) => octa(e, e * 0.8, e, [Math.sin(a) * r, 0.1, Math.cos(a) * r])));
  return [
    { tipo: 'a', geo: () => unir([[new THREE.IcosahedronGeometry(1, 0), { s: [1, 0.72, 0.92], r: [0.3, 0.5, 0.1] }]]) },
    { tipo: 'a', geo: trozos, anim: (p) => ({ ry: Math.sin(p.t * 1.1 + p.id) * 0.25 }) },
    { tipo: 'b', luz: (p) => 0.9 + 1.5 * p.a, geo: grietas },
  ];
}
function piezasFragmento() {
  return [
    { tipo: 'a', geo: () => unir([[new THREE.TetrahedronGeometry(1, 0), { s: [1, 0.8, 1] }]]) },
    { tipo: 'b', luz: (p) => 1.2 + 1.2 * p.a, geo: () => unir([octa(0.28, 0.2, 0.28, [0, 0.35, 0])]) },
  ];
}
function piezasPerforador() {
  const taladro = () => unir([[new THREE.ConeGeometry(0.4, 1.25, 5), { p: [0, 0, 1.35], r: [PI / 2, 0, 0] }], caja(1.0, 0.07, 0.3, [0, 0, 1.0]), caja(0.07, 1.0, 0.3, [0, 0, 1.0])]);
  return [
    { tipo: 'a', geo: () => unir([caja(0.85, 0.5, 1.7, [0, 0, -0.1]), caja(0.55, 0.4, 0.5, [0, 0.3, -0.35]), caja(0.28, 0.5, 0.9, [0.6, -0.02, -0.55], [0, -0.2, 0]), caja(0.28, 0.5, 0.9, [-0.6, -0.02, -0.55], [0, 0.2, 0])]) },
    { tipo: 'a', c: 'taladro', geo: () => unir([[new THREE.CylinderGeometry(0.46, 0.52, 0.22, 6), { p: [0, 0, 0.8], r: [PI / 2, 0, 0] }]]) },
    { tipo: 'a', c: 'taladro', geo: taladro, anim: (p) => ({ rz: p.t * (7 + 26 * p.a) }) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.9 + 2.2 * p.a, geo: () => unir([caja(0.2, 0.2, 0.3, [0.6, 0, -1.02]), caja(0.2, 0.2, 0.3, [-0.6, 0, -1.02]), octa(0.16, 0.16, 0.2, [0, 0, 2.0])]) },
  ];
}
function piezasMedusa() {
  const N = 7, PASOS = 5;
  const pos = (k, i) => { const a = (k * 2 * PI) / N + i * 0.3, r = 0.7 + i * 0.36; return [Math.sin(a) * r, -0.05 - i * 0.03, Math.cos(a) * r, a]; };
  const tentaculos = () => unir(Array.from({ length: N }, (_, k) => Array.from({ length: PASOS }, (_, i) => { const [x, y, z, a] = pos(k, i); return caja(0.3 - i * 0.04, 0.14, 0.55, [x, y, z], [0, a + PI / 2 - 0.15, 0]); })).flat());
  const puntas = () => unir(Array.from({ length: N }, (_, k) => { const [x, y, z] = pos(k, PASOS - 1); return octa(0.12, 0.12, 0.16, [x * 1.12, y, z * 1.12]); }));
  return [
    { tipo: 'a', dobleCara: true, geo: () => unir([[new THREE.SphereGeometry(1, 8, 4, 0, PI * 2, 0, PI / 2), { s: [0.95, 0.5, 0.95], p: [0, 0.0, 0] }]]), anim: (p) => ({ sx: 1 + 0.05 * Math.sin(p.t * 2.2 + p.id), sy: 1 + 0.08 * Math.sin(p.t * 2.2 + p.id + 1), sz: 1 + 0.05 * Math.sin(p.t * 2.2 + p.id) }) },
    { tipo: 'a', c: 'tentaculo', geo: tentaculos, anim: (p) => ({ ry: Math.sin(p.t * 0.9 + p.id) * 0.22 }) },
    { tipo: 'b', luz: (p) => 1.0 + 1.4 * p.a, geo: puntas, anim: (p) => ({ ry: Math.sin(p.t * 0.9 + p.id) * 0.22 }) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.6 + 1.4 * p.a + 0.5 * Math.sin(p.t * 3 + p.id), geo: () => unir([octa(0.4, 0.34, 0.4, [0, 0.62, 0])]) },
  ];
}
function piezasCentinelaM() {
  const patas = () => unir([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => [new THREE.BoxGeometry(0.2, 0.2, 1.2), { p: [x * 0.85, -0.05, z * 0.85], r: [0, Math.atan2(x, z), 0] }]).concat([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => caja(0.42, 0.14, 0.42, [x * 1.3, -0.28, z * 1.3]))));
  const girar = (p) => ({ ry: p.ang });
  return [
    { tipo: 'a', geo: () => unir([[new THREE.IcosahedronGeometry(0.95, 0), { s: [1, 0.55, 1], p: [0, -0.1, 0] }]]) },
    { tipo: 'a', c: 'torre', geo: patas },
    { tipo: 'a', c: 'torre', geo: () => unir([caja(0.85, 0.4, 0.85, [0, 0.4, 0]), caja(0.5, 0.2, 0.5, [0, 0.66, -0.1]), caja(0.36, 0.34, 0.9, [0, 0.42, 0.75])]), anim: girar },
    { tipo: 'b', luz: (p) => 0.9 + 2.4 * p.a, geo: () => unir([caja(0.26, 0.26, 0.3, [0, 0.42, 1.26]), octa(0.2, 0.12, 0.2, [0, 0.8, -0.1])]), anim: girar },
  ];
}
function piezasGusano() {
  return [
    { tipo: 'a', geo: () => unir([[new THREE.OctahedronGeometry(1, 0), { s: [0.95, 0.62, 1.2] }], caja(0.18, 0.2, 0.6, [0.55, 0.05, 0.85], [0, 0.4, 0]), caja(0.18, 0.2, 0.6, [-0.55, 0.05, 0.85], [0, -0.4, 0])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.4 + 1.2 * p.a + 0.4 * Math.sin(p.t * 5 + p.id), geo: () => unir([octa(0.3, 0.2, 0.34, [0, 0.45, 0.1])]) },
    { tipo: 'b', luz: (p) => 0.8 + 0.8 * p.a, geo: () => unir([caja(0.07, 0.06, 1.0, [0.3, 0.56, 0.25], [0, 0.2, 0]), caja(0.07, 0.06, 1.0, [-0.3, 0.56, 0.25], [0, -0.2, 0])]) },
  ];
}
function piezasGusanoSeg() {
  return [
    { tipo: 'a', geo: () => unir([[new THREE.OctahedronGeometry(1, 0), { s: [1, 0.66, 0.95] }]]) },
    { tipo: 'b', luz: (p) => 0.8 + 0.7 * Math.sin(p.t * 4 + p.id), geo: () => unir([caja(1.3, 0.06, 0.08, [0, 0.52, 0], [0, 0.3, 0])]) },
  ];
}
function piezasSembrador() {
  const tanque = (x) => [new THREE.CylinderGeometry(0.34, 0.34, 1.3, 6), { p: [x, 0, -0.1], r: [PI / 2, 0, 0] }];
  return [
    { tipo: 'a', geo: () => unir([[new THREE.CylinderGeometry(1, 1.1, 0.5, 6), { r: [0, PI / 6, 0] }], caja(0.5, 0.4, 0.5, [0, 0.1, 1.0]), caja(1.0, 0.3, 0.2, [0, 0, -1.0])]) },
    { tipo: 'a', c: 'gris', geo: () => unir([tanque(1.25), tanque(-1.25), [new THREE.CylinderGeometry(0.46, 0.5, 0.45, 6), { p: [0, 0.4, 0] }], caja(0.5, 0.18, 0.18, [0.7, 0.05, 0]), caja(0.5, 0.18, 0.18, [-0.7, 0.05, 0])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.7 + 2.2 * p.a, geo: () => unir([octa(0.13, 0.13, 0.13, [1.25, 0.34, 0.45]), octa(0.13, 0.13, 0.13, [-1.25, 0.34, 0.45]), octa(0.13, 0.13, 0.13, [0, 0.12, 1.3]), octa(0.1, 0.1, 0.1, [0.6, 0.3, -0.9]), octa(0.1, 0.1, 0.1, [-0.6, 0.3, -0.9])]) },
    { tipo: 'b', g: 'luzC', luz: (p) => 1.0 + 0.8 * p.a, geo: () => unir([octa(0.2, 0.14, 0.2, [0, 0.72, 0])]) },
  ];
}
function piezasMina() {
  const pinchos = () => [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].map(([x, z]) => [new THREE.ConeGeometry(0.16, 0.5, 4), { p: [x * 0.75, 0, z * 0.75], r: [z * PI / 2, 0, -x * PI / 2] }]);
  return [
    { tipo: 'a', geo: () => unir([[new THREE.IcosahedronGeometry(0.6, 0)], ...pinchos()]) },
    { tipo: 'b', g: 'luzB', luz: (p) => p.a, geo: () => unir([octa(0.2, 0.2, 0.2, [0, 0.62, 0])]) },
  ];
}

// ── Estación Abandonada ─────────────────────────────────────────────────────────────────────────
function piezasMantenimiento() {
  const brazo = (x) => [caja(0.5, 0.18, 0.2, [x * 0.78, 0, 0.05]), caja(0.18, 0.18, 0.62, [x * 0.98, 0, 0.38]), [new THREE.CylinderGeometry(0.13, 0.13, 0.24, 6), { p: [x * 0.7, 0, 0.05], r: [PI / 2, 0, 0] }]];
  const pinza = (x) => [caja(0.1, 0.14, 0.4, [x * 0.84, 0, 0.88], [0, x * 0.35, 0]), caja(0.1, 0.14, 0.4, [x * 1.12, 0, 0.88], [0, -x * 0.35, 0])];
  return [
    { tipo: 'a', geo: () => unir([[new THREE.CylinderGeometry(0.55, 0.6, 0.6, 8), { p: [0, 0, 0] }], caja(0.5, 0.12, 0.3, [0, 0.34, -0.1]), ...brazo(1), ...brazo(-1)]) },
    { tipo: 'a', c: 'franja', geo: () => unir([[new THREE.CylinderGeometry(0.62, 0.62, 0.12, 8), { p: [0, -0.12, 0] }], ...pinza(1), ...pinza(-1)]), anim: (p) => ({ sx: 1 + 0.12 * Math.sin(p.t * 6 + p.id) }) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.1 + 1.3 * Math.sin(p.t * 5 + p.id) * 0.5 + 0.7 * p.a, geo: () => unir([octa(0.2, 0.12, 0.3, [0, 0.4, 0.15])]) },
  ];
}
function piezasSoldador() {
  const brazos = () => unir([caja(0.4, 0.18, 1.8, [0, 0, 0], [0, PI / 4, 0]), caja(0.4, 0.18, 1.8, [0, 0, 0], [0, -PI / 4, 0])]);
  const puntas = () => unir([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => caja(0.46, 0.2, 0.34, [x * 0.64, 0.01, z * 0.64], [0, Math.atan2(x, z), 0])));
  return [
    { tipo: 'a', geo: () => unir([caja(0.6, 0.34, 0.95, [0, 0.08, 0.05]), caja(0.28, 0.3, 0.45, [0, 0.12, 0.7]), caja(0.3, 0.1, 0.4, [0, 0.28, -0.1])]), },
    { tipo: 'a', geo: brazos },
    { tipo: 'a', c: 'franja', geo: puntas },
    { tipo: 'b', g: 'luzC', luz: (p) => 1.1 + 2.2 * p.a, geo: () => unir([octa(0.14, 0.14, 0.3, [0, 0.1, 1.12])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.4 + 2.0 * p.a * (0.6 + 0.4 * Math.sin(p.t * 40 + p.id)), geo: () => unir([octa(0.07, 0.07, 0.07, [0.15, 0.1, 1.4]), octa(0.06, 0.06, 0.06, [-0.18, 0.1, 1.5]), octa(0.05, 0.05, 0.05, [0.02, 0.1, 1.65])]) },
  ];
}
function piezasTorretaS() {
  const girar = (p) => ({ ry: p.ang });
  const ruinas = () => unir([caja(1.9, 0.3, 1.9, [0, -0.2, 0]), caja(1.0, 0.25, 0.7, [-1.0, -0.12, 0.6], [0, 0.5, 0.1]), caja(0.8, 0.22, 0.9, [1.0, -0.1, -0.7], [0.1, -0.4, 0]), caja(0.5, 0.2, 0.5, [0.9, -0.1, 1.0], [0, 0.8, 0])]);
  return [
    { tipo: 'a', geo: ruinas },
    { tipo: 'a', c: 'oxido', geo: () => unir([caja(0.7, 0.14, 0.5, [-0.7, 0.02, -0.7], [0, 0.4, 0]), caja(0.5, 0.12, 0.4, [0.8, 0.0, 0.9], [0, -0.6, 0]), caja(0.12, 0.5, 0.12, [-0.95, 0.15, 0.3], [0.5, 0, 0.3])]) },
    { tipo: 'a', geo: () => unir([caja(1.0, 0.5, 1.0, [0, 0.3, 0]), caja(0.6, 0.2, 0.6, [0, 0.62, -0.05])]), anim: girar },
    { tipo: 'a', c: 'canon', geo: () => unir([caja(0.2, 0.2, 1.2, [0.24, 0.32, 1.05]), caja(0.2, 0.2, 1.2, [-0.24, 0.32, 1.05])]), anim: girar },
    { tipo: 'b', luz: (p) => 1.0 + 2.2 * p.a, geo: () => unir([octa(0.2, 0.14, 0.2, [0, 0.72, 0.1]), caja(0.12, 0.12, 0.2, [0.24, 0.32, 1.7]), caja(0.12, 0.12, 0.2, [-0.24, 0.32, 1.7])]), anim: girar },
  ];
}
function piezasCarguero() {
  return [
    { tipo: 'a', geo: () => unir([caja(1.05, 0.62, 2.3, [0, 0, 0.05]), caja(0.7, 0.5, 0.35, [0, 0.02, 1.38]), caja(1.2, 0.2, 0.2, [0, 0.38, -0.5]), caja(1.2, 0.2, 0.2, [0, 0.38, 0.5])]) },
    { tipo: 'a', c: 'oscuro', geo: () => unir([caja(0.8, 0.5, 0.55, [0, 0, -1.4]), caja(0.3, 0.4, 0.5, [0.45, 0, -1.4]), caja(0.3, 0.4, 0.5, [-0.45, 0, -1.4]), caja(0.14, 0.7, 2.4, [0.56, 0, 0.05]), caja(0.14, 0.7, 2.4, [-0.56, 0, 0.05])]) },
    { tipo: 'a', c: 'franja', geo: () => unir([-0.8, -0.1, 0.6].map((z) => caja(0.85, 0.08, 0.38, [0, 0.34, z])).concat([caja(0.85, 0.08, 0.38, [0, 0.34, 1.2])])) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.9 + 1.2 * p.a, geo: () => unir([caja(0.12, 0.14, 0.14, [0.3, 0.12, 1.58]), caja(0.12, 0.14, 0.14, [-0.3, 0.12, 1.58])]) },
    { tipo: 'b', g: 'luzC', luz: (p) => 1.2 + 0.5 * Math.sin(p.t * 8 + p.id), geo: () => unir([caja(0.5, 0.3, 0.12, [0, 0, -1.7]), caja(0.3, 0.2, 0.1, [0.45, 0, -1.72]), caja(0.3, 0.2, 0.1, [-0.45, 0, -1.72])]) },
  ];
}
function piezasArana() {
  const A = [0.7, -0.7, 1.57, -1.57, 2.45, -2.45];
  const pata = (a, k) => { const sg = a > 0 ? 1 : -1, a2 = a + sg * 0.55; return [caja(0.12, 0.12, 0.7, [Math.sin(a) * 0.62, 0, Math.cos(a) * 0.62], [0, a, 0]), caja(0.1, 0.1, 0.7, [Math.sin(a) * 1.05 + Math.sin(a2) * 0.3, -0.04, Math.cos(a) * 1.05 + Math.cos(a2) * 0.3], [0, a2, 0])]; };
  const punta = (a) => { const sg = a > 0 ? 1 : -1, a2 = a + sg * 0.55; return octa(0.1, 0.1, 0.1, [Math.sin(a) * 1.05 + Math.sin(a2) * 0.68, -0.04, Math.cos(a) * 1.05 + Math.cos(a2) * 0.68]); };
  return [
    { tipo: 'a', geo: () => unir([[new THREE.CylinderGeometry(0.4, 0.45, 0.4, 6)], caja(0.3, 0.12, 0.3, [0, 0.26, -0.1])]) },
    { tipo: 'a', c: 'cable', geo: () => unir(A.flatMap((a, k) => pata(a, k))), anim: (p) => ({ ry: Math.sin(p.t * 10 + p.id) * 0.1 }) },
    { tipo: 'b', luz: (p) => 0.8 + 1.8 * (0.5 + 0.5 * Math.sin(p.t * 22 + p.id * 3)) + p.a, geo: () => unir(A.map(punta)), anim: (p) => ({ ry: Math.sin(p.t * 10 + p.id) * 0.1 }) },
    { tipo: 'b', g: 'luzB', luz: () => 1.2, geo: () => unir([caja(0.26, 0.08, 0.12, [0, 0.3, 0.28])]) },
  ];
}
function piezasEscudero() {
  return [
    { tipo: 'a', geo: () => unir([caja(0.7, 0.4, 1.0, [0, 0, -0.1]), caja(0.28, 0.3, 0.6, [0.55, -0.03, -0.1], [0, 0.18, 0]), caja(0.28, 0.3, 0.6, [-0.55, -0.03, -0.1], [0, -0.18, 0]), caja(0.06, 0.5, 0.06, [0.25, 0.3, -0.6]), caja(0.06, 0.5, 0.06, [-0.25, 0.3, -0.6])]) },
    { tipo: 'a', c: 'franja', geo: () => unir([caja(0.3, 0.32, 0.3, [0.58, 0, -0.18], [0, 0.18, 0]), caja(0.3, 0.32, 0.3, [-0.58, 0, -0.18], [0, -0.18, 0])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.3 + 0.4 * Math.sin(p.t * 4 + p.id), geo: () => unir([octa(0.22, 0.16, 0.22, [0, 0.28, -0.1])]) },
    { tipo: 'b', g: 'luzC', luz: (p) => 0.55 + 0.6 * p.h, geo: () => unir([[new THREE.CylinderGeometry(0.72, 0.72, 0.05, 6), { p: [0, 0.05, 0.95] }], [new THREE.CylinderGeometry(0.28, 0.28, 0.07, 6), { p: [0, 0.07, 0.95] }]]) },
  ];
}

// ── Núcleo del Enjambre ─────────────────────────────────────────────────────────────────────────
function piezasLarva() {
  const seg = (z, r) => octa(r, r * 0.8, r * 0.8, [0, 0, z]);
  return [
    { tipo: 'a', geo: () => unir([seg(0.45, 0.5), seg(0.1, 0.58)]) },
    { tipo: 'a', geo: () => unir([seg(-0.3, 0.5), seg(-0.65, 0.36)]), anim: (p) => ({ ry: Math.sin(p.t * 7 + p.id) * 0.35 }) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.3 + 1.2 * p.a, geo: () => unir([octa(0.14, 0.12, 0.14, [0, 0.12, 0.82])]) },
  ];
}
function piezasZangano() {
  const ala = (lado, z0) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([lado * 0.18, 0, z0, lado * 1.25, 0, z0 - 0.25, lado * 0.3, 0, z0 - 0.85]), 3)); g.computeVertexNormals(); return g; };
  return [
    { tipo: 'a', geo: () => unir([octa(0.18, 0.14, 0.62, [0, 0, -0.1]), octa(0.22, 0.18, 0.3, [0, 0.02, 0.3]), caja(0.08, 0.1, 0.36, [0.16, 0, 0.62], [0, 0.4, 0]), caja(0.08, 0.1, 0.36, [-0.16, 0, 0.62], [0, -0.4, 0])]) },
    { tipo: 'a', c: 'ala', dobleCara: true, geo: () => unir([[ala(1, 0.3)], [ala(-1, 0.3)], [ala(1, -0.1)], [ala(-1, -0.1)]]), anim: (p) => ({ sx: 0.7 + 0.3 * Math.sin(p.t * 38 + p.id), sy: 1, sz: 1 }) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.2 + 1.2 * p.a, geo: () => unir([[new THREE.ConeGeometry(0.07, 0.55, 4), { p: [0, 0, 1.05], r: [PI / 2, 0, 0] }]]) },
  ];
}
function piezasEscupidor() {
  return [
    { tipo: 'a', geo: () => unir([octa(0.38, 0.3, 0.55, [0, 0, 0.45]), caja(0.3, 0.14, 0.5, [0.5, 0, 0.2], [0, 0.5, 0]), caja(0.3, 0.14, 0.5, [-0.5, 0, 0.2], [0, -0.5, 0]), caja(0.16, 0.16, 0.5, [0.55, 0, 0.55], [0, 0.3, 0]), caja(0.16, 0.16, 0.5, [-0.55, 0, 0.55], [0, -0.3, 0])]) },
    { tipo: 'a', c: 'hueso', geo: () => unir([[new THREE.CylinderGeometry(0.16, 0.2, 0.9, 6), { p: [0, 0, 1.15], r: [PI / 2, 0, 0] }], [new THREE.TorusGeometry(0.78, 0.09, 4, 8), { p: [0, 0.02, -0.35], r: [PI / 2, 0, 0] }], caja(0.1, 0.12, 0.5, [0.5, 0.05, 0.9], [0, -0.5, 0]), caja(0.1, 0.12, 0.5, [-0.5, 0.05, 0.9], [0, 0.5, 0])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 1.0 + 1.6 * p.a + 0.2 * Math.sin(p.t * 3 + p.id), geo: () => unir([[new THREE.IcosahedronGeometry(0.66, 1), { p: [0, 0.05, -0.35], s: [1, 0.8, 1] }]]), anim: (p) => ({ sx: 1 + 0.06 * Math.sin(p.t * 3 + p.id), sy: 1, sz: 1 + 0.06 * p.a }) },
  ];
}
function piezasAcorazado() {
  const pata = (x, z) => caja(0.42, 0.22, 0.9, [x * 0.95, -0.08, z * 0.7], [0, Math.atan2(x, z) * 0.8, 0]);
  return [
    { tipo: 'a', geo: () => unir([pata(1, 1), pata(-1, 1), pata(1, -1), pata(-1, -1), caja(0.7, 0.3, 0.5, [0, 0, 0.95]), caja(0.3, 0.2, 0.4, [0.35, 0.1, 1.22], [0, 0.4, 0]), caja(0.3, 0.2, 0.4, [-0.35, 0.1, 1.22], [0, -0.4, 0])]) },
    { tipo: 'a', c: 'hueso', geo: () => unir([[new THREE.CylinderGeometry(0.95, 1.0, 0.5, 6), { p: [0, 0.1, -0.05], r: [0, PI / 6, 0] }], octa(0.4, 0.3, 0.4, [0, 0.5, -0.05])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.7 + 1.0 * p.dmg + 0.4 * p.a, geo: () => unir([0, 1, 2].map((k) => caja(0.07, 0.06, 0.8, [Math.sin(k * PI / 3) * 0.0, 0.38, 0], [0, k * PI / 3, 0]))) },
    { tipo: 'b', g: 'luzC', luz: () => 1.4, geo: () => unir([octa(0.07, 0.07, 0.07, [0.2, 0.2, 1.2]), octa(0.07, 0.07, 0.07, [-0.2, 0.2, 1.2])]) },
  ];
}
function piezasTejedor() {
  const N = 8, ang = (k) => -PI + (k + 0.5) * (2 * PI / N);
  const rodilla = (a) => [Math.sin(a) * 0.95, 0.1, Math.cos(a) * 0.95];
  const punta = (a) => { const a2 = a + (Math.sin(a) > 0 ? 0.25 : -0.25); return [Math.sin(a2) * 1.75, -0.05, Math.cos(a2) * 1.75, a2]; };
  const patas = () => unir(Array.from({ length: N }, (_, k) => { const a = ang(k), [kx, ky, kz] = rodilla(a), [tx, ty, tz, a2] = punta(a); return [caja(0.1, 0.1, 0.8, [kx * 0.5, 0.05, kz * 0.5], [0, a, 0]), caja(0.08, 0.08, 0.95, [(kx + tx) / 2, 0.03, (kz + tz) / 2], [0, Math.atan2(tx - kx, tz - kz), 0])]; }).flat());
  const hilos = () => unir(Array.from({ length: N }, (_, k) => { const [ax, , az] = punta(ang(k)), [bx, , bz] = punta(ang((k + 1) % N)); return caja(0.045, 0.04, Math.hypot(bx - ax, bz - az), [(ax + bx) / 2, 0, (az + bz) / 2], [0, Math.atan2(bx - ax, bz - az), 0]); }));
  return [
    { tipo: 'a', geo: () => unir([octa(0.3, 0.26, 0.75, [0, 0.05, -0.1]), octa(0.32, 0.26, 0.42, [0, 0.05, 0.55])]) },
    { tipo: 'a', c: 'hueso', geo: () => unir([[new THREE.ConeGeometry(0.16, 0.8, 4), { p: [0, 0.22, -0.05], r: [PI / 2, 0, 0] }], caja(0.08, 0.1, 0.4, [0.18, 0.05, 0.9], [0, 0.4, 0]), caja(0.08, 0.1, 0.4, [-0.18, 0.05, 0.9], [0, -0.4, 0])]) },
    { tipo: 'a', c: 'hueso', geo: patas },
    { tipo: 'b', luz: (p) => 0.8 + 0.8 * Math.sin(p.t * 3 + p.id) * 0.5 + 0.8 * p.a, geo: hilos },
    { tipo: 'b', g: 'luzB', luz: () => 1.5, geo: () => unir([octa(0.14, 0.1, 0.2, [0, 0.3, 0.1])]) },
  ];
}
function piezasIncubadora() {
  const huevos = [[0, -0.15], [0.5, -0.5], [-0.5, -0.5], [0.52, 0.2], [-0.52, 0.2], [0, 0.35]];
  return [
    { tipo: 'a', geo: () => unir([octa(1.1, 0.5, 1.0, [0, -0.05, -0.1]), ...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([x, z]) => caja(0.36, 0.2, 0.85, [x * 0.95, -0.15, z * 0.6], [0, x * z * 0.5, 0]))]) },
    { tipo: 'a', c: 'hueso', geo: () => unir([octa(0.5, 0.2, 0.3, [0, 0.12, 1.0]), caja(0.12, 0.2, 0.6, [0.4, 0.05, 1.15], [0, 0.5, 0]), caja(0.12, 0.2, 0.6, [-0.4, 0.05, 1.15], [0, -0.5, 0]), ...huevos.map(([x, z]) => [new THREE.TorusGeometry(0.31, 0.06, 4, 6), { p: [x, 0.38, z], r: [PI / 2, 0, 0] }])]) },
    { tipo: 'b', g: 'luzB', luz: (p) => 0.9 + 0.5 * Math.sin(p.t * 3 + p.id) + 1.8 * p.a, geo: () => unir(huevos.map(([x, z]) => [new THREE.IcosahedronGeometry(0.28, 0), { p: [x, 0.42, z], s: [1, 0.85, 1] }])) },
    { tipo: 'b', g: 'luzB', luz: () => 1.4, geo: () => unir([octa(0.07, 0.07, 0.07, [0.2, 0.15, 1.2]), octa(0.07, 0.07, 0.07, [-0.2, 0.15, 1.2])]) },
  ];
}

const PIEZAS = { dron: piezasCentinela, enjambre: piezasAvispa, asteroide: piezasBastion, interceptor: piezasOrbe,
  fragmentador: piezasFragmentador, fragmento: piezasFragmento, perforador: piezasPerforador, medusa: piezasMedusa, centinelaM: piezasCentinelaM,
  gusano: piezasGusano, gusanoSeg: piezasGusanoSeg, sembrador: piezasSembrador, mina: piezasMina,
  mantenimiento: piezasMantenimiento, soldador: piezasSoldador, torretaS: piezasTorretaS, carguero: piezasCarguero, arana: piezasArana, escudero: piezasEscudero,
  larva: piezasLarva, zangano: piezasZangano, escupidor: piezasEscupidor, acorazado: piezasAcorazado, tejedor: piezasTejedor, incubadora: piezasIncubadora };
const ALTURA = { dron: 1, enjambre: 1, asteroide: 0.9, interceptor: 1.2, fragmentador: 1.0, fragmento: 0.8, perforador: 1.0, medusa: 1.5, centinelaM: 0.9, gusano: 0.9, gusanoSeg: 0.8, sembrador: 1.1, mina: 0.5, mantenimiento: 1.0, soldador: 1.0, torretaS: 0.9, carguero: 1.0, arana: 0.9, escudero: 1.1, larva: 0.6, zangano: 1.2, escupidor: 1.0, acorazado: 0.9, tejedor: 1.0, incubadora: 1.0 };
const ESCALA = { enjambre: 1.35, asteroide: 0.95, zangano: 1.4, larva: 1.1 };
const luzDe = (tipo, k) => (k ? DISENO[tipo][k] : (ENEMIGOS[tipo] ? ENEMIGOS[tipo].color : 0xff2a2a));

// ── enemigos pequeños instanciados (pocas mallas compartidas, sin luces ni materiales por enemigo) ──
export class EnemigosInstanciados {
  constructor(escena, cap) {
    this.cap = cap; this.mallas = {}; this.col = {};
    const matA = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 0.7, metalness: 0.05 });
    autoluz(matA);
    const matA2 = matA.clone(); autoluz(matA2); matA2.side = THREE.DoubleSide;
    const matB = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    for (const tipo of Object.keys(PIEZAS)) {
      this.col[tipo] = {};
      this.mallas[tipo] = PIEZAS[tipo]().map((p) => {
        p.col = new THREE.Color(p.tipo === 'a' ? DISENO[tipo][p.c || 'armadura'] : luzDe(tipo, p.g));
        const m = new THREE.InstancedMesh(p.geo(), p.tipo === 'a' ? (p.dobleCara ? matA2 : matA) : matB, cap[tipo]);
        m.count = 0; m.frustumCulled = false; m.setColorAt(0, blanco); escena.add(m);
        return { def: p, malla: m };
      });
    }
    this.base = new THREE.Matrix4(); this.local = new THREE.Matrix4(); this.o = new THREE.Object3D(); this.o2 = new THREE.Object3D();
    this.c = new THREE.Color(); this.p = {};
  }

  actualizar(enemigos, jug, t, golpes, minas = []) {
    const cont = {}; for (const k in PIEZAS) cont[k] = 0;
    const { o, o2, c, base, local, p } = this;
    const G = DISENO.global;
    // pone una instancia (cuerpo + piezas) en la posición actual; devuelve nada
    const poner = (tipo, x, z, ry, escala, aturdido, rz = 0) => {
      const i = cont[tipo]++;
      if (i >= this.cap[tipo]) return;
      const y = ALTURA[tipo] + (tipo === 'mina' ? 0 : Math.sin(t * 2.2 * G.velAnim + p.id) * 0.1);
      o.position.set(x, y, z);
      o.rotation.order = 'YXZ';
      o.rotation.set(0, ry, rz);
      o.rotation.y += Math.sin(t * 60 + p.id) * 0.1 * p.h * REACCION[tipo];
      o.scale.setScalar(escala * (1 + 0.16 * p.h * REACCION[tipo]));
      o.updateMatrix(); base.copy(o.matrix);
      for (const { def, malla } of this.mallas[tipo]) {
        if (def.anim) {
          const a = def.anim(p);
          o2.position.set(0, 0, 0); o2.rotation.set(0, a.ry || 0, a.rz || 0); o2.scale.set(a.sx ?? 1, a.sy ?? 1, a.sz ?? 1); o2.updateMatrix();
          local.multiplyMatrices(base, o2.matrix); malla.setMatrixAt(i, local);
        } else malla.setMatrixAt(i, base);
        if (def.tipo === 'a') c.copy(def.col).lerp(blanco, p.h * 0.4).multiplyScalar(aturdido ? 0.75 : 1);
        else c.copy(def.col).multiplyScalar((def.luz ? def.luz(p) : 1.2) * G.brillo * (1 + p.h * 0.9) * (aturdido ? 0.35 : 1));
        malla.setColorAt(i, c);
      }
    };
    for (const e of enemigos) {
      const tipo = e.tipo;
      if (!cont.hasOwnProperty(tipo) || e.def.jefe) continue;
      const dx = jug.x - e.x, dz = jug.z - e.z, d = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
      // señal anticipada que coincide con la mecánica real (contacto, disparo, embestida, mina o gravedad)
      const D = e.def;
      if (tipo === 'interceptor') p.a = e.t1 < 0.8 && d < 26 ? 1 - e.t1 / 0.8 : 0;
      else if (tipo === 'centinelaM' || tipo === 'torretaS') p.a = e.t1 < 0.7 && d < D.dispara.alcance ? 1 - e.t1 / 0.7 : 0;
      else if (tipo === 'escupidor') p.a = e.t1 < 0.8 && d < 26 ? 1 - e.t1 / 0.8 : 0;
      else if (tipo === 'incubadora') p.a = e.t1 < 0.9 ? 1 - e.t1 / 0.9 : 0;
      else if (tipo === 'tejedor') p.a = d < D.red.radio ? 1 - d / D.red.radio : 0;
      else if (tipo === 'sembrador') p.a = e.t1 < 0.8 ? 1 - e.t1 / 0.8 : 0;
      else if (tipo === 'perforador' || tipo === 'soldador') p.a = e.pf.fase === 'aviso' ? 1 - e.pf.t / D.embiste.aviso : e.pf.fase === 'embiste' ? 1 : 0;
      else if (tipo === 'medusa') p.a = d < D.gravedad.radio ? 1 - d / D.gravedad.radio : 0;
      else p.a = unidad(D.radio + 0.9 + 4.5, d, 4.5);
      p.dmg = 1 - Math.max(0, e.hp) / e.hpMax;
      p.h = Math.min(1, (golpes.get(e.id) || 0) / 0.12);
      p.t = t; p.id = e.id; p.ang = ang;
      const aturdido = e.automata.estado === 'Aturdido';
      let ry = ang;
      if (tipo === 'asteroide') ry = t * 0.22 + e.id + (aturdido ? Math.sin(t * 30) * 0.06 : 0);
      else if (tipo === 'fragmentador') ry = t * 0.35 + e.id;
      else if (tipo === 'medusa') ry = t * 0.25 + e.id;
      else if (tipo === 'centinelaM' || tipo === 'torretaS') ry = e.id;
      else if ((tipo === 'perforador' || tipo === 'soldador') && e.pf.fase === 'embiste') ry = Math.atan2(e.pf.dx, e.pf.dz);
      
      const roll = tipo === 'enjambre' ? Math.sin(t * 7 + e.id) * 0.18 : aturdido ? Math.sin(t * 30) * (tipo === 'asteroide' ? 0.06 : 0.08) : 0;
      if (tipo === 'centinelaM' || tipo === 'torretaS') p.ang -= ry;
      poner(tipo, e.x, e.z, ry, D.radio * (ESCALA[tipo] || 1), aturdido, roll);
      if (tipo === 'gusano') { // el cuerpo: cada segmento mira al anterior
        let px = e.x, pz = e.z;
        for (const sg of e.seg) { const a = Math.atan2(px - sg.x, pz - sg.z); p.a = 0; poner('gusanoSeg', sg.x, sg.z, a, D.cuerpo.radio, aturdido); px = sg.x; pz = sg.z; }
      }
    }
    p.h = 0; p.dmg = 0; p.ang = 0;
    for (const m of minas) { // minas: parpadean despacio mientras se arman y rápido cuando ya explotan al tocarlas
      p.id = m.id; p.t = t;
      p.a = m.arma > 0 ? (Math.sin(t * 4 + m.id) > 0.3 ? 0.5 : 0.1) : (Math.sin(t * 14) > 0 ? 1.4 : 0.35);
      if (m.vida < 2.5 && Math.sin(t * 20) > 0) p.a = 0;
      poner('mina', m.x, m.z, t * 0.5 + m.id, m.radio * 0.65, false);
    }
    for (const tipo in this.mallas) for (const { malla } of this.mallas[tipo]) {
      malla.count = Math.min(cont[tipo], this.cap[tipo]); malla.instanceMatrix.needsUpdate = true; if (malla.instanceColor) malla.instanceColor.needsUpdate = true;
    }
  }
}

// ── La Matriz (nave nodriza) ────────────────────────────────────────────────────────────────────
let CACHE = null;
function geosMatriz() {
  if (CACHE) return CACHE;
  const placasA = unir([0, 2, 4].map((k) => [placa((k * PI) / 3, 1.05, 3.15, 0.05, 0.9, 0.08)]));
  const placasB = unir([1, 3, 5].map((k) => [placa((k * PI) / 3, 1.05, 3.15, 0.05, 0.9, 0.08)]));
  const cuerpo = unir([[new THREE.IcosahedronGeometry(2.4, 0), { s: [1, 0.55, 1] }]]);
  const lecho = unir([[new THREE.CylinderGeometry(1.15, 1.25, 0.3, 6), { p: [0, 0.55, 0] }]]);
  const ojo = unir([octa(0.78, 0.5, 0.78, [0, 0.95, 0])]);
  const costuras = unir(Array.from({ length: 6 }, (_, k) => { const f = (k * PI) / 3 + PI / 6, x = Math.cos(f) * 2.1, z = -Math.sin(f) * 2.1; return caja(0.12, 0.08, 1.8, [x, 0.55, z], [0, Math.atan2(x, z), 0]); }));
  const carcasa = unir([[new THREE.CylinderGeometry(0.62, 0.74, 0.8, 6), { p: [0, 0, 1.95] }], caja(0.46, 0.44, 0.9, [0, 0, 2.35])]);
  const punta = unir([caja(0.34, 0.34, 0.26, [0, 0, 2.6])]);
  const puertoC = unir([caja(0.9, 0.5, 1.0, [0, 0, 0])]);
  const puertoL = unir([caja(0.5, 0.12, 0.5, [0, 0.27, 0])]);
  const seg = new THREE.TorusGeometry(4.9, 0.12, 6, 12, 0.85);
  const aro = unir(Array.from({ length: 6 }, (_, k) => [seg, { r: [0, 0, (k * PI) / 3] }]));
  CACHE = { placasA, placasB, cuerpo, lecho, ojo, costuras, carcasa, punta, puertoC, puertoL, aro };
  return CACHE;
}

export function crearMatriz(e) {
  const D = DISENO.matriz, G = geosMatriz(), mats = [];
  const std = (c) => { const m = autoluz(new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.7, metalness: 0.05, emissive: 0x000000 })); mats.push(m); return m; };
  const bas = (c) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); mats.push(m); return m; };
  const g = new THREE.Group(), cuerpoG = new THREE.Group(), esc = e.mini ? 0.8 : 1;
  const mCuerpo = std(D.cuerpo), mA = std(D.placaA), mB = std(D.placaB), mCan = std(D.canon);
  const mOjo = bas(D.ojo), mCost = bas(D.aro), mAro = bas(D.aro);
  cuerpoG.add(new THREE.Mesh(G.cuerpo, mCuerpo), new THREE.Mesh(G.lecho, mCan), new THREE.Mesh(G.placasA, mA), new THREE.Mesh(G.placasB, mB), new THREE.Mesh(G.costuras, mCost), new THREE.Mesh(G.ojo, mOjo));
  const c = e.def.canones, puntas = [], puertos = [], cans = [], tips = [];
  for (let k = 0; k < c.n; k++) {
    const ac = c.fase + (k * 2 * PI) / c.n, cg = new THREE.Group();
    cg.position.y = 0.55; cg.rotation.y = Math.atan2(Math.cos(ac), Math.sin(ac)); // el eje +z del cañón apunta a (cos ac, sin ac)
    cg.add(new THREE.Mesh(G.carcasa, mCan));
    const mp = bas(D.punta); puntas.push(mp); const tm = new THREE.Mesh(G.punta, mp); cg.add(tm); cuerpoG.add(cg); cans.push({ g: cg, th: cg.rotation.y }); tips.push(tm);
  }
  for (const s of [-1, 1]) {
    const pg = new THREE.Group(); pg.position.set(s * 3.0, 0.3, 0); pg.rotation.y = s > 0 ? PI / 2 : -PI / 2;
    pg.add(new THREE.Mesh(G.puertoC, mCan)); const ml = bas(D.punta); puertos.push(ml); pg.add(new THREE.Mesh(G.puertoL, ml)); cuerpoG.add(pg);
  }
  const aro = new THREE.Mesh(G.aro, mAro); aro.rotation.x = PI / 2; aro.position.y = 0.3;
  g.add(cuerpoG, aro); g.scale.setScalar(esc);
  g.userData = { retro: 0, cans, tips, mats, mCuerpo, mA, mB, mOjo, mAro, mCost, puntas, puertos, aro, cuerpoG, c0: new THREE.Color(D.ojo), cA: new THREE.Color(D.punta) };
  return g;
}

const _c = new THREE.Color();
export function animarMatriz(g, e, t, dt, golpe) {
  const u = g.userData, fase2 = e.hp < e.hpMax * 0.4, v = DISENO.global.velAnim, B = DISENO.global.brillo;
  g.position.y = 1.5 + Math.sin(t * 1.4 * v) * 0.15;
  u.aro.rotation.z += dt * (fase2 ? 0.9 : 0.45) * v;
  const pulso = 0.5 + 0.5 * Math.sin(t * (fase2 ? 7 : 3) * v);
  u.mOjo.color.copy(u.c0).multiplyScalar((1.1 + pulso * 0.8 + (fase2 ? 0.6 : 0)) * B).lerp(_c.set(0xffffff), golpe * 0.6);
  u.mAro.color.set(DISENO.matriz.aro).multiplyScalar((fase2 ? 1.5 : 0.9) * B);
  u.mCost.color.set(DISENO.matriz.aro).multiplyScalar((fase2 ? 1.2 : 0.7) * B);
  u.cuerpoG.scale.setScalar(fase2 ? 1.03 + pulso * 0.01 : 1);
  // los cañones se cargan justo antes de la ráfaga real (e.t2) y los puertos antes de la invocación (e.t1)
  const carga = e.t2 < 0.9 ? 1 - e.t2 / 0.9 : 0, inv = e.t1 < 0.8 ? 1 - e.t1 / 0.8 : 0;
  for (const m of u.puntas) m.color.copy(u.cA).multiplyScalar((0.55 + carga * 2.2) * B);
  for (const m of u.puertos) m.color.copy(u.cA).multiplyScalar((0.2 + inv * 2.0) * B);
  const f = golpe * 0.3; // destello leve: no tapa el color de la armadura
  u.mCuerpo.emissive.setScalar(f * 0.5); u.mA.emissive.setScalar(f); u.mB.emissive.setScalar(f);
  // retroceso de los cañones al disparar (dura menos de 0,3 s) y pequeña expansión de la punta
  u.retro = Math.max(0, u.retro - dt * 4);
  u.cans.forEach((q, i) => { const off = -u.retro * 0.45; q.g.position.set(Math.sin(q.th) * off, 0.55, Math.cos(q.th) * off); u.tips[i].scale.setScalar(1 + u.retro * 0.9); });
}
export function quitarMatriz(g) { g.userData.mats.forEach((m) => m.dispose()); }

// ── Coloso de obsidiana (jefe del Cinturón) ─────────────────────────────────────────────────────
// Núcleo naranja/blanco rodeado de placas de roca que se abren antes de la ráfaga y se cierran de golpe al disparar.
let CACHE2 = null;
function geosColoso() {
  if (CACHE2) return CACHE2;
  const plA = unir([0, 2, 4].map((k) => [placa((k * PI) / 3, 1.7, 4.0, 0.07, 1.1, 0.1)]));
  const plB = unir([1, 3, 5].map((k) => [placa((k * PI) / 3, 1.7, 4.0, 0.07, 0.8, 0.1)]));
  const cuerpo = unir([[new THREE.IcosahedronGeometry(2.0, 0), { s: [1, 0.55, 1] }]]);
  const nucleo = unir([octa(1.0, 0.8, 1.0, [0, 0.7, 0])]);
  const grietas = unir(Array.from({ length: 6 }, (_, k) => { const f = (k * PI) / 3, x = Math.cos(f) * 1.6, z = -Math.sin(f) * 1.6; return caja(0.14, 0.08, 1.7, [x, 0.62, z], [0, Math.atan2(x, z), 0]); }));
  const puerto = unir([caja(0.9, 0.3, 0.9, [0, 0, 0])]);
  const aro = unir(Array.from({ length: 6 }, (_, k) => [new THREE.TorusGeometry(2.5, 0.09, 5, 12, 0.7), { r: [0, 0, (k * PI) / 3 + 0.15] }]));
  const frag = [[1, 1.0], [0.7, 1.3], [0.55, 0.9], [0.8, 1.1], [0.6, 0.8], [0.9, 1.2], [0.5, 1.0]].map(([e], k) => unir([octa(e * 0.9, e * 0.6, e * 0.8, [0, 0, 0])]));
  CACHE2 = { plA, plB, cuerpo, nucleo, grietas, puerto, aro, frag };
  return CACHE2;
}
export function crearColoso(e) {
  const D = DISENO.coloso, G = geosColoso(), mats = [];
  const std = (c) => { const m = autoluz(new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.75, metalness: 0.05, emissive: 0x000000 })); mats.push(m); return m; };
  const bas = (c) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); mats.push(m); return m; };
  const g = new THREE.Group(), cuerpoG = new THREE.Group(), esc = e.mini ? 0.8 : 1;
  const mCuerpo = std(D.cuerpo), mA = std(D.placaA), mB = std(D.placaB), mFrag = std(D.fragmento);
  const mNuc = bas(D.nucleo), mGr = bas(D.grieta), mPu = bas(D.grieta);
  const aro = new THREE.Mesh(G.aro, mGr); aro.position.y = 0.3;
  cuerpoG.add(new THREE.Mesh(G.cuerpo, mCuerpo), new THREE.Mesh(G.nucleo, mNuc), new THREE.Mesh(G.grietas, mGr), aro);
  const plA = new THREE.Mesh(G.plA, mA), plB = new THREE.Mesh(G.plB, mB);
  // cada placa se desplaza por separado: se separan en meshes de un solo trozo (3+3)
  const placas = [];
  for (let k = 0; k < 6; k++) {
    const m = new THREE.Mesh(placa((k * PI) / 3, 1.7, 4.0, 0.07, k % 2 ? 0.8 : 1.1, 0.1), k % 2 ? mB : mA);
    m.userData.dir = [Math.cos((k * PI) / 3), -Math.sin((k * PI) / 3)]; cuerpoG.add(m); placas.push(m);
  }
  const c = e.def.canones, puertos = [];
  for (let k = 0; k < c.n; k++) {
    const ac = c.fase + (k * 2 * PI) / c.n, pg = new THREE.Group();
    pg.position.set(Math.cos(ac) * 3.0, 0.45, Math.sin(ac) * 3.0); pg.rotation.y = Math.atan2(Math.cos(ac), Math.sin(ac));
    const mp = bas(D.grieta); puertos.push(mp); pg.add(new THREE.Mesh(G.puerto, mp)); cuerpoG.add(pg);
  }
  const frags = G.frag.map((geo, k) => { const m = new THREE.Mesh(geo, mFrag); m.userData = { a: (k * 2 * PI) / G.frag.length, r: 5.0 + (k % 3) * 0.5, v: 0.35 + (k % 2) * 0.2, h: 1.3 + (k % 3) * 0.5 }; cuerpoG.add(m); return m; });
  g.add(cuerpoG); g.scale.setScalar(esc);
  g.userData = { retro: 0, mats, mCuerpo, mA, mB, mNuc, mGr, placas, frags, aro, cuerpoG, cN: new THREE.Color(D.nucleo), cG: new THREE.Color(D.grieta), cW: new THREE.Color(D.calido), puertos };
  return g;
}
export function animarColoso(g, e, t, dt, golpe) {
  const u = g.userData, fase2 = e.hp < e.hpMax * 0.4, v = DISENO.global.velAnim, B = DISENO.global.brillo;
  g.position.y = 1.4 + Math.sin(t * 1.2 * v) * 0.15;
  const pulso = 0.5 + 0.5 * Math.sin(t * (fase2 ? 6 : 2.5) * v);
  u.mNuc.color.copy(u.cN).lerp(u.cW, 0.25 + 0.35 * pulso + golpe * 0.4).multiplyScalar((1.1 + pulso * 0.7 + (fase2 ? 0.6 : 0)) * B);
  u.mGr.color.copy(u.cG).multiplyScalar((fase2 ? 1.5 : 0.8 + 0.3 * pulso) * B);
  const carga = e.t2 < 0.9 ? 1 - e.t2 / 0.9 : 0, inv = e.t1 < 0.8 ? 1 - e.t1 / 0.8 : 0;
  for (const m of u.puertos) m.color.copy(u.cG).multiplyScalar((0.5 + carga * 2.4 + inv * 0.8) * B);
  u.aro.rotation.y += dt * (fase2 ? 0.8 : 0.35) * v;
  u.retro = Math.max(0, u.retro - dt * 3.5);
  // las placas se separan al cargar la ráfaga y se cierran de golpe al disparar
  for (const m of u.placas) { const k = 0.9 * carga - 0.35 * u.retro + (fase2 ? Math.sin(t * 25 + m.userData.dir[0] * 7) * 0.04 : 0); m.position.set(m.userData.dir[0] * k, 0, m.userData.dir[1] * k); }
  for (const f of u.frags) { const d = f.userData, a = d.a + t * d.v * v; f.position.set(Math.cos(a) * d.r, d.h + Math.sin(t * 1.5 + d.a) * 0.3, Math.sin(a) * d.r); f.rotation.set(t * 0.8 + d.a, t * 0.6, 0); }
  const f = golpe * 0.3;
  u.mCuerpo.emissive.setScalar(f * 0.5); u.mA.emissive.setScalar(f); u.mB.emissive.setScalar(f);
}

// ── Guardián de la Estación (jefe de la Estación Abandonada) ─────────────────────────────────────
// Anillo de acero gastado con núcleo azul; cuatro brazos con cañones dobles (retroceden al disparar) y luces de alarma rojas.
let CACHE3 = null;
function geosGuardian() {
  if (CACHE3) return CACHE3;
  const plano = (g, y = 0) => { g.rotateX(PI / 2); g.translate(0, y, 0); return g; };
  const anillo = unir([[plano(new THREE.TorusGeometry(3.0, 0.55, 5, 16)), { s: [1, 0.7, 1] }]]);
  const interior = unir([[plano(new THREE.TorusGeometry(1.75, 0.28, 4, 12))], ...[0, 1, 2, 3].map((k) => caja(0.5, 0.3, 1.45, [Math.sin(k * PI / 2) * 2.35, 0, Math.cos(k * PI / 2) * 2.35], [0, k * PI / 2, 0])),
    ...[0, 1, 2, 3].map((k) => caja(0.32, 0.22, 1.45, [Math.sin(k * PI / 2 + PI / 4) * 2.35, 0, Math.cos(k * PI / 2 + PI / 4) * 2.35], [0, k * PI / 2 + PI / 4, 0]))]);
  const franjas = unir([0, 1, 2, 3].map((k) => caja(0.95, 0.12, 0.55, [Math.sin(k * PI / 2 + PI / 4) * 3.0, 0.4, Math.cos(k * PI / 2 + PI / 4) * 3.0], [0, k * PI / 2 + PI / 4 + PI / 2, 0])));
  const nucleo = unir([octa(1.0, 0.7, 1.0, [0, 0.35, 0])]);
  const aroN = unir([[plano(new THREE.TorusGeometry(1.3, 0.07, 4, 12), 0.3)]]);
  const alarmas = unir(Array.from({ length: 8 }, (_, k) => { const a = PI / 8 + k * PI / 4; return caja(0.3, 0.14, 0.2, [Math.sin(a) * 3.02, 0.46, Math.cos(a) * 3.02], [0, a + PI / 2, 0]); }));
  const bloque = unir([caja(1.05, 0.6, 1.3, [0, 0, 0]), caja(0.6, 0.3, 0.5, [0, 0.4, -0.2])]);
  const canones = unir([caja(0.22, 0.22, 1.4, [0.3, 0.05, 1.1]), caja(0.22, 0.22, 1.4, [-0.3, 0.05, 1.1])]);
  const puntas = unir([caja(0.16, 0.16, 0.2, [0.3, 0.05, 1.85]), caja(0.16, 0.16, 0.2, [-0.3, 0.05, 1.85])]);
  CACHE3 = { anillo, interior, franjas, nucleo, aroN, alarmas, bloque, canones, puntas };
  return CACHE3;
}
export function crearGuardian(e) {
  const D = DISENO.guardian, G = geosGuardian(), mats = [];
  const std = (c) => { const m = autoluz(new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.75, metalness: 0.1, emissive: 0x000000 })); mats.push(m); return m; };
  const bas = (c) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); mats.push(m); return m; };
  const g = new THREE.Group(), cuerpoG = new THREE.Group(), esc = e.mini ? 0.8 : 1;
  const mAn = std(D.acero), mIn = std(D.acero2), mFr = std(D.franja), mCa = std(D.canon);
  const mNuc = bas(D.nucleo), mAro = bas(D.nucleo), mAl = bas(D.alarma);
  const interior = new THREE.Mesh(G.interior, mIn);
  cuerpoG.add(new THREE.Mesh(G.anillo, mAn), interior, new THREE.Mesh(G.franjas, mFr), new THREE.Mesh(G.nucleo, mNuc), new THREE.Mesh(G.alarmas, mAl));
  const aro = new THREE.Mesh(G.aroN, mAro); cuerpoG.add(aro);
  const c = e.def.canones, brazos = [], puntas = [];
  for (let k = 0; k < c.n; k++) {
    const ac = c.fase + (k * 2 * PI) / c.n, bg = new THREE.Group(), r0 = 3.15;
    bg.position.set(Math.cos(ac) * r0, 0.15, Math.sin(ac) * r0); bg.rotation.y = Math.atan2(Math.cos(ac), Math.sin(ac));
    const mp = bas(D.alarma); puntas.push(mp);
    bg.add(new THREE.Mesh(G.bloque, mCa), new THREE.Mesh(G.canones, mCa), new THREE.Mesh(G.puntas, mp));
    cuerpoG.add(bg); brazos.push({ g: bg, x0: bg.position.x, z0: bg.position.z, ac });
  }
  g.add(cuerpoG); g.scale.setScalar(esc);
  g.userData = { retro: 0, mats, mAn, mIn, mFr, mCa, mNuc, mAro, mAl, puntas, brazos, aro, interior, cuerpoG, cN: new THREE.Color(D.nucleo), cA: new THREE.Color(D.alarma), cW: new THREE.Color(0xbfe8ff) };
  return g;
}
export function animarGuardian(g, e, t, dt, golpe) {
  const u = g.userData, fase2 = e.hp < e.hpMax * 0.4, v = DISENO.global.velAnim, B = DISENO.global.brillo;
  g.position.y = 1.3 + Math.sin(t * 1.1 * v) * 0.12;
  const pulso = 0.5 + 0.5 * Math.sin(t * (fase2 ? 6 : 2.5) * v);
  u.mNuc.color.copy(u.cN).lerp(u.cW, 0.15 + 0.3 * pulso + golpe * 0.5).multiplyScalar((1.2 + pulso * 0.7 + (fase2 ? 0.5 : 0)) * B);
  u.mAro.color.copy(u.cN).multiplyScalar((0.9 + 0.5 * pulso) * B);
  u.interior.rotation.y += dt * (fase2 ? 0.5 : 0.2) * v; u.aro.rotation.y -= dt * 0.6 * v;
  // luces de alarma: parpadean; en la segunda fase, rápido
  u.mAl.color.copy(u.cA).multiplyScalar((Math.sin(t * (fase2 ? 14 : 4) * v) > 0 ? 1.6 : 0.35) * B);
  const carga = e.t2 < 0.9 ? 1 - e.t2 / 0.9 : 0, inv = e.t1 < 0.8 ? 1 - e.t1 / 0.8 : 0;
  for (const m of u.puntas) m.color.copy(u.cA).multiplyScalar((0.5 + carga * 2.4) * B);
  u.retro = Math.max(0, u.retro - dt * 4);
  u.brazos.forEach((q) => { const off = -u.retro * 0.55 - carga * 0.12 + inv * 0.0; q.g.position.set(q.x0 + Math.cos(q.ac) * off, 0.15, q.z0 + Math.sin(q.ac) * off); });
  const f = golpe * 0.3; u.mAn.emissive.setScalar(f); u.mIn.emissive.setScalar(f); u.mCa.emissive.setScalar(f * 0.7);
}

// ── Reina del Enjambre (jefe del Núcleo) ─────────────────────────────────────────────────────────
let CACHE4 = null;
function geosReina() {
  if (CACHE4) return CACHE4;
  const radial = (g, a, r, y = 0) => { g.rotateX(PI / 2); g.rotateY(a); g.translate(Math.sin(a) * r, y, Math.cos(a) * r); return g; };
  const cuerpo = unir([[new THREE.IcosahedronGeometry(2.3, 0), { s: [1, 0.5, 1] }]]);
  const corona = unir(Array.from({ length: 8 }, (_, k) => [radial(new THREE.ConeGeometry(0.3, 1.5, 4), k * PI / 4 + PI / 8, 1.45, 0.65)]));
  const marco = unir([0, 1, 2, 3].map((k) => caja(0.5, 0.25, 1.3, [Math.sin(k * PI / 2 + PI / 4) * 0.95, 0.55, Math.cos(k * PI / 2 + PI / 4) * 0.95], [0, k * PI / 2 + PI / 4, 0])));
  const cristal = unir([octa(1.15, 0.9, 1.15, [0, 0.8, 0])]);
  const aroH = (a) => [new THREE.TorusGeometry(0.8, 0.13, 4, 6), { p: [Math.sin(a) * 2.5, 0.3, Math.cos(a) * 2.5], r: [PI / 2, 0, 0] }];
  const aros = unir([0, 1, 2, 3].map((k) => aroH(k * PI / 2)));
  const huevo = unir([[new THREE.IcosahedronGeometry(0.68, 1), { s: [1, 0.8, 1] }]]);
  const seg1 = unir([caja(0.7, 0.45, 1.5, [0, 0, 1.0]), caja(0.18, 0.3, 0.9, [0.4, 0.1, 0.8], [0, 0.3, 0]), caja(0.18, 0.3, 0.9, [-0.4, 0.1, 0.8], [0, -0.3, 0])]);
  const seg2 = unir([caja(0.5, 0.36, 1.4, [0.3, 0.05, 2.35], [0, -0.28, 0]), caja(0.4, 0.3, 1.2, [0.2, 0.05, 3.25], [0, 0.18, 0])]);
  const hueso = unir([caja(0.16, 0.22, 0.9, [0.4, 0.3, 1.3], [0, 0.2, 0]), caja(0.16, 0.22, 0.9, [-0.4, 0.3, 1.3], [0, -0.2, 0])]);
  const punta = unir([[new THREE.ConeGeometry(0.3, 1.0, 4), { p: [0.25, 0.05, 4.0], r: [PI / 2, 0, 0] }]]);
  CACHE4 = { cuerpo, corona, marco, cristal, aros, huevo, seg1, seg2, hueso, punta };
  return CACHE4;
}
export function crearReina(e) {
  const D = DISENO.reina, G = geosReina(), mats = [];
  const std = (c) => { const m = autoluz(new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.7, metalness: 0.02, emissive: 0x000000 })); mats.push(m); return m; };
  const bas = (c) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); mats.push(m); return m; };
  const g = new THREE.Group(), cuerpoG = new THREE.Group(), esc = e.mini ? 0.8 : 1;
  const mCu = std(D.cuerpo), mHu = std(D.hueso), mAp = std(D.apendice);
  const mNuc = bas(D.nucleo), mHv = bas(D.huevo);
  cuerpoG.add(new THREE.Mesh(G.cuerpo, mCu), new THREE.Mesh(G.corona, mHu), new THREE.Mesh(G.marco, mHu), new THREE.Mesh(G.cristal, mNuc), new THREE.Mesh(G.aros, mHu));
  const huevos = [];
  for (let k = 0; k < 4; k++) { const a = k * PI / 2, m = new THREE.Mesh(G.huevo, mHv); m.position.set(Math.sin(a) * 2.5, 0.55, Math.cos(a) * 2.5); m.userData.a = a; cuerpoG.add(m); huevos.push(m); }
  const c = e.def.canones, brazos = [], puntas = [];
  for (let k = 0; k < c.n; k++) {
    const ac = c.fase + (k * 2 * PI) / c.n, bg = new THREE.Group();
    bg.position.set(0, 0.25, 0); bg.rotation.y = Math.atan2(Math.cos(ac), Math.sin(ac));
    const mp = bas(D.cristal); puntas.push(mp);
    bg.add(new THREE.Mesh(G.seg1, mAp), new THREE.Mesh(G.seg2, mAp), new THREE.Mesh(G.hueso, mHu), new THREE.Mesh(G.punta, mp));
    cuerpoG.add(bg); brazos.push({ g: bg, k, ac });
  }
  g.add(cuerpoG); g.scale.setScalar(esc);
  g.userData = { retro: 0, mats, mCu, mHu, mAp, mNuc, mHv, puntas, brazos, huevos, cuerpoG, cN: new THREE.Color(D.nucleo), cH: new THREE.Color(D.huevo), cC: new THREE.Color(D.cristal), cW: new THREE.Color(0xffc8dc) };
  return g;
}
export function animarReina(g, e, t, dt, golpe) {
  const u = g.userData, fase2 = e.hp < e.hpMax * 0.4, v = DISENO.global.velAnim, B = DISENO.global.brillo;
  g.position.y = 1.3 + Math.sin(t * 1.3 * v) * 0.14;
  const pulso = 0.5 + 0.5 * Math.sin(t * (fase2 ? 6.5 : 2.6) * v);
  const carga = e.t2 < 0.9 ? 1 - e.t2 / 0.9 : 0, inv = e.t1 < 0.8 ? 1 - e.t1 / 0.8 : 0;
  u.mNuc.color.copy(u.cN).lerp(u.cW, 0.15 + 0.25 * pulso + golpe * 0.5).multiplyScalar((1.2 + pulso * 0.8 + (fase2 ? 0.5 : 0)) * B);
  u.mHv.color.copy(u.cH).multiplyScalar((0.55 + 0.3 * pulso + inv * 1.4) * B);
  u.huevos.forEach((m) => m.scale.setScalar(1 + 0.05 * Math.sin(t * 3 * v + m.userData.a) + inv * 0.18));
  for (const m of u.puntas) m.color.copy(u.cC).multiplyScalar((0.6 + carga * 2.3) * B);
  u.retro = Math.max(0, u.retro - dt * 3.5);
  u.brazos.forEach((q, i) => { const sway = Math.sin(t * 1.4 * v + i * 1.7) * 0.06; q.g.rotation.y = Math.atan2(Math.cos(q.ac), Math.sin(q.ac)) + sway + carga * 0.04 * (i % 2 ? 1 : -1); const off = -u.retro * 0.6; q.g.position.set(Math.cos(q.ac) * off, 0.25, Math.sin(q.ac) * off); });
  u.cuerpoG.scale.setScalar(fase2 ? 1.03 + pulso * 0.012 : 1);
  const f = golpe * 0.3; u.mCu.emissive.setScalar(f * 0.5); u.mHu.emissive.setScalar(f * 0.6); u.mAp.emissive.setScalar(f * 0.6);
}
