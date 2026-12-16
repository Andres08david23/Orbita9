import { icono } from './iconos.js';
import { ARMAS } from '../juego/config.js';

export function historia(zona) {
  zona.innerHTML = `<img class="senal" src="./rele.webp" alt="Centella se acerca a la antena de una estación orbital a oscuras.">
    <blockquote>«Centella, ¿me copias? Las luces de la estación siguen encendidas. Aquí todavía hay gente».</blockquote>
    <p>Hacía nueve días que la radio solo devolvía estática. Ahora una voz humana llega desde la Estación Abandonada, al otro lado del Cinturón de Obsidiana. La Matriz vigila la salida del Nexo Digital y sus centinelas ya han detectado tu nave.</p>
    <p>Enciendes el láser. Los cristales que alimentan a esos drones también sirven para mejorar tu equipo. Si consigues abrirte paso, tal vez la próxima voz que oigan en la estación sea la tuya.</p>`;
}

const mejoras = [
  ['vel','Motores','+12 % de velocidad'], ['dano','Potencia','+15 % de daño en todas las armas'],
  ['cadencia','Recarga rápida','+12 % de cadencia'], ['iman','Imán','+40 % de alcance para atraer cristales'],
  ['vida','Casco reforzado','+25 de vida máxima y recuperas 25 de vida'], ['regen','Reparación','Recuperas 0,6 de vida por segundo'],
  ['esquive','Esquive extra','Una carga más, hasta cuatro'], ['curar','Botiquín','Puede aparecer con menos del 70 % de vida. Recupera hasta la mitad de tu vida máxima.']
];
const efectos = {
  laser:'<i class="tiro"></i><b class="blanco b1"></b>',
  pulso:'<i class="onda"></i><b class="blanco b2"></b>',
  orbitas:'<i class="giro"><b></b><b></b></i>',
  repulsor:'<i class="onda"></i><b class="blanco expulsa e1"></b><b class="blanco expulsa e2"></b><b class="blanco expulsa e3"></b>',
  riel:'<i class="haz"></i><b class="blanco b1"></b><b class="blanco b3"></b>'
};
function armas() {
  return Object.values(ARMAS).map(a => `<article class="ficha"><div class="radar efecto-${a.id}" aria-hidden="true" style="--tinta:${a.css}"><span class="navecita"></span>${efectos[a.id]}</div><h3>${a.nombre}</h3><p>${a.desc}</p></article>`).join('');
}
const cartas = [['pulso','Nueva arma: Pulso','Onda','#ff2bd6'],['iman','Imán','+40 % imán','#c6ff00'],['vel','Motores','+12 % velocidad','#7aa2ff']];
function bandeja() {
  return cartas.map(([key,nombre,beneficio,color],i) => `<button type="button" class="carta" style="--c:${color}"><span class="cabecera"><span class="ico">${icono(key)}</span><kbd>${i+1}</kbd></span><strong class="nombre">${nombre}</strong><span class="ben">${beneficio}</span></button>`).join('');
}
export function guia(zona, practicar) {
  const movil = document.documentElement.dataset.modo === 'celular';
  zona.innerHTML = `<nav class="temas" aria-label="Secciones de la guía"><button>Controles</button><button>Armas</button><button>Mejoras</button></nav><div class="vista-guia"></div>`;
  const vista = zona.querySelector('.vista-guia');
  const botones = [...zona.querySelectorAll('nav button')];
  function mostrar(i) {
    botones.forEach((b,n) => b.setAttribute('aria-pressed', String(n === i)));
    zona.onkeydown = null;
    if (i === 0) {
      vista.innerHTML = `<h3>Sobrevive a la primera oleada</h3><div class="mandos"><div>${movil ? '<b class="stick">●</b>' : '<kbd>W</kbd><br><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>'}</div><p>${movil ? 'Arrastra el joystick izquierdo para moverte.' : 'Muévete con WASD o las flechas.'} El láser de Centella dispara solo al enemigo más cercano.</p>
      <div><kbd>${movil ? '»' : 'ESPACIO'}</kbd></div><p>Esquiva para atravesar una zona peligrosa. Cada esquive gasta una carga que se recupera con el tiempo.</p>
      <div class="cristal">◆</div><p>Acércate a los cristales que dejan los enemigos. Al llenar la barra de experiencia aparecen tres cartas.</p></div><button class="practicar">Practicar los controles</button>`;
      vista.querySelector('button').onclick = practicar;
    } else if (i === 1) {
      vista.innerHTML = '<p>Así se ve el ataque de cada arma. Una carta puede desbloquearla o subir su nivel.</p><div class="arsenal">'+armas()+'</div>';
    } else {
      vista.innerHTML = `<h3>Así aparecen las cartas</h3><p>${movil ? 'Toca una tarjeta' : 'Pulsa 1, 2 o 3, o haz clic en una tarjeta'}. En la partida el combate continúa mientras eliges. Prueba esta bandeja de ejemplo.</p>
      <div class="ejemplo-cartas">${bandeja()}</div><p class="seleccion" aria-live="polite">Elige una mejora de ejemplo.</p>
      <h3>Mejoras de la nave</h3><div class="inventario">${mejoras.map(([k,n,d])=>`<div><i>${icono(k)}</i><span><b>${n}</b><small>${d}</small></span></div>`).join('')}</div>`;
      const opciones = [...vista.querySelectorAll('.carta')];
      function elegir(n) {
        opciones.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
        vista.querySelector('.seleccion').textContent = ['Pulso elegido. Emitirás una onda que empuja y daña a los enemigos cercanos.','Imán elegido. Los cristales empezarán a acercarse desde más lejos.','Motores elegidos. Tu nave se moverá un 12 % más rápido.'][n];
      }
      opciones.forEach((b,n)=>b.onclick=()=>elegir(n));
      zona.onkeydown = e => { if (/^[123]$/.test(e.key)) { e.preventDefault(); elegir(Number(e.key)-1); } };
    }
  }
  botones.forEach((b,i)=>b.onclick=()=>mostrar(i));
  mostrar(0);
}
