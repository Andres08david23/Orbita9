import { icono } from './iconos.js';
import { ARMAS } from '../juego/config.js';

export function historia(zona) {
  zona.innerHTML = `<img class="senal" src="./rele.webp" alt="Centella se acerca a la antena de una estación orbital a oscuras.">
    <blockquote>«Centella, ¿me copias? Las luces de la estación siguen encendidas. Aquí todavía hay gente».</blockquote>
    <p>Nueve días llevaba la radio en silencio. Reconoces a quien habla por un ruido de fondo: el golpecito doble que da tu hermana al micrófono para comprobar si funciona. En el monitor, el mensaje vuelve a empezar. Lleva horas repitiéndose. Coges el mapa de servicio que ella dejó en la cabina de Centella y buscas una entrada a la estación.</p>
    <h3>Nexo Digital</h3>
    <p>Antes, las luces rojas del Nexo guiaban a los cargueros hasta el muelle. Hoy se desprenden de las balizas y vienen hacia ti. Son Centinelas. Detrás llegan las Avispas y, entre dos Bastiones, distingues los cuatro cañones de La Matriz. El primer Centinela que derribas deja un cristal suspendido frente al parabrisas. El colector lo atrae y el indicador del láser sube una raya. Ya sabes cómo alimentar la nave hasta el cinturón.</p>
    <details><summary>Ver los enemigos del Nexo</summary><img loading="lazy" class="archivo-enemigos" src="./enjambre.webp" alt="Diseños de Centinela, Avispa, Bastión, Orbe y La Matriz"></details>
    <h3>Cinturón de Obsidiana</h3>
    <p>El atajo de tu hermana pasa entre dos viejas explotaciones mineras. Los Perforadores siguen abriendo galerías aunque hace años que nadie recoge la roca. Una medusa gravitacional te arrastra hacia una hilera de minas y, al corregir el rumbo, ves que el asteroide de enfrente se ha movido. El Coloso abre sus placas. Por la grieta de su pecho alcanzas a ver, al otro lado, las luces del muelle.</p>
    <details><summary>Ver los enemigos del cinturón</summary><img loading="lazy" class="archivo-enemigos" src="./obsidiana.webp" alt="Máquinas mineras y Coloso de Obsidiana"></details>
    <h3>Estación Abandonada</h3>
    <p>Un dron de mantenimiento suelda por dentro la puerta de evacuación. Otro vuelve a sellar la misma junta. Desde que el Guardián recibió la orden de cuarentena, hasta las máquinas de rescate trabajan para mantener encerrada a la tripulación. Pulsas dos veces el micrófono. Esta vez tu hermana interrumpe la grabación: «Te oigo. La orden viene de fuera».</p>
    <details><summary>Ver las máquinas de la estación</summary><img loading="lazy" class="archivo-enemigos" src="./estacion.webp" alt="Drones, torreta, carguero, araña de cables, escudero y Guardián de la Estación"></details>
    <h3>Núcleo del Enjambre</h3>
    <p>Tu hermana te envía el origen de la transmisión. En el centro del enjambre, la Reina repite la orden de cierre a intervalos exactos. Marcas las coordenadas. «La próxima vez que oigas mis dos golpes», le dices, «ten a todos listos junto a esa puerta».</p>`;
}

const mejoras = [
  ['vel','Motores','+12 % de velocidad'], ['dano','Potencia','+15 % de daño, excepto el Repulsor'],
  ['cadencia','Recarga rápida','+12 % de cadencia, excepto el Repulsor'], ['iman','Imán','+40 % de alcance para atraer cristales'],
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
      vista.innerHTML = '<p>Así se ve el ataque de cada arma. Las cartas desbloquean armas y mejoran las que ya tienes. El Repulsor tiene un único nivel.</p><div class="arsenal">'+armas()+'</div>';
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
