// Lógica pura de ORBITA-9 (arena de supervivencia). Sin gráficos ni DOM: la escena y el HUD solo la leen.
import { Aleatorio, Reloj, Automata, RedPetri } from '../sed/index.js';
import { NAVE, ENEMIGO, redEsquive } from '../sed/modelos.js';
import { PASO, DURACION_OLEADA, OLEADAS, NAVE_CFG, ESQUIVE, ARMAS, MAX_NIVEL_ARMA, statsArma, ENEMIGOS, MINIJEFE_HP, mediaAparicion, tiposOleada, xpSiguiente, MAX_ENEMIGOS, SELECTOR, TRANSICION, LIMITE_TIPO, DIFICULTAD, factorDif, NAVES, naveDe, HERENCIA } from './config.js';
import { escenarioDe, enObstaculo } from './escenarios.js';

class Emisor {
  constructor() { this.h = new Map(); }
  on(n, f) { if (!this.h.has(n)) this.h.set(n, []); this.h.get(n).push(f); }
  emit(n, d) { (this.h.get(n) || []).forEach((f) => f(d)); }
}

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export class Simulacion extends Emisor {
  constructor({ semilla = 1 } = {}) {
    super();
    this.rng = new Aleatorio(semilla);
    this.reloj = new Reloj();
    this.reloj.manejador = (e) => this.atender(e);
    this.fase = 'jugando'; // jugando | mejora (cámara lenta) | transicion | victoria | derrota
    this.escIdx = 0; this.escenario = escenarioDe(0); this.escenariosCompletados = 0;
    this.fd = factorDif(0); this.minas = []; this.escalaTiempo = 1; this.t0 = 0; this.cierre = null; this.transicion = null; this.tAbs = 0;
    this.pausado = false;
    this.velocidad = 1;
    this.acum = 0;
    this.sigId = 1;
    this.registro = [];
    this.jugador = {
      x: 0, z: 0, dir: 0, hp: NAVE_CFG.hp, hpMax: NAVE_CFG.hp, nivel: 1, xp: 0, xpSig: xpSiguiente(1), inv: 0,
      dash: { t: 0, dx: 0, dz: 1 }, mods: { vel: 1, iman: 1, dano: 1, cadencia: 1, regen: 0 },
      armas: { laser: 1 }, cd: { laser: 0.2, pulso: 1.5, riel: 2 }, orbAng: 0, automata: new Automata(NAVE),
    };
    this.cargasMax = ESQUIVE.cargas;
    this.red = new RedPetri(redEsquive(this.cargasMax));
    this.previo = null; this.heredadas = new Set();
    this.enemigos = []; this.gemas = []; this.balas = []; this.balasE = [];
    this.opciones = []; this.pendientes = 0;
    this.entrada = { x: 0, z: 0 };
    this.oleada = 0;
    this.jefe = null; this.jefeFinal = false;
    this.stats = { bajas: { dron: 0, enjambre: 0, asteroide: 0, interceptor: 0, nodriza: 0, coloso: 0, fragmentador: 0, fragmento: 0, perforador: 0, medusa: 0, centinelaM: 0, gusano: 0, sembrador: 0 }, danoRecibido: 0, esquives: 0, golpes: 0, mejoras: [], porOleada: [] };
    this._ini = { t: 0, dano: 0, bajas: 0 };
    this.reloj.programarEn(1.2, { k: 'spawn' });
    this.cambiarOleada(1);
    this.equiparNave(0);
  }

  get tiempo() { return this.reloj.ahora; }
  // ¿hay una elección de mejora abierta? (en combate, o la herencia al cambiar de mapa)
  get eligiendo() { return this.fase === 'mejora' || (this.fase === 'transicion' && !!this.transicion && !!this.transicion.herencia && this.opciones.length > 0); }
  get nave() { return naveDe(this.escIdx); }
  get activa() { return this.fase === 'jugando' || this.fase === 'mejora'; }
  log(texto, tipo = 'info') { this.registro.push({ t: this.tiempo, texto, tipo }); if (this.registro.length > 60) this.registro.shift(); this.emit('log', { texto, tipo }); }
  fx(d) { this.emit('fx', d); }
  totalBajas() { return Object.values(this.stats.bajas).reduce((a, b) => a + b, 0); }

  // ── esquive (red de Petri) ───────────────────────────────────────────────────────────────────
  energia() {
    const M = this.red.marcado();
    return { cargas: M.Carga, recargando: M.Recargando, maximo: this.cargasMax, invariante: M.Carga + M.Recargando === this.cargasMax };
  }
  pedirEsquive() {
    const j = this.jugador;
    if (!this.activa || j.dash.t > 0 || !this.red.habilitada('t_esquivar')) return false;
    this.red.disparar('t_esquivar');
    this.reloj.programarEn(ESQUIVE.recarga, { k: 'recargar' });
    let dx = this.entrada.x, dz = this.entrada.z;
    if (Math.hypot(dx, dz) < 0.1) { dx = Math.sin(j.dir); dz = Math.cos(j.dir); }
    const l = Math.hypot(dx, dz) || 1;
    j.dash = { t: ESQUIVE.duracion, dx: dx / l, dz: dz / l };
    j.inv = Math.max(j.inv, ESQUIVE.invulnerable);
    this.stats.esquives++;
    this.fx({ tipo: 'esquive', x: j.x, z: j.z });
    return true;
  }

  // ── eventos del calendario ───────────────────────────────────────────────────────────────────
  atender(e) {
    if (e.k === 'spawn') {
      if (this.activa && !this.cierre) this.aparecer();
      this.reloj.programarEn(this.rng.exponencial(Math.max(DIFICULTAD.minIntervalo, mediaAparicion(this.oleada + DIFICULTAD.adelanto * this.escenariosCompletados) / this.fd.aparicion)), { k: 'spawn' });
    } else if (e.k === 'recargar') {
      if (this.red.habilitada('t_recargar')) { this.red.disparar('t_recargar'); this.fx({ tipo: 'carga' }); }
    } else if (e.k === 'e') {
      const en = this.enemigos.find((x) => x.id === e.id);
      if (en && en.automata.estado === 'Aturdido') en.automata.ejecutar('recuperar');
    }
  }

  // ── enemigos ─────────────────────────────────────────────────────────────────────────────────
  crear(tipo, x, z, extra = {}) {
    const def = ENEMIGOS[tipo];
    const lim = this.escenario.radio + 8, r = Math.hypot(x, z);
    if (r > lim) { x *= lim / r; z *= lim / r; }
    const e = { id: this.sigId++, tipo, def, x, z, hp: extra.hp ?? def.hp * this.fd.hp, hpMax: extra.hp ?? def.hp * this.fd.hp, dano: def.dano * this.fd.dano, automata: new Automata(ENEMIGO), golpeOrb: 0, t1: def.dispara ? def.dispara.cada * this.rng.siguiente() : def.mina ? def.mina.cada * this.rng.siguiente() : def.incuba ? def.incuba.cada * this.rng.siguiente() : 0, t2: 0, fx: 0, fz: 1, mini: !!extra.mini, vx: 0, vz: 0 };
    if (def.embiste) e.pf = { fase: 'busca', t: 0, dx: 0, dz: 1, cd: 0.2 + this.rng.siguiente() * 0.8 };
    if (def.cuerpo) e.seg = Array.from({ length: def.cuerpo.n }, () => ({ x, z }));
    if (def.jefe) { e.t1 = def.invoca.cada * 0.6; e.t2 = def.rafaga.cada * 0.5; }
    this.enemigos.push(e);
    return e;
  }

  // Punto de aparición del enemigo `tipo` (null si no se encuentra uno válido)
  puntoAparicion(tipo) {
    const j = this.jugador, ap = this.escenario.aparicion, esc = this.escenario;
    if (ENEMIGOS[tipo].fijo) { // torretas: dentro de la arena, lejos del jugador y fuera de los obstáculos
      for (let i = 0; i < 24; i++) {
        const a = this.rng.siguiente() * Math.PI * 2, r = 18 + this.rng.siguiente() * (esc.radio - 30), x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (Math.hypot(x - j.x, z - j.z) >= 20 && !enObstaculo(esc, x, z, 4)) return { x, z };
      }
      return null;
    }
    for (let i = 0; i < 12; i++) { // no aparecer dentro de obstáculos
      const a = this.rng.siguiente() * Math.PI * 2, x = j.x + Math.cos(a) * ap.distancia, z = j.z + Math.sin(a) * ap.distancia;
      if (!enObstaculo(esc, x, z, ap.libre + 2)) return { x, z };
    }
    return { x: j.x + ap.distancia, z: j.z };
  }
  aparecer() {
    if (this.enemigos.length >= MAX_ENEMIGOS) return;
    const nEff = this.oleada + DIFICULTAD.adelanto * this.escenariosCompletados;
    const tipos = tiposOleada(nEff, this.escenario.id);
    const total = tipos.reduce((s, [, w]) => s + w, 0);
    let r = this.rng.siguiente() * total, tipo = tipos[0][0];
    for (const [t, w] of tipos) { if ((r -= w) <= 0) { tipo = t; break; } }
    if (LIMITE_TIPO[tipo] && this.enemigos.filter((e) => e.tipo === tipo).length >= LIMITE_TIPO[tipo] * (1 + this.escenariosCompletados * 0.5)) tipo = 'dron';
    const p = this.puntoAparicion(tipo) || this.puntoAparicion('dron'), tipoF = ENEMIGOS[tipo].fijo && !this.puntoAparicion(tipo) ? 'dron' : tipo;
    if (tipoF === 'enjambre') for (let i = 0; i < 6; i++) this.crear('enjambre', p.x + (this.rng.siguiente() - 0.5) * 4, p.z + (this.rng.siguiente() - 0.5) * 4);
    else if (ENEMIGOS[tipoF].grupo) for (let i = 0; i < ENEMIGOS[tipoF].grupo; i++) this.crear(tipoF, p.x + (this.rng.siguiente() - 0.5) * 3, p.z + (this.rng.siguiente() - 0.5) * 3);
    else this.crear(tipoF, p.x, p.z);
  }
  // Al empezar un escenario nuevo con dificultad mayor: ya hay enemigos en el campo (no hay que esperar a que lleguen pocos a pocos)
  rafagaInicial() {
    const n = Math.round(DIFICULTAD.rafaga * this.escenariosCompletados);
    for (let i = 0; i < n && this.enemigos.length < MAX_ENEMIGOS; i++) this.aparecer();
  }

  cambiarOleada(n) {
    this.oleada = n;
    this.jugador.xpSig = xpSiguiente(this.jugador.nivel, this.escenariosCompletados, n);
    const e = this._ini;
    if (n > 1) this.stats.porOleada.push({ n: n - 1, dano: Math.round(this.stats.danoRecibido - e.dano), bajas: this.totalBajas() - e.bajas });
    this._ini = { t: this.tiempo, dano: this.stats.danoRecibido, bajas: this.totalBajas() };
    this.log(`Oleada ${n}/${OLEADAS}`, 'wave');
    this.fx({ tipo: 'oleada', n });
    if (n === 4) this.invocarJefe(true);
    if (n === OLEADAS) this.invocarJefe(false);
  }

  invocarJefe(mini) {
    const j = this.jugador, ap = this.escenario.aparicion, tipo = this.escenario.jefe || 'nodriza', def = ENEMIGOS[tipo];
    let a = 0, bx = 0, bz = 0;
    for (let i = 0; i < 24; i++) {
      a = this.rng.siguiente() * Math.PI * 2; bx = j.x + Math.cos(a) * ap.jefe; bz = j.z + Math.sin(a) * ap.jefe;
      if (!enObstaculo(this.escenario, bx, bz, def.radio + 2)) break;
    }
    const e = this.crear(tipo, bx, bz, { hp: (mini ? MINIJEFE_HP : def.hp) * this.fd.jefe, mini });
    this.jefe = e;
    if (!mini) this.jefeFinal = true;
    this.log(mini ? `¡${def.nombre} se acerca!` : `¡JEFE FINAL: ${def.nombre}!`, 'bad');
    this.fx({ tipo: 'jefe', mini });
  }

  danar(e, d) {
    if (e.automata.estado === 'Destruido') return;
    e.hp -= d;
    this.fx({ tipo: 'impacto', x: e.x, z: e.z, id: e.id, enemigo: e.tipo });
    if (e.hp > 0) return;
    e.automata.ejecutar('destruir');
    this.stats.bajas[e.tipo] = (this.stats.bajas[e.tipo] || 0) + 1;
    this.fx({ tipo: 'explosion', x: e.x, z: e.z, enemigo: e.tipo, mini: e.mini });
    const n = e.def.jefe ? (e.mini ? 14 : 24) : 1;
    for (let i = 0; i < n; i++) this.gemas.push({ x: e.x + (n > 1 ? (this.rng.siguiente() - 0.5) * 6 : 0), z: e.z + (n > 1 ? (this.rng.siguiente() - 0.5) * 6 : 0), v: e.def.jefe ? Math.ceil(e.def.xp / (e.mini ? 2.2 : 1.6) / n * 3) : e.def.xp, v0: 0 });
    if (this.gemas.length > 420) this.gemas.splice(0, this.gemas.length - 420);
    if (e.def.divide) for (let i = 0; i < e.def.divide; i++) this.crear(e.def.divideTipo || 'enjambre', e.x + (this.rng.siguiente() - 0.5) * 2, e.z + (this.rng.siguiente() - 0.5) * 2);
    if (e.def.jefe) { this.log(e.mini ? `${e.def.nombre} (mini) destruido` : '¡JEFE DERROTADO!', 'ok'); if (!e.mini) this.cierre = { t: 0 }; }
  }

  // ── jugador ──────────────────────────────────────────────────────────────────────────────────
  sincronizarNave() {
    const j = this.jugador, a = j.automata, f = j.hp / j.hpMax;
    for (let i = 0; i < 4; i++) {
      if (j.hp <= 0 && a.estado === 'Critica') a.ejecutar('golpe');
      else if (f <= 0.33 && a.estado === 'Danada') a.ejecutar('golpe');
      else if (f <= 0.66 && a.estado === 'Intacta') a.ejecutar('golpe');
      else if (f > 0.66 && a.estado === 'Danada') a.ejecutar('curar');
      else if (f > 0.33 && a.estado === 'Critica') a.ejecutar('curar');
    }
  }
  herir(d, sx = null, sz = null) {
    const j = this.jugador;
    if (!this.activa) return false;
    const ang = sx === null ? null : Math.atan2(sz - j.z, sx - j.x);
    if (j.inv > 0) { // golpe absorbido por la invulnerabilidad (escudo): solo efecto visual, con límite de frecuencia
      if (this.tiempo - (this._abs || -9) > 0.3) { this._abs = this.tiempo; this.fx({ tipo: 'absorbido', x: j.x, z: j.z, a: ang }); }
      return false;
    }
    j.hp -= d; j.inv = NAVE_CFG.invulnerable;
    this.stats.danoRecibido += d; this.stats.golpes++;
    this.sincronizarNave();
    this.fx({ tipo: 'golpe', x: j.x, z: j.z, a: ang });
    if (j.hp <= 0) { j.hp = 0; this.terminar('derrota'); }
    return true;
  }
  curar(p) { const j = this.jugador; j.hp = Math.min(j.hpMax, j.hp + p); this.sincronizarNave(); }

  terminar(res) {
    if (this.fase === 'victoria' || this.fase === 'derrota') return;
    this.fase = res;
    this.log(res === 'victoria' ? '¡VICTORIA!' : 'Tu nave fue destruida', res === 'victoria' ? 'ok' : 'bad');
    this.fx({ tipo: res });
    this.emit('cambio', { tipo: res });
  }

  // ── naves ────────────────────────────────────────────────────────────────────────────────────
  // Cada mapa tiene su nave: reinicia nivel, mejoras y arsenal con los valores de la nave nueva.
  equiparNave(idx) {
    const N = naveDe(idx), j = this.jugador;
    j.hpMax = N.hp; j.hp = N.hp; j.nivel = 1; j.xp = 0; j.xpSig = xpSiguiente(1, this.escenariosCompletados);
    j.mods = { vel: N.vel, iman: N.iman, dano: N.dano, cadencia: N.cadencia, regen: N.regen };
    const recargaRepulsor = j.cd.repulsor || 0;
    j.armas = { ...N.armas };
    j.cd = {};
    for (const a of Object.keys(j.armas)) j.cd[a] = 0.4 + 0.2 * Object.keys(j.cd).length;
    j.cd.repulsor = recargaRepulsor;
    j.orbAng = 0; j.inv = 0; j.automata = new Automata(NAVE);
    this.cargasMax = N.esquives; this.red = new RedPetri(redEsquive(N.esquives));
    this.stats.mejoras = []; this.pendientes = 0; this.opciones = []; this.heredadas = new Set();
    this.emit('cambio', { tipo: 'nave', nave: N });
  }
  // Opciones de herencia: lo mejor de la nave anterior (armas más usadas) y mejoras generales
  generarHerencia() {
    const j = this.jugador, P = this.previo || { armas: {} }, pool = [];
    const orden = Object.entries(P.armas).sort((a, b) => b[1] - a[1]).slice(0, 2);
    for (const [id, n] of orden) {
      if (this.heredadas.has(`h:arma:${id}`)) continue;
      const A = ARMAS[id], act = j.armas[id] || 0, k = Math.min(n, HERENCIA.armaMax, A.maxNivel ?? MAX_NIVEL_ARMA);
      if (act >= (A.maxNivel ?? MAX_NIVEL_ARMA)) continue;
      pool.push({ id: `h:arma:${id}`, titulo: `Herencia: ${A.nombre}`, cat: 'HERENCIA', icono: id, css: A.css, beneficio: act ? `${A.nombre} +1 nivel` : `${A.nombre} nivel ${k}`, detalle: act ? `Tu ${A.nombre} sube un nivel.` : `Te llevas tu ${A.nombre} al nivel ${k}.`, desc: '', peso: 3, k });
    }
    const G = (id, cat, icono, css, beneficio, detalle, titulo) => { if (!this.heredadas.has(`h:${id}`)) pool.push({ id: `h:${id}`, titulo: `Herencia: ${titulo}`, cat: 'HERENCIA', icono, css, beneficio, detalle, desc: detalle, peso: 1.5 }); };
    G('p:dano', 'DAÑO', 'dano', '#ff7a1a', '+15 % daño', 'Aumenta el daño de las armas salvo el Repulsor.', 'Potencia');
    G('p:cadencia', 'CADENCIA', 'cadencia', '#ffd400', '+12 % cadencia', 'Tus armas disparan más seguido.', 'Recarga rápida');
    G('p:vida', 'VIDA', 'vida', '#00ff9c', '+25 vida máxima', 'Más resistencia.', 'Casco reforzado');
    G('p:vel', 'MOVILIDAD', 'vel', '#7aa2ff', '+12 % velocidad', 'Tu nave se mueve más rápido.', 'Motores');
    if (this.cargasMax < ESQUIVE.maxCargas) G('p:esquive', 'MOVILIDAD', 'esquive', '#00f0ff', '+1 esquive', 'Un esquive más seguido.', 'Esquive extra');
    G('p:regen', 'VIDA', 'regen', '#00ff9c', '+0.6 vida/s', 'Regeneración continua.', 'Reparación');
    const out = [];
    while (out.length < 3 && pool.length) {
      const total = pool.reduce((a, p) => a + p.peso, 0); let r = this.rng.siguiente() * total, k = 0;
      for (; k < pool.length - 1; k++) { if ((r -= pool[k].peso) <= 0) break; }
      out.push(pool.splice(k, 1)[0]);
    }
    return out;
  }

  // ── mejoras ──────────────────────────────────────────────────────────────────────────────────
  // Texto exacto de lo que da subir un arma de nivel n a n+1 (se calcula con las mismas fórmulas del juego)
  beneficioArma(id, n) {
    const m = { dano: 1, cadencia: 1 }, a = statsArma[id](n, m), b = statsArma[id](n + 1, m);
    const pct = (x, y) => Math.round((y / x - 1) * 100), f = (v) => v.toFixed(0);
    if (id === 'laser') return { beneficio: b.balas > a.balas ? `+${b.balas - a.balas} proyectil` : `+${pct(a.dano, b.dano)} % daño`, detalle: `Daño ${f(a.dano)} → ${f(b.dano)}, cadencia +${Math.round((a.cada / b.cada - 1) * 100)} %, ${b.balas} proyectil(es)` };
    if (id === 'pulso') return { beneficio: `+${pct(a.dano, b.dano)} % daño`, detalle: `Radio ${a.radio.toFixed(1)} → ${b.radio.toFixed(1)}, cada ${b.cada.toFixed(1)} s` };
    if (id === 'orbitas') return { beneficio: `+${b.cantidad - a.cantidad} aro`, detalle: `${b.cantidad} esferas, daño ${f(a.dano)} → ${f(b.dano)}` };
    return { beneficio: `+${pct(a.dano, b.dano)} % daño`, detalle: `Daño ${f(a.dano)} → ${f(b.dano)}, cada ${b.cada.toFixed(1)} s` };
  }
  generarOpciones() {
    const j = this.jugador, pool = [];
    const CORTO = { repulsor: 'Empuje', pulso: 'Onda', orbitas: 'Aros', riel: 'Rayo', laser: 'Disparo' };
    for (const id of Object.keys(ARMAS)) {
      const n = j.armas[id] || 0, A = ARMAS[id];
      if (n === 0) pool.push({ id: `arma:${id}`, titulo: `Nueva arma: ${A.nombre}`, desc: A.desc, detalle: A.desc, css: A.css, icono: id, cat: 'NUEVA ARMA', beneficio: CORTO[id], peso: 3 });
      else if (n < (A.maxNivel ?? MAX_NIVEL_ARMA)) { const t = this.beneficioArma(id, n); pool.push({ id: `arma:${id}`, titulo: `${A.nombre} nivel ${n + 1}`, desc: t.detalle, detalle: t.detalle, css: A.css, icono: id, cat: A.nombre.toUpperCase(), beneficio: t.beneficio, peso: 2 }); }
    }
    const P = (id, cat, icono, css, beneficio, detalle, titulo, peso = 1) => pool.push({ id, cat, icono, css, beneficio, detalle, desc: detalle, titulo, peso });
    P('p:vel', 'MOVILIDAD', 'vel', '#7aa2ff', '+12 % velocidad', 'Tu nave se mueve más rápido.', 'Motores');
    P('p:dano', 'DAÑO', 'dano', '#ff7a1a', '+15 % daño', 'Aumenta el daño de las armas salvo el Repulsor.', 'Potencia');
    P('p:cadencia', 'CADENCIA', 'cadencia', '#ffd400', '+12 % cadencia', 'Acelera las armas salvo el Repulsor.', 'Recarga rápida');
    P('p:iman', 'IMÁN', 'iman', '#c6ff00', '+40 % imán', 'Recoges cristales desde más lejos.', 'Imán');
    P('p:vida', 'VIDA', 'vida', '#00ff9c', '+25 vida máxima', 'También recupera 25 de vida.', 'Casco reforzado');
    P('p:regen', 'VIDA', 'regen', '#00ff9c', '+0.6 vida/s', 'Regeneración continua.', 'Reparación');
    if (this.cargasMax < ESQUIVE.maxCargas) P('p:esquive', 'MOVILIDAD', 'esquive', '#00f0ff', '+1 esquive', 'Puedes esquivar una vez más seguida.', 'Esquive extra', 1.5);
    if (j.hp < j.hpMax * 0.7) P('p:curar', 'VIDA', 'curar', '#00ff9c', `Cura ${Math.round(Math.min(j.hpMax * 0.5, j.hpMax - j.hp))} de vida`, 'Cura el 50 % de tu vida máxima (sin pasar del máximo).', 'Botiquín', 2.5);
    const out = [];
    while (out.length < 3 && pool.length) {
      const total = pool.reduce((s, p) => s + p.peso, 0);
      let r = this.rng.siguiente() * total, k = 0;
      for (; k < pool.length - 1; k++) { if ((r -= pool[k].peso) <= 0) break; }
      out.push(pool.splice(k, 1)[0]);
    }
    return out;
  }
  elegirMejora(idOrig) {
    let id = idOrig;
    if (!this.eligiendo) return false;
    const herencia = this.fase === 'transicion';
    const j = this.jugador, op = this.opciones.find((o) => o.id === id);
    if (!op) return false;
    if (herencia) { this.heredadas.add(id); id = id.slice(2); }
    if (id === 'arma:repulsor') { j.armas.repulsor = 1; j.cd.repulsor = Math.max(0, j.cd.repulsor || 0); }
    else if (op.k && id.startsWith('arma:')) { const a = id.slice(5); j.armas[a] = (j.armas[a] || 0) > 0 ? j.armas[a] + 1 : op.k; j.cd[a] = 0.5; }
    else if (id.startsWith('arma:')) { const a = id.slice(5); j.armas[a] = (j.armas[a] || 0) + 1; if (j.armas[a] === 1) { j.cd[a] = 0.5; } }
    else if (id === 'p:vel') j.mods.vel *= 1.12;
    else if (id === 'p:dano') j.mods.dano *= 1.15;
    else if (id === 'p:cadencia') j.mods.cadencia *= 1.12;
    else if (id === 'p:iman') j.mods.iman *= 1.4;
    else if (id === 'p:vida') { j.hpMax += 25; this.curar(25); }
    else if (id === 'p:regen') j.mods.regen += 0.6;
    else if (id === 'p:curar') this.curar(j.hpMax * 0.5);
    else if (id === 'p:esquive') {
      const M = this.red.M;
      this.cargasMax++;
      this.red = new RedPetri(redEsquive(this.cargasMax));
      this.red.M = [M[0] + 1, M[1]];
    }
    this.stats.mejoras.push(op.titulo);
    this.fx({ tipo: 'evolucion', etapa: this.etapa() });
    this.fx({ tipo: 'mejora', id, cat: op.cat, icono: op.icono, css: op.css, x: j.x, z: j.z });
    this.pendientes--;
    this.emit('cambio', { tipo: 'mejora', id: idOrig, opcion: op });
    if (this.pendientes > 0) { this.opciones = herencia ? this.generarHerencia() : this.generarOpciones(); this.emit('cambio', { tipo: 'opciones' }); }
    else if (herencia) { this.opciones = []; this.transicion.herencia = false; this.emit('cambio', { tipo: 'sigue' }); }
    else { this.fase = 'jugando'; this.opciones = []; this.emit('cambio', { tipo: 'sigue' }); }
    return true;
  }
  // etapa de la nave: sube cada 3 mejoras elegidas (la escena la usa para cambiar su aspecto)
  etapa() { return Math.floor(this.stats.mejoras.length / 3) + 1; }
  ganarXp(v) {
    const j = this.jugador;
    j.xp += v;
    while (j.xp >= j.xpSig) { j.xp -= j.xpSig; j.nivel++; j.xpSig = xpSiguiente(j.nivel, this.escenariosCompletados, this.oleada); this.pendientes++; this.fx({ tipo: 'nivel' }); }
  }

  // ── armas ────────────────────────────────────────────────────────────────────────────────────
  masCercano(rango) {
    const j = this.jugador; let mejor = null, md = rango;
    for (const e of this.enemigos) { if (e.automata.estado === 'Destruido') continue; const d = dist(e, j) - e.def.radio; if (d < md) { md = d; mejor = e; } }
    return mejor;
  }
  armar(h) {
    if (!this.jugador.armas.repulsor && this.jugador.cd.repulsor > 0) this.jugador.cd.repulsor = Math.max(0, this.jugador.cd.repulsor - h);
    const j = this.jugador, m = j.mods;
    for (const id of Object.keys(j.armas)) {
      const n = j.armas[id];
      if (id === 'orbitas') {
        const s = statsArma.orbitas(n, m);
        j.orbAng += s.vel * h;
        for (const e of this.enemigos) {
          e.golpeOrb -= h;
          if (e.golpeOrb > 0 || e.automata.estado === 'Destruido') continue;
          for (let i = 0; i < s.cantidad; i++) {
            const a = j.orbAng + (i * Math.PI * 2) / s.cantidad, ox = j.x + Math.cos(a) * s.radio, oz = j.z + Math.sin(a) * s.radio;
            if (Math.hypot(e.x - ox, e.z - oz) < 0.9 + e.def.radio) { this.danar(e, s.dano); e.golpeOrb = s.golpe; break; }
          }
        }
        continue;
      }
      j.cd[id] -= h;
      if (j.cd[id] > 0) continue;
      if (id === 'laser') {
        const s = statsArma.laser(n, m), t = this.masCercano(s.rango);
        if (!t) { j.cd.laser = 0.05; continue; }
        j.cd.laser = s.cada;
        const base = Math.atan2(t.z - j.z, t.x - j.x);
        for (let i = 0; i < s.balas; i++) {
          const a = base + (i - (s.balas - 1) / 2) * 0.14;
          this.balas.push({ x: j.x, z: j.z, vx: Math.cos(a) * s.vel, vz: Math.sin(a) * s.vel, dano: s.dano, vida: 1.1 });
        }
        this.fx({ tipo: 'disparo', arma: 'laser', x: j.x, z: j.z, a: base });
      } else if (id === 'pulso') {
        const s = statsArma.pulso(n, m);
        if (!this.masCercano(s.radio * 1.2)) { j.cd.pulso = 0.1; continue; }
        j.cd.pulso = s.cada;
        this.fx({ tipo: 'pulso', x: j.x, z: j.z, radio: s.radio });
        for (const m of this.minas) if (Math.hypot(m.x - j.x, m.z - j.z) < s.radio) { m.vida = 0; this.fx({ tipo: 'minaFin', x: m.x, z: m.z, boom: false }); }
        this.minas = this.minas.filter((m) => m.vida > 0);
        for (const e of [...this.enemigos]) {
          if (e.automata.estado === 'Destruido') continue;
          const d = dist(e, j);
          if (d > s.radio + e.def.radio) continue;
          this.danar(e, s.dano);
          if (e.automata.estado !== 'Destruido' && !e.def.jefe) {
            const l = d || 1; e.x += ((e.x - j.x) / l) * s.empuje; e.z += ((e.z - j.z) / l) * s.empuje;
            if (e.automata.estado === 'Persiguiendo') { e.automata.ejecutar('aturdir'); this.reloj.programarEn(0.6, { k: 'e', id: e.id, ev: 'recuperar' }); }
          }
        }
      } else if (id === 'repulsor') {
        const s = statsArma.repulsor();
        const blancos = this.enemigos.filter(e => e.automata.estado !== 'Destruido' && dist(e, j) <= s.radio);
        if (blancos.length < s.minimo) { j.cd.repulsor = 0.2; continue; }
        j.cd.repulsor = s.cada;
        this.fx({ tipo: 'repulsor', x: j.x, z: j.z, radio: s.radio });
        for (const e of blancos) {
          // Potencia completa en el tercio interior y un tercio de potencia en el borde.
          const potencia = Math.min(1, 4 / 3 - dist(e, j) / s.radio);
          this.danar(e, Math.round(s.dano * potencia));
          if (e.automata.estado === 'Destruido' || e.def.jefe || e.def.fijo) continue;
          const a = Math.atan2(e.z - j.z, e.x - j.x);
          const avance = s.empuje * potencia / (1 + 0.6 * e.def.radio);
          e.x += Math.cos(a) * avance;
          e.z += Math.sin(a) * avance;
          this.empujar(e, e.def.radio);
        }
      } else if (id === 'riel') {
        const s = statsArma.riel(n, m);
        let t = null, mh = -1;
        for (const e of this.enemigos) { if (e.automata.estado === 'Destruido') continue; const d = dist(e, j); if (d < 30 && e.hp > mh) { mh = e.hp; t = e; } }
        if (!t) { j.cd.riel = 0.1; continue; }
        j.cd.riel = s.cada;
        const a = Math.atan2(t.z - j.z, t.x - j.x), dx = Math.cos(a), dz = Math.sin(a);
        this.fx({ tipo: 'riel', a, x: j.x, z: j.z, x2: j.x + dx * s.largo, z2: j.z + dz * s.largo });
        for (const e of [...this.enemigos]) {
          if (e.automata.estado === 'Destruido') continue;
          const px = e.x - j.x, pz = e.z - j.z, along = px * dx + pz * dz, perp = Math.abs(px * dz - pz * dx);
          if (along > 0 && along < s.largo && perp < s.ancho + e.def.radio) this.danar(e, s.dano);
        }
      }
    }
  }

  // ── bucle ────────────────────────────────────────────────────────────────────────────────────
  // Saca un círculo (x, z, radio r) de cualquier obstáculo sólido
  empujar(o, r) {
    for (const ob of this.escenario.obstaculos) {
      const dx = o.x - ob.x, dz = o.z - ob.z, m = ob.r + r;
      if (Math.abs(dx) > m || Math.abs(dz) > m) continue;
      const d2 = dx * dx + dz * dz;
      if (d2 < m * m) { const d = Math.sqrt(d2) || 0.001; o.x = ob.x + (dx / d) * m; o.z = ob.z + (dz / d) * m; }
    }
  }
  moverJugador(h, combate = true) {
    const j = this.jugador, R = this.escenario.radio;
    if (j.inv > 0) j.inv -= h;
    if (combate && j.mods.regen > 0 && j.hp < j.hpMax) { j.hp = Math.min(j.hpMax, j.hp + j.mods.regen * h); this.sincronizarNave(); }
    let mx = this.entrada.x, mz = this.entrada.z;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    if (ml > 0.05) j.dir = Math.atan2(mx, mz);
    const lento = combate ? (this.lentoJ || 1) : 1;
    let vx = mx * NAVE_CFG.velocidad * j.mods.vel * lento, vz = mz * NAVE_CFG.velocidad * j.mods.vel * lento;
    if (j.dash.t > 0) { j.dash.t -= h; const v = ESQUIVE.distancia / ESQUIVE.duracion; vx = j.dash.dx * v; vz = j.dash.dz * v; }
    j.x += vx * h; j.z += vz * h; j.vx = vx; j.vz = vz;
    const rj = Math.hypot(j.x, j.z), lim = R - 1;
    if (rj > lim) { j.x *= lim / rj; j.z *= lim / rj; }
    this.empujar(j, NAVE_CFG.radio);
  }

  paso(h = PASO) {
    if (this.fase === 'transicion') { this.pasoTransicion(h); return; }
    if (!this.activa) return;
    this.reloj.avanzar(h);
    // oleadas: son combates dentro del escenario actual (t0 = inicio del escenario)
    const n = Math.min(OLEADAS, Math.floor((this.tiempo - this.t0) / DURACION_OLEADA) + 1);
    if (n !== this.oleada) this.cambiarOleada(n);
    this.moverJugador(h);
    this.armar(h);
    this.moverEnemigos(h);
    this.moverBalas(h);
    this.moverGemas(h);
    this.enemigos = this.enemigos.filter((e) => e.automata.estado !== 'Destruido');
    if (this.jefe && this.jefe.automata.estado === 'Destruido') this.jefe = null;
    if (this.pendientes > 0 && this.fase === 'jugando') { this.opciones = this.generarOpciones(); this.fase = 'mejora'; this.emit('cambio', { tipo: 'opciones' }); }
    if (this.cierre && this.fase === 'jugando') this.avanzarCierre(h);
  }

  // Tras vencer a La Matriz final: no aparecen más enemigos; cuando ya no queda nada activo, cambia el escenario.
  avanzarCierre(h) {
    const c = this.cierre; c.t += h;
    if (c.t > TRANSICION.limpieza) {
      for (const e of this.enemigos) if (e.automata.estado !== 'Destruido') { e.automata.ejecutar('destruir'); this.fx({ tipo: 'explosion', x: e.x, z: e.z, enemigo: e.tipo, mini: false }); }
      this.enemigos = this.enemigos.filter((e) => e.automata.estado !== 'Destruido');
      this.balasE.length = 0;
    }
    this.minas.length = 0;
    if (this.enemigos.length || this.balasE.length || this.pendientes > 0) return;
    for (const g of this.gemas) this.ganarXp(g.v); // los cristales que queden se recogen solos
    this.gemas = [];
    if (this.pendientes > 0) return; // primero se elige la mejora
    this.iniciarTransicion();
  }
  iniciarTransicion() {
    this.fase = 'transicion'; this.cierre = null; this.balas.length = 0; this.balasE.length = 0; this.minas.length = 0; this.jefe = null;
    this.escenariosCompletados++;
    this.transicion = { t: 0, cambiado: false, cuenta: null, siguiente: escenarioDe(this.escIdx + 1) };
    this.log(`Escenario superado: ${this.escenario.nombre}`, 'ok');
    this.emit('cambio', { tipo: 'transicion' });
  }
  pasoTransicion(h) {
    const T = this.transicion, S = TRANSICION, j = this.jugador;
    if (!T.herencia) T.t += h; // mientras eliges la herencia, la transición espera
    this.moverJugador(h, false);
    if (!T.cambiado && T.t >= S.salida) {
      T.cambiado = true; this.escIdx++; this.escenario = escenarioDe(this.escIdx);
      j.x = this.escenario.inicio.x; j.z = this.escenario.inicio.z; j.dash.t = 0; j.inv = 0;
      this.t0 = this.tiempo; this.oleada = 0; this.jefeFinal = false; this.minas.length = 0; this.fd = factorDif(this.escenariosCompletados);
      this.cambiarOleada(1);
      // nueva nave para el nuevo mapa; se conservan HERENCIA.elecciones mejoras de la anterior
      this.previo = { armas: { ...j.armas }, mods: { ...j.mods } };
      this.equiparNave(this.escIdx);
      this.emit('cambio', { tipo: 'escenario', escenario: this.escenario, nave: this.nave });
      T.herencia = true; this.pendientes = HERENCIA.elecciones; this.opciones = this.generarHerencia();
      if (!this.opciones.length) { T.herencia = false; this.pendientes = 0; } else this.emit('cambio', { tipo: 'opciones' });
    }
    if (!T.cambiado || T.herencia) return;
    const tc = T.t - S.salida - S.entrada;
    if (tc < 0) return;
    const n = S.cuenta - Math.floor(tc);
    if (n <= 0) { this.fase = 'jugando'; this.transicion = null; this.rafagaInicial(); this.emit('cambio', { tipo: 'cuenta', n: 0 }); this.emit('cambio', { tipo: 'sigue' }); }
    else if (n !== T.cuenta) { T.cuenta = n; this.emit('cambio', { tipo: 'cuenta', n }); }
  }

  moverEnemigos(h) {
    const j = this.jugador, fd = this.fd;
    let lento = 1;
    for (const e of this.enemigos) {
      if (e.automata.estado === 'Destruido') continue;
      const D = e.def, d = dist(e, j) || 0.001, ux = (j.x - e.x) / d, uz = (j.z - e.z) / d;
      e.fx = ux; e.fz = uz;
      if (e.automata.estado === 'Persiguiendo') {
        let v = D.vel, dx = ux, dz = uz, libre = false;
        if (D.jefe) { if (d < 13) v = 0; }
        else if (D.distancia) {
          if (d < D.distancia) v = -v * 0.5; else if (d < D.distancia + 2) v = 0;
          e.x += -uz * 2.2 * h; e.z += ux * 2.2 * h; // gira alrededor
        }
        if (D.embiste) { // Perforador: acecha, avisa (se detiene y apunta) y embiste en línea recta
          const P = e.pf, E = D.embiste;
          if (P.fase === 'busca') { if (d < E.alcance) P.cd -= h; if (P.cd <= 0 && d < E.alcance && d > 5) { P.fase = 'aviso'; P.t = E.aviso; } }
          else if (P.fase === 'aviso') { P.t -= h; v = 0; P.dx = ux; P.dz = uz; if (P.t <= 0) { P.fase = 'embiste'; P.t = E.dur; } }
          else { P.t -= h; dx = P.dx; dz = P.dz; v = E.vel; libre = true; if (P.t <= 0 || enObstaculo(this.escenario, e.x + dx * 1.2, e.z + dz * 1.2, D.radio)) { P.fase = 'busca'; P.cd = E.espera; } }
        }
        const ZZ = D.cuerpo ? { amp: 0.7, freq: 3.2 } : D.zigzag; // avanza serpenteando / en zigzag
        if (ZZ) { const w = Math.sin(this.tiempo * ZZ.freq + e.id) * ZZ.amp, l = Math.hypot(ux - uz * w, uz + ux * w) || 1; dx = (ux - uz * w) / l; dz = (uz + ux * w) / l; }
        if (D.repara) for (const o of this.enemigos) if (o !== e && !o.def.jefe && o.hp < o.hpMax && o.automata.estado !== 'Destruido' && dist(o, e) < D.repara.radio) o.hp = Math.min(o.hpMax, o.hp + D.repara.ritmo * h);
        if (D.red && d < D.red.radio) lento = Math.min(lento, D.red.lentitud);
        if (D.incuba) {
          e.t1 -= h;
          if (e.t1 <= 0) { e.t1 = D.incuba.cada; if (this.enemigos.filter((o) => o.tipo === D.incuba.tipo).length < D.incuba.max * (1 + this.escenariosCompletados * 0.5) && this.enemigos.length < MAX_ENEMIGOS) { for (let i = 0; i < D.incuba.cantidad; i++) this.crear(D.incuba.tipo, e.x + (this.rng.siguiente() - 0.5) * 3, e.z + (this.rng.siguiente() - 0.5) * 3); this.fx({ tipo: 'incuba', x: e.x, z: e.z }); } }
        }
        if (D.gravedad && d < D.gravedad.radio) { // Medusa: atrae a la nave (más fuerte cuanto más cerca)
          const k = D.gravedad.fuerza * (1 - d / D.gravedad.radio) * h;
          j.x += ux * k; j.z += uz * k; this.empujar(j, NAVE_CFG.radio);
          const rj = Math.hypot(j.x, j.z), lim = this.escenario.radio - 1; if (rj > lim) { j.x *= lim / rj; j.z *= lim / rj; }
        }
        if (D.fijo) { /* torreta anclada: no se mueve */ }
        else if (v > 0 && !libre) { const [sx, sz] = this.rodear(e, dx, dz); e.x += sx * v * h; e.z += sz * v * h; }
        else if (v > 0) { e.x += dx * v * h; e.z += dz * v * h; }
        else { e.x += ux * v * h; e.z += uz * v * h; }
        if (D.dispara) {
          e.t1 -= h;
          if (e.t1 <= 0 && d < (D.dispara.alcance || 26)) { e.t1 = D.dispara.cada; const s = D.dispara; for (const lado of (s.doble ? [-0.55, 0.55] : [0])) this.balasE.push({ x: e.x - uz * lado, z: e.z + ux * lado, vx: ux * s.vel, vz: uz * s.vel, dano: s.dano * fd.dano, vida: 3.2 }); this.fx({ tipo: 'disparoE', x: e.x, z: e.z, cual: e.tipo }); }
        }
        if (D.mina) { // Sembrador: suelta minas cada cierto tiempo
          e.t1 -= h;
          if (e.t1 <= 0 && d < 40) {
            e.t1 = D.mina.cada; this.minas.push({ id: this.sigId++, x: e.x, z: e.z, vida: D.mina.vida, arma: D.mina.arma, dano: D.mina.dano * fd.dano, radio: D.mina.radio });
            if (this.minas.length > D.mina.max * (1 + this.escenariosCompletados * 0.5)) this.minas.shift();
            this.fx({ tipo: 'mina', x: e.x, z: e.z });
          }
        }
        if (D.cuerpo) { // el cuerpo del gusano sigue a la cabeza (cada segmento a una distancia fija del anterior)
          let px = e.x, pz = e.z;
          for (const sg of e.seg) {
            const ddx = px - sg.x, ddz = pz - sg.z, dd = Math.hypot(ddx, ddz);
            if (dd > D.cuerpo.paso) { sg.x = px - (ddx / dd) * D.cuerpo.paso; sg.z = pz - (ddz / dd) * D.cuerpo.paso; }
            this.empujar(sg, D.cuerpo.radio * 0.8); px = sg.x; pz = sg.z;
          }
        }
        if (D.jefe) {
          e.t1 -= h; e.t2 -= h;
          if (e.t1 <= 0) { e.t1 = D.invoca.cada; for (let i = 0; i < D.invoca.cantidad; i++) this.crear(D.invoca.tipo || 'dron', e.x + (this.rng.siguiente() - 0.5) * 6, e.z + (this.rng.siguiente() - 0.5) * 6); this.fx({ tipo: 'invoca', x: e.x, z: e.z }); }
          if (e.t2 <= 0) {
            e.t2 = D.rafaga.cada * (e.hp < e.hpMax * 0.4 ? 0.7 : 1);
            const r = D.rafaga, off = this.rng.siguiente() * 6.28;
            const c = D.canones, esc = e.mini ? 0.8 : 1;
            for (let i = 0; i < r.balas; i++) {
              const a = off + (i * Math.PI * 2) / r.balas;
              // cada bala sale del cañón más cercano a su dirección (el patrón y el daño no cambian)
              const k = Math.round((a - c.fase) / (Math.PI * 2 / c.n)), ac = c.fase + k * (Math.PI * 2 / c.n);
              this.balasE.push({ x: e.x + Math.cos(ac) * c.radio * esc, z: e.z + Math.sin(ac) * c.radio * esc, vx: Math.cos(a) * r.vel, vz: Math.sin(a) * r.vel, dano: r.dano * fd.dano, vida: 4 });
            }
            this.fx({ tipo: 'rafaga', x: e.x, z: e.z });
          }
        }
      }
      if (d < D.radio + 0.9) this.herir(e.dano, e.x, e.z);
      if (D.cuerpo) for (const sg of e.seg) if (Math.hypot(sg.x - j.x, sg.z - j.z) < D.cuerpo.radio + 0.9) { this.herir(e.dano, sg.x, sg.z); break; }
    }
    this.lentoJ = lento; // las redes del Tejedor ralentizan a la nave en el siguiente instante
    this.moverMinas(h);
    // separación entre enemigos (rejilla)
    const cel = new Map();
    for (const e of this.enemigos) { const k = `${Math.floor(e.x / 3)},${Math.floor(e.z / 3)}`; (cel.get(k) || cel.set(k, []).get(k)).push(e); }
    for (const [k, lista] of cel) {
      const [cx, cz] = k.split(',').map(Number);
      for (let ax = -1; ax <= 1; ax++) for (let az = -1; az <= 1; az++) {
        const otra = cel.get(`${cx + ax},${cz + az}`);
        if (!otra) continue;
        for (const a of lista) for (const b of otra) {
          if (a.id >= b.id) continue;
          const dx = b.x - a.x, dz = b.z - a.z, m = (a.def.radio + b.def.radio) * 0.8, d2 = dx * dx + dz * dz;
          if (d2 < m * m && d2 > 1e-6) {
            const d = Math.sqrt(d2), p = (m - d) * 0.5, wa = a.def.jefe ? 0 : 1, wb = b.def.jefe ? 0 : 1;
            a.x -= (dx / d) * p * wa; a.z -= (dz / d) * p * wa; b.x += (dx / d) * p * wb; b.z += (dz / d) * p * wb;
          }
        }
      }
    }
    for (const e of this.enemigos) { this.empujar(e, e.def.radio); const rr = Math.hypot(e.x, e.z), lm = this.escenario.radio + 9; if (rr > lm) { e.x *= lm / rr; e.z *= lm / rr; } }
  }

  moverMinas(h) {
    const j = this.jugador;
    for (const m of this.minas) {
      m.vida -= h; m.arma -= h;
      if (m.arma <= 0 && Math.hypot(m.x - j.x, m.z - j.z) < m.radio) { this.herir(m.dano, m.x, m.z); m.vida = 0; this.fx({ tipo: 'minaFin', x: m.x, z: m.z, boom: true }); }
      else if (m.vida <= 0) this.fx({ tipo: 'minaFin', x: m.x, z: m.z, boom: false });
    }
    this.minas = this.minas.filter((m) => m.vida > 0);
  }
  // ¿el punto (x, z) con radio r toca a este enemigo? (cabeza y, en el gusano, también su cuerpo)
  toca(e, x, z, r) {
    if (Math.hypot(e.x - x, e.z - z) < e.def.radio + r) return true;
    if (e.seg) for (const sg of e.seg) if (Math.hypot(sg.x - x, sg.z - z) < e.def.cuerpo.radio + r) return true;
    return false;
  }

  // Dirección de avance que rodea los obstáculos (esquiva por el lado más cercano y mantiene ese lado)
  rodear(e, ux, uz) {
    const obs = this.escenario.obstaculos;
    if (!obs.length) return [ux, uz];
    let ax = 0, az = 0, bloqueado = false;
    for (const o of obs) {
      const dx = o.x - e.x, dz = o.z - e.z, R = o.r + e.def.radio + 1.4, mira = 5 + e.def.radio;
      const adelante = dx * ux + dz * uz;
      if (adelante <= 0 || adelante > R + mira) continue;
      const lateral = ux * dz - uz * dx;
      if (Math.abs(lateral) >= R) continue;
      bloqueado = true;
      if (!e.lado) e.lado = lateral >= 0 ? -1 : 1;
      const w = 1 - adelante / (R + mira);
      ax += -uz * e.lado * (0.6 + 1.6 * w); az += ux * e.lado * (0.6 + 1.6 * w);
    }
    if (!bloqueado) { e.lado = 0; return [ux, uz]; }
    const nx = ux + ax, nz = uz + az, l = Math.hypot(nx, nz) || 1;
    return [nx / l, nz / l];
  }

  // Los proyectiles (del jugador y de los enemigos) se detienen en los obstáculos; riel, pulso y órbitas son energía y los atraviesan.
  bloqueada(b) {
    for (const o of this.escenario.obstaculos) if ((b.x - o.x) ** 2 + (b.z - o.z) ** 2 < (o.r * 0.95) ** 2) return true;
    return false;
  }

  moverBalas(h) {
    const j = this.jugador;
    for (const b of this.balas) {
      b.x += b.vx * h; b.z += b.vz * h; b.vida -= h;
      for (const e of this.enemigos) {
        if (e.automata.estado === 'Destruido') continue;
        if (this.toca(e, b.x, b.z, 0.45)) {
          let dm = b.dano;
          if (e.def.escudo) { // escudo frontal: los disparos que llegan de frente casi no hacen daño (hay que rodearlo o usar pulso/órbitas)
            const bx = b.x - e.x, bz = b.z - e.z, bl = Math.hypot(bx, bz) || 1;
            if ((bx * e.fx + bz * e.fz) / bl > Math.cos(e.def.escudo.arco / 2)) { dm *= e.def.escudo.reduce; if ((e.escT = (e.escT || 0)) <= this.tiempo) { e.escT = this.tiempo + 0.15; this.fx({ tipo: 'escudoE', x: b.x, z: b.z }); } }
          }
          this.danar(e, dm); b.vida = 0; break;
        }
      }
    }
    for (const b of this.balas) if (b.vida > 0) { if (this.bloqueada(b)) b.vida = 0; else for (const m of this.minas) if (m.vida > 0 && Math.hypot(m.x - b.x, m.z - b.z) < 1.0) { m.vida = 0; b.vida = 0; this.fx({ tipo: 'minaFin', x: m.x, z: m.z, boom: false }); break; } }
    this.minas = this.minas.filter((m) => m.vida > 0);
    this.balas = this.balas.filter((b) => b.vida > 0);
    for (const b of this.balasE) {
      b.x += b.vx * h; b.z += b.vz * h; b.vida -= h;
      if (Math.hypot(b.x - j.x, b.z - j.z) < 1.1) { if (this.herir(b.dano, b.x - b.vx * 0.05, b.z - b.vz * 0.05)) b.vida = 0; }
    }
    for (const b of this.balasE) if (b.vida > 0 && this.bloqueada(b)) b.vida = 0;
    this.balasE = this.balasE.filter((b) => b.vida > 0);
  }

  moverGemas(h) {
    const j = this.jugador, im = NAVE_CFG.iman * j.mods.iman;
    const sobrantes = [];
    for (const g of this.gemas) {
      const d = Math.hypot(j.x - g.x, j.z - g.z);
      if (d < im || g.v0 > 0) {
        g.v0 = Math.min(40, (g.v0 || 8) + 40 * h);
        g.x += ((j.x - g.x) / (d || 1)) * g.v0 * h; g.z += ((j.z - g.z) / (d || 1)) * g.v0 * h;
      }
      if (d < 1.2) { this.ganarXp(g.v); this.fx({ tipo: 'recoger' }); } else sobrantes.push(g);
    }
    this.gemas = sobrantes;
  }

  avanzar(dt, ritmoMejora = SELECTOR.lentitud) {
    if (this.pausado) return;
    // durante la elección de mejora el combate sigue, pero más lento (se recupera suavemente al cerrar)
    this.escalaTiempo += ((this.fase === 'mejora' ? ritmoMejora : 1) - this.escalaTiempo) * Math.min(1, dt * SELECTOR.suavidad);
    this.acum += dt * this.velocidad * this.escalaTiempo;
    let n = 0;
    while (this.acum >= PASO && n++ < 240) { this.paso(PASO); this.acum -= PASO; }
  }

  orbitasPos() {
    const j = this.jugador, n = j.armas.orbitas;
    if (!n) return [];
    const s = statsArma.orbitas(n, j.mods);
    return Array.from({ length: s.cantidad }, (_, i) => { const a = j.orbAng + (i * Math.PI * 2) / s.cantidad; return { x: j.x + Math.cos(a) * s.radio, z: j.z + Math.sin(a) * s.radio }; });
  }

  informe() {
    const s = this.stats, j = this.jugador, total = this.totalBajas();
    const score = total * 10 + Math.floor(this.tiempo) * 2 + j.nivel * 50 + (this.fase === 'victoria' ? 1000 : 0);
    return { resultado: this.fase, tiempo: this.tiempo, oleada: this.oleada, nivel: j.nivel, bajas: { ...s.bajas }, totalBajas: total, danoRecibido: Math.round(s.danoRecibido), esquives: s.esquives, armas: { ...j.armas }, escenarios: this.escenariosCompletados, mejoras: [...s.mejoras], porOleada: s.porOleada, puntos: score };
  }
}
