import { registrarFinal } from './Pilotos.js';
// HUD en HTML y entrada del jugador: lee la simulación y le manda órdenes; no contiene reglas del juego.
import { ARMAS, OLEADAS } from '../juego/config.js';
import { NAVE } from '../sed/modelos.js';
import { GrafoAutomata } from './GrafoAutomata.js';
import { Minimapa } from './minimapa.js';
import { icono } from './iconos.js';
import { SELECTOR, HERENCIA } from '../juego/config.js';

const $ = (id) => document.getElementById(id);
const POS = { Intacta: [50, 60], Danada: [180, 60], Critica: [310, 60], Destruida: [310, 150] };
const COL = { Intacta: '#00f0ff', Danada: '#ffd400', Critica: '#ff7a1a', Destruida: '#ff1f3d' };

const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

const otros = (b) => Object.keys(b).filter((k) => !['dron', 'enjambre', 'asteroide', 'interceptor', 'nodriza'].includes(k)).reduce((a, k) => a + (b[k] || 0), 0);
export class Hud {
  constructor(sim, escena, sonido) {
    this.sim = sim; this.escena = escena; this.sonido = sonido;
    this.acum = 0; this.teclas = new Set(); this.joy = null; this.toastT = null; this.pistaT = null;
    this.grafo = new GrafoAutomata($('grafo'), NAVE, POS, COL);
    this.mapa = new Minimapa($('minimapa'), sim);
    this.armar();
    this.vincular(sim);
  }

  get movil() { return document.documentElement.dataset.modo === 'celular'; }

  vincular(sim) {
    this.limpiarEntrada();
    this.sim = sim; if (this.mapa) this.mapa.vincular(sim); this.armasHtml = ''; this.cartasHtml = '';
    $('hud').classList.remove('en-pausa');
    $('log').innerHTML = ''; this.bloqueo = false; clearTimeout(this.trBandeja); this.cerrarBandeja(true);
    for (const id of ['fundido', 'escenario-titulo', 'cuenta']) $(id).classList.remove('on');
    sim.on('log', (l) => this.linea(l));
    sim.on('cambio', (c) => this.alCambio(c));
    if (!this.movil) this.pista('WASD para moverte · ESPACIO para esquivar · tus armas disparan solas', 7000);
    this.dibujar();
  }

  armar() {
    $('b-lab').onclick = () => this.lab(); $('b-pausa').onclick = () => this.pausa();
    $('b-sonido').onclick = () => { $('b-sonido').textContent = this.sonido.alternar() ? '🔇' : '🔊'; };
    $('b-bloom').onclick = () => this.brillo(); $('b-ayuda').onclick = () => this.ayuda(true); $('b-cerrar-ayuda').onclick = () => this.ayuda(false);
    $('b-esq-tactil').onpointerdown = (e) => { e.preventDefault(); if (!this.sim.pausado && this.sim.activa) this.sim.pedirEsquive(); };
    const MOV = { w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1], a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0] };
    const actualizarEntrada = () => {
      if (this.joy) return;
      let x = 0, z = 0;
      for (const k of this.teclas) if (MOV[k]) { x += MOV[k][0]; z += MOV[k][1]; }
      const l = Math.hypot(x, z) || 1; this.sim.entrada = { x: x / l, z: z / l };
    };
    window.addEventListener('keydown', (e) => {
      if (!$('titulo').classList.contains('oculto') || document.querySelector('dialog[open]')) return;
      const k = e.key.toLowerCase();
      if (MOV[k] || k === ' ') e.preventDefault();
      if (e.repeat) return;
      if (MOV[k]) { this.teclas.add(k); actualizarEntrada(); }
      else if (k === ' ') this.sim.pedirEsquive();
      else if (['1', '2', '3'].includes(k) && this.sim.eligiendo) { const o = this.sim.opciones[Number(k) - 1]; if (o) this.elegir(o.id); }
      else if (k === 'p' || k === 'escape') this.pausa(); else if (k === 'l') this.lab(); else if (k === 'm') $('b-sonido').click();
      else if (k === 'q') this.brillo(); else if (k === 'h') this.ayuda($('ayuda').classList.contains('oculto'));
    });
    window.addEventListener('keyup', (e) => { this.teclas.delete(e.key.toLowerCase()); actualizarEntrada(); });
    const zona = $('joy'), base = $('joy-base'), punta = $('joy-punta');
    zona.addEventListener('pointerdown', e => {
      if (this.joy || !this.movil || this.sim.pausado || !this.sim.activa) return;
      e.preventDefault();
      zona.setPointerCapture(e.pointerId);
      const r = zona.getBoundingClientRect();
      this.joy = { id: e.pointerId, x: e.clientX, y: e.clientY };
      base.style.left = `${e.clientX - r.left}px`;
      base.style.top = `${e.clientY - r.top}px`;
      zona.classList.add('activo');
    });
    zona.addEventListener('pointermove', e => {
      if (e.pointerId !== this.joy?.id) return;
      const dx = e.clientX - this.joy.x, dy = e.clientY - this.joy.y;
      const distancia = Math.hypot(dx, dy), escala = 1 / Math.max(29, distancia);
      this.sim.entrada = distancia < 4 ? { x: 0, z: 0 } : { x: dx * escala, z: dy * escala };
      punta.style.transform = `translate(${dx * escala * 22}px, ${dy * escala * 22}px)`;
    });
    for (const evento of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      zona.addEventListener(evento, e => { if (e.pointerId === this.joy?.id) this.limpiarEntrada(); });
    }
    // Solo cuentan los dedos que comenzaron sobre el campo, fuera de los controles.
    const campo = this.escena.renderer.domElement;
    let pellizco = null;
    const ajustarCamara = e => {
      const dedos = e.targetTouches;
      if (!this.movil || dedos.length !== 2 || $('hud').classList.contains('oculto')) {
        pellizco = null;
        return;
      }
      const [a, b] = dedos;
      const distancia = Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY));
      if (!pellizco || e.type !== 'touchmove') {
        pellizco = { distancia, zoom: this.escena.zoom };
        return;
      }
      this.escena.zoom = Math.max(1, Math.min(1.4, pellizco.zoom * pellizco.distancia / distancia));
    };
    for (const evento of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
      campo.addEventListener(evento, ajustarCamara, { passive: true });
    }
    const interrumpir = () => {
      this.limpiarEntrada();
      if (this.movil && !$('hud').classList.contains('oculto') && !this.sim.pausado) this.pausa();
    };
    window.addEventListener('blur', interrumpir);
    document.addEventListener('visibilitychange', () => { if (document.hidden) interrumpir(); });
    matchMedia('(orientation: portrait)').addEventListener('change', e => {
      if (e.matches && this.movil) interrumpir();
    });

  }

  limpiarEntrada() {
    const id = this.joy?.id, zona = $('joy');
    this.joy = null;
    if (id != null && zona.hasPointerCapture(id)) zona.releasePointerCapture(id);
    zona.classList.remove('activo');
    $('joy-base').style.left = $('joy-base').style.top = $('joy-punta').style.transform = '';
    this.teclas.clear();
    this.sim.entrada = { x: 0, z: 0 };
  }

  pausa() {
    if (!this.sim.activa && this.sim.fase !== 'transicion' && !this.sim.pausado) return;
    this.limpiarEntrada();
    this.sim.pausado = !this.sim.pausado;
    $('hud').classList.toggle('en-pausa', this.sim.pausado);
    if (!this.sim.pausado && this.movil) $('lab').classList.add('oculto');
    $('b-pausa').textContent = this.sim.pausado ? '▶' : '⏸';
    this.pista(this.sim.pausado ? (this.movil ? 'Pausa · toca ▶ para continuar' : 'PAUSA — P para continuar') : '');
  }
  lab() { $('lab').classList.toggle('oculto'); }
  brillo() { this.escena.setBloom(!this.escena.bloomActivo); $('b-bloom').style.opacity = this.escena.bloomActivo ? 1 : 0.45; }
  ayuda(v) { $('ayuda').classList.toggle('oculto', !v); }

  linea(l) {
    const d = document.createElement('div'); d.className = l.tipo; d.textContent = l.texto;
    const c = $('log'); c.appendChild(d); while (c.children.length > 4) c.removeChild(c.firstChild);
    setTimeout(() => d.remove(), 7000);
  }
  pista(t, ms = 0) {
    const e = $('pista'); e.style.display = t ? 'block' : 'none'; e.textContent = t || '';
    clearTimeout(this.pistaT); if (t && ms) this.pistaT = setTimeout(() => { e.style.display = 'none'; }, ms);
  }
  destello() { const f = $('flash'); f.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove('on'))); }

  alCambio(c) {
    const t = c.tipo;
    if (['derrota', 'victoria', 'transicion', 'escenario'].includes(t)) this.limpiarEntrada();
    if (t === 'opciones') { clearTimeout(this.trBandeja); this.trBandeja = setTimeout(() => this.mostrarMejoras(), this.bloqueo ? 280 : 0); }
    else if (t === 'mejora') { this.marcar(c.id); this.avisar(c.opcion); this.bloqueo = true; }
    else if (t === 'sigue') { clearTimeout(this.trBandeja); this.trBandeja = setTimeout(() => this.cerrarBandeja(), this.bloqueo ? 280 : 0); }
    else if (t === 'victoria' || t === 'derrota') { clearTimeout(this.trBandeja); this.cerrarBandeja(true); $('fundido').classList.remove('on'); setTimeout(() => this.fin(), t === 'victoria' ? 1500 : 1100); }
    else if (t === 'transicion') { $('fundido').classList.add('on'); this.pista('¡Escenario superado!', 2500); }
    else if (t === 'escenario') {
      const e = c.escenario, tt = $('escenario-titulo');
      tt.querySelector('b').textContent = e.nombre; tt.style.setProperty('--ac', e.visual.acento); tt.classList.add('on');
      const nv = c.nave; $('nave-linea').innerHTML = nv ? `NAVE: <b>${nv.nombre.toUpperCase()}</b> · ${nv.rol}<br><span>${nv.nota}</span><br><em>Elige ${HERENCIA.elecciones} mejoras de tu nave anterior para llevarte</em>` : '';
      $('fundido').classList.remove('on');
    }
    else if (t === 'cuenta') {
      const el = $('cuenta');
      if (c.n > 0) { el.textContent = c.n; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
      else { el.classList.remove('on'); $('escenario-titulo').classList.remove('on'); }
    }
  }

  // ── selector de mejoras ─────────────────────────────────────────────────────────────────────
  elegir(id) {
    if (this.sim.pausado || this.bloqueo || !this.sim.eligiendo) return;
    if (!this.movil && performance.now() - (this.abiertaT || 0) < SELECTOR.guardia * 1000) return; // evita elecciones accidentales al abrirse
    this.sim.elegirMejora(id);
  }
  marcar(id) { document.querySelectorAll('#m-cartas .carta').forEach((c) => c.classList.add(c.dataset.id === id ? 'elegida' : 'otra')); }
  avisar(op) {
    if (!op) return;
    const j = this.sim.jugador, p = this.escena.pantalla(j.x, j.z, 3.2), a = $('aviso-mejora');
    a.textContent = op.beneficio; a.style.color = op.css; a.style.left = `${p.x}px`; a.style.top = `${p.y}px`;
    a.classList.remove('on'); void a.offsetWidth; a.classList.add('on');
  }
  cerrarBandeja(ya = false) {
    const b = $('bandeja'); this.cartasHtml = ''; this.bloqueo = false;
    if (ya || b.classList.contains('oculto')) { b.classList.add('oculto'); b.classList.remove('sale'); return; }
    b.classList.add('sale'); clearTimeout(this.trSale); this.trSale = setTimeout(() => { b.classList.add('oculto'); b.classList.remove('sale'); }, 220);
  }

  mostrarMejoras() {
    const s = this.sim;
    if (!s.eligiendo) return;
    clearTimeout(this.trSale); // si la bandeja anterior se estaba cerrando, que no esconda la nueva
    this.sonido.tocar('nivel'); this.pista('');
    const cont = $('m-cartas'), esc = (t) => String(t).replace(/</g, '&lt;');
    cont.innerHTML = s.opciones.map((o, i) => `
      <button type="button" class="carta" data-id="${o.id}" style="--c:${o.css}">
        <span class="cabecera"><span class="ico">${icono(o.icono)}</span><kbd>${i + 1}</kbd></span>
        <strong class="nombre">${esc(this.movil && o.id.startsWith('p:') ? o.beneficio : o.titulo)}</strong>
        <span class="ben">${esc(o.beneficio)}</span>
        ${o.nota ? `<span class="nota">${esc(o.nota)}</span>` : ''}
        <span class="det">${esc(o.detalle || o.desc || '')}</span>
      </button>`).join('');
    cont.querySelectorAll('.carta').forEach(carta => {
      let dedo = null;
      carta.onpointerdown = e => {
        if (this.movil && e.pointerType === 'touch' && dedo === null) {
          dedo = e.pointerId;
          carta.setPointerCapture(dedo);
        }
      };
      carta.onpointerup = e => {
        if (e.pointerId !== dedo) return;
        dedo = null;
        if (carta.contains(document.elementFromPoint(e.clientX, e.clientY))) this.elegir(carta.dataset.id);
      };
      carta.onpointercancel = carta.onlostpointercapture = e => {
        if (e.pointerId === dedo) dedo = null;
      };
      carta.onclick = e => {
        if (this.movil && (e.pointerType === 'touch' || e.sourceCapabilities?.firesTouchEvents)) return;
        this.elegir(carta.dataset.id);
      };
    });
    const b = $('bandeja'); b.classList.remove('oculto', 'sale'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
    this.bloqueo = false; this.abiertaT = performance.now();
  }

  // ── pantalla final ──────────────────────────────────────────────────────────────────────────
  fin() {
    const inf = this.sim.informe(), v = inf.resultado === 'victoria';
    let mejor = 0;
    try { mejor = Number(localStorage.getItem('orbita9-mejor') || 0); if (inf.puntos > mejor) { mejor = inf.puntos; localStorage.setItem('orbita9-mejor', String(mejor)); inf.record = true; } } catch { /* sin almacenamiento */ }
    const filas = inf.porOleada.map((o) => `<tr><td>${o.n}</td><td>${o.bajas}</td><td>${o.dano}</td></tr>`).join('');
    const armas = Object.entries(inf.armas).map(([k, n]) => `${ARMAS[k].nombre} ${n}`).join(' · ');
    const p = $('fin');
    p.className = `pantalla ${v ? 'victoria' : 'derrota'}`;
    p.innerHTML = `<div class="caja-titulo" style="max-width:820px">
      <div class="sub">${v ? 'MISIÓN CUMPLIDA' : 'FIN DEL VIAJE'}</div>
      <h2>${v ? 'VICTORIA · LA MATRIZ CAYÓ' : `DERROTA · LLEGASTE A LA OLEADA ${inf.oleada}`}</h2>
      <div class="fin-grid">
        <div><b>${inf.puntos}</b><span>PUNTOS${inf.record ? ' · ¡RÉCORD!' : ''}</span></div><div><b>${inf.totalBajas}</b><span>ENEMIGOS DESTRUIDOS</span></div>
        <div><b>${fmt(inf.tiempo)}</b><span>TIEMPO</span></div><div><b>${inf.nivel}</b><span>NIVEL</span></div>
        <div><b>${inf.oleada}/${OLEADAS}</b><span>OLEADA</span></div><div><b>${inf.esquives}</b><span>ESQUIVES</span></div>
        <div><b>${inf.danoRecibido}</b><span>DAÑO RECIBIDO</span></div><div><b>${mejor}</b><span>MEJOR PUNTAJE</span></div>
      </div>
      <p class="fin-armas">Armas: ${armas}</p>
      <p class="nota">Escenarios superados: ${inf.escenarios} · Bajas: ${inf.bajas.dron} centinelas · ${inf.bajas.enjambre} avispas · ${inf.bajas.asteroide} bastiones · ${inf.bajas.interceptor} orbes · ${inf.bajas.nodriza} matrices · ${otros(inf.bajas)} otros (minas, jefes y criaturas de otros mapas)</p>
      <table class="fin-tabla"><tr><th>Oleada</th><th>Bajas</th><th>Daño recibido</th></tr>${filas}</table>
      <div class="fin-botones"><button id="f-jugar" class="b-gran">↻ JUGAR DE NUEVO</button><button id="f-json">⬇ Informe (JSON)</button></div></div>`;
    registrarFinal(inf.puntos, p.querySelector('.fin-botones'));
    $('f-jugar').onclick = () => this.alReiniciar && this.alReiniciar();
    $('f-json').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(inf, null, 2)], { type: 'application/json' })); a.download = 'informe-orbita9.json'; a.click(); };
  }

  // ── pintar ──────────────────────────────────────────────────────────────────────────────────
  actualizar(dt) {
    // red de seguridad: si el juego espera una elección, las cartas tienen que verse siempre
    if (this.sim.eligiendo && $('bandeja').classList.contains('oculto') && !this.bloqueo) this.mostrarMejoras();
    this.mapa.actualizar(dt); this.acum += dt; if (this.acum >= 0.08) { this.acum = 0; this.dibujar(); } }

  dibujar() {
    const s = this.sim, j = s.jugador;
    const f = Math.max(0, j.hp) / j.hpMax;
    const v = $('h-vida'); v.style.width = `${f * 100}%`; v.style.background = f > 0.66 ? '#00f0ff' : f > 0.33 ? '#ffd400' : '#ff3b5c';
    $('h-hp').textContent = Math.ceil(j.hp); $('h-nivel').textContent = `${s.nave.nombre.toUpperCase()} · NIVEL ${j.nivel} · ETAPA ${s.etapa()}`;
    $('h-xp').style.width = `${(j.xp / j.xpSig) * 100}%`;
    $('h-escenario').textContent = s.escenario.nombre;
    $('h-oleada').textContent = `OLEADA ${s.oleada}/${OLEADAS}`; $('h-tiempo').textContent = fmt(s.tiempo);
    const jf = $('jefe-caja'); jf.classList.toggle('oculto', !s.jefe);
    if (s.jefe) { const nm = jf.firstElementChild, tx = (s.jefe.def.nombre || 'JEFE').toUpperCase(); if (nm.textContent !== tx) nm.textContent = tx; }
    if (s.jefe) $('h-jefe').style.width = `${Math.max(0, (s.jefe.hp / s.jefe.hpMax) * 100)}%`;
    const cargaRepulsor = j.cd.repulsor > 0.2 ? fmt(Math.ceil(j.cd.repulsor)) : 'listo';
    const armas = Object.entries(j.armas).map(([k, n]) => `<div class="arma" style="--c:${ARMAS[k].css}"><b>${ARMAS[k].icono}</b><small>${ARMAS[k].nombre} ${k === 'repulsor' ? cargaRepulsor : n}</small></div>`).join('');
    if (armas !== this.armasHtml) { $('armas').innerHTML = armas; this.armasHtml = armas; }
    const e = s.energia();
    const cargas = Array.from({ length: e.maximo }, (_, i) => `<i class="${i < e.cargas ? 'on' : 'rec'}"></i>`).join('');
    if ($('cargas').dataset.h !== cargas) { $('cargas').innerHTML = cargas; $('cargas').dataset.h = cargas; }
    if (!$('lab').classList.contains('oculto')) this.pintarLab(e);
  }

  pintarLab(e) {
    const s = this.sim, j = s.jugador;
    this.grafo.actualizar(j.automata.estado);
    const act = j.automata.eventosActivos();
    $('sel-info').innerHTML = `Estado: <b style="color:${COL[j.automata.estado]}">${j.automata.estado}</b> · vida <b>${Math.ceil(j.hp)}</b>/${j.hpMax}<br>Eventos habilitados: ${act.join(', ') || '—'}`;
    const html = Array.from({ length: e.maximo }, (_, i) => `<i class="${i < e.cargas ? 'libre' : 'riel'}"></i>`).join('');
    if ($('fichas').dataset.h !== html) { $('fichas').innerHTML = html; $('fichas').dataset.h = html; }
    $('marcado').innerHTML = `M = (Carga <b>${e.cargas}</b>, Recargando <b>${e.recargando}</b>)<br>Carga + Recargando = ${e.cargas} + ${e.recargando} = <b class="${e.invariante ? 'lima' : 'mag'}">${e.cargas + e.recargando}</b> = C ${e.invariante ? '✔' : '✘'}`;
    const t = (n) => `<span class="${s.red.habilitada(n) ? 'si' : 'no'}">${n} ${s.red.habilitada(n) ? '✔' : '✘'}</span>`;
    $('trans').innerHTML = t('t_esquivar') + t('t_recargar');
    const por = {}; for (const en of s.enemigos) { const k = `${en.def.nombre}: ${en.automata.estado}`; por[k] = (por[k] || 0) + 1; }
    $('enem').innerHTML = Object.entries(por).map(([k, n]) => `${k} × <b>${n}</b>`).join('<br>') || '—';
  }
}
