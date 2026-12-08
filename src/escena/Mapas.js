// Construcción visual de cada escenario (suelo, borde, decoración y obstáculos). No contiene reglas del juego:
// las colisiones salen de `cfg.obstaculos` (juego/escenarios.js) y aquí solo se dibujan con la misma forma y tamaño.
// Cada mapa se construye al entrar y se libera por completo al salir (geometrías, materiales y texturas propios).
import * as THREE from 'three';

const PI = Math.PI;
const col = (h, k = 1) => new THREE.Color(h).multiplyScalar(k);
const basico = (c, k = 1, extra = {}) => new THREE.MeshBasicMaterial({ color: col(c, k), toneMapped: false, ...extra });

// Generador pseudoaleatorio fijo: el mismo mapa se ve igual cada vez
function lcg(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

function lienzo(tam, dibujar) {
  const c = document.createElement('canvas'); c.width = c.height = tam; dibujar(c.getContext('2d'), tam);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const texPaneles = () => lienzo(256, (g, T) => {
  g.fillStyle = '#2c3644'; g.fillRect(0, 0, T, T);
  for (const [x, y] of [[0, 0], [T / 2, 0], [0, T / 2], [T / 2, T / 2]]) {
    g.fillStyle = (x + y) % T === 0 ? '#3a4658' : '#334052'; g.fillRect(x + 3, y + 3, T / 2 - 6, T / 2 - 6);
    g.fillStyle = '#566880'; for (const [dx, dy] of [[10, 10], [T / 2 - 14, 10], [10, T / 2 - 14], [T / 2 - 14, T / 2 - 14]]) g.fillRect(x + dx, y + dy, 4, 4);
  }
  g.strokeStyle = '#121820'; g.lineWidth = 3; g.strokeRect(1, 1, T - 2, T - 2); g.beginPath(); g.moveTo(T / 2, 0); g.lineTo(T / 2, T); g.moveTo(0, T / 2); g.lineTo(T, T / 2); g.stroke();
});
const texHex = () => lienzo(256, (g, T) => {
  g.fillStyle = '#1c0e1a'; g.fillRect(0, 0, T, T); g.strokeStyle = '#6a2448'; g.lineWidth = 3;
  const r = 32, w = Math.sqrt(3) * r;
  for (let row = -1; row < T / (1.5 * r) + 1; row++) for (let c = -1; c < T / w + 1; c++) {
    const cx = c * w + (row % 2 ? w / 2 : 0), cy = row * 1.5 * r; g.beginPath();
    for (let i = 0; i < 6; i++) { const a = PI / 6 + (i * PI) / 3; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.stroke();
  }
});

// ── base común: suelo, tapa exterior y borde ──────────────────────────────────────────────────────
function base(cfg, M) {
  const V = cfg.visual, R = cfg.radio;
  const sueloMat = M.mat(new THREE.MeshStandardMaterial({ color: V.suelo, roughness: 0.85, metalness: 0.1, flatShading: cfg.id === 'obsidiana' }));
  const suelo = new THREE.Mesh(M.geo(new THREE.CircleGeometry(R + 0.5, cfg.id === 'obsidiana' ? 18 : 96)), sueloMat);
  suelo.rotation.x = -PI / 2; M.grupo.add(suelo);
  const tapa = new THREE.Mesh(M.geo(new THREE.RingGeometry(R + 0.4, 160, 96)), M.mat(new THREE.MeshBasicMaterial({ color: V.fondo })));
  tapa.rotation.x = -PI / 2; tapa.position.y = 0.05; M.grupo.add(tapa);
  const borde = new THREE.Mesh(M.geo(new THREE.TorusGeometry(R + 0.4, 0.2, 8, 160)), M.mat(basico(V.borde, 0.4)));
  borde.rotation.x = PI / 2; borde.position.y = 0.3; M.grupo.add(borde);
  M.borde = borde; M.colorBorde = V.borde; M.colorBordeJefe = V.bordeJefe;
  return suelo;
}

// Instancias de una misma forma con matriz propia (una sola llamada de dibujo)
function instanciar(M, geo, mat, matrices, colores) {
  const im = new THREE.InstancedMesh(M.geo(geo), M.mat(mat), matrices.length);
  matrices.forEach((m, i) => { im.setMatrixAt(i, m); if (colores) im.setColorAt(i, colores[i]); });
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; M.grupo.add(im); return im;
}
const matriz = (x, y, z, sx, sy, sz, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

// ── 1. NEXO DIGITAL ─────────────────────────────────────────────────────────────────────────────
function nexo(cfg, M) {
  const V = cfg.visual, R = cfg.radio;
  base(cfg, M);
  const [c1, c2, op] = V.rejilla;
  const grid = new THREE.GridHelper(R * 2, Math.round(R), c1, c2);
  M.geo(grid.geometry); M.mat(grid.material); grid.position.y = 0.02; grid.material.transparent = true; grid.material.opacity = op; M.grupo.add(grid);
  const N = 28, ms = [], cs = [];
  for (let i = 0; i < N; i++) { const a = (i / N) * PI * 2; ms.push(matriz(Math.cos(a) * (R + 0.4), 2, Math.sin(a) * (R + 0.4), 1, 1, 1)); cs.push(col(V.pilares[i % 2], 0.35)); }
  const pil = instanciar(M, new THREE.BoxGeometry(0.5, 4, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), ms, cs);
  return { actualizar(t) { for (let i = 0; i < N; i++) { const a = (i / N) * PI * 2, k = 0.8 + 0.3 * Math.sin(t * 2 + i); pil.setMatrixAt(i, matriz(Math.cos(a) * (R + 0.4), 2 * k, Math.sin(a) * (R + 0.4), 1, k, 1)); } pil.instanceMatrix.needsUpdate = true; } };
}

// ── 2. CINTURÓN DE OBSIDIANA ───────────────────────────────────────────────────────────────────
function obsidiana(cfg, M) {
  const V = cfg.visual, R = cfg.radio, rnd = lcg(7);
  base(cfg, M);
  // rocas que BLOQUEAN: claras, con un aro violeta en la base
  const ms = [], aros = [];
  for (const o of cfg.obstaculos) {
    ms.push(matriz(o.x, o.r * 0.34, o.z, o.r * (0.95 + rnd() * 0.1), o.r * 0.72, o.r * (0.95 + rnd() * 0.1), rnd() * 6.28, rnd() * 0.3, rnd() * 0.3));
    aros.push(matriz(o.x, 0.06, o.z, o.r, o.r, 1, 0, -PI / 2));
  }
  instanciar(M, new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: V.roca, flatShading: true, roughness: 0.9, metalness: 0.1, emissive: 0x403a5c, emissiveIntensity: 0.6 }), ms);
  instanciar(M, new THREE.RingGeometry(1.02, 1.2, 28), new THREE.MeshBasicMaterial({ color: col(0x8a6cc8, 0.32), transparent: true, opacity: 0.7, side: THREE.DoubleSide, toneMapped: false, depthWrite: false }), aros);
  // asteroides decorativos del fondo: lejos, oscuros, sin aro, giran despacio (no bloquean nada)
  const fondo = [];
  for (let i = 0; i < 46; i++) { const a = rnd() * 6.28, d = R + 10 + rnd() * 70, s = 2 + rnd() * 9; fondo.push(matriz(Math.cos(a) * d, -3 + rnd() * 16, Math.sin(a) * d, s, s * (0.6 + rnd() * 0.5), s, rnd() * 6.28, rnd() * 6, rnd() * 6)); }
  const asteroides = instanciar(M, new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: V.rocaFondo, flatShading: true, roughness: 1, metalness: 0 }), fondo);
  // polvo espacial sutil
  const n = 320, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * (R + 14); pos.set([Math.cos(a) * d, 0.5 + rnd() * 9, Math.sin(a) * d], i * 3); }
  const g = M.geo(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const polvo = new THREE.Points(g, M.mat(new THREE.PointsMaterial({ color: 0x8a7ab8, size: 0.16, transparent: true, opacity: 0.35, depthWrite: false, fog: false })));
  M.grupo.add(polvo);
  // marcas de borde: dientes de roca baja que dibujan el límite de la plataforma
  const dientes = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * PI * 2, s = 0.8 + rnd() * 0.5; dientes.push(matriz(Math.cos(a) * (R + 0.9), 0.4, Math.sin(a) * (R + 0.9), s, s * 0.6, s, rnd() * 6)); }
  instanciar(M, new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x4a4560, flatShading: true, roughness: 1 }), dientes);
  return { actualizar(t, dt) { asteroides.rotation.y += dt * 0.004; polvo.rotation.y += dt * 0.01; } };
}

// ── 3. ESTACIÓN ABANDONADA ─────────────────────────────────────────────────────────────────────
function estacion(cfg, M) {
  const V = cfg.visual, R = cfg.radio, rnd = lcg(11);
  const suelo = base(cfg, M);
  const tex = M.tex(texPaneles()); tex.repeat.set(R * 2 / 6.5, R * 2 / 6.5); suelo.material.map = tex; suelo.material.color.set(0xffffff); suelo.material.needsUpdate = true;
  const mods = cfg.obstaculos.filter((o) => o.tipo === 'modulo'), sops = cfg.obstaculos.filter((o) => o.tipo === 'soporte');
  const cuerpos = [], tapas = [], bases = [];
  for (const o of mods) { cuerpos.push(matriz(o.x, 1.3, o.z, o.r, 1, o.r)); tapas.push(matriz(o.x, 2.62, o.z, o.r * 1.02, 1, o.r * 1.02)); }
  for (const o of sops) { cuerpos.push(matriz(o.x, 1.7, o.z, o.r, 1.3, o.r)); tapas.push(matriz(o.x, 3.42, o.z, o.r * 1.02, 1, o.r * 1.02)); bases.push(matriz(o.x, 0.07, o.z, o.r * 1.4, o.r * 1.4, 1, 0, -PI / 2)); }
  instanciar(M, new THREE.CylinderGeometry(1, 1, 2.6, 10), new THREE.MeshStandardMaterial({ color: 0x6a7a92, flatShading: true, roughness: 0.7, metalness: 0.3, emissive: 0x2a3648, emissiveIntensity: 1 }), cuerpos);
  instanciar(M, new THREE.RingGeometry(0.72, 0.9, 10), new THREE.MeshBasicMaterial({ color: col(V.luces[1], 0.55), side: THREE.DoubleSide, toneMapped: false }), tapas.map((m) => { const q = new THREE.Matrix4().makeRotationX(-PI / 2); return m.clone().multiply(q); })); // aro ámbar en lo alto de cada módulo
  if (bases.length) instanciar(M, new THREE.RingGeometry(0.75, 1, 24), new THREE.MeshBasicMaterial({ color: col(V.luces[0], 0.4), side: THREE.DoubleSide, toneMapped: false }), bases);
  // luces pequeñas decorativas (azul/ámbar, baja intensidad); solo estas parpadean
  const L = 30, ms = [], cs = [];
  for (let i = 0; i < L; i++) { const a = (i / L) * PI * 2; ms.push(matriz(Math.cos(a) * (R + 0.6), 0.5, Math.sin(a) * (R + 0.6), 0.5, 0.5, 0.5, a)); cs.push(col(V.luces[i % 2], 0.4)); }
  const luces = instanciar(M, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), ms, cs);
  const fase = Array.from({ length: L }, () => rnd() * 6.28), vel = Array.from({ length: L }, () => 0.6 + rnd() * 1.4), c = new THREE.Color();
  // vigas decorativas en el borde (fuera de la zona de combate)
  const vigas = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2 + 0.13; vigas.push(matriz(Math.cos(a) * (R + 5), 3, Math.sin(a) * (R + 5), 1.2, 6, 1.2, a)); }
  instanciar(M, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x1c232e, flatShading: true, roughness: 0.8, metalness: 0.4 }), vigas);
  let acum = 0;
  return { actualizar(t, dt) { acum += dt; if (acum < 0.12) return; acum = 0; for (let i = 0; i < L; i++) { const k = 0.25 + 0.75 * Math.max(0, Math.sin(t * vel[i] + fase[i])) ** 3; luces.setColorAt(i, c.copy(col(V.luces[i % 2], 0.45 * k))); } luces.instanceColor.needsUpdate = true; } };
}

// ── 4. NÚCLEO DEL ENJAMBRE ─────────────────────────────────────────────────────────────────────
function enjambre(cfg, M) {
  const V = cfg.visual, R = cfg.radio;
  const suelo = base(cfg, M);
  const tex = M.tex(texHex()); tex.repeat.set(R * 2 / 9, R * 2 / 9); suelo.material.map = tex; suelo.material.color.set(0xffffff); suelo.material.needsUpdate = true;
  const hexes = cfg.obstaculos.filter((o) => o.tipo === 'hex'), nodos = cfg.obstaculos.filter((o) => o.tipo === 'nodo');
  const arm = new THREE.MeshStandardMaterial({ color: V.hex, flatShading: true, roughness: 0.7, metalness: 0.2, emissive: 0x4a2440, emissiveIntensity: 1 });
  instanciar(M, new THREE.CylinderGeometry(1, 1.06, 2.8, 6), arm, hexes.map((o) => matriz(o.x, 1.4, o.z, o.r, 1, o.r, PI / 6)));
  instanciar(M, new THREE.CylinderGeometry(1, 1.08, 3.4, 6), arm, nodos.map((o) => matriz(o.x, 1.7, o.z, o.r, 1, o.r, PI / 6)));
  // energía roja/magenta: aros en la cima de cada estructura, conductos en el suelo y núcleo de cada nodo. Pulsan despacio.
  const energia = new THREE.MeshBasicMaterial({ color: col(V.energia, 0.5), toneMapped: false, side: THREE.DoubleSide });
  instanciar(M, new THREE.RingGeometry(0.62, 0.86, 6), energia, [...hexes.map((o) => matriz(o.x, 2.85, o.z, o.r, o.r, 1, 0, -PI / 2, PI / 6)), ...nodos.map((o) => matriz(o.x, 3.45, o.z, o.r, o.r, 1, 0, -PI / 2, PI / 6))]);
  instanciar(M, new THREE.OctahedronGeometry(1, 0), energia, nodos.map((o) => matriz(o.x, 3.9, o.z, 1.0, 0.7, 1.0)));
  const cond = [];
  for (const o of nodos) { const d = Math.hypot(o.x, o.z), a = Math.atan2(o.z, o.x), mid = (d + 20) / 2, len = d - 20 - o.r; cond.push(matriz(Math.cos(a) * (mid + o.r / 2), 0.06, Math.sin(a) * (mid + o.r / 2), 0.5, 0.05, len, -a + PI / 2)); }
  instanciar(M, new THREE.BoxGeometry(1, 1, 1), energia, cond);
  const col2 = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * PI * 2; col2.push(matriz(Math.cos(a) * (R + 0.9), 1.1, Math.sin(a) * (R + 0.9), 0.8, 1, 0.8, PI / 6)); }
  instanciar(M, new THREE.CylinderGeometry(1, 1.1, 2.2, 6), arm, col2);
  return { actualizar(t) { const k = 0.38 + 0.22 * (0.5 + 0.5 * Math.sin(t * 0.8)); energia.color.set(V.energia).multiplyScalar(k); } };
}

const FABRICAS = { nexo, obsidiana, estacion, enjambre };

// Crea el mapa de `cfg`; devuelve su grupo, un `actualizar(t, dt, jefe)` y `liberar()`.
export function construirMapa(cfg) {
  const lista = { geos: [], mats: [], texs: [] };
  const M = {
    grupo: new THREE.Group(), borde: null, colorBorde: 0, colorBordeJefe: 0,
    geo: (g) => (lista.geos.push(g), g), mat: (m) => (lista.mats.push(m), m), tex: (t) => (lista.texs.push(t), t),
  };
  const f = (FABRICAS[cfg.id] || nexo)(cfg, M);
  const kb = (cfg.id === 'nexo' ? 0.4 : 0.45);
  return {
    grupo: M.grupo,
    actualizar(t, dt, jefe) {
      f.actualizar(t, dt);
      M.borde.material.color.set(jefe ? M.colorBordeJefe : M.colorBorde).multiplyScalar(jefe ? 0.6 : kb);
    },
    liberar() {
      M.grupo.removeFromParent();
      lista.geos.forEach((g) => g.dispose()); lista.mats.forEach((m) => { if (m.map) m.map = null; m.dispose(); }); lista.texs.forEach((t) => t.dispose());
      M.grupo.clear();
    },
  };
}
