// Dibuja un autómata como grafo SVG y resalta el estado actual.
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a = {}, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; return e; };
const W = 70, H = 26;

function borde(c, d) {
  const dx = d[0] - c[0], dy = d[1] - c[1];
  const k = Math.min((W / 2) / Math.abs(dx || 1e-9), (H / 2) / Math.abs(dy || 1e-9));
  return [c[0] + dx * k, c[1] + dy * k];
}

export class GrafoAutomata {
  constructor(svg, modelo, POS, COLOR) {
    this.svg = svg; this.modelo = modelo; this.nodos = {}; this.arcos = [];
    const defs = el('defs');
    for (const [id, col] of [['f', '#4a5fb0'], ['fc', '#00c8d8'], ['fa', '#ffffff']]) {
      const m = el('marker', { id: `ar-${id}`, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
      m.appendChild(el('path', { d: 'M0,0 L8,4 L0,8 z', fill: col })); defs.appendChild(m);
    }
    svg.appendChild(defs);
    const ctrl = (ev) => modelo.eventos.find((e) => e.id === ev).controlable;
    for (const [de, ev, a] of modelo.transiciones) {
      const p = POS[de], q = POS[a], s = borde(p, q), e = borde(q, p);
      const mx = (s[0] + e[0]) / 2, my = (s[1] + e[1]) / 2, nx = -(e[1] - s[1]), ny = e[0] - s[0], L = Math.hypot(nx, ny) || 1;
      const cx = mx + (nx / L) * 24, cy = my + (ny / L) * 24;
      const c = ctrl(ev);
      const path = el('path', { d: `M${s[0]},${s[1]} Q${cx},${cy} ${e[0]},${e[1]}`, class: `arco ${c ? 'con' : 'unc'}`, 'marker-end': `url(#ar-${c ? 'fc' : 'f'})` });
      const txt = el('text', { x: (s[0] + 2 * cx + e[0]) / 4, y: (s[1] + 2 * cy + e[1]) / 4 - 3, class: `etq ${c ? 'con' : ''}` }, ev + (c ? '*' : ''));
      svg.appendChild(path); svg.appendChild(txt);
      this.arcos.push({ de, ev, path, txt, ctrl: c });
    }
    for (const q of modelo.estados) {
      const g = el('g', { class: 'nodo' }); g.style.setProperty('--cn', COLOR[q]);
      g.appendChild(el('rect', { x: POS[q][0] - W / 2, y: POS[q][1] - H / 2, width: W, height: H, rx: 7 }));
      g.appendChild(el('text', { x: POS[q][0], y: POS[q][1] }, q));
      svg.appendChild(g); this.nodos[q] = g;
    }
    svg.appendChild(el('text', { x: 4, y: 184, class: 'etq', style: 'text-anchor:start' }, '* evento controlable (Σc)'));
  }

  actualizar(estado) {
    for (const q in this.nodos) this.nodos[q].classList.toggle('actual', q === estado);
    for (const a of this.arcos) {
      const act = a.de === estado;
      a.path.setAttribute('class', `arco ${a.ctrl ? 'con' : 'unc'}${act ? ' activo' : ''}`);
      a.path.setAttribute('marker-end', `url(#ar-${act ? 'fa' : a.ctrl ? 'fc' : 'f'})`);
    }
  }
}
