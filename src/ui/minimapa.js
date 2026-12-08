// Minimapa: dibuja en un canvas 2D la arena completa con orientación fija (arriba = -z, igual que la pantalla).
// Solo lee la simulación; no renderiza la escena 3D otra vez.
import { ARENA, ENEMIGOS } from '../juego/config.js';

// Convierte posición del mundo (x,z) a píxeles del minimapa. Fuera de la arena queda sobre el borde.
export function aMapa(x, z, radioMundo, tam, margen = 6) {
  const c = tam / 2, rp = c - margen, k = rp / radioMundo;
  let px = x * k, py = z * k;
  const d = Math.hypot(px, py);
  if (d > rp) { px *= rp / d; py *= rp / d; }
  return { x: c + px, y: c + py };
}
export const anguloFlecha = (dir) => Math.PI - dir;   // flecha dibujada apuntando arriba, girada hacia (sin dir, cos dir)

const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
export const MAPA = { fps: 20, borde: 'rgba(255,43,214,.55)', fondo: 'rgba(3,3,13,.62)', jugador: '#00f0ff', ordenTipos: ['dron', 'enjambre', 'asteroide', 'interceptor'] };

export class Minimapa {
  constructor(canvas, sim) { this.cv = canvas; this.ctx = canvas.getContext('2d'); this.sim = sim; this.acum = 0; this.t = 0; this.tam = 0; this.ajustar(); window.addEventListener('resize', () => this.ajustar()); }
  vincular(sim) { this.sim = sim; }
  ajustar() {
    const css = this.cv.clientWidth || 150, dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.cv.width = this.cv.height = Math.round(css * dpr); this.tam = css; this.dpr = dpr;
  }
  actualizar(dt) { this.t += dt; this.acum += dt; if (this.acum >= 1 / MAPA.fps) { this.acum = 0; this.dibujar(); } }
  dibujar() {
    const g = this.ctx, T = this.tam, s = this.sim, esc = s.escenario, R = esc ? esc.radio : ARENA.radio, c = T / 2;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, T, T);
    const rp = c - 6;
    g.fillStyle = MAPA.fondo; g.beginPath(); g.arc(c, c, c - 1, 0, 7); g.fill();
    g.strokeStyle = 'rgba(0,240,255,.12)'; g.lineWidth = 1; g.beginPath(); g.arc(c, c, rp * 0.5, 0, 7); g.stroke();
    g.strokeStyle = s.jefe ? 'rgba(255,60,60,.9)' : MAPA.borde; g.lineWidth = 2; g.beginPath(); g.arc(c, c, rp, 0, 7); g.stroke();
    // obstáculos sólidos del escenario actual: formas simples, apagadas, por debajo de los indicadores
    if (esc) { g.fillStyle = 'rgba(150,150,175,.28)'; g.strokeStyle = 'rgba(190,190,210,.35)'; g.lineWidth = 1;
      for (const o of esc.obstaculos) { const p = aMapa(o.x, o.z, R, T), rr = Math.max(1.5, (o.r / R) * (c - 6)); g.beginPath(); g.arc(p.x, p.y, rr, 0, 7); g.fill(); g.stroke(); } }
    const r = Math.max(1.6, T / 70);
    // enemigos pequeños (puntos): del color de cada tipo
    for (const e of s.enemigos) {
      if (e.def.jefe) continue;
      const p = aMapa(e.x, e.z, R, T), rr = e.tipo === 'asteroide' ? r * 1.5 : e.tipo === 'enjambre' ? r * 0.85 : r;
      g.fillStyle = hex(ENEMIGOS[e.tipo].color); g.beginPath(); g.arc(p.x, p.y, rr, 0, 7); g.fill();
    }
    // La Matriz: icono grande y reconocible (rombo con ojo), pulsa
    for (const e of s.enemigos) {
      if (!e.def.jefe) continue;
      const p = aMapa(e.x, e.z, R, T), q = r * 3.4 * (1 + 0.08 * Math.sin(this.t * 5));
      g.save(); g.translate(p.x, p.y); g.fillStyle = '#1d0a13'; const hc = '#' + (e.def.color || 0xff2b6d).toString(16).padStart(6, '0'); g.strokeStyle = hc; g.lineWidth = 2;
      g.beginPath(); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke();
      g.fillStyle = hc; g.beginPath(); g.arc(0, 0, q * 0.35, 0, 7); g.fill(); g.restore();
    }
    // jugador al final para que nunca lo tapen: flecha cian con la orientación de la nave
    const j = s.jugador, p = aMapa(j.x, j.z, R, T), a = r * 3;
    g.save(); g.translate(p.x, p.y); g.rotate(anguloFlecha(j.dir));
    g.fillStyle = MAPA.jugador; g.strokeStyle = '#03030d'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -a); g.lineTo(a * 0.75, a * 0.8); g.lineTo(0, a * 0.35); g.lineTo(-a * 0.75, a * 0.8); g.closePath(); g.stroke(); g.fill(); g.restore();
  }
}
