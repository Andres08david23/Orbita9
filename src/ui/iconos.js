// Iconos simples (SVG) de las tarjetas de mejora. Se pintan con el color de la tarjeta.
const P = {
  laser: '<polygon points="13,2 4,14 11,14 9,22 20,9 13,9"/>',
  pulso: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/>',
  orbitas: '<circle cx="12" cy="12" r="3" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-25 12 12)"/><circle cx="20" cy="7.4" r="2.2"/>',
  repulsor: '<circle cx="12" cy="12" r="3"/><path d="M12 8V2m-3 3 3-3 3 3M12 16v6m-3-3 3 3 3-3M8 12H2m3-3-3 3 3 3M16 12h6m-3-3 3 3-3 3" fill="none" stroke="currentColor" stroke-width="2"/>',
  riel: '<rect x="2" y="10.5" width="14" height="3"/><polygon points="14,5 23,12 14,19"/>',
  vel: '<polygon points="3,5 11,12 3,19 3,15 7,12 3,9"/><polygon points="12,5 20,12 12,19 12,15 16,12 12,9"/>',
  dano: '<path d="M3 12 L11 6 H20 L22 12 L20 18 H11 Z"/><rect x="1" y="9" width="4" height="1.6"/><rect x="1" y="13.4" width="4" height="1.6"/>',
  cadencia: '<path d="M12 4a8 8 0 1 0 8 8" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="12,0 18,4 12,8"/>',
  iman: '<path d="M5 3v9a7 7 0 0 0 14 0V3h-4v9a3 3 0 0 1-6 0V3z"/>',
  vida: '<path d="M12 21 C3 14 2 8.5 6 6 C8.6 4.5 11 6 12 8 C13 6 15.4 4.5 18 6 C22 8.5 21 14 12 21z"/>',
  regen: '<rect x="10" y="4" width="4" height="16"/><rect x="4" y="10" width="16" height="4"/><circle cx="19" cy="5" r="2.2"/>',
  curar: '<rect x="9.5" y="3" width="5" height="18"/><rect x="3" y="9.5" width="18" height="5"/>',
  esquive: '<polygon points="12,5 22,12 12,19 12,14 6,14 6,10 12,10"/><rect x="1" y="9" width="3" height="1.6"/><rect x="1" y="13.4" width="3" height="1.6"/>',
};
export const icono = (k) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true">${P[k] || P.laser}</svg>`;
