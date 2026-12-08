// Escena 3D de ORBITA-9. Solo dibuja lo que dice la simulación: no cambia reglas ni estados.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ARENA, ENEMIGOS, ARMAS } from '../juego/config.js';
import { construirMapa } from './Mapas.js';
import { EnemigosInstanciados, crearMatriz, animarMatriz, quitarMatriz, crearColoso, animarColoso, crearGuardian, animarGuardian, crearReina, animarReina } from './DisenoEnemigos.js';

const NEON = { cian: 0x00f0ff, magenta: 0xff2bd6, lima: 0xc6ff00, naranja: 0xff7a1a, rojo: 0xff3b30, amarillo: 0xffd400, violeta: 0x8a5cff };
const FONDO = 0x03030d;
const MAX_E = 300, MAX_G = 450, MAX_B = 120;
// forma de cada nave: proporciones del casco y de las alas
const SILUETA = { centella: { w: 1, l: 1, ax: 1, az: 1 }, vanguardia: { w: 1.5, l: 0.9, ax: 0.75, az: 0.8 }, espectro: { w: 0.62, l: 1.3, ax: 1.1, az: 1.3 }, colmena: { w: 1.2, l: 0.95, ax: 0.9, az: 0.9 } };
const JEFES = { nodriza: [crearMatriz, animarMatriz], coloso: [crearColoso, animarColoso], guardian: [crearGuardian, animarGuardian], reina: [crearReina, animarReina] };
const CAP = { dron: MAX_E, enjambre: MAX_E, asteroide: 80, interceptor: 80, fragmentador: 60, fragmento: MAX_E, mantenimiento: 60, soldador: 60, torretaS: 30, carguero: 30, arana: MAX_E, escudero: 60, larva: MAX_E, zangano: MAX_E, escupidor: 60, acorazado: 60, tejedor: 30, incubadora: 30, perforador: 60, medusa: 40, centinelaM: 30, gusano: 30, gusanoSeg: 220, sembrador: 40, mina: 80 };
// Ajustes de intensidad del escenario (bajar = más discreto)
const AMBIENTE = { rejilla: 0.2, borde: 0.4, bordeJefe: 0.6, pilares: 0.35, luzNave: 5, brilloNave: 0.3, escudo: 0.05, extras: 0.45 };
const dummy = new THREE.Object3D();
const color = new THREE.Color();


const basico = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...extra });
const tenue = (c, extra = {}) => basico(new THREE.Color(c).multiplyScalar(AMBIENTE.extras), extra); // piezas de la nave: sin brillo excesivo
const bordes = (geo, c, op = 1) => new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: c, transparent: op < 1, opacity: op, toneMapped: false }));

export class Escena {
  constructor(contenedor, sim, cb = {}) {
    this.cont = contenedor; this.cb = cb; this.t = 0; this.sacudida = 0; this.zoom = 1;
    this.efimeros = []; this.jefes = new Map(); this.orbs = [];
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1 : 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.setClearColor(FONDO);
    this.cont.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = 'block';
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(FONDO, 0.0105);
    this.camera = new THREE.PerspectiveCamera(52, 1, 0.1, 700);
    this.camPos = new THREE.Vector3(0, 26, 17);
    this.camera.position.copy(this.camPos);
    this.compositor = new EffectComposer(this.renderer);
    this.compositor.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.2, 0.4, 0.78);
    this.compositor.addPass(this.bloom);
    this.compositor.addPass(new OutputPass());
    this.bloomActivo = true;
    this.mapa = null; this.glowNave = NEON.cian; this.retro = 0; this.casco = 0; this.mundo(); this.nave(); this.instancias(); this.particulas(); this.efectos();
    this.renderer.domElement.addEventListener('wheel', (e) => { this.zoom = Math.min(1.5, Math.max(0.7, this.zoom + Math.sign(e.deltaY) * 0.06)); }, { passive: true });
    window.addEventListener('resize', () => this.redimensionar());
    this.vincular(sim);
    this.redimensionar();
  }

  // ── mundo ────────────────────────────────────────────────────────────────────────────────────
  mundo() {
    const s = this.scene;
    this.luzAmb = new THREE.AmbientLight(0x3a4a9a, 1.1); s.add(this.luzAmb);
    this.sol = new THREE.DirectionalLight(0x6cc9ff, 0.7); this.sol.position.set(10, 30, 10); s.add(this.sol);
    // estrellas
    const n = 2600, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const pal = [0xffffff, 0x66e8ff, 0xff7bf0, 0xb7a1ff].map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * 6.283, r = 190 + Math.random() * 120, q = Math.sqrt(1 - u * u);
      pos.set([r * q * Math.cos(th), Math.abs(r * u) * 0.8 + 6, r * q * Math.sin(th)], i * 3);
      const c = pal[Math.floor(Math.random() * 4)]; col.set([c.r, c.g, c.b], i * 3);
    }
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); eg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.estrellas = new THREE.Points(eg, new THREE.PointsMaterial({ size: 1.3, vertexColors: true, sizeAttenuation: false, transparent: true, opacity: 0.9, fog: false }));
    s.add(this.estrellas);
    const planeta = new THREE.Mesh(new THREE.SphereGeometry(55, 48, 32), new THREE.ShaderMaterial({
      uniforms: { c1: { value: new THREE.Color(0x120a3a) }, c2: { value: new THREE.Color(0xff2bd6) } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 c1; uniform vec3 c2; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.6); gl_FragColor = vec4(mix(c1, c2, f), 1.0); }',
      fog: false,
    }));
    planeta.position.set(-170, 30, -260); s.add(planeta); this.planeta = planeta;
  }

  // Carga el escenario indicado y libera el anterior (solo hay un mapa construido a la vez).
  cargarMapa(cfg) {
    if (this.mapa) this.mapa.liberar();
    const V = cfg.visual;
    this.mapa = construirMapa(cfg); this.scene.add(this.mapa.grupo);
    this.renderer.setClearColor(V.fondo); this.scene.fog.color.setHex(V.fondo); this.scene.fog.density = V.niebla;
    this.luzAmb.color.setHex(V.ambiente[0]); this.luzAmb.intensity = V.ambiente[1];
    this.sol.color.setHex(V.sol[0]); this.sol.intensity = V.sol[1];
    this.cfgMapa = cfg;
  }

  // ── nave del jugador ─────────────────────────────────────────────────────────────────────────
  nave() {
    const g = new THREE.Group();
    this.cuerpoMat = new THREE.MeshStandardMaterial({ color: 0x0a1030, emissive: NEON.cian, emissiveIntensity: AMBIENTE.brilloNave, roughness: 0.4, metalness: 0.5 });
    const cuerpo = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.4, 6), this.cuerpoMat); this.cuerpoM = cuerpo;
    cuerpo.rotation.x = Math.PI / 2; g.add(cuerpo);
    cuerpo.add(bordes(new THREE.ConeGeometry(0.55, 2.4, 6), 0xbffcff));
    const ala = new THREE.BufferGeometry();
    ala.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.6, 1.9, 0, -1.1, 0.35, 0, -0.9, 0, 0, 0.6, -0.35, 0, -0.9, -1.9, 0, -1.1]), 3));
    ala.computeVertexNormals();
    this.alas = new THREE.Mesh(ala, new THREE.MeshBasicMaterial({ color: NEON.magenta, side: THREE.DoubleSide, toneMapped: false, transparent: true, opacity: 0.65 }));
    g.add(this.alas);
    this.motor = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 12), tenue(0xbfeeff));
    this.motor.position.z = -1.25; g.add(this.motor);
    this.escudo = new THREE.Mesh(new THREE.SphereGeometry(2, 20, 14), new THREE.MeshBasicMaterial({ color: NEON.cian, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, color: 0x2a9aa6 }));
    g.add(this.escudo);
    this.luzNave = new THREE.PointLight(NEON.cian, AMBIENTE.luzNave, 16, 1.8); this.luzNave.position.y = 3; g.add(this.luzNave);
    this.extras = new THREE.Group(); g.add(this.extras); this.evoClave = ''; this.pop = 0; this.halo = null; this.corona = [];
    g.scale.setScalar(1.3); this.scene.add(g); this.naveG = g;
    // marcador de órbitas
    for (let i = 0; i < 8; i++) { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), tenue(NEON.lima)); o.visible = false; this.scene.add(o); this.orbs.push(o); }
  }

  instancias() {
    const crear = (geo, mat, max) => { const m = new THREE.InstancedMesh(geo, mat, max); m.count = 0; m.frustumCulled = false; this.scene.add(m); return m; };
    this.enemigos = new EnemigosInstanciados(this.scene, CAP);
    this.golpes = new Map();
    this.iG = crear(new THREE.OctahedronGeometry(0.42, 0), basico(NEON.lima), MAX_G);
    this.iB = crear(new THREE.BoxGeometry(0.28, 0.28, 1.8), basico(NEON.cian), MAX_B);
    // balas enemigas: aro rojo-magenta grande + núcleo blanco (no se parecen a los cristales lima)
    this.iBE = crear(new THREE.OctahedronGeometry(0.62, 0), basico(0xff1f4d), 400);
    this.iBEn = crear(new THREE.SphereGeometry(0.26, 8, 6), basico(0xffffff), 400);
  }

  particulas() {
    this.NP = 1400;
    const geo = new THREE.BufferGeometry();
    this.pPos = new Float32Array(this.NP * 3).fill(1e4); this.pCol = new Float32Array(this.NP * 3); this.pVel = new Float32Array(this.NP * 3); this.pVida = new Float32Array(this.NP);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(this.pCol, 3));
    this.parts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.5, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    this.parts.frustumCulled = false; this.scene.add(this.parts); this.pIdx = 0;
  }

  // Destellos y fragmentos con reservas fijas (se reutilizan; nunca se crean ni se acumulan recursos nuevos)
  efectos() {
    this.NF = 16; this.flashes = []; this.fi = 0;
    const g = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < this.NF; i++) {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.visible = false; this.scene.add(m); this.flashes.push({ m, vida: 0, max: 1, esc: 1 });
    }
    this.NG = 64; this.gi = 0;
    this.frag = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.3, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), this.NG);
    this.frag.frustumCulled = false; this.frag.count = this.NG; this.scene.add(this.frag);
    this.gPos = new Float32Array(this.NG * 3); this.gVel = new Float32Array(this.NG * 3); this.gVida = new Float32Array(this.NG); this.gMax = new Float32Array(this.NG).fill(1);
    for (let i = 0; i < this.NG; i++) { dummy.position.set(0, -50, 0); dummy.scale.setScalar(0); dummy.updateMatrix(); this.frag.setMatrixAt(i, dummy.matrix); this.frag.setColorAt(i, color.set(0xffffff)); }
  }
  get reducido() { return !this.bloomActivo; } // "Brillo" apagado = menos efectos (sin sacudidas, menos partículas y fragmentos)
  destello(x, y, z, c, esc = 1, vida = 0.12) {
    const f = this.flashes[this.fi++ % this.NF];
    f.m.position.set(x, y, z); f.m.material.color.set(c); f.m.visible = true; f.vida = f.max = vida; f.esc = esc * (this.reducido ? 0.7 : 1); f.m.scale.setScalar(f.esc * 0.6);
  }
  fragmentos(x, z, c, n, vel = 7) {
    if (this.reducido) n = Math.ceil(n / 3);
    for (let q = 0; q < n; q++) {
      const i = this.gi++ % this.NG, a = Math.random() * 6.283, v = vel * (0.5 + Math.random() * 0.7);
      this.gPos.set([x, 1, z], i * 3); this.gVel.set([Math.cos(a) * v, 2 + Math.random() * 4, Math.sin(a) * v], i * 3);
      this.gVida[i] = this.gMax[i] = 0.35 + Math.random() * 0.25; this.frag.setColorAt(i, color.set(c).multiplyScalar(0.85));
    }
    if (this.frag.instanceColor) this.frag.instanceColor.needsUpdate = true;
  }
  sacude(v) { if (!this.reducido) this.sacudida = Math.max(this.sacudida, Math.min(v, 0.9)); }

  emitir(x, y, z, c, n = 20, v = 6, vida = 0.7) {
    if (this.reducido) n = Math.ceil(n * 0.4);
    const col = color.set(c);
    for (let i = 0; i < n; i++) {
      const k = this.pIdx++ % this.NP, th = Math.random() * 6.283, s = v * (0.3 + Math.random() * 0.9), up = (Math.random() - 0.3) * s * 0.7;
      this.pPos.set([x, y, z], k * 3); this.pVel.set([Math.cos(th) * s, up, Math.sin(th) * s], k * 3); this.pCol.set([col.r, col.g, col.b], k * 3);
      this.pVida[k] = vida * (0.5 + Math.random() * 0.7);
    }
  }
  anillo(x, z, radio, c, vida) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 72), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.5, z); m.scale.setScalar(0.3);
    this.scene.add(m); this.efimeros.push({ obj: m, vida, max: vida, radio, tipo: 'anillo' });
  }
  rayo(a, b, c, radio, vida) {
    const dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    m.position.copy(a).addScaledVector(dir, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); m.scale.set(radio, len, radio);
    this.scene.add(m); this.efimeros.push({ obj: m, vida, max: vida, radio, tipo: 'rayo' });
  }

  // ── efectos que manda la simulación ──────────────────────────────────────────────────────────
  fx(d) {
    const snd = (t, x) => this.cb.sonido && this.cb.sonido(t, x);
    const j = this.sim.jugador, dir = (a, r) => [j.x + Math.cos(a) * r, j.z + Math.sin(a) * r];
    switch (d.tipo) {
      case 'disparo': { // láser: destello concentrado en la boca del arma + retroceso pequeño del cañón
        const [x, z] = dir(d.a ?? j.dir, 1.9); this.destello(x, 1.1, z, 0xaff8ff, 0.5, 0.08); this.retro = Math.max(this.retro, 0.45); snd('laser'); break;
      }
      case 'repulsor': {
        this.anillo(d.x, d.z, d.radio, 0x4de8ff, 0.45);
        this.destello(d.x, 1, d.z, 0xb7faff, 1.2, 0.14);
        snd('pulso'); break;
      }
      case 'pulso': { // onda expansiva: anillo que crece + segundo anillo tenue más lento
        this.anillo(d.x, d.z, d.radio, 0xc02ab0, 0.45); this.anillo(d.x, d.z, d.radio * 0.7, 0x701a68, 0.6);
        this.destello(j.x, 1, j.z, 0xff70e8, 1.4, 0.14); this.retro = Math.max(this.retro, 0.3); snd('pulso'); break;
      }
      case 'riel': { // estela fina + destello amarillo y el retroceso más fuerte
        this.rayo(new THREE.Vector3(d.x, 1, d.z), new THREE.Vector3(d.x2, 1, d.z2), 0xb89a00, 0.12, 0.28);
        const [x, z] = dir(d.a ?? j.dir, 2.1); this.destello(x, 1.1, z, 0xffe35a, 0.9, 0.12); this.retro = 1; snd('riel'); break;
      }
      case 'impacto': {
        // chispas del color del enemigo y reacción del cuerpo; con armas rápidas no parpadea: mínimo ~0,1 s entre efectos por enemigo
        if (d.id == null) break;
        if ((this.golpes.get(d.id) || 0) < 0.03) { this.emitir(d.x, 1, d.z, ENEMIGOS[d.enemigo] ? ENEMIGOS[d.enemigo].color : 0xffffff, d.enemigo === 'nodriza' ? 2 : 3, 4, 0.25); this.golpes.set(d.id, 0.12); }
        break;
      }
      case 'explosion': {
        const c = ENEMIGOS[d.enemigo].color, jefe = !!ENEMIGOS[d.enemigo].jefe, pesado = ['asteroide', 'fragmentador', 'medusa', 'sembrador', 'centinelaM', 'gusano', 'carguero', 'torretaS', 'escudero', 'acorazado', 'incubadora', 'tejedor', 'escupidor'].includes(d.enemigo), k = jefe && d.mini ? 0.7 : 1;
        if (jefe) { // La Matriz: varias capas, pero cortas y sin tapar el campo
          this.destello(d.x, 2, d.z, new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.6).getHex(), 4.5 * k, 0.3); this.anillo(d.x, d.z, 13 * k, c, 0.7);
          this.emitir(d.x, 1.5, d.z, c, 70 * k, 15, 0.9); this.fragmentos(d.x, d.z, c, 14, 11); this.sacude(0.9);
        } else if (pesado) {
          this.destello(d.x, 1.2, d.z, 0xe0b0ff, 2.6, 0.18); this.anillo(d.x, d.z, 3.4, c, 0.25);
          this.emitir(d.x, 1, d.z, c, 18, 7, 0.45); this.fragmentos(d.x, d.z, c, 7, 8); this.sacude(0.15);
        } else {
          this.destello(d.x, 1, d.z, 0xffffff, 1.0, 0.1); this.emitir(d.x, 1, d.z, c, 8, 6, 0.4); this.fragmentos(d.x, d.z, c, 3, 6);
        }
        snd('explosion', d.enemigo); break;
      }
      case 'golpe': { // daño real: destello rojo en el casco del lado del impacto + chispas; el escudo no participa
        this.casco = 1; this.sacude(0.4);
        if (d.a != null) { const [x, z] = dir(d.a, 1.5); this.destello(x, 1.2, z, 0xff4050, 1.1, 0.14); } else this.destello(j.x, 1.2, j.z, 0xff4050, 1.4, 0.14);
        this.emitir(d.x, 1, d.z, NEON.rojo, 12, 6, 0.4); snd('golpe'); this.cb.alGolpe && this.cb.alGolpe(); break;
      }
      case 'absorbido': { // golpe absorbido por el escudo: ondulación cian en el lado del impacto, sin chispas rojas ni sacudida
        this.escudoPulso = 1; this.anillo(j.x, j.z, 3.2, 0x2ab8c8, 0.3);
        if (d.a != null) { const [x, z] = dir(d.a, 1.9); this.destello(x, 1.1, z, 0x7ae8f8, 0.9, 0.16); }
        break;
      }
      case 'esquive': this.emitir(d.x, 1, d.z, NEON.cian, 20, 5, 0.45); snd('esquive'); break;
      case 'nivel': this.anillo(this.sim.jugador.x, this.sim.jugador.z, 9, NEON.lima, 0.7); snd('nivel'); break;
      case 'evolucion': { this.pop = 1; this.anillo(j.x, j.z, 7, NEON.cian, 0.6); this.emitir(j.x, 1, j.z, 0xffffff, 26, 8, 0.7); break; }
      case 'mejora': { // confirmación según el tipo de mejora
        const armas = ['laser', 'pulso', 'orbitas', 'repulsor', 'riel'], c = new THREE.Color(d.css).getHex();
        if (d.cat === 'VIDA') { this.anillo(j.x, j.z, 5, 0x00ff9c, 0.6); this.emitir(j.x, 0.8, j.z, 0x00ff9c, 24, 3, 0.9); }
        else if (armas.includes(d.icono)) { this.anillo(j.x, j.z, 4.5, c, 0.5); this.destello(j.x + Math.sin(j.dir) * 1.9, 1.1, j.z + Math.cos(j.dir) * 1.9, c, 1.1, 0.2); this.retro = 0.6; }
        else if (d.icono === 'vel' || d.icono === 'esquive') { this.emitir(j.x - Math.sin(j.dir) * 1.3, 0.9, j.z - Math.cos(j.dir) * 1.3, NEON.cian, 30, 9, 0.5); this.destello(j.x - Math.sin(j.dir) * 1.5, 1, j.z - Math.cos(j.dir) * 1.5, 0xaff8ff, 1.2, 0.2); }
        else this.anillo(j.x, j.z, 4.5, c, 0.5);
        break;
      }
      case 'recoger': snd('recoger'); break;
      case 'carga': snd('carga'); break;
      case 'oleada': snd('oleada'); break;
      case 'jefe': this.sacude(0.8); snd('jefe'); break;
      case 'invoca': this.anillo(d.x, d.z, 7, this.sim.jefe && this.sim.jefe.def.color ? this.sim.jefe.def.color : 0xb02a78, 0.6); break;
      case 'rafaga': { // La Matriz dispara: destello en cada cañón, retroceso de sus piezas y expansión de energía
        const e = this.sim.jefe;
        if (e) { const c = e.def.canones, esc = e.mini ? 0.8 : 1; for (let k = 0; k < c.n; k++) { const a = c.fase + (k * 2 * Math.PI) / c.n; this.destello(e.x + Math.cos(a) * c.radio * esc, 2.1, e.z + Math.sin(a) * c.radio * esc, 0xff7aa8, 1.5 * esc, 0.16); } }
        for (const g of this.jefes.values()) g.userData.retro = 1;
        this.anillo(d.x, d.z, 6, this.sim.jefe ? this.sim.jefe.def.color : 0xff2b6d, 0.4); snd('emp'); break;
      }
      case 'mina': this.destello(d.x, 0.6, d.z, 0xff3a30, 0.8, 0.12); break;
      case 'incuba': this.anillo(d.x, d.z, 3.4, 0xff4a90, 0.4); this.emitir(d.x, 1, d.z, 0xff4a90, 8, 4, 0.4); break;
      case 'escudoE': this.destello(d.x, 1.1, d.z, 0x7ae0ff, 0.7, 0.1); break;
      case 'minaFin': if (d.boom) { this.destello(d.x, 1, d.z, 0xffa060, 2.2, 0.16); this.anillo(d.x, d.z, 3.6, 0xff5a30, 0.28); this.emitir(d.x, 1, d.z, 0xff7a30, 14, 7, 0.4); this.sacude(0.2); snd('explosion', 'asteroide'); } else { this.emitir(d.x, 0.6, d.z, 0xff5a30, 6, 4, 0.3); } break;
      case 'disparoE': this.destello(d.x, 1.2, d.z, 0xff5a7a, 0.8, 0.1); snd('emp'); break;
      case 'victoria': snd('victoria'); break;
      case 'derrota': { this.emitir(j.x, 1, j.z, NEON.cian, 90, 14, 1.1); this.sacude(0.9); snd('derrota'); break; }
      default: break;
    }
  }

  // ── API ──────────────────────────────────────────────────────────────────────────────────────
  vincular(sim) {
    this.sim = sim;
    for (const [, g] of this.jefes) this.scene.remove(g);
    for (const [, g] of this.jefes) quitarMatriz(g);
    this.jefes.clear();
    sim.on('fx', (d) => this.fx(d));
    sim.on('cambio', (c) => { if (c.tipo === 'escenario') this.cargarMapa(c.escenario); });
    this.cargarMapa(sim.escenario);
    this.camPos.set(0, 26 * this.zoom, 17 * this.zoom);
  }
  // Posición en pantalla (px) de un punto del mundo (para avisos flotantes de la interfaz)
  pantalla(x, z, y = 2) {
    const v = new THREE.Vector3(x, y, z).project(this.camera), w = this.cont.clientWidth || window.innerWidth, h = this.cont.clientHeight || window.innerHeight;
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
  }
  setBloom(v) { this.bloomActivo = v; }
  redimensionar() {
    const w = this.cont.clientWidth || window.innerWidth, h = this.cont.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h); this.compositor.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  crearJefe(e) {
    const g = (JEFES[e.tipo] || JEFES.nodriza)[0](e);
    this.scene.add(g); this.jefes.set(e.id, g); return g;
  }


  // La nave cambia de aspecto según lo que elegiste: crece, gana alas, cañones, blindaje, halo y corona.
  evolucionar() {
    const j = this.sim.jugador, n = this.sim.stats.mejoras.length, ar = j.armas, N = this.sim.nave, P = N.paleta, S = SILUETA[N.id] || SILUETA.centella;
    const clave = `${N.id}|${n}|${ar.laser || 0}|${ar.pulso || 0}|${ar.riel || 0}|${ar.orbitas || 0}|${j.hpMax}|${this.sim.cargasMax}`;
    if (clave === this.evoClave) return;
    this.evoClave = clave;
    for (const h of [...this.extras.children]) { this.extras.remove(h); h.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    this.halo = null; this.corona = [];
    const E = this.extras;
    const t = Math.min(1, n / 16);
    this.glowNave = P.glow;
    this.cuerpoM.scale.set(S.w, S.l, S.w); this.alas.scale.set(S.ax, 1, S.az);
    this.cuerpoMat.color.setHex(P.cuerpo); this.luzNave.color.setHex(P.glow); this.iB.material.color.setHex(P.glow);
    this.motor.position.z = -1.25 * S.l; this.escudo.material.color.setHex(new THREE.Color(P.glow).multiplyScalar(0.6).getHex());
    const cAla = color.clone().set(P.ala).lerp(new THREE.Color(P.acento), t).getHex();
    this.alas.material.color.setHex(cAla);
    this.cuerpoMat.emissive.setHex(new THREE.Color(P.glow).lerp(new THREE.Color(0xffffff), t * 0.1).getHex());
    this.cuerpoMat.emissiveIntensity = AMBIENTE.brilloNave + t * 0.12;
    const caja = (w, h, l, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), tenue(c)); m.position.set(x, y, z); E.add(m); return m; };
    const ala2 = (esc, z, c) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.2, 1.3 * esc, 0, -1.3, 0.3, 0, -0.9, 0, 0, 0.2, -0.3, 0, -0.9, -1.3 * esc, 0, -1.3]), 3));
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, toneMapped: false, transparent: true, opacity: 0.6 }));
      m.position.set(0, 0.12, z); E.add(m);
    };
    // rasgos propios de cada nave
    if (N.id === 'vanguardia') {
      for (const x of [-1, 1]) { caja(0.5, 0.34, 1.7, P.ala, x * 0.95, 0, -0.1); caja(0.34, 0.2, 0.5, P.acento, x * 0.95, 0.12, 0.85); }
      caja(1.1, 0.22, 0.45, P.acento, 0, 0, 1.15);
    } else if (N.id === 'espectro') {
      for (const x of [-1, 1]) { caja(0.07, 0.7, 1.1, P.glow, x * 0.32, 0.32, -0.9); caja(0.06, 0.06, 2.0, P.acento, x * 0.5, 0, 0.5); }
    } else if (N.id === 'colmena') {
      const h0 = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.07, 6, 6), tenue(P.glow)); h0.rotation.x = Math.PI / 2; E.add(h0); this.halo = h0;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; const o = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), tenue(P.ala)); o.position.set(Math.cos(a) * 0.85, 0.15, Math.sin(a) * 0.85 - 0.2); E.add(o); }
    }
    if (n >= 2) ala2(1.2, -0.2, cAla);                       // segundo par de alas
    if (n >= 4) for (const x of [-1, 1]) {                    // motores laterales
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 1.5, 8), new THREE.MeshStandardMaterial({ color: P.cuerpo, emissive: P.glow, emissiveIntensity: 0.4 }));
      v.rotation.x = Math.PI / 2; v.position.set(x * 1.1, 0, -0.6); E.add(v);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), tenue(0xffffff)); fl.position.set(x * 1.1, 0, -1.4); E.add(fl);
    }
    if (n >= 6) { ala2(1.7, -0.5, P.glow); caja(0.15, 0.5, 1.6, P.glow, 0, 0.5, -0.2); } // aleta dorsal
    if (n >= 9) { const h = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.06, 6, 56), tenue(P.glow)); h.rotation.x = Math.PI / 2; E.add(h); this.halo = h; }
    if (n >= 12) for (const x of [-1, 1]) caja(0.12, 0.12, 2.4, P.acento, x * 2.1, 0, -0.7); // puntas de ala
    if (n >= 16) for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), tenue(P.acento)); E.add(d); this.corona.push(d); }
    // visibles según el arma
    if ((ar.laser || 0) >= 2) for (const x of [-0.45, 0.45]) caja(0.12, 0.12, 1.1 + 0.15 * ar.laser, P.glow, x, 0.05, 1.1);
    if (ar.riel) caja(0.2, 0.2, 2.6, NEON.amarillo, 0, 0.45, 0.9);
    if (ar.pulso) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.15 + 0.08 * ar.pulso, 0.07, 6, 40), tenue(NEON.magenta)); r.rotation.x = Math.PI / 2; r.position.y = -0.25; E.add(r); }
    const placas = Math.min(4, Math.floor((j.hpMax - N.hp) / 25));
    for (let i = 0; i < placas; i++) { const a = (i / 4) * Math.PI * 2 + 0.8; caja(0.55, 0.12, 0.8, 0x00ff9c, Math.cos(a) * 0.75, 0.38, Math.sin(a) * 0.7); }
  }

  sincronizar(dt) {
    const sim = this.sim, j = sim.jugador;
    // nave
    this.evolucionar();
    const nm = sim.stats.mejoras.length;
    this.pop = Math.max(0, this.pop - dt * 2.2);
    this.naveG.scale.setScalar(Math.min(1.9, 1.3 * (1 + 0.04 * nm)) * (1 + this.pop * 0.35));
    if (this.halo) this.halo.rotation.z += dt * 2;
    this.corona.forEach((d, i) => { const a = this.t * 1.6 + (i * Math.PI) / 2; d.position.set(Math.cos(a) * 1.7, 0.9 + Math.sin(this.t * 3 + i) * 0.15, Math.sin(a) * 1.7); d.rotation.y += dt * 3; });
    this.naveG.position.set(j.x, 1, j.z);
    let d = j.dir - this.naveG.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
    this.naveG.rotation.y += d * Math.min(1, dt * 14);
    const lado = (j.vx || 0) * Math.cos(j.dir) - (j.vz || 0) * Math.sin(j.dir);
    this.naveG.rotation.z += ((-lado * 0.05) - this.naveG.rotation.z) * Math.min(1, dt * 8);
    const mov = Math.hypot(j.vx || 0, j.vz || 0);
    this.motor.scale.setScalar(0.8 + Math.sin(this.t * 40) * 0.2 + Math.min(1, mov / 12) * 0.6);
    this.escudo.material.opacity = (j.inv > 0 ? AMBIENTE.escudo + Math.sin(this.t * 40) * 0.03 : 0) + (this.escudoPulso || 0) * 0.12;
    this.naveG.visible = sim.fase !== 'derrota';
    if (mov > 2 && Math.random() < 0.7) this.emitir(j.x - Math.sin(j.dir) * 1.3, 0.9, j.z - Math.cos(j.dir) * 1.3, j.dash.t > 0 ? 0xffffff : this.glowNave, 1, 1.2, 0.35);
    if (j.dash.t > 0) this.emitir(j.x, 1, j.z, this.glowNave, 3, 2, 0.4);
    // órbitas
    const op = sim.orbitasPos();
    this.orbs.forEach((o, i) => { const p = op[i]; o.visible = !!p; if (p) { o.position.set(p.x, 1, p.z); o.rotation.y += dt * 4; } });
    // enemigos: La Matriz (grupo propio) y el resto instanciado
    const vivos = new Set();
    for (const [id, v] of this.golpes) { if (v - dt <= 0) this.golpes.delete(id); else this.golpes.set(id, v - dt); }
    for (const e of sim.enemigos) {
      if (!e.def.jefe) continue;
      vivos.add(e.id);
      const g = this.jefes.get(e.id) || this.crearJefe(e);
      g.position.x = e.x; g.position.z = e.z;
      (JEFES[e.tipo] || JEFES.nodriza)[1](g, e, this.t, dt, Math.min(1, (this.golpes.get(e.id) || 0) / 0.12));
    }
    this.enemigos.actualizar(sim.enemigos, j, this.t, this.golpes, sim.minas);
    for (const [id, g] of [...this.jefes]) if (!vivos.has(id)) { this.scene.remove(g); quitarMatriz(g); this.jefes.delete(id); }
    // cristales
    let n = 0;
    for (const g of sim.gemas) {
      if (n >= MAX_G) break;
      dummy.position.set(g.x, 0.8 + Math.sin(this.t * 3 + g.x) * 0.15, g.z); dummy.rotation.set(0, this.t * 2 + g.z, 0); dummy.scale.setScalar(g.v > 3 ? 1.6 : 1); dummy.updateMatrix();
      this.iG.setMatrixAt(n, dummy.matrix); this.iG.setColorAt(n, color.set(g.v > 3 ? NEON.amarillo : NEON.lima)); n++;
    }
    this.iG.count = n; this.iG.instanceMatrix.needsUpdate = true; if (this.iG.instanceColor) this.iG.instanceColor.needsUpdate = true;
    // balas
    n = 0;
    for (const b of sim.balas) { if (n >= MAX_B) break; dummy.position.set(b.x, 1, b.z); dummy.rotation.set(0, Math.atan2(b.vx, b.vz), 0); dummy.scale.setScalar(1); dummy.updateMatrix(); this.iB.setMatrixAt(n++, dummy.matrix); }
    this.iB.count = n; this.iB.instanceMatrix.needsUpdate = true;
    n = 0;
    for (const b of sim.balasE) { if (n >= 400) break; dummy.position.set(b.x, 1, b.z); dummy.rotation.set(0, this.t * 6 + n, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); this.iBE.setMatrixAt(n, dummy.matrix); this.iBEn.setMatrixAt(n, dummy.matrix); n++; }
    this.iBE.count = n; this.iBEn.count = n; this.iBE.instanceMatrix.needsUpdate = true; this.iBEn.instanceMatrix.needsUpdate = true;
  }

  actualizar(dt) {
    dt = Math.min(dt, 0.1); this.t += dt;
    const sim = this.sim, j = sim.jugador;
    this.sincronizar(dt);
    // cámara que sigue a la nave
    const objetivo = new THREE.Vector3(j.x * 0.92, 26 * this.zoom, j.z * 0.92 + 17 * this.zoom);
    this.camPos.lerp(objetivo, Math.min(1, dt * 5));
    this.camera.position.copy(this.camPos);
    if (this.sacudida > 0.01) { this.sacudida = Math.max(0, this.sacudida - dt * 2.8); this.camera.position.x += (Math.random() - 0.5) * this.sacudida * 0.8; this.camera.position.y += (Math.random() - 0.5) * this.sacudida * 0.8; }
    this.camera.lookAt(j.x * 0.92, 0, j.z * 0.92);
    this.luzNave.intensity = AMBIENTE.luzNave + Math.sin(this.t * 6) * 1;
    this.mapa.actualizar(this.t, dt, !!sim.jefe);
    this.estrellas.rotation.y += dt * 0.004;
    // efímeros
    for (const e of this.efimeros) {
      e.vida -= dt; const k = Math.max(0, e.vida / e.max);
      if (e.tipo === 'rayo') { e.obj.material.opacity = k; e.obj.scale.x = e.obj.scale.z = e.radio * (0.3 + k * 0.7); }
      else { e.obj.scale.setScalar(0.3 + (1 - k) * e.radio); e.obj.material.opacity = k * 0.9; }
    }
    this.efimeros = this.efimeros.filter((e) => { if (e.vida > 0) return true; this.scene.remove(e.obj); e.obj.geometry.dispose(); e.obj.material.dispose(); return false; });
    // destellos y fragmentos (reservas fijas)
    for (const f of this.flashes) {
      if (f.vida <= 0) continue;
      f.vida -= dt; const k = Math.max(0, f.vida / f.max);
      f.m.material.opacity = k * 0.9; f.m.scale.setScalar(f.esc * (0.6 + (1 - k) * 0.7)); if (f.vida <= 0) f.m.visible = false;
    }
    for (let i = 0; i < this.NG; i++) {
      if (this.gVida[i] <= 0) continue;
      this.gVida[i] -= dt;
      const k = Math.max(0, this.gVida[i] / this.gMax[i]), o = i * 3;
      this.gPos[o] += this.gVel[o] * dt; this.gPos[o + 1] += this.gVel[o + 1] * dt; this.gPos[o + 2] += this.gVel[o + 2] * dt; this.gVel[o + 1] -= 14 * dt;
      dummy.position.set(this.gPos[o], Math.max(0.1, this.gPos[o + 1]), this.gPos[o + 2]); dummy.rotation.set(this.t * 8 + i, this.t * 6, 0); dummy.scale.setScalar(k > 0 ? k : 0); dummy.updateMatrix();
      this.frag.setMatrixAt(i, dummy.matrix); this.frag.instanceMatrix.needsUpdate = true;
    }
    // retroceso visual del arma y destello del casco (solo el modelo; la posición real y la puntería no cambian)
    this.retro = Math.max(0, this.retro - dt * 7); this.casco = Math.max(0, this.casco - dt * 5); this.escudoPulso = Math.max(0, (this.escudoPulso || 0) - dt * 4);
    this.cuerpoM.position.z = -this.retro * 0.28; this.extras.position.z = -this.retro * 0.28; this.alas.position.z = -this.retro * 0.1;
    this.cuerpoMat.emissive.setHex(this.glowNave).lerp(color.set(0xff3040), this.casco * 0.8);
    // partículas
    for (let i = 0; i < this.NP; i++) {
      if (this.pVida[i] <= 0) { this.pPos[i * 3] = 1e4; continue; }
      this.pVida[i] -= dt;
      this.pPos[i * 3] += this.pVel[i * 3] * dt; this.pPos[i * 3 + 1] += this.pVel[i * 3 + 1] * dt; this.pPos[i * 3 + 2] += this.pVel[i * 3 + 2] * dt;
      this.pVel[i * 3 + 1] -= 6 * dt;
      this.pCol[i * 3] *= 0.97; this.pCol[i * 3 + 1] *= 0.97; this.pCol[i * 3 + 2] *= 0.97;
    }
    this.parts.geometry.attributes.position.needsUpdate = true; this.parts.geometry.attributes.color.needsUpdate = true;
    if (this.bloomActivo) this.compositor.render(); else this.renderer.render(this.scene, this.camera);
  }
}
void ARMAS;
