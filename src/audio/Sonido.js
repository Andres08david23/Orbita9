// Sonidos sintetizados con WebAudio (sin archivos). Se activa tras el primer clic del usuario.
export class Sonido {
  constructor() { this.ctx = null; this.silencio = false; this.ultimo = {}; }
  iniciar() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.maestro = this.ctx.createGain();
      this.maestro.gain.value = 0.28;
      this.maestro.connect(this.ctx.destination);
      const n = this.ctx.sampleRate;
      this.ruido = this.ctx.createBuffer(1, n, n);
      const d = this.ruido.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.zumbido();
    } catch { this.ctx = null; }
  }
  alternar() {
    this.silencio = !this.silencio;
    if (this.maestro) this.maestro.gain.value = this.silencio ? 0 : 0.28;
    return this.silencio;
  }
  zumbido() { // ambiente grave del reactor
    const o = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.value = 55; o2.type = 'sine'; o2.frequency.value = 55.7;
    g.gain.value = 0.06; o.connect(g); o2.connect(g); g.connect(this.maestro); o.start(); o2.start();
  }
  nota(f0, f1, dur, tipo = 'sine', vol = 0.3, retraso = 0) {
    const c = this.ctx, t = c.currentTime + retraso;
    const o = c.createOscillator(), g = c.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.maestro); o.start(t); o.stop(t + dur + 0.02);
  }
  soplo(dur, vol = 0.3, filtro = 800) {
    const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.ruido;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(filtro, t); f.frequency.exponentialRampToValueAtTime(80, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.maestro); s.start(t); s.stop(t + dur);
  }
  // evita saturar: máximo un sonido del mismo tipo cada 45 ms
  tocar(tipo, extra) {
    if (!this.ctx || this.silencio) return;
    const ahora = performance.now();
    if (ahora - (this.ultimo[tipo] || 0) < 45) return;
    this.ultimo[tipo] = ahora;
    switch (tipo) {
      case 'laser': this.nota(1500, 500, 0.1, 'square', 0.07); break;
      case 'pulso': this.nota(300, 70, 0.4, 'sawtooth', 0.2); this.soplo(0.25, 0.12, 2500); break;
      case 'riel': this.nota(120, 40, 0.5, 'sawtooth', 0.35); this.nota(2400, 300, 0.25, 'square', 0.1); this.soplo(0.4, 0.25, 4000); break;
      case 'explosion': if (extra === 'nodriza' || extra === 'coloso') { this.soplo(1.8, 0.7, 1200); this.nota(90, 25, 1.6, 'sawtooth', 0.4); } else this.soplo(extra === 'asteroide' ? 0.5 : 0.28, 0.35, 1800); break;
      case 'emp': this.nota(900, 200, 0.3, 'triangle', 0.18); break;
      case 'falla': this.nota(400, 60, 0.7, 'sawtooth', 0.3); this.soplo(0.5, 0.25, 3000); break;
      case 'construir': this.nota(440, 880, 0.12, 'triangle', 0.25); this.nota(880, 1320, 0.14, 'triangle', 0.2, 0.1); break;
      case 'vender': this.nota(660, 330, 0.18, 'triangle', 0.22); break;
      case 'oleada': this.nota(110, 220, 0.9, 'sawtooth', 0.28); this.nota(165, 330, 0.9, 'sawtooth', 0.2, 0.15); break;
      case 'ok': this.nota(520, 780, 0.16, 'triangle', 0.22); this.nota(780, 1040, 0.2, 'triangle', 0.2, 0.12); break;
      case 'onda': this.nota(80, 400, 0.6, 'sawtooth', 0.35); this.soplo(0.7, 0.4, 3000); break;
      case 'esquive': this.nota(300, 1200, 0.18, 'sawtooth', 0.18); this.soplo(0.15, 0.15, 5000); break;
      case 'nivel': [440, 660, 880].forEach((f, i) => this.nota(f, f * 1.5, 0.25, 'triangle', 0.22, i * 0.09)); break;
      case 'recoger': this.nota(900 + Math.random() * 300, 1400, 0.06, 'sine', 0.08); break;
      case 'carga': this.nota(500, 900, 0.1, 'triangle', 0.12); break;
      case 'jefe': this.nota(70, 40, 1.4, 'sawtooth', 0.4); this.nota(75, 45, 1.4, 'square', 0.15); break;
      case 'error': this.nota(200, 120, 0.2, 'square', 0.15); break;
      case 'golpe': this.nota(140, 50, 0.3, 'sawtooth', 0.35); break;
      case 'victoria': [523, 659, 784, 1046].forEach((f, i) => this.nota(f, f, 0.35, 'triangle', 0.25, i * 0.15)); break;
      case 'derrota': [392, 330, 262, 196].forEach((f, i) => this.nota(f, f * 0.9, 0.5, 'sawtooth', 0.25, i * 0.22)); break;
      default: break;
    }
  }
}
