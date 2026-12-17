(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();function ru(){const i=document.getElementById("pilotos-total");let t="",e=!1;async function n(){if(e||document.hidden)return;e=!0;const s=t;try{const a={cache:"no-store",signal:AbortSignal.timeout(8e3)};s&&Object.assign(a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({nombre:s})});const r=await fetch("/api/pilotos",a);if(!r.ok)throw Error();const{total:o}=await r.json();if(!Number.isSafeInteger(o)||o<0)throw Error();i.textContent="Pilotos · "+o.toLocaleString("es-CO"),s===t&&(t="")}catch{i.textContent="Pilotos · sin conexión"}finally{e=!1}!s&&t&&n()}return n(),setInterval(n,6e4),window.addEventListener("online",n),document.addEventListener("visibilitychange",n),s=>{t=s,n()}}const Mc={laser:'<polygon points="13,2 4,14 11,14 9,22 20,9 13,9"/>',pulso:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/>',orbitas:'<circle cx="12" cy="12" r="3" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-25 12 12)"/><circle cx="20" cy="7.4" r="2.2"/>',repulsor:'<circle cx="12" cy="12" r="3"/><path d="M12 8V2m-3 3 3-3 3 3M12 16v6m-3-3 3 3 3-3M8 12H2m3-3-3 3 3 3M16 12h6m-3-3 3 3-3 3" fill="none" stroke="currentColor" stroke-width="2"/>',riel:'<rect x="2" y="10.5" width="14" height="3"/><polygon points="14,5 23,12 14,19"/>',vel:'<polygon points="3,5 11,12 3,19 3,15 7,12 3,9"/><polygon points="12,5 20,12 12,19 12,15 16,12 12,9"/>',dano:'<path d="M3 12 L11 6 H20 L22 12 L20 18 H11 Z"/><rect x="1" y="9" width="4" height="1.6"/><rect x="1" y="13.4" width="4" height="1.6"/>',cadencia:'<path d="M12 4a8 8 0 1 0 8 8" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="12,0 18,4 12,8"/>',iman:'<path d="M5 3v9a7 7 0 0 0 14 0V3h-4v9a3 3 0 0 1-6 0V3z"/>',vida:'<path d="M12 21 C3 14 2 8.5 6 6 C8.6 4.5 11 6 12 8 C13 6 15.4 4.5 18 6 C22 8.5 21 14 12 21z"/>',regen:'<rect x="10" y="4" width="4" height="16"/><rect x="4" y="10" width="16" height="4"/><circle cx="19" cy="5" r="2.2"/>',curar:'<rect x="9.5" y="3" width="5" height="18"/><rect x="3" y="9.5" width="18" height="5"/>',esquive:'<polygon points="12,5 22,12 12,19 12,14 6,14 6,10 12,10"/><rect x="1" y="9" width="3" height="1.6"/><rect x="1" y="13.4" width="3" height="1.6"/>'},Go=i=>`<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true">${Mc[i]||Mc.laser}</svg>`,ou={radio:53},Os=1/60,cu=40,Es=8,Bn={hp:100,velocidad:12,iman:5.5,radio:.9,invulnerable:.7},kn={distancia:9,duracion:.22,invulnerable:.45,recarga:3.2,cargas:2,maxCargas:4},Jn={laser:{id:"laser",nombre:"Láser",css:"#00f0ff",icono:"⚡",desc:"Dispara solo al enemigo más cercano."},pulso:{id:"pulso",nombre:"Pulso",css:"#ff2bd6",icono:"◎",desc:"Onda alrededor de ti que empuja y daña."},orbitas:{id:"orbitas",nombre:"Órbitas",css:"#c6ff00",icono:"✦",desc:"Esferas que giran y golpean al contacto."},repulsor:{id:"repulsor",maxNivel:1,nombre:"Repulsor",css:"#4de8ff",icono:"◍",desc:"Con 8 enemigos a 18 unidades o menos, descarga una onda de hasta 8 de daño. Recarga fija de 5 minutos de combate. Nivel único."},riel:{id:"riel",nombre:"Riel",css:"#ffd400",icono:"➤",desc:"Disparo que atraviesa a todos en línea."}},er=5,Vn={laser:(i,t)=>({cada:.55/(1+.14*(i-1))/t.cadencia,balas:1+Math.floor((i-1)/2),dano:(9+3*(i-1))*t.dano,vel:34,rango:24}),pulso:(i,t)=>({cada:Math.max(1.4,3.2-.35*(i-1))/t.cadencia,radio:5.5+.9*(i-1),dano:(12+5*(i-1))*t.dano,empuje:4+i}),orbitas:(i,t)=>({cantidad:i+1,radio:4.2+.2*i,vel:2.6+.15*i,dano:(7+2.5*(i-1))*t.dano,golpe:.45}),repulsor:()=>({cada:300,radio:18,minimo:8,dano:8,empuje:6.2}),riel:(i,t)=>({cada:Math.max(1.5,3.4-.4*(i-1))/t.cadencia,dano:(45+18*(i-1))*t.dano,ancho:1.3,largo:40})},Je={dron:{id:"dron",nombre:"Centinela",hp:14,vel:6.4,dano:8,xp:1,radio:.8,color:16726832},enjambre:{id:"enjambre",nombre:"Avispa",hp:6,vel:9.2,dano:5,xp:1,radio:.55,color:16747034},asteroide:{id:"asteroide",nombre:"Bastión",hp:95,vel:3.4,dano:18,xp:4,radio:1.9,color:11554303,divide:3},interceptor:{id:"interceptor",nombre:"Orbe",hp:36,vel:5.2,dano:6,xp:3,radio:1,color:9403391,distancia:15,dispara:{cada:2.3,vel:15,dano:10}},nodriza:{id:"nodriza",nombre:"La Matriz",hp:3400,vel:2.4,dano:24,xp:40,radio:3.6,color:16719701,jefe:!0,canones:{n:4,fase:Math.PI/4,radio:2.6},invoca:{cada:5.5,cantidad:4},rafaga:{cada:4.2,balas:14,vel:13,dano:9}},fragmentador:{id:"fragmentador",nombre:"Fragmentador",hp:75,vel:3,dano:14,xp:4,radio:1.7,color:16747034,divide:3,divideTipo:"fragmento"},fragmento:{id:"fragmento",nombre:"Fragmento",hp:8,vel:8,dano:5,xp:1,radio:.5,color:16747034},perforador:{id:"perforador",nombre:"Perforador",hp:42,vel:5,dano:14,xp:3,radio:1.2,color:16758784,embiste:{alcance:15,aviso:.7,vel:20,dur:.6,espera:2.4}},medusa:{id:"medusa",nombre:"Medusa gravitacional",hp:85,vel:2.6,dano:10,xp:4,radio:1.7,color:15259903,gravedad:{radio:13,fuerza:3.5}},centinelaM:{id:"centinelaM",nombre:"Centinela minero",hp:60,vel:0,dano:8,xp:4,radio:1.5,color:16738842,fijo:!0,dispara:{cada:2.6,vel:16,dano:9,alcance:30}},gusano:{id:"gusano",nombre:"Gusano de obsidiana",hp:90,vel:5.2,dano:12,xp:5,radio:1.1,color:16730666,cuerpo:{n:5,paso:1.5,radio:.9}},sembrador:{id:"sembrador",nombre:"Sembrador de minas",hp:75,vel:3.4,dano:10,xp:5,radio:1.7,color:16764992,distancia:16,mina:{cada:3.2,vida:14,dano:12,radio:1.5,arma:.9,max:14}},coloso:{id:"coloso",nombre:"Coloso de obsidiana",hp:3400,vel:2,dano:26,xp:45,radio:4.2,color:16747034,jefe:!0,canones:{n:6,fase:Math.PI/6,radio:3.6},invoca:{cada:6.5,cantidad:4,tipo:"fragmento"},rafaga:{cada:4.6,balas:12,vel:12,dano:11}},mantenimiento:{id:"mantenimiento",nombre:"Dron de mantenimiento",hp:30,vel:5.4,dano:9,xp:2,radio:1,color:16756768,repara:{radio:8,ritmo:5}},soldador:{id:"soldador",nombre:"Soldador",hp:26,vel:6,dano:12,xp:3,radio:.95,color:7000319,embiste:{alcance:11,aviso:.55,vel:17,dur:.45,espera:2}},torretaS:{id:"torretaS",nombre:"Torreta de seguridad",hp:70,vel:0,dano:8,xp:4,radio:1.4,color:3193087,fijo:!0,dispara:{cada:2.4,vel:17,dano:8,alcance:30,doble:!0}},carguero:{id:"carguero",nombre:"Carguero blindado",hp:170,vel:3,dano:20,xp:6,radio:1.9,color:16762912,divide:3,divideTipo:"dron"},arana:{id:"arana",nombre:"Araña de cables",hp:32,vel:7,dano:10,xp:3,radio:.9,color:4237567,zigzag:{amp:.9,freq:5.5}},escudero:{id:"escudero",nombre:"Escudero",hp:60,vel:4.2,dano:10,xp:4,radio:1.1,color:4901119,escudo:{arco:Math.PI*.85,reduce:.25}},guardian:{id:"guardian",nombre:"Guardián de la Estación",hp:3400,vel:1.8,dano:26,xp:45,radio:4,color:2793727,jefe:!0,canones:{n:4,fase:0,radio:3.9},invoca:{cada:6,cantidad:3,tipo:"mantenimiento"},rafaga:{cada:4.4,balas:16,vel:12,dano:10}},larva:{id:"larva",nombre:"Larva",hp:10,vel:4.6,dano:5,xp:1,radio:.7,color:16738976,grupo:4},zangano:{id:"zangano",nombre:"Zángano",hp:8,vel:10,dano:6,xp:1,radio:.6,color:16722517,zigzag:{amp:.6,freq:8}},escupidor:{id:"escupidor",nombre:"Escupidor",hp:45,vel:4,dano:8,xp:3,radio:1.2,color:16726666,distancia:14,dispara:{cada:2.6,vel:10,dano:9}},acorazado:{id:"acorazado",nombre:"Acorazado",hp:150,vel:3.2,dano:16,xp:5,radio:1.6,color:16738960,divide:2,divideTipo:"larva"},tejedor:{id:"tejedor",nombre:"Tejedor",hp:40,vel:4.8,dano:9,xp:4,radio:1,color:16730768,red:{radio:9,lentitud:.6}},incubadora:{id:"incubadora",nombre:"Incubadora",hp:85,vel:2.6,dano:8,xp:5,radio:1.6,color:16726648,incuba:{cada:4.5,cantidad:2,tipo:"larva",max:14}},reina:{id:"reina",nombre:"Reina del Enjambre",hp:3600,vel:2,dano:26,xp:48,radio:4.4,color:16726648,jefe:!0,canones:{n:4,fase:Math.PI/4,radio:3.8},invoca:{cada:5.5,cantidad:5,tipo:"zangano"},rafaga:{cada:4.6,balas:14,vel:12,dano:10}}},lu=1200,hu=i=>Math.max(.2,.85-.08*i);function uu(i,t="nexo"){if(t==="enjambre"){const n=[["larva",10]];return i>=2&&n.push(["zangano",5]),i>=3&&n.push(["escupidor",2.5]),i>=4&&n.push(["acorazado",2.5]),i>=5&&n.push(["tejedor",1.6]),i>=6&&n.push(["incubadora",1.5]),n}const e=[["dron",10]];return i>=2&&e.push(["enjambre",5]),t==="obsidiana"?(i>=2&&e.push(["fragmentador",2.5]),i>=3&&e.push(["perforador",3]),i>=4&&e.push(["medusa",1.5]),i>=5&&e.push(["centinelaM",1.3],["gusano",1.6]),i>=6&&e.push(["sembrador",1.6]),e):t==="estacion"?(i>=2&&e.push(["mantenimiento",4]),i>=3&&e.push(["soldador",4],["escudero",3]),i>=4&&e.push(["torretaS",1.8]),i>=5&&e.push(["carguero",2.2]),i>=6&&e.push(["arana",3]),e):(i>=3&&e.push(["asteroide",2+i*.2]),i>=4&&e.push(["interceptor",3]),e)}const yc={centinelaM:3,medusa:3,sembrador:3,gusano:3,perforador:8,mantenimiento:6,soldador:8,torretaS:3,carguero:4,escudero:8,arana:10,escupidor:6,acorazado:6,tejedor:3,incubadora:3},Zn={hp:.8,aparicion:.9,adelanto:3,jefe:2,dano:.2,rafaga:10,minIntervalo:.12},bc=i=>({hp:1+Zn.hp*i,jefe:1+Zn.jefe*i,dano:1+Zn.dano*i,aparicion:1+Zn.aparicion*i}),Bs=(i,t=0,e=1)=>Math.round((6+2*i)*(.4+.6*e)*(1+.5*t)),ks=[{id:"centella",nombre:"Centella",rol:"Equilibrada",nota:"Láser rápido. Ideal para empezar.",hp:100,vel:1,iman:1,dano:1,cadencia:1,regen:0,esquives:2,armas:{laser:1},paleta:{glow:61695,ala:16722902,acento:16765952,cuerpo:659504}},{id:"vanguardia",nombre:"Vanguardia",rol:"Tanque",nota:"Más vida y repara el casco. Empieza con Pulso.",hp:150,vel:.9,iman:1,dano:1.05,cadencia:1,regen:.5,esquives:2,armas:{pulso:2,laser:1},paleta:{glow:16747034,ala:16734746,acento:16765952,cuerpo:2757640}},{id:"espectro",nombre:"Espectro",rol:"Veloz",nota:"Muy rápida, 3 esquives y Riel. Poca vida.",hp:85,vel:1.22,iman:1.2,dano:1,cadencia:1.1,regen:0,esquives:3,armas:{riel:2,laser:2},paleta:{glow:8060828,ala:2817948,acento:16777215,cuerpo:535068}},{id:"colmena",nombre:"Colmena",rol:"Orbital",nota:"Aros que giran a tu alrededor, imán grande.",hp:120,vel:1.05,iman:1.6,dano:1.05,cadencia:1,regen:.3,esquives:2,armas:{orbitas:3,laser:1},paleta:{glow:16734900,ala:11555071,acento:16769264,cuerpo:2755114}}],Sc=i=>ks[(i%ks.length+ks.length)%ks.length],jr={elecciones:2,armaMax:3},nr=240,Xr={lentitud:1,suavidad:8,guardia:.45},Ec={salida:.9,entrada:.9,cuenta:3,limpieza:14};function du(i){i.innerHTML=`<img class="senal" src="./rele.webp" alt="Centella se acerca a la antena de una estación orbital a oscuras.">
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
    <p>Tu hermana te envía el origen de la transmisión. En el centro del enjambre, la Reina repite la orden de cierre a intervalos exactos. Marcas las coordenadas. «La próxima vez que oigas mis dos golpes», le dices, «ten a todos listos junto a esa puerta».</p>`}const fu=[["vel","Motores","+12 % de velocidad"],["dano","Potencia","+15 % de daño, excepto el Repulsor"],["cadencia","Recarga rápida","+12 % de cadencia, excepto el Repulsor"],["iman","Imán","+40 % de alcance para atraer cristales"],["vida","Casco reforzado","+25 de vida máxima y recuperas 25 de vida"],["regen","Reparación","Recuperas 0,6 de vida por segundo"],["esquive","Esquive extra","Una carga más, hasta cuatro"],["curar","Botiquín","Puede aparecer con menos del 70 % de vida. Recupera hasta la mitad de tu vida máxima."]],pu={laser:'<i class="tiro"></i><b class="blanco b1"></b>',pulso:'<i class="onda"></i><b class="blanco b2"></b>',orbitas:'<i class="giro"><b></b><b></b></i>',repulsor:'<i class="onda"></i><b class="blanco expulsa e1"></b><b class="blanco expulsa e2"></b><b class="blanco expulsa e3"></b>',riel:'<i class="haz"></i><b class="blanco b1"></b><b class="blanco b3"></b>'};function mu(){return Object.values(Jn).map(i=>`<article class="ficha"><div class="radar efecto-${i.id}" aria-hidden="true" style="--tinta:${i.css}"><span class="navecita"></span>${pu[i.id]}</div><h3>${i.nombre}</h3><p>${i.desc}</p></article>`).join("")}const gu=[["pulso","Nueva arma: Pulso","Onda","#ff2bd6"],["iman","Imán","+40 % imán","#c6ff00"],["vel","Motores","+12 % velocidad","#7aa2ff"]];function vu(){return gu.map(([i,t,e,n],s)=>`<button type="button" class="carta" style="--c:${n}"><span class="cabecera"><span class="ico">${Go(i)}</span><kbd>${s+1}</kbd></span><strong class="nombre">${t}</strong><span class="ben">${e}</span></button>`).join("")}function xu(i,t){const e=document.documentElement.dataset.modo==="celular";i.innerHTML='<nav class="temas" aria-label="Secciones de la guía"><button>Controles</button><button>Armas</button><button>Mejoras</button></nav><div class="vista-guia"></div>';const n=i.querySelector(".vista-guia"),s=[...i.querySelectorAll("nav button")];function a(r){if(s.forEach((c,l)=>c.setAttribute("aria-pressed",String(l===r))),i.onkeydown=null,r===0)n.innerHTML=`<h3>Sobrevive a la primera oleada</h3><div class="mandos"><div>${e?'<b class="stick">●</b>':"<kbd>W</kbd><br><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>"}</div><p>${e?"Arrastra el joystick izquierdo para moverte.":"Muévete con WASD o las flechas."} El láser de Centella dispara solo al enemigo más cercano.</p>
      <div><kbd>${e?"»":"ESPACIO"}</kbd></div><p>Esquiva para atravesar una zona peligrosa. Cada esquive gasta una carga que se recupera con el tiempo.</p>
      <div class="cristal">◆</div><p>Acércate a los cristales que dejan los enemigos. Al llenar la barra de experiencia aparecen tres cartas.</p></div><button class="practicar">Practicar los controles</button>`,n.querySelector("button").onclick=t;else if(r===1)n.innerHTML='<p>Así se ve el ataque de cada arma. Las cartas desbloquean armas y mejoran las que ya tienes. El Repulsor tiene un único nivel.</p><div class="arsenal">'+mu()+"</div>";else{let l=function(h){c.forEach((d,u)=>d.setAttribute("aria-pressed",String(u===h))),n.querySelector(".seleccion").textContent=["Pulso elegido. Emitirás una onda que empuja y daña a los enemigos cercanos.","Imán elegido. Los cristales empezarán a acercarse desde más lejos.","Motores elegidos. Tu nave se moverá un 12 % más rápido."][h]};var o=l;n.innerHTML=`<h3>Así aparecen las cartas</h3><p>${e?"Toca una tarjeta":"Pulsa 1, 2 o 3, o haz clic en una tarjeta"}. En la partida el combate continúa mientras eliges. Prueba esta bandeja de ejemplo.</p>
      <div class="ejemplo-cartas">${vu()}</div><p class="seleccion" aria-live="polite">Elige una mejora de ejemplo.</p>
      <h3>Mejoras de la nave</h3><div class="inventario">${fu.map(([h,d,u])=>`<div><i>${Go(h)}</i><span><b>${d}</b><small>${u}</small></span></div>`).join("")}</div>`;const c=[...n.querySelectorAll(".carta")];c.forEach((h,d)=>h.onclick=()=>l(d)),i.onkeydown=h=>{/^[123]$/.test(h.key)&&(h.preventDefault(),l(Number(h.key)-1))}}}s.forEach((r,o)=>r.onclick=()=>a(o)),a(0)}const Ce=i=>document.getElementById(i);let Ts="",As;function en(i,t,e){const n=document.createElement(i);return n.textContent=t,e.append(n),n}function Kn(i,t,e){const n=en("button",i,t);return n.onclick=e,n}function Fa(i){return As=null,Ce("tema").textContent=i,Ce("contenido").replaceChildren(),Ce("panel").open||Ce("panel").showModal(),Ce("cerrar").focus(),en("section","",Ce("contenido"))}function _u(){const i=Ce("alias"),t=i.value.trim().normalize("NFC");if(i.setCustomValidity(/^[\p{L}\p{N}_ .-]{1,20}$/u.test(t)?"":"Escribe un apodo de 1 a 20 caracteres con letras, números, espacios, puntos o guiones."),!i.reportValidity())return!1;Ts=i.value=t;try{localStorage.setItem("orbita9-piloto",Ts)}catch{}return!0}function Ql(i=0){const t=document.documentElement.dataset.modo==="celular",n=Fa(["Mueve la nave","Esquiva un golpe","Elige una mejora","Listo para jugar"][i]);if(en("small",i<3?"PRÁCTICA · "+(i+1)+" DE 3":"PRÁCTICA COMPLETADA",n),en("p",[t?"Desliza el dedo sobre la pista. En la partida moverás la nave con el joystick izquierdo.":"Pulsa una flecha o una tecla WASD para mover la nave de práctica.",t?"Toca » para esquivar. Gastas una carga y eres invulnerable un instante.":"Pulsa espacio para esquivar. Gastas una carga y eres invulnerable un instante.","Las armas disparan solas. Recoge cristales de los enemigos para subir de nivel. Prueba a elegir una tarjeta.","En cada escenario te esperan ocho oleadas y un jefe. Vigila tu vida y deja que se recarguen tus esquives."][i],n),i===3){Kn("Volver al inicio",n,()=>Ce("panel").close());return}const a=en("p","",n);a.setAttribute("aria-live","polite");const r=Kn("Continuar",n,()=>Ql(i+1));r.disabled=!0;function o(m){a.textContent=m,r.disabled=!1}if(i===2){for(const m of["Potencia","Imán","Motores"]){const v=Kn(m,n,()=>o("Mejora de práctica elegida: "+m+"."));n.insertBefore(v,a)}return}const c=en("div","",n);c.id="pista-demo",n.insertBefore(c,a);const l=en("span","➤",c);l.id="mini-nave";function h(m,v){l.style.left=42+m*18+"%",l.style.top=23+v*18+"px",o("Movimiento completado.")}function d(){l.style.left="82%",l.style.color="#ff8eeb",o("¡Esquive completado!")}i===1&&t&&n.insertBefore(Kn("» Esquivar",n,d),a);let u;c.onpointerdown=m=>{u=[m.clientX,m.clientY],c.setPointerCapture(m.pointerId)},c.onpointermove=m=>{if(!u||i!==0)return;const v=m.clientX-u[0],p=m.clientY-u[1];Math.hypot(v,p)>=8&&h(Math.sign(v),Math.sign(p))},c.onpointerup=c.onpointercancel=()=>{u=null};const f={a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0],w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1]};As=m=>{const v=f[m.key.toLowerCase()];i===0&&v&&(m.preventDefault(),h(...v)),i===1&&m.key===" "&&r.disabled&&(m.preventDefault(),d())}}async function Ho(){const i=Fa("Ranking global"),t=en("p","Consultando puntajes…",i);try{const e=await fetch("/api/ranking",{cache:"no-store",signal:AbortSignal.timeout(8e3)});if(!e.ok)throw Error();const n=await e.json();if(!Array.isArray(n))throw Error();if(t.textContent=n.length?"Mejor puntaje por apodo. Los empates comparten puesto.":"Aún no hay puntajes. Termina una partida para aparecer aquí.",!n.length)return;const s=en("table","",i),a=s.createTHead().insertRow();for(const o of["Puesto","Piloto","Puntos"])en("th",o,a);let r=0;n.forEach((o,c)=>{(!c||n[c-1].puntos!==o.puntos)&&(r=c+1);const l=s.insertRow();for(const h of[r,o.nombre,o.puntos])en("td",h,l)})}catch{t.textContent="Ranking sin conexión. Abre el juego desde el servidor de Órbita 9 y vuelve a consultar.",Kn("Actualizar",i,Ho)}}function Mu(i,t){Kn("Ranking global",t,Ho).className="clasificacion",Kn("Cambiar piloto",t,()=>location.reload()).className="clasificacion";const e=en("p","",t.parentElement),n=Kn("Reintentar envío",t.parentElement,s);async function s(){n.hidden=!0,e.textContent="Enviando puntaje de "+Ts+"…";try{const a=await fetch("/api/ranking",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({nombre:Ts,puntos:i}),signal:AbortSignal.timeout(8e3)});if(!a.ok||!(await a.json()).guardado)throw Error();e.textContent=Ts+" · "+i+" puntos. El ranking conserva tu mejor partida."}catch{e.textContent="Puntaje pendiente. Reintenta antes de salir de este resultado.",n.hidden=!1}}s()}function yu(){try{Ce("alias").value=localStorage.getItem("orbita9-piloto")||""}catch{}Ce("alias").oninput=()=>Ce("alias").setCustomValidity(""),Ce("tabla").onclick=Ho,Ce("tutorial").onclick=()=>xu(Fa("Cómo jugar"),()=>Ql()),Ce("historia").onclick=()=>du(Fa("La última señal")),Ce("cerrar").onclick=()=>Ce("panel").close(),Ce("panel").addEventListener("keydown",i=>As==null?void 0:As(i))}class ir{constructor(t){this.modelo=t,this.nombre=t.nombre,this.delta=new Map;for(const[e,n,s]of t.transiciones)this.delta.set(`${e}|${n}`,s);this.estado=t.inicial,this.historial=[]}eventosActivos(t=this.estado){return this.modelo.eventos.map(e=>e.id).filter(e=>this.delta.has(`${t}|${e}`))}puede(t,e=this.estado){return this.delta.has(`${e}|${t}`)}siguiente(t,e=this.estado){return this.delta.get(`${e}|${t}`)}ejecutar(t){const e=this.delta.get(`${this.estado}|${t}`);if(e===void 0)throw new Error(`δ(${this.estado}, ${t}) no está definida`);return this.historial.push({evento:t,de:this.estado,a:e}),this.estado=e,e}esMarcado(t=this.estado){return this.modelo.marcados.includes(t)}esControlable(t){const e=this.modelo.eventos.find(n=>n.id===t);return!!e&&e.controlable}codigo(t){const e=this.modelo.eventos.find(n=>n.id===t);return e?e.codigo:t}palabra(){return this.historial.map(t=>this.codigo(t.evento)).join("")}reiniciar(){this.estado=this.modelo.inicial,this.historial=[]}acepta(t){let e=this.modelo.inicial;for(const n of t){const s=this.modelo.eventos.find(r=>r.codigo===n);if(!s)return!1;const a=this.delta.get(`${e}|${s.id}`);if(a===void 0)return!1;e=a}return this.modelo.marcados.includes(e)}}class sr{constructor(t){this.modelo=t,this.lugares=t.lugares,this.transiciones=t.transiciones,this.pre=t.pre,this.post=t.post,this.A=this.post.map((e,n)=>e.map((s,a)=>s-this.pre[n][a])),this.k=this.lugares.map(e=>e.k),this.estricta=this.lugares.map(e=>e.capacidad==="estricta"),this.M0=this.lugares.map(e=>e.m0),this.M=[...this.M0],this.historial=[]}indiceT(t){if(typeof t=="number")return t;const e=this.transiciones.findIndex(n=>n.id===t||n.nombre===t);if(e<0)throw new Error(`transición desconocida: ${t}`);return e}indiceP(t){const e=this.lugares.findIndex(n=>n.id===t||n.nombre===t);if(e<0)throw new Error(`lugar desconocido: ${t}`);return e}habilitadaEn(t,e){const n=this.indiceT(e);for(let s=0;s<t.length;s++)if(t[s]<this.pre[n][s]||this.estricta[s]&&t[s]!==1/0&&t[s]+this.A[n][s]>this.k[s])return!1;return!0}habilitada(t){return this.habilitadaEn(this.M,t)}habilitadasEn(t){return this.transiciones.map((e,n)=>n).filter(e=>this.habilitadaEn(t,e))}habilitadas(){return this.habilitadasEn(this.M)}motivoBloqueo(t){const e=this.indiceT(t);for(let n=0;n<this.M.length;n++)if(this.M[n]<this.pre[e][n])return{lugar:this.lugares[n].nombre,tipo:"falta_token",falta:this.pre[e][n]-this.M[n]};for(let n=0;n<this.M.length;n++)if(this.estricta[n]&&this.M[n]+this.A[e][n]>this.k[n])return{lugar:this.lugares[n].nombre,tipo:"capacidad"};return null}siguienteMarcado(t,e){const n=this.indiceT(e),s=this.transiciones.map((a,r)=>r===n?1:0);return t.map((a,r)=>a+s.reduce((o,c,l)=>o+this.A[l][r]*c,0))}disparar(t){const e=this.indiceT(t);if(!this.habilitada(e)){const s=this.motivoBloqueo(e);throw new Error(`${this.transiciones[e].nombre} no está habilitada${s?` (${s.lugar})`:""}`)}const n=this.M;return this.M=this.siguienteMarcado(this.M,e),this.historial.push({transicion:this.transiciones[e].nombre,antes:n,despues:this.M}),this.M}conflictos(){const t=this.habilitadas(),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){const a=this.lugares.filter((r,o)=>this.pre[t[n]][o]>0&&this.pre[t[s]][o]>0).map(r=>r.nombre);a.length&&e.push({t1:this.transiciones[t[n]].nombre,t2:this.transiciones[t[s]].nombre,lugares:a})}return e}esMuertoEn(t){return this.habilitadasEn(t).length===0}esMuerto(){return this.esMuertoEn(this.M)}marcado(){const t={};return this.lugares.forEach((e,n)=>{t[e.nombre]=this.M[n]}),t}reiniciar(t=this.M0){this.M=[...t],this.historial=[]}}class bu{constructor(){this.ahora=0,this.cola=[],this.contador=0,this.pausado=!1,this.velocidad=1,this.manejador=null}_menor(t,e){return t.t<e.t||t.t===e.t&&t.n<e.n}programar(t,e){const n={t,n:this.contador++,evento:e},s=this.cola;s.push(n);let a=s.length-1;for(;a>0;){const r=a-1>>1;if(!this._menor(s[a],s[r]))break;[s[a],s[r]]=[s[r],s[a]],a=r}return n}programarEn(t,e){return this.programar(this.ahora+t,e)}proximo(){return this.cola.length?this.cola[0].t:1/0}_sacar(){const t=this.cola,e=t[0],n=t.pop();if(t.length){t[0]=n;let s=0;for(;;){const a=2*s+1,r=a+1;let o=s;if(a<t.length&&this._menor(t[a],t[o])&&(o=a),r<t.length&&this._menor(t[r],t[o])&&(o=r),o===s)break;[t[s],t[o]]=[t[o],t[s]],s=o}}return e}avanzar(t){if(this.pausado||t<=0)return 0;const e=this.ahora+t;let n=0;for(;this.cola.length&&this.cola[0].t<=e;){const s=this._sacar();this.ahora=s.t,typeof s.evento=="function"?s.evento(this.ahora):this.manejador&&this.manejador(s.evento,this.ahora),n++}return this.ahora=e,n}pausar(){this.pausado=!0}reanudar(){this.pausado=!1}alternarPausa(){return this.pausado=!this.pausado,this.pausado}setVelocidad(t){this.velocidad=t}}class Su{constructor(t=1){this.estado=t>>>0}siguiente(){this.estado=this.estado+1831565813>>>0;let t=this.estado;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}entero(t,e){return t+Math.floor(this.siguiente()*(e-t+1))}exponencial(t){return-Math.log(1-this.siguiente())*t}elegir(t){return t[this.entero(0,t.length-1)]}}const ws=(i,t,e)=>({id:i,codigo:t,controlable:e,observable:!0}),qr={nombre:"Nave",estados:["Intacta","Danada","Critica","Destruida"],inicial:"Intacta",marcados:["Intacta"],eventos:[ws("golpe","G",!1),ws("curar","C",!0)],transiciones:[["Intacta","golpe","Danada"],["Danada","golpe","Critica"],["Critica","golpe","Destruida"],["Danada","curar","Intacta"],["Critica","curar","Danada"]]},Eu={nombre:"Enemigo",estados:["Persiguiendo","Aturdido","Destruido"],inicial:"Persiguiendo",marcados:["Destruido"],eventos:[ws("aturdir","U",!1),ws("recuperar","V",!1),ws("destruir","K",!1)],transiciones:[["Persiguiendo","aturdir","Aturdido"],["Aturdido","recuperar","Persiguiendo"],["Persiguiendo","destruir","Destruido"],["Aturdido","destruir","Destruido"]]};function ar(i=2){return{nombre:`Esquive (C=${i})`,lugares:[{id:"p1",nombre:"Carga",m0:i,k:i,capacidad:"estricta"},{id:"p2",nombre:"Recargando",m0:0,k:i,capacidad:"estricta"}],transiciones:[{id:"t1",nombre:"t_esquivar"},{id:"t2",nombre:"t_recargar"}],pre:[[1,0],[0,1]],post:[[0,1],[1,0]]}}const Vs=53,Tu=1.7;function Gs(i,t,e,n,s,a,r){const o=Math.hypot(n-t,s-e),c=Math.max(2,Math.round(o/(a*Tu))+1),l=[];for(let h=0;h<c;h++)l.push({g:i,tipo:r,x:+(t+(n-t)*h/(c-1)).toFixed(2),z:+(e+(s-e)*h/(c-1)).toFixed(2),r:a});return l}const Sn=(i,t,e,n,s)=>({g:i,tipo:t,x:+(Math.cos(e*Math.PI/180)*n).toFixed(2),z:+(Math.sin(e*Math.PI/180)*n).toFixed(2),r:s}),Hs=[{id:"nexo",nombre:"NEXO DIGITAL",jefe:"nodriza",radio:Vs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[],visual:{fondo:197389,niebla:.0105,ambiente:[3820186,1.1],sol:[7129599,.7],suelo:461602,rejilla:[8006298,2105450,.2],borde:16722902,bordeJefe:16726832,pilares:[61695,16722902],acento:"#ff2bd6"}},{id:"obsidiana",nombre:"CINTURÓN DE OBSIDIANA",jefe:"coloso",radio:Vs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[{g:"A",tipo:"roca",x:-28,z:-16,r:4.4},{g:"A",tipo:"roca",x:-23.5,z:-19.8,r:2.8},{g:"B",tipo:"roca",x:27,z:-24,r:4},{g:"B",tipo:"roca",x:31.5,z:-20,r:2.6},{g:"C",tipo:"roca",x:34,z:14,r:4.6},{g:"C",tipo:"roca",x:30,z:19,r:2.8},{g:"D",tipo:"roca",x:-8,z:32,r:4.2},{g:"D",tipo:"roca",x:-14,z:29,r:3},{g:"E",tipo:"roca",x:-32,z:17,r:3.6},{g:"F",tipo:"roca",x:6,z:-38,r:3.4}],visual:{fondo:328714,niebla:.0095,ambiente:[8025752,1.5],sol:[12101887,.75],suelo:4867680,rejilla:null,borde:9071816,bordeJefe:16726832,pilares:[9071816,5917320],acento:"#9a7ad8",roca:9077920,rocaFondo:1644066}},{id:"estacion",nombre:"ESTACIÓN ABANDONADA",jefe:"guardian",radio:Vs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[...Gs("W1",-27,-9,-27,9,2,"modulo"),...Gs("W2",20,-28,32,-22,2,"modulo"),...Gs("W3",-18,28,-6,36,2,"modulo"),...Gs("W4",24,24,34,12,2,"modulo"),{g:"M1",tipo:"soporte",x:0,z:-36,r:3},{g:"M2",tipo:"soporte",x:-34,z:-24,r:3},{g:"M3",tipo:"soporte",x:14,z:40,r:3},{g:"M4",tipo:"soporte",x:38,z:-4,r:3}],visual:{fondo:263690,niebla:.01,ambiente:[9083576,1.5],sol:[13162751,.7],suelo:16777215,rejilla:null,borde:2783948,bordeJefe:16726832,pilares:[2783948,14195242],acento:"#d89a2a",luces:[2783948,14195242]}},{id:"enjambre",nombre:"NÚCLEO DEL ENJAMBRE",jefe:"reina",radio:Vs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[Sn("P1","hex",15,31,3.4),Sn("P2","hex",75,31,3.4),Sn("P3","hex",135,31,3.4),Sn("P4","hex",195,31,3.4),Sn("P5","hex",255,31,3.4),Sn("P6","hex",315,31,3.4),Sn("N1","nodo",45,38,4.6),Sn("N2","nodo",165,38,4.6),Sn("N3","nodo",285,38,4.6)],visual:{fondo:459528,niebla:.0105,ambiente:[9067138,1.5],sol:[16751304,.55],suelo:16777215,rejilla:null,borde:12592218,bordeJefe:16726832,pilares:[12592218,9050736],acento:"#e0306a",hex:8014448,energia:13641834}}],rr=i=>Hs[(i%Hs.length+Hs.length)%Hs.length];function Ws(i,t,e,n=0){for(const s of i.obstaculos)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}class Au{constructor(){this.h=new Map}on(t,e){this.h.has(t)||this.h.set(t,[]),this.h.get(t).push(e)}emit(t,e){(this.h.get(t)||[]).forEach(n=>n(e))}}const si=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);class th extends Au{constructor({semilla:t=1}={}){super(),this.rng=new Su(t),this.reloj=new bu,this.reloj.manejador=e=>this.atender(e),this.fase="jugando",this.escIdx=0,this.escenario=rr(0),this.escenariosCompletados=0,this.fd=bc(0),this.minas=[],this.escalaTiempo=1,this.t0=0,this.cierre=null,this.transicion=null,this.tAbs=0,this.pausado=!1,this.velocidad=1,this.acum=0,this.sigId=1,this.registro=[],this.jugador={x:0,z:0,dir:0,hp:Bn.hp,hpMax:Bn.hp,nivel:1,xp:0,xpSig:Bs(1),inv:0,dash:{t:0,dx:0,dz:1},mods:{vel:1,iman:1,dano:1,cadencia:1,regen:0},armas:{laser:1},cd:{laser:.2,pulso:1.5,riel:2},orbAng:0,automata:new ir(qr)},this.cargasMax=kn.cargas,this.red=new sr(ar(this.cargasMax)),this.previo=null,this.heredadas=new Set,this.enemigos=[],this.gemas=[],this.balas=[],this.balasE=[],this.opciones=[],this.pendientes=0,this.entrada={x:0,z:0},this.oleada=0,this.jefe=null,this.jefeFinal=!1,this.stats={bajas:{dron:0,enjambre:0,asteroide:0,interceptor:0,nodriza:0,coloso:0,fragmentador:0,fragmento:0,perforador:0,medusa:0,centinelaM:0,gusano:0,sembrador:0},danoRecibido:0,esquives:0,golpes:0,mejoras:[],porOleada:[]},this._ini={t:0,dano:0,bajas:0},this.reloj.programarEn(1.2,{k:"spawn"}),this.cambiarOleada(1),this.equiparNave(0)}get tiempo(){return this.reloj.ahora}get eligiendo(){return this.fase==="mejora"||this.fase==="transicion"&&!!this.transicion&&!!this.transicion.herencia&&this.opciones.length>0}get nave(){return Sc(this.escIdx)}get activa(){return this.fase==="jugando"||this.fase==="mejora"}log(t,e="info"){this.registro.push({t:this.tiempo,texto:t,tipo:e}),this.registro.length>60&&this.registro.shift(),this.emit("log",{texto:t,tipo:e})}fx(t){this.emit("fx",t)}totalBajas(){return Object.values(this.stats.bajas).reduce((t,e)=>t+e,0)}energia(){const t=this.red.marcado();return{cargas:t.Carga,recargando:t.Recargando,maximo:this.cargasMax,invariante:t.Carga+t.Recargando===this.cargasMax}}pedirEsquive(){const t=this.jugador;if(!this.activa||t.dash.t>0||!this.red.habilitada("t_esquivar"))return!1;this.red.disparar("t_esquivar"),this.reloj.programarEn(kn.recarga,{k:"recargar"});let e=this.entrada.x,n=this.entrada.z;Math.hypot(e,n)<.1&&(e=Math.sin(t.dir),n=Math.cos(t.dir));const s=Math.hypot(e,n)||1;return t.dash={t:kn.duracion,dx:e/s,dz:n/s},t.inv=Math.max(t.inv,kn.invulnerable),this.stats.esquives++,this.fx({tipo:"esquive",x:t.x,z:t.z}),!0}atender(t){if(t.k==="spawn")this.activa&&!this.cierre&&this.aparecer(),this.reloj.programarEn(this.rng.exponencial(Math.max(Zn.minIntervalo,hu(this.oleada+Zn.adelanto*this.escenariosCompletados)/this.fd.aparicion)),{k:"spawn"});else if(t.k==="recargar")this.red.habilitada("t_recargar")&&(this.red.disparar("t_recargar"),this.fx({tipo:"carga"}));else if(t.k==="e"){const e=this.enemigos.find(n=>n.id===t.id);e&&e.automata.estado==="Aturdido"&&e.automata.ejecutar("recuperar")}}crear(t,e,n,s={}){const a=Je[t],r=this.escenario.radio+8,o=Math.hypot(e,n);o>r&&(e*=r/o,n*=r/o);const c={id:this.sigId++,tipo:t,def:a,x:e,z:n,hp:s.hp??a.hp*this.fd.hp,hpMax:s.hp??a.hp*this.fd.hp,dano:a.dano*this.fd.dano,automata:new ir(Eu),golpeOrb:0,t1:a.dispara?a.dispara.cada*this.rng.siguiente():a.mina?a.mina.cada*this.rng.siguiente():a.incuba?a.incuba.cada*this.rng.siguiente():0,t2:0,fx:0,fz:1,mini:!!s.mini,vx:0,vz:0};return a.embiste&&(c.pf={fase:"busca",t:0,dx:0,dz:1,cd:.2+this.rng.siguiente()*.8}),a.cuerpo&&(c.seg=Array.from({length:a.cuerpo.n},()=>({x:e,z:n}))),a.jefe&&(c.t1=a.invoca.cada*.6,c.t2=a.rafaga.cada*.5),this.enemigos.push(c),c}puntoAparicion(t){const e=this.jugador,n=this.escenario.aparicion,s=this.escenario;if(Je[t].fijo){for(let a=0;a<24;a++){const r=this.rng.siguiente()*Math.PI*2,o=18+this.rng.siguiente()*(s.radio-30),c=Math.cos(r)*o,l=Math.sin(r)*o;if(Math.hypot(c-e.x,l-e.z)>=20&&!Ws(s,c,l,4))return{x:c,z:l}}return null}for(let a=0;a<12;a++){const r=this.rng.siguiente()*Math.PI*2,o=e.x+Math.cos(r)*n.distancia,c=e.z+Math.sin(r)*n.distancia;if(!Ws(s,o,c,n.libre+2))return{x:o,z:c}}return{x:e.x+n.distancia,z:e.z}}aparecer(){if(this.enemigos.length>=nr)return;const t=this.oleada+Zn.adelanto*this.escenariosCompletados,e=uu(t,this.escenario.id),n=e.reduce((c,[,l])=>c+l,0);let s=this.rng.siguiente()*n,a=e[0][0];for(const[c,l]of e)if((s-=l)<=0){a=c;break}yc[a]&&this.enemigos.filter(c=>c.tipo===a).length>=yc[a]*(1+this.escenariosCompletados*.5)&&(a="dron");const r=this.puntoAparicion(a)||this.puntoAparicion("dron"),o=Je[a].fijo&&!this.puntoAparicion(a)?"dron":a;if(o==="enjambre")for(let c=0;c<6;c++)this.crear("enjambre",r.x+(this.rng.siguiente()-.5)*4,r.z+(this.rng.siguiente()-.5)*4);else if(Je[o].grupo)for(let c=0;c<Je[o].grupo;c++)this.crear(o,r.x+(this.rng.siguiente()-.5)*3,r.z+(this.rng.siguiente()-.5)*3);else this.crear(o,r.x,r.z)}rafagaInicial(){const t=Math.round(Zn.rafaga*this.escenariosCompletados);for(let e=0;e<t&&this.enemigos.length<nr;e++)this.aparecer()}cambiarOleada(t){this.oleada=t,this.jugador.xpSig=Bs(this.jugador.nivel,this.escenariosCompletados,t);const e=this._ini;t>1&&this.stats.porOleada.push({n:t-1,dano:Math.round(this.stats.danoRecibido-e.dano),bajas:this.totalBajas()-e.bajas}),this._ini={t:this.tiempo,dano:this.stats.danoRecibido,bajas:this.totalBajas()},this.log(`Oleada ${t}/${Es}`,"wave"),this.fx({tipo:"oleada",n:t}),t===4&&this.invocarJefe(!0),t===Es&&this.invocarJefe(!1)}invocarJefe(t){const e=this.jugador,n=this.escenario.aparicion,s=this.escenario.jefe||"nodriza",a=Je[s];let r=0,o=0,c=0;for(let h=0;h<24&&(r=this.rng.siguiente()*Math.PI*2,o=e.x+Math.cos(r)*n.jefe,c=e.z+Math.sin(r)*n.jefe,!!Ws(this.escenario,o,c,a.radio+2));h++);const l=this.crear(s,o,c,{hp:(t?lu:a.hp)*this.fd.jefe,mini:t});this.jefe=l,t||(this.jefeFinal=!0),this.log(t?`¡${a.nombre} se acerca!`:`¡JEFE FINAL: ${a.nombre}!`,"bad"),this.fx({tipo:"jefe",mini:t})}danar(t,e){if(t.automata.estado==="Destruido"||(t.hp-=e,this.fx({tipo:"impacto",x:t.x,z:t.z,id:t.id,enemigo:t.tipo}),t.hp>0))return;t.automata.ejecutar("destruir"),this.stats.bajas[t.tipo]=(this.stats.bajas[t.tipo]||0)+1,this.fx({tipo:"explosion",x:t.x,z:t.z,enemigo:t.tipo,mini:t.mini});const n=t.def.jefe?t.mini?14:24:1;for(let s=0;s<n;s++)this.gemas.push({x:t.x+(n>1?(this.rng.siguiente()-.5)*6:0),z:t.z+(n>1?(this.rng.siguiente()-.5)*6:0),v:t.def.jefe?Math.ceil(t.def.xp/(t.mini?2.2:1.6)/n*3):t.def.xp,v0:0});if(this.gemas.length>420&&this.gemas.splice(0,this.gemas.length-420),t.def.divide)for(let s=0;s<t.def.divide;s++)this.crear(t.def.divideTipo||"enjambre",t.x+(this.rng.siguiente()-.5)*2,t.z+(this.rng.siguiente()-.5)*2);t.def.jefe&&(this.log(t.mini?`${t.def.nombre} (mini) destruido`:"¡JEFE DERROTADO!","ok"),t.mini||(this.cierre={t:0}))}sincronizarNave(){const t=this.jugador,e=t.automata,n=t.hp/t.hpMax;for(let s=0;s<4;s++)t.hp<=0&&e.estado==="Critica"||n<=.33&&e.estado==="Danada"||n<=.66&&e.estado==="Intacta"?e.ejecutar("golpe"):(n>.66&&e.estado==="Danada"||n>.33&&e.estado==="Critica")&&e.ejecutar("curar")}herir(t,e=null,n=null){const s=this.jugador;if(!this.activa)return!1;const a=e===null?null:Math.atan2(n-s.z,e-s.x);return s.inv>0?(this.tiempo-(this._abs||-9)>.3&&(this._abs=this.tiempo,this.fx({tipo:"absorbido",x:s.x,z:s.z,a})),!1):(s.hp-=t,s.inv=Bn.invulnerable,this.stats.danoRecibido+=t,this.stats.golpes++,this.sincronizarNave(),this.fx({tipo:"golpe",x:s.x,z:s.z,a}),s.hp<=0&&(s.hp=0,this.terminar("derrota")),!0)}curar(t){const e=this.jugador;e.hp=Math.min(e.hpMax,e.hp+t),this.sincronizarNave()}terminar(t){this.fase==="victoria"||this.fase==="derrota"||(this.fase=t,this.log(t==="victoria"?"¡VICTORIA!":"Tu nave fue destruida",t==="victoria"?"ok":"bad"),this.fx({tipo:t}),this.emit("cambio",{tipo:t}))}equiparNave(t){const e=Sc(t),n=this.jugador;n.hpMax=e.hp,n.hp=e.hp,n.nivel=1,n.xp=0,n.xpSig=Bs(1,this.escenariosCompletados),n.mods={vel:e.vel,iman:e.iman,dano:e.dano,cadencia:e.cadencia,regen:e.regen};const s=n.cd.repulsor||0;n.armas={...e.armas},n.cd={};for(const a of Object.keys(n.armas))n.cd[a]=.4+.2*Object.keys(n.cd).length;n.cd.repulsor=s,n.orbAng=0,n.inv=0,n.automata=new ir(qr),this.cargasMax=e.esquives,this.red=new sr(ar(e.esquives)),this.stats.mejoras=[],this.pendientes=0,this.opciones=[],this.heredadas=new Set,this.emit("cambio",{tipo:"nave",nave:e})}generarHerencia(){const t=this.jugador,e=this.previo||{armas:{}},n=[],s=Object.entries(e.armas).sort((o,c)=>c[1]-o[1]).slice(0,2);for(const[o,c]of s){if(this.heredadas.has(`h:arma:${o}`))continue;const l=Jn[o],h=t.armas[o]||0,d=Math.min(c,jr.armaMax,l.maxNivel??er);h>=(l.maxNivel??er)||n.push({id:`h:arma:${o}`,titulo:`Herencia: ${l.nombre}`,cat:"HERENCIA",icono:o,css:l.css,beneficio:h?`${l.nombre} +1 nivel`:`${l.nombre} nivel ${d}`,detalle:h?`Tu ${l.nombre} sube un nivel.`:`Te llevas tu ${l.nombre} al nivel ${d}.`,desc:"",peso:3,k:d})}const a=(o,c,l,h,d,u,f)=>{this.heredadas.has(`h:${o}`)||n.push({id:`h:${o}`,titulo:`Herencia: ${f}`,cat:"HERENCIA",icono:l,css:h,beneficio:d,detalle:u,desc:u,peso:1.5})};a("p:dano","DAÑO","dano","#ff7a1a","+15 % daño","Aumenta el daño de las armas salvo el Repulsor.","Potencia"),a("p:cadencia","CADENCIA","cadencia","#ffd400","+12 % cadencia","Tus armas disparan más seguido.","Recarga rápida"),a("p:vida","VIDA","vida","#00ff9c","+25 vida máxima","Más resistencia.","Casco reforzado"),a("p:vel","MOVILIDAD","vel","#7aa2ff","+12 % velocidad","Tu nave se mueve más rápido.","Motores"),this.cargasMax<kn.maxCargas&&a("p:esquive","MOVILIDAD","esquive","#00f0ff","+1 esquive","Un esquive más seguido.","Esquive extra"),a("p:regen","VIDA","regen","#00ff9c","+0.6 vida/s","Regeneración continua.","Reparación");const r=[];for(;r.length<3&&n.length;){const o=n.reduce((h,d)=>h+d.peso,0);let c=this.rng.siguiente()*o,l=0;for(;l<n.length-1&&!((c-=n[l].peso)<=0);l++);r.push(n.splice(l,1)[0])}return r}beneficioArma(t,e){const n={dano:1,cadencia:1},s=Vn[t](e,n),a=Vn[t](e+1,n),r=(c,l)=>Math.round((l/c-1)*100),o=c=>c.toFixed(0);return t==="laser"?{beneficio:a.balas>s.balas?`+${a.balas-s.balas} proyectil`:`+${r(s.dano,a.dano)} % daño`,detalle:`Daño ${o(s.dano)} → ${o(a.dano)}, cadencia +${Math.round((s.cada/a.cada-1)*100)} %, ${a.balas} proyectil(es)`}:t==="pulso"?{beneficio:`+${r(s.dano,a.dano)} % daño`,detalle:`Radio ${s.radio.toFixed(1)} → ${a.radio.toFixed(1)}, cada ${a.cada.toFixed(1)} s`}:t==="orbitas"?{beneficio:`+${a.cantidad-s.cantidad} aro`,detalle:`${a.cantidad} esferas, daño ${o(s.dano)} → ${o(a.dano)}`}:{beneficio:`+${r(s.dano,a.dano)} % daño`,detalle:`Daño ${o(s.dano)} → ${o(a.dano)}, cada ${a.cada.toFixed(1)} s`}}generarOpciones(){const t=this.jugador,e=[],n={repulsor:"Empuje",pulso:"Onda",orbitas:"Aros",riel:"Rayo",laser:"Disparo"};for(const r of Object.keys(Jn)){const o=t.armas[r]||0,c=Jn[r];if(o===0)e.push({id:`arma:${r}`,titulo:`Nueva arma: ${c.nombre}`,desc:c.desc,detalle:c.desc,css:c.css,icono:r,cat:"NUEVA ARMA",beneficio:n[r],peso:3});else if(o<(c.maxNivel??er)){const l=this.beneficioArma(r,o);e.push({id:`arma:${r}`,titulo:`${c.nombre} nivel ${o+1}`,desc:l.detalle,detalle:l.detalle,css:c.css,icono:r,cat:c.nombre.toUpperCase(),beneficio:l.beneficio,peso:2})}}const s=(r,o,c,l,h,d,u,f=1)=>e.push({id:r,cat:o,icono:c,css:l,beneficio:h,detalle:d,desc:d,titulo:u,peso:f});s("p:vel","MOVILIDAD","vel","#7aa2ff","+12 % velocidad","Tu nave se mueve más rápido.","Motores"),s("p:dano","DAÑO","dano","#ff7a1a","+15 % daño","Aumenta el daño de las armas salvo el Repulsor.","Potencia"),s("p:cadencia","CADENCIA","cadencia","#ffd400","+12 % cadencia","Acelera las armas salvo el Repulsor.","Recarga rápida"),s("p:iman","IMÁN","iman","#c6ff00","+40 % imán","Recoges cristales desde más lejos.","Imán"),s("p:vida","VIDA","vida","#00ff9c","+25 vida máxima","También recupera 25 de vida.","Casco reforzado"),s("p:regen","VIDA","regen","#00ff9c","+0.6 vida/s","Regeneración continua.","Reparación"),this.cargasMax<kn.maxCargas&&s("p:esquive","MOVILIDAD","esquive","#00f0ff","+1 esquive","Puedes esquivar una vez más seguida.","Esquive extra",1.5),t.hp<t.hpMax*.7&&s("p:curar","VIDA","curar","#00ff9c",`Cura ${Math.round(Math.min(t.hpMax*.5,t.hpMax-t.hp))} de vida`,"Cura el 50 % de tu vida máxima (sin pasar del máximo).","Botiquín",2.5);const a=[];for(;a.length<3&&e.length;){const r=e.reduce((l,h)=>l+h.peso,0);let o=this.rng.siguiente()*r,c=0;for(;c<e.length-1&&!((o-=e[c].peso)<=0);c++);a.push(e.splice(c,1)[0])}return a}elegirMejora(t){let e=t;if(!this.eligiendo)return!1;const n=this.fase==="transicion",s=this.jugador,a=this.opciones.find(r=>r.id===e);if(!a)return!1;if(n&&(this.heredadas.add(e),e=e.slice(2)),e==="arma:repulsor")s.armas.repulsor=1,s.cd.repulsor=Math.max(0,s.cd.repulsor||0);else if(a.k&&e.startsWith("arma:")){const r=e.slice(5);s.armas[r]=(s.armas[r]||0)>0?s.armas[r]+1:a.k,s.cd[r]=.5}else if(e.startsWith("arma:")){const r=e.slice(5);s.armas[r]=(s.armas[r]||0)+1,s.armas[r]===1&&(s.cd[r]=.5)}else if(e==="p:vel")s.mods.vel*=1.12;else if(e==="p:dano")s.mods.dano*=1.15;else if(e==="p:cadencia")s.mods.cadencia*=1.12;else if(e==="p:iman")s.mods.iman*=1.4;else if(e==="p:vida")s.hpMax+=25,this.curar(25);else if(e==="p:regen")s.mods.regen+=.6;else if(e==="p:curar")this.curar(s.hpMax*.5);else if(e==="p:esquive"){const r=this.red.M;this.cargasMax++,this.red=new sr(ar(this.cargasMax)),this.red.M=[r[0]+1,r[1]]}return this.stats.mejoras.push(a.titulo),this.fx({tipo:"evolucion",etapa:this.etapa()}),this.fx({tipo:"mejora",id:e,cat:a.cat,icono:a.icono,css:a.css,x:s.x,z:s.z}),this.pendientes--,this.emit("cambio",{tipo:"mejora",id:t,opcion:a}),this.pendientes>0?(this.opciones=n?this.generarHerencia():this.generarOpciones(),this.emit("cambio",{tipo:"opciones"})):n?(this.opciones=[],this.transicion.herencia=!1,this.emit("cambio",{tipo:"sigue"})):(this.fase="jugando",this.opciones=[],this.emit("cambio",{tipo:"sigue"})),!0}etapa(){return Math.floor(this.stats.mejoras.length/3)+1}ganarXp(t){const e=this.jugador;for(e.xp+=t;e.xp>=e.xpSig;)e.xp-=e.xpSig,e.nivel++,e.xpSig=Bs(e.nivel,this.escenariosCompletados,this.oleada),this.pendientes++,this.fx({tipo:"nivel"})}masCercano(t){const e=this.jugador;let n=null,s=t;for(const a of this.enemigos){if(a.automata.estado==="Destruido")continue;const r=si(a,e)-a.def.radio;r<s&&(s=r,n=a)}return n}armar(t){!this.jugador.armas.repulsor&&this.jugador.cd.repulsor>0&&(this.jugador.cd.repulsor=Math.max(0,this.jugador.cd.repulsor-t));const e=this.jugador,n=e.mods;for(const s of Object.keys(e.armas)){const a=e.armas[s];if(s==="orbitas"){const r=Vn.orbitas(a,n);e.orbAng+=r.vel*t;for(const o of this.enemigos)if(o.golpeOrb-=t,!(o.golpeOrb>0||o.automata.estado==="Destruido"))for(let c=0;c<r.cantidad;c++){const l=e.orbAng+c*Math.PI*2/r.cantidad,h=e.x+Math.cos(l)*r.radio,d=e.z+Math.sin(l)*r.radio;if(Math.hypot(o.x-h,o.z-d)<.9+o.def.radio){this.danar(o,r.dano),o.golpeOrb=r.golpe;break}}continue}if(e.cd[s]-=t,!(e.cd[s]>0)){if(s==="laser"){const r=Vn.laser(a,n),o=this.masCercano(r.rango);if(!o){e.cd.laser=.05;continue}e.cd.laser=r.cada;const c=Math.atan2(o.z-e.z,o.x-e.x);for(let l=0;l<r.balas;l++){const h=c+(l-(r.balas-1)/2)*.14;this.balas.push({x:e.x,z:e.z,vx:Math.cos(h)*r.vel,vz:Math.sin(h)*r.vel,dano:r.dano,vida:1.1})}this.fx({tipo:"disparo",arma:"laser",x:e.x,z:e.z,a:c})}else if(s==="pulso"){const r=Vn.pulso(a,n);if(!this.masCercano(r.radio*1.2)){e.cd.pulso=.1;continue}e.cd.pulso=r.cada,this.fx({tipo:"pulso",x:e.x,z:e.z,radio:r.radio});for(const o of this.minas)Math.hypot(o.x-e.x,o.z-e.z)<r.radio&&(o.vida=0,this.fx({tipo:"minaFin",x:o.x,z:o.z,boom:!1}));this.minas=this.minas.filter(o=>o.vida>0);for(const o of[...this.enemigos]){if(o.automata.estado==="Destruido")continue;const c=si(o,e);if(!(c>r.radio+o.def.radio)&&(this.danar(o,r.dano),o.automata.estado!=="Destruido"&&!o.def.jefe)){const l=c||1;o.x+=(o.x-e.x)/l*r.empuje,o.z+=(o.z-e.z)/l*r.empuje,o.automata.estado==="Persiguiendo"&&(o.automata.ejecutar("aturdir"),this.reloj.programarEn(.6,{k:"e",id:o.id,ev:"recuperar"}))}}}else if(s==="repulsor"){const r=Vn.repulsor(),o=this.enemigos.filter(c=>c.automata.estado!=="Destruido"&&si(c,e)<=r.radio);if(o.length<r.minimo){e.cd.repulsor=.2;continue}e.cd.repulsor=r.cada,this.fx({tipo:"repulsor",x:e.x,z:e.z,radio:r.radio});for(const c of o){const l=Math.min(1,1.3333333333333333-si(c,e)/r.radio);if(this.danar(c,Math.round(r.dano*l)),c.automata.estado==="Destruido"||c.def.jefe||c.def.fijo)continue;const h=Math.atan2(c.z-e.z,c.x-e.x),d=r.empuje*l/(1+.6*c.def.radio);c.x+=Math.cos(h)*d,c.z+=Math.sin(h)*d,this.empujar(c,c.def.radio)}}else if(s==="riel"){const r=Vn.riel(a,n);let o=null,c=-1;for(const u of this.enemigos){if(u.automata.estado==="Destruido")continue;si(u,e)<30&&u.hp>c&&(c=u.hp,o=u)}if(!o){e.cd.riel=.1;continue}e.cd.riel=r.cada;const l=Math.atan2(o.z-e.z,o.x-e.x),h=Math.cos(l),d=Math.sin(l);this.fx({tipo:"riel",a:l,x:e.x,z:e.z,x2:e.x+h*r.largo,z2:e.z+d*r.largo});for(const u of[...this.enemigos]){if(u.automata.estado==="Destruido")continue;const f=u.x-e.x,m=u.z-e.z,v=f*h+m*d,p=Math.abs(f*d-m*h);v>0&&v<r.largo&&p<r.ancho+u.def.radio&&this.danar(u,r.dano)}}}}}empujar(t,e){for(const n of this.escenario.obstaculos){const s=t.x-n.x,a=t.z-n.z,r=n.r+e;if(Math.abs(s)>r||Math.abs(a)>r)continue;const o=s*s+a*a;if(o<r*r){const c=Math.sqrt(o)||.001;t.x=n.x+s/c*r,t.z=n.z+a/c*r}}}moverJugador(t,e=!0){const n=this.jugador,s=this.escenario.radio;n.inv>0&&(n.inv-=t),e&&n.mods.regen>0&&n.hp<n.hpMax&&(n.hp=Math.min(n.hpMax,n.hp+n.mods.regen*t),this.sincronizarNave());let a=this.entrada.x,r=this.entrada.z;const o=Math.hypot(a,r);o>1&&(a/=o,r/=o),o>.05&&(n.dir=Math.atan2(a,r));const c=e&&this.lentoJ||1;let l=a*Bn.velocidad*n.mods.vel*c,h=r*Bn.velocidad*n.mods.vel*c;if(n.dash.t>0){n.dash.t-=t;const f=kn.distancia/kn.duracion;l=n.dash.dx*f,h=n.dash.dz*f}n.x+=l*t,n.z+=h*t,n.vx=l,n.vz=h;const d=Math.hypot(n.x,n.z),u=s-1;d>u&&(n.x*=u/d,n.z*=u/d),this.empujar(n,Bn.radio)}paso(t=Os){if(this.fase==="transicion"){this.pasoTransicion(t);return}if(!this.activa)return;this.reloj.avanzar(t);const e=Math.min(Es,Math.floor((this.tiempo-this.t0)/cu)+1);e!==this.oleada&&this.cambiarOleada(e),this.moverJugador(t),this.armar(t),this.moverEnemigos(t),this.moverBalas(t),this.moverGemas(t),this.enemigos=this.enemigos.filter(n=>n.automata.estado!=="Destruido"),this.jefe&&this.jefe.automata.estado==="Destruido"&&(this.jefe=null),this.pendientes>0&&this.fase==="jugando"&&(this.opciones=this.generarOpciones(),this.fase="mejora",this.emit("cambio",{tipo:"opciones"})),this.cierre&&this.fase==="jugando"&&this.avanzarCierre(t)}avanzarCierre(t){const e=this.cierre;if(e.t+=t,e.t>Ec.limpieza){for(const n of this.enemigos)n.automata.estado!=="Destruido"&&(n.automata.ejecutar("destruir"),this.fx({tipo:"explosion",x:n.x,z:n.z,enemigo:n.tipo,mini:!1}));this.enemigos=this.enemigos.filter(n=>n.automata.estado!=="Destruido"),this.balasE.length=0}if(this.minas.length=0,!(this.enemigos.length||this.balasE.length||this.pendientes>0)){for(const n of this.gemas)this.ganarXp(n.v);this.gemas=[],!(this.pendientes>0)&&this.iniciarTransicion()}}iniciarTransicion(){this.fase="transicion",this.cierre=null,this.balas.length=0,this.balasE.length=0,this.minas.length=0,this.jefe=null,this.escenariosCompletados++,this.transicion={t:0,cambiado:!1,cuenta:null,siguiente:rr(this.escIdx+1)},this.log(`Escenario superado: ${this.escenario.nombre}`,"ok"),this.emit("cambio",{tipo:"transicion"})}pasoTransicion(t){const e=this.transicion,n=Ec,s=this.jugador;if(e.herencia||(e.t+=t),this.moverJugador(t,!1),!e.cambiado&&e.t>=n.salida&&(e.cambiado=!0,this.escIdx++,this.escenario=rr(this.escIdx),s.x=this.escenario.inicio.x,s.z=this.escenario.inicio.z,s.dash.t=0,s.inv=0,this.t0=this.tiempo,this.oleada=0,this.jefeFinal=!1,this.minas.length=0,this.fd=bc(this.escenariosCompletados),this.cambiarOleada(1),this.previo={armas:{...s.armas},mods:{...s.mods}},this.equiparNave(this.escIdx),this.emit("cambio",{tipo:"escenario",escenario:this.escenario,nave:this.nave}),e.herencia=!0,this.pendientes=jr.elecciones,this.opciones=this.generarHerencia(),this.opciones.length?this.emit("cambio",{tipo:"opciones"}):(e.herencia=!1,this.pendientes=0)),!e.cambiado||e.herencia)return;const a=e.t-n.salida-n.entrada;if(a<0)return;const r=n.cuenta-Math.floor(a);r<=0?(this.fase="jugando",this.transicion=null,this.rafagaInicial(),this.emit("cambio",{tipo:"cuenta",n:0}),this.emit("cambio",{tipo:"sigue"})):r!==e.cuenta&&(e.cuenta=r,this.emit("cambio",{tipo:"cuenta",n:r}))}moverEnemigos(t){const e=this.jugador,n=this.fd;let s=1;for(const r of this.enemigos){if(r.automata.estado==="Destruido")continue;const o=r.def,c=si(r,e)||.001,l=(e.x-r.x)/c,h=(e.z-r.z)/c;if(r.fx=l,r.fz=h,r.automata.estado==="Persiguiendo"){let d=o.vel,u=l,f=h,m=!1;if(o.jefe?c<13&&(d=0):o.distancia&&(c<o.distancia?d=-d*.5:c<o.distancia+2&&(d=0),r.x+=-h*2.2*t,r.z+=l*2.2*t),o.embiste){const p=r.pf,g=o.embiste;p.fase==="busca"?(c<g.alcance&&(p.cd-=t),p.cd<=0&&c<g.alcance&&c>5&&(p.fase="aviso",p.t=g.aviso)):p.fase==="aviso"?(p.t-=t,d=0,p.dx=l,p.dz=h,p.t<=0&&(p.fase="embiste",p.t=g.dur)):(p.t-=t,u=p.dx,f=p.dz,d=g.vel,m=!0,(p.t<=0||Ws(this.escenario,r.x+u*1.2,r.z+f*1.2,o.radio))&&(p.fase="busca",p.cd=g.espera))}const v=o.cuerpo?{amp:.7,freq:3.2}:o.zigzag;if(v){const p=Math.sin(this.tiempo*v.freq+r.id)*v.amp,g=Math.hypot(l-h*p,h+l*p)||1;u=(l-h*p)/g,f=(h+l*p)/g}if(o.repara)for(const p of this.enemigos)p!==r&&!p.def.jefe&&p.hp<p.hpMax&&p.automata.estado!=="Destruido"&&si(p,r)<o.repara.radio&&(p.hp=Math.min(p.hpMax,p.hp+o.repara.ritmo*t));if(o.red&&c<o.red.radio&&(s=Math.min(s,o.red.lentitud)),o.incuba&&(r.t1-=t,r.t1<=0&&(r.t1=o.incuba.cada,this.enemigos.filter(p=>p.tipo===o.incuba.tipo).length<o.incuba.max*(1+this.escenariosCompletados*.5)&&this.enemigos.length<nr))){for(let p=0;p<o.incuba.cantidad;p++)this.crear(o.incuba.tipo,r.x+(this.rng.siguiente()-.5)*3,r.z+(this.rng.siguiente()-.5)*3);this.fx({tipo:"incuba",x:r.x,z:r.z})}if(o.gravedad&&c<o.gravedad.radio){const p=o.gravedad.fuerza*(1-c/o.gravedad.radio)*t;e.x+=l*p,e.z+=h*p,this.empujar(e,Bn.radio);const g=Math.hypot(e.x,e.z),y=this.escenario.radio-1;g>y&&(e.x*=y/g,e.z*=y/g)}if(!o.fijo)if(d>0&&!m){const[p,g]=this.rodear(r,u,f);r.x+=p*d*t,r.z+=g*d*t}else d>0?(r.x+=u*d*t,r.z+=f*d*t):(r.x+=l*d*t,r.z+=h*d*t);if(o.dispara&&(r.t1-=t,r.t1<=0&&c<(o.dispara.alcance||26))){r.t1=o.dispara.cada;const p=o.dispara;for(const g of p.doble?[-.55,.55]:[0])this.balasE.push({x:r.x-h*g,z:r.z+l*g,vx:l*p.vel,vz:h*p.vel,dano:p.dano*n.dano,vida:3.2});this.fx({tipo:"disparoE",x:r.x,z:r.z,cual:r.tipo})}if(o.mina&&(r.t1-=t,r.t1<=0&&c<40&&(r.t1=o.mina.cada,this.minas.push({id:this.sigId++,x:r.x,z:r.z,vida:o.mina.vida,arma:o.mina.arma,dano:o.mina.dano*n.dano,radio:o.mina.radio}),this.minas.length>o.mina.max*(1+this.escenariosCompletados*.5)&&this.minas.shift(),this.fx({tipo:"mina",x:r.x,z:r.z}))),o.cuerpo){let p=r.x,g=r.z;for(const y of r.seg){const _=p-y.x,x=g-y.z,A=Math.hypot(_,x);A>o.cuerpo.paso&&(y.x=p-_/A*o.cuerpo.paso,y.z=g-x/A*o.cuerpo.paso),this.empujar(y,o.cuerpo.radio*.8),p=y.x,g=y.z}}if(o.jefe){if(r.t1-=t,r.t2-=t,r.t1<=0){r.t1=o.invoca.cada;for(let p=0;p<o.invoca.cantidad;p++)this.crear(o.invoca.tipo||"dron",r.x+(this.rng.siguiente()-.5)*6,r.z+(this.rng.siguiente()-.5)*6);this.fx({tipo:"invoca",x:r.x,z:r.z})}if(r.t2<=0){r.t2=o.rafaga.cada*(r.hp<r.hpMax*.4?.7:1);const p=o.rafaga,g=this.rng.siguiente()*6.28,y=o.canones,_=r.mini?.8:1;for(let x=0;x<p.balas;x++){const A=g+x*Math.PI*2/p.balas,T=Math.round((A-y.fase)/(Math.PI*2/y.n)),C=y.fase+T*(Math.PI*2/y.n);this.balasE.push({x:r.x+Math.cos(C)*y.radio*_,z:r.z+Math.sin(C)*y.radio*_,vx:Math.cos(A)*p.vel,vz:Math.sin(A)*p.vel,dano:p.dano*n.dano,vida:4})}this.fx({tipo:"rafaga",x:r.x,z:r.z})}}}if(c<o.radio+.9&&this.herir(r.dano,r.x,r.z),o.cuerpo){for(const d of r.seg)if(Math.hypot(d.x-e.x,d.z-e.z)<o.cuerpo.radio+.9){this.herir(r.dano,d.x,d.z);break}}}this.lentoJ=s,this.moverMinas(t);const a=new Map;for(const r of this.enemigos){const o=`${Math.floor(r.x/3)},${Math.floor(r.z/3)}`;(a.get(o)||a.set(o,[]).get(o)).push(r)}for(const[r,o]of a){const[c,l]=r.split(",").map(Number);for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){const u=a.get(`${c+h},${l+d}`);if(u)for(const f of o)for(const m of u){if(f.id>=m.id)continue;const v=m.x-f.x,p=m.z-f.z,g=(f.def.radio+m.def.radio)*.8,y=v*v+p*p;if(y<g*g&&y>1e-6){const _=Math.sqrt(y),x=(g-_)*.5,A=f.def.jefe?0:1,T=m.def.jefe?0:1;f.x-=v/_*x*A,f.z-=p/_*x*A,m.x+=v/_*x*T,m.z+=p/_*x*T}}}}for(const r of this.enemigos){this.empujar(r,r.def.radio);const o=Math.hypot(r.x,r.z),c=this.escenario.radio+9;o>c&&(r.x*=c/o,r.z*=c/o)}}moverMinas(t){const e=this.jugador;for(const n of this.minas)n.vida-=t,n.arma-=t,n.arma<=0&&Math.hypot(n.x-e.x,n.z-e.z)<n.radio?(this.herir(n.dano,n.x,n.z),n.vida=0,this.fx({tipo:"minaFin",x:n.x,z:n.z,boom:!0})):n.vida<=0&&this.fx({tipo:"minaFin",x:n.x,z:n.z,boom:!1});this.minas=this.minas.filter(n=>n.vida>0)}toca(t,e,n,s){if(Math.hypot(t.x-e,t.z-n)<t.def.radio+s)return!0;if(t.seg){for(const a of t.seg)if(Math.hypot(a.x-e,a.z-n)<t.def.cuerpo.radio+s)return!0}return!1}rodear(t,e,n){const s=this.escenario.obstaculos;if(!s.length)return[e,n];let a=0,r=0,o=!1;for(const d of s){const u=d.x-t.x,f=d.z-t.z,m=d.r+t.def.radio+1.4,v=5+t.def.radio,p=u*e+f*n;if(p<=0||p>m+v)continue;const g=e*f-n*u;if(Math.abs(g)>=m)continue;o=!0,t.lado||(t.lado=g>=0?-1:1);const y=1-p/(m+v);a+=-n*t.lado*(.6+1.6*y),r+=e*t.lado*(.6+1.6*y)}if(!o)return t.lado=0,[e,n];const c=e+a,l=n+r,h=Math.hypot(c,l)||1;return[c/h,l/h]}bloqueada(t){for(const e of this.escenario.obstaculos)if((t.x-e.x)**2+(t.z-e.z)**2<(e.r*.95)**2)return!0;return!1}moverBalas(t){const e=this.jugador;for(const n of this.balas){n.x+=n.vx*t,n.z+=n.vz*t,n.vida-=t;for(const s of this.enemigos)if(s.automata.estado!=="Destruido"&&this.toca(s,n.x,n.z,.45)){let a=n.dano;if(s.def.escudo){const r=n.x-s.x,o=n.z-s.z,c=Math.hypot(r,o)||1;(r*s.fx+o*s.fz)/c>Math.cos(s.def.escudo.arco/2)&&(a*=s.def.escudo.reduce,(s.escT=s.escT||0)<=this.tiempo&&(s.escT=this.tiempo+.15,this.fx({tipo:"escudoE",x:n.x,z:n.z})))}this.danar(s,a),n.vida=0;break}}for(const n of this.balas)if(n.vida>0){if(this.bloqueada(n))n.vida=0;else for(const s of this.minas)if(s.vida>0&&Math.hypot(s.x-n.x,s.z-n.z)<1){s.vida=0,n.vida=0,this.fx({tipo:"minaFin",x:s.x,z:s.z,boom:!1});break}}this.minas=this.minas.filter(n=>n.vida>0),this.balas=this.balas.filter(n=>n.vida>0);for(const n of this.balasE)n.x+=n.vx*t,n.z+=n.vz*t,n.vida-=t,Math.hypot(n.x-e.x,n.z-e.z)<1.1&&this.herir(n.dano,n.x-n.vx*.05,n.z-n.vz*.05)&&(n.vida=0);for(const n of this.balasE)n.vida>0&&this.bloqueada(n)&&(n.vida=0);this.balasE=this.balasE.filter(n=>n.vida>0)}moverGemas(t){const e=this.jugador,n=Bn.iman*e.mods.iman,s=[];for(const a of this.gemas){const r=Math.hypot(e.x-a.x,e.z-a.z);(r<n||a.v0>0)&&(a.v0=Math.min(40,(a.v0||8)+40*t),a.x+=(e.x-a.x)/(r||1)*a.v0*t,a.z+=(e.z-a.z)/(r||1)*a.v0*t),r<1.2?(this.ganarXp(a.v),this.fx({tipo:"recoger"})):s.push(a)}this.gemas=s}avanzar(t,e=Xr.lentitud){if(this.pausado)return;this.escalaTiempo+=((this.fase==="mejora"?e:1)-this.escalaTiempo)*Math.min(1,t*Xr.suavidad),this.acum+=t*this.velocidad*this.escalaTiempo;let n=0;for(;this.acum>=Os&&n++<240;)this.paso(Os),this.acum-=Os}orbitasPos(){const t=this.jugador,e=t.armas.orbitas;if(!e)return[];const n=Vn.orbitas(e,t.mods);return Array.from({length:n.cantidad},(s,a)=>{const r=t.orbAng+a*Math.PI*2/n.cantidad;return{x:t.x+Math.cos(r)*n.radio,z:t.z+Math.sin(r)*n.radio}})}informe(){const t=this.stats,e=this.jugador,n=this.totalBajas(),s=n*10+Math.floor(this.tiempo)*2+e.nivel*50+(this.fase==="victoria"?1e3:0);return{resultado:this.fase,tiempo:this.tiempo,oleada:this.oleada,nivel:e.nivel,bajas:{...t.bajas},totalBajas:n,danoRecibido:Math.round(t.danoRecibido),esquives:t.esquives,armas:{...e.armas},escenarios:this.escenariosCompletados,mejoras:[...t.mejoras],porOleada:t.porOleada,puntos:s}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",wu=0,Tc=1,Cu=2,eh=1,Ru=2,Ln=3,ei=0,Ve=1,Re=2,In=0,ji=1,$n=2,Ac=3,wc=4,Pu=5,fi=100,Lu=101,Du=102,Iu=103,Uu=104,Nu=200,zu=201,Fu=202,Ou=203,$r=204,Yr=205,Bu=206,ku=207,Vu=208,Gu=209,Hu=210,Wu=211,ju=212,Xu=213,qu=214,Jr=0,Zr=1,Kr=2,$i=3,Qr=4,to=5,eo=6,no=7,nh=0,$u=1,Yu=2,ti=0,ih=1,sh=2,ah=3,jo=4,Ju=5,rh=6,oh=7,ch=300,Yi=301,Ji=302,io=303,so=304,Xa=306,Oa=1e3,mi=1001,ao=1002,Ke=1003,Zu=1004,js=1005,vn=1006,or=1007,gi=1008,zn=1009,lh=1010,hh=1011,Ls=1012,Xo=1013,xi=1014,xn=1015,Un=1016,qo=1017,$o=1018,Zi=1020,uh=35902,dh=1021,fh=1022,un=1023,ph=1024,mh=1025,Xi=1026,Ki=1027,Yo=1028,Jo=1029,gh=1030,Zo=1031,Ko=1033,Pa=33776,La=33777,Da=33778,Ia=33779,ro=35840,oo=35841,co=35842,lo=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,vo=37811,xo=37812,_o=37813,Mo=37814,yo=37815,bo=37816,So=37817,Eo=37818,To=37819,Ao=37820,wo=37821,Ua=36492,Co=36494,Ro=36495,vh=36283,Po=36284,Lo=36285,Do=36286,Ku=3200,Qu=3201,xh=0,td=1,Yn="",Ye="srgb",ss="srgb-linear",qa="linear",ae="srgb",Ti=7680,Cc=519,ed=512,nd=513,id=514,_h=515,sd=516,ad=517,rd=518,od=519,Rc=35044,Pc="300 es",Dn=2e3,Ba=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Na=Math.PI/180,Io=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function cr(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,a,r,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],y=s[1],_=s[4],x=s[7],A=s[2],T=s[5],C=s[8];return a[0]=r*v+o*y+c*A,a[3]=r*p+o*_+c*T,a[6]=r*g+o*x+c*C,a[1]=l*v+h*y+d*A,a[4]=l*p+h*_+d*T,a[7]=l*g+h*x+d*C,a[2]=u*v+f*y+m*A,a[5]=u*p+f*_+m*T,a[8]=u*g+f*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*r)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*a-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lr.makeScale(t,e)),this}rotate(t){return this.premultiply(lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new jt;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){const i=ka("canvas");return i.style.display="block",i}const Lc={};function ys(i){i in Lc||(Lc[i]=!0,console.warn(i))}function hd(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function ud(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Dc=[.64,.33,.3,.6,.15,.06],Ic=[.2126,.7152,.0722],Uc=[.3127,.329],Nc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[ss]:{primaries:Dc,whitePoint:Uc,transfer:qa,toXYZ:Nc,fromXYZ:zc,luminanceCoefficients:Ic,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Dc,whitePoint:Uc,transfer:ae,toXYZ:Nc,fromXYZ:zc,luminanceCoefficients:Ic,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Ai;class fd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=ka("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ka("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Nn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class yh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(hr(s[r].image)):a.push(hr(s[r]))}else a=hr(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;class Fe extends as{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=mi,s=mi,a=vn,r=gi,o=un,c=zn,l=Fe.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=rs(),this.name="",this.source=new yh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=ch;Fe.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(f+1)/2,A=(g+1)/2,T=(h+u)/4,C=(d+v)/4,P=(m+p)/4;return _>x&&_>A?_<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(_),s=T/n,a=C/n):x>A?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=T/s,a=P/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=C/a,s=P/a),this.set(n,s,a,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new yh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let p=1-o;const g=c*u+l*f+h*m+d*v,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const A=Math.sqrt(_),T=Math.atan2(A,g*y);p=Math.sin(p*T)/A,o=Math.sin(o*T)/A}const x=o*y;if(c=c*p+u*x,l=l*p+f*x,h=h*p+m*x,d=d*p+v*x,p===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(a/2),u=c(n/2),f=c(s/2),m=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),d=2*(a*n-r*e);return this.x=e+c*l+r*d-o*h,this.y=n+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ur.copy(this).projectOnVector(t),this.sub(ur)}reflect(t){return this.sub(ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ur=new D,Fc=new Mi;class yi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,cn):cn.fromBufferAttribute(a,r),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),qs.subVectors(this.max,fs),wi.subVectors(t.a,fs),Ci.subVectors(t.b,fs),Ri.subVectors(t.c,fs),Gn.subVectors(Ci,wi),Hn.subVectors(Ri,Ci),ai.subVectors(wi,Ri);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-ai.z,ai.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,ai.z,0,-ai.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-ai.y,ai.x,0];return!dr(e,wi,Ci,Ri,qs)||(e=[1,0,0,0,1,0,0,0,1],!dr(e,wi,Ci,Ri,qs))?!1:($s.crossVectors(Gn,Hn),e=[$s.x,$s.y,$s.z],dr(e,wi,Ci,Ri,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,Xs=new yi,wi=new D,Ci=new D,Ri=new D,Gn=new D,Hn=new D,ai=new D,fs=new D,qs=new D,$s=new D,ri=new D;function dr(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ri.fromArray(i,a);const o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const xd=new yi,ps=new D,fr=new D;class bi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(fr)),this.expandByPoint(ps.copy(t.center).sub(fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new D,pr=new D,Ys=new D,Wn=new D,mr=new D,Js=new D,gr=new D;class Qo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pr.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(pr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ys),o=Wn.dot(this.direction),c=-Wn.dot(Ys),l=Wn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*c-o,u=r*o-c,m=a*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pr).addScaledVector(Ys,u),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,a){mr.subVectors(e,t),Js.subVectors(n,t),gr.crossVectors(mr,Js);let r=this.direction.dot(gr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Wn.subVectors(this.origin,t);const c=o*this.direction.dot(Js.crossVectors(Wn,Js));if(c<0)return null;const l=o*this.direction.dot(mr.cross(Wn));if(l<0||c+l>r)return null;const h=-o*Wn.dot(gr);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,a,r,o,c,l,h,d,u,f,m,v,p){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,d,u,f,m,v,p)}set(t,e,n,s,a,r,o,c,l,h,d,u,f,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),a=1/Pi.setFromMatrixColumn(t,1).length(),r=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,m=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u-v*o,e[4]=-r*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,m=o*h,v=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*c,f=r*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,Md)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),jn.crossVectors(n,qe),jn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),jn.crossVectors(n,qe)),jn.normalize(),Zs.crossVectors(qe,jn),s[0]=jn.x,s[4]=Zs.x,s[8]=qe.x,s[1]=jn.y,s[5]=Zs.y,s[9]=qe.y,s[2]=jn.z,s[6]=Zs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],_=n[7],x=n[11],A=n[15],T=s[0],C=s[4],P=s[8],E=s[12],M=s[1],L=s[5],k=s[9],F=s[13],X=s[2],J=s[6],j=s[10],Q=s[14],G=s[3],ht=s[7],Mt=s[11],At=s[15];return a[0]=r*T+o*M+c*X+l*G,a[4]=r*C+o*L+c*J+l*ht,a[8]=r*P+o*k+c*j+l*Mt,a[12]=r*E+o*F+c*Q+l*At,a[1]=h*T+d*M+u*X+f*G,a[5]=h*C+d*L+u*J+f*ht,a[9]=h*P+d*k+u*j+f*Mt,a[13]=h*E+d*F+u*Q+f*At,a[2]=m*T+v*M+p*X+g*G,a[6]=m*C+v*L+p*J+g*ht,a[10]=m*P+v*k+p*j+g*Mt,a[14]=m*E+v*F+p*Q+g*At,a[3]=y*T+_*M+x*X+A*G,a[7]=y*C+_*L+x*J+A*ht,a[11]=y*P+_*k+x*j+A*Mt,a[15]=y*E+_*F+x*Q+A*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15];return m*(+a*c*d-s*l*d-a*o*u+n*l*u+s*o*f-n*c*f)+v*(+e*c*f-e*l*u+a*r*u-s*r*f+s*l*h-a*c*h)+p*(+e*l*d-e*o*f-a*r*d+n*r*f+a*o*h-n*l*h)+g*(-s*o*h-e*c*d+e*o*u+s*r*d-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],y=d*p*l-v*u*l+v*c*f-o*p*f-d*c*g+o*u*g,_=m*u*l-h*p*l-m*c*f+r*p*f+h*c*g-r*u*g,x=h*v*l-m*d*l+m*o*f-r*v*f-h*o*g+r*d*g,A=m*d*c-h*v*c-m*o*u+r*v*u+h*o*p-r*d*p,T=e*y+n*_+s*x+a*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(v*u*a-d*p*a-v*s*f+n*p*f+d*s*g-n*u*g)*C,t[2]=(o*p*a-v*c*a+v*s*l-n*p*l-o*s*g+n*c*g)*C,t[3]=(d*c*a-o*u*a-d*s*l+n*u*l+o*s*f-n*c*f)*C,t[4]=_*C,t[5]=(h*p*a-m*u*a+m*s*f-e*p*f-h*s*g+e*u*g)*C,t[6]=(m*c*a-r*p*a-m*s*l+e*p*l+r*s*g-e*c*g)*C,t[7]=(r*u*a-h*c*a+h*s*l-e*u*l-r*s*f+e*c*f)*C,t[8]=x*C,t[9]=(m*d*a-h*v*a-m*n*f+e*v*f+h*n*g-e*d*g)*C,t[10]=(r*v*a-m*o*a+m*n*l-e*v*l-r*n*g+e*o*g)*C,t[11]=(h*o*a-r*d*a-h*n*l+e*d*l+r*n*f-e*o*f)*C,t[12]=A*C,t[13]=(h*v*s-m*d*s+m*n*u-e*v*u-h*n*p+e*d*p)*C,t[14]=(m*o*s-r*v*s-m*n*c+e*v*c+r*n*p-e*o*p)*C,t[15]=(r*d*s-h*o*s+h*n*c-e*d*c-r*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,m=a*d,v=r*h,p=r*d,g=o*d,y=c*l,_=c*h,x=c*d,A=n.x,T=n.y,C=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+x)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(u+g))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+_)*C,s[9]=(p-y)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Pi.set(s[0],s[1],s[2]).length();const r=Pi.set(s[4],s[5],s[6]).length(),o=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const l=1/a,h=1/r,d=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,e.setFromRotationMatrix(ln),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Dn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,m;if(o===Dn)f=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===Ba)f=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Dn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-a),u=(e+t)*l,f=(n+s)*h;let m,v;if(o===Dn)m=(r+a)*d,v=-2*d;else if(o===Ba)m=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new D,ln=new Zt,_d=new D(0,0,0),Md=new D(1,1,1),jn=new D,Zs=new D,qe=new D,Oc=new Zt,Bc=new Mi;class sn{constructor(t=0,e=0,n=0,s=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const kc=new D,Li=new Mi,An=new Zt,Ks=new D,ms=new D,bd=new D,Sd=new Mi,Vc=new D(1,0,0),Gc=new D(0,1,0),Hc=new D(0,0,1),Wc={type:"added"},Ed={type:"removed"},Di={type:"childadded",child:null},vr={type:"childremoved",child:null};class _e extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new D,e=new sn,n=new Mi,s=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new jt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Hc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ms,Ks,this.up):An.lookAt(Ks,ms,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(An),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),vr.child=t,this.dispatchEvent(vr),vr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new D(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new D,wn=new D,xr=new D,Cn=new D,Ii=new D,Ui=new D,jc=new D,_r=new D,Mr=new D,yr=new D,br=new re,Sr=new re,Er=new re;class nn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){hn.subVectors(s,e),wn.subVectors(n,e),xr.subVectors(t,e);const r=hn.dot(hn),o=hn.dot(wn),c=hn.dot(xr),l=wn.dot(wn),h=wn.dot(xr),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(r*h-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Cn.x),c.addScaledVector(r,Cn.y),c.addScaledVector(o,Cn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return br.setScalar(0),Sr.setScalar(0),Er.setScalar(0),br.fromBufferAttribute(t,e),Sr.fromBufferAttribute(t,n),Er.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(br,a.x),r.addScaledVector(Sr,a.y),r.addScaledVector(Er,a.z),r}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),wn.subVectors(t,e),hn.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),hn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Ii.subVectors(s,n),Ui.subVectors(a,n),_r.subVectors(t,n);const c=Ii.dot(_r),l=Ui.dot(_r);if(c<=0&&l<=0)return e.copy(n);Mr.subVectors(t,s);const h=Ii.dot(Mr),d=Ui.dot(Mr);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ii,r);yr.subVectors(t,a);const f=Ii.dot(yr),m=Ui.dot(yr);if(m>=0&&f<=m)return e.copy(a);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ui,o);const p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return jc.subVectors(a,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(jc,o);const g=1/(p+v+u);return r=v*g,o=u*g,e.copy(n).addScaledVector(Ii,r).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Tr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=cd(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Tr(r,a,t+1/3),this.g=Tr(r,a,t),this.b=Tr(r,a,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Jt.fromWorkingColorSpace(De.copy(this),t),Math.round(Ie(De.r*255,0,255))*65536+Math.round(Ie(De.g*255,0,255))*256+Math.round(Ie(De.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(De.copy(this),e);const n=De.r,s=De.g,a=De.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-n)/d+2;break;case a:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ye){Jt.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Qs);const n=cr(Xn.h,Qs.h,e),s=cr(Xn.s,Qs.s,e),a=cr(Xn.l,Qs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new xt;xt.NAMES=Eh;let Td=0;class Si extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=rs(),this.name="",this.blending=ji,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=Yr,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fe extends Si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new D,ta=new it;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),a=ke(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}}class Th extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ah extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ad=0;const tn=new Zt,Ar=new _e,Ni=new D,$e=new yi,gs=new yi,Ae=new D;class oe extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Ah:Th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Ar.lookAt(t),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];$e.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors($e.min,gs.min),$e.expandByPoint(Ae),Ae.addVectors($e.max,gs.max),$e.expandByPoint(Ae)):($e.expandByPoint(gs.min),$e.expandByPoint(gs.max))}$e.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Ae.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(Ni.fromBufferAttribute(t,l),Ae.add(Ni)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new D,c[P]=new D;const l=new D,h=new D,d=new D,u=new it,f=new it,m=new it,v=new D,p=new D;function g(P,E,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),u.fromBufferAttribute(a,P),f.fromBufferAttribute(a,E),m.fromBufferAttribute(a,M),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[P].add(v),o[E].add(v),o[M].add(v),c[P].add(p),c[E].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,k=M.count;for(let F=L,X=L+k;F<X;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new D,x=new D,A=new D,T=new D;function C(P){A.fromBufferAttribute(s,P),T.copy(A);const E=o[P];_.copy(E),_.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(T,E);const L=x.dot(c[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,k=M.count;for(let F=L,X=L+k;F<X;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xc=new Zt,oi=new Qo,ea=new bi,qc=new D,na=new D,ia=new D,sa=new D,wr=new D,aa=new D,$c=new D,ra=new D;class pt extends _e{constructor(t=new oe,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){aa.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(wr.fromBufferAttribute(d,t),r?aa.addScaledVector(wr,h):aa.addScaledVector(wr.sub(e),h))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(a),oi.copy(t.ray).recast(t.near),!(ea.containsPoint(oi.origin)===!1&&(oi.intersectSphere(ea,qc)===null||oi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(a).invert(),oi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const p=u[m],g=r[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const T=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);s=oa(this,g,t,n,l,h,d,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const y=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);s=oa(this,r,t,n,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const p=u[m],g=r[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const T=x,C=x+1,P=x+2;s=oa(this,g,t,n,l,h,d,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const y=p,_=p+1,x=p+2;s=oa(this,r,t,n,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function wd(i,t,e,n,s,a,r,o){let c;if(t.side===Ve?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===ei,o),c===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:i}}function oa(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,sa);const h=wd(i,t,e,n,na,ia,sa,$c);if(h){const d=new D;nn.getBarycoord($c,na,ia,sa,d),s&&(h.uv=nn.getInterpolatedAttribute(s,o,c,l,d,new it)),a&&(h.uv1=nn.getInterpolatedAttribute(a,o,c,l,d,new it)),r&&(h.normal=nn.getInterpolatedAttribute(r,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};nn.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=d}return h}class We extends oe{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function m(v,p,g,y,_,x,A,T,C,P,E){const M=x/C,L=A/P,k=x/2,F=A/2,X=T/2,J=C+1,j=P+1;let Q=0,G=0;const ht=new D;for(let Mt=0;Mt<j;Mt++){const At=Mt*L-F;for(let Gt=0;Gt<J;Gt++){const ee=Gt*M-k;ht[v]=ee*y,ht[p]=At*_,ht[g]=X,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[p]=0,ht[g]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),d.push(Gt/C),d.push(1-Mt/P),Q+=1}}for(let Mt=0;Mt<P;Mt++)for(let At=0;At<C;At++){const Gt=u+At+J*Mt,ee=u+At+J*(Mt+1),Y=u+(At+1)+J*(Mt+1),at=u+(At+1)+J*Mt;c.push(Gt,ee,at),c.push(ee,Y,at),G+=6}o.addGroup(f,G,E),f+=G,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function Cd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Ds={clone:Qi,merge:Oe};var Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ze extends Si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ch extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,Yc=new it,Jc=new it;class Ze extends Ch{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,Jc),e.subVectors(Jc,Yc)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zi=-90,Fi=1;class Ld extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(zi,Fi,t,e);s.layers=this.layers,this.add(s);const a=new Ze(zi,Fi,t,e);a.layers=this.layers,this.add(a);const r=new Ze(zi,Fi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(zi,Fi,t,e);o.layers=this.layers,this.add(o);const c=new Ze(zi,Fi,t,e);c.layers=this.layers,this.add(c);const l=new Ze(zi,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Rh extends Fe{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dd extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new We(5,5,5),a=new ze({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:In});a.uniforms.tEquirect.value=e;const r=new pt(s,a),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=vn),new Ld(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Cr=new D,Id=new D,Ud=new jt;class ui{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Cr.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(Cr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new bi,ca=new D;class tc{constructor(t=new ui,e=new ui,n=new ui,s=new ui,a=new ui,r=new ui){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],v=s[10],p=s[11],g=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-a,u-l,p-f,x-g).normalize(),n[1].setComponents(c+a,u+l,p+f,x+g).normalize(),n[2].setComponents(c+r,u+h,p+m,x+y).normalize(),n[3].setComponents(c-r,u-h,p-m,x-y).normalize(),n[4].setComponents(c-o,u-d,p-v,x-_).normalize(),e===Dn)n[5].setComponents(c+o,u+d,p+v,x+_).normalize();else if(e===Ba)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ph(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Nd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class $a extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const y=g*u-r;for(let _=0;_<l;_++){const x=_*d-a;m.push(x,-y,0),v.push(0,0,1),p.push(_/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){const _=y+l*g,x=y+l*(g+1),A=y+1+l*(g+1),T=y+1+l*g;f.push(_,x,T),f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.width,t.height,t.widthSegments,t.heightSegments)}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Rf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,em=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:zd,alphahash_pars_fragment:Fd,alphamap_fragment:Od,alphamap_pars_fragment:Bd,alphatest_fragment:kd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Hd,batching_pars_vertex:Wd,batching_vertex:jd,begin_vertex:Xd,beginnormal_vertex:qd,bsdfs:$d,iridescence_fragment:Yd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tf,color_fragment:ef,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:af,common:rf,cube_uv_reflection_fragment:of,defaultnormal_vertex:cf,displacementmap_pars_vertex:lf,displacementmap_vertex:hf,emissivemap_fragment:uf,emissivemap_pars_fragment:df,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:vf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:_f,fog_vertex:Mf,fog_pars_vertex:yf,fog_fragment:bf,fog_pars_fragment:Sf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:wf,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:If,lights_physical_fragment:Uf,lights_physical_pars_fragment:Nf,lights_fragment_begin:zf,lights_fragment_maps:Ff,lights_fragment_end:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Wf,map_particle_fragment:jf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Yf,morphcolor_vertex:Jf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Qf,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:cp,iridescence_pars_fragment:lp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:Mp,shadowmask_pars_fragment:yp,skinbase_vertex:bp,skinning_pars_vertex:Sp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:wp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Ip,uv_vertex:Up,worldpos_vertex:Np,background_vert:zp,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:kp,cube_frag:Vp,depth_vert:Gp,depth_frag:Hp,distanceRGBA_vert:Wp,distanceRGBA_frag:jp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:Yp,meshbasic_vert:Jp,meshbasic_frag:Zp,meshlambert_vert:Kp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:am,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:cm,meshtoon_frag:lm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},ut={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},mn={basic:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new xt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Oe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Oe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Oe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new xt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Oe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Oe([ut.points,ut.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Oe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Oe([ut.common,ut.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Oe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Oe([ut.sprite,ut.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Oe([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Oe([ut.lights,ut.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};mn.physical={uniforms:Oe([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const la={r:0,b:0,g:0},li=new sn,gm=new Zt;function vm(i,t,e,n,s,a,r){const o=new xt(0);let c=a===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const x=m(y);x===null?g(o,c):x&&x.isColor&&(g(x,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,_){const x=m(_);x&&(x.isCubeTexture||x.mapping===Xa)?(h===void 0&&(h=new pt(new We(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Qi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(_.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(li)),h.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ae,(d!==x||u!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pt(new $a(2,2),new ze({name:"BackgroundMaterial",uniforms:Qi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,_){y.getRGB(la,wh(i)),n.buffers.color.setClear(la.r,la.g,la.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,g(o,c)},render:v,addToRenderList:p}}function xm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(M,L,k,F,X){let J=!1;const j=d(F,k,L);a!==j&&(a=j,l(a.object)),J=f(M,F,k,X),J&&m(M,F,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,x(M,L,k,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,L,k){const F=k.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let J=X[L.id];J===void 0&&(J={},X[L.id]=J);let j=J[F];return j===void 0&&(j=u(c()),J[F]=j),j}function u(M){const L=[],k=[],F=[];for(let X=0;X<e;X++)L[X]=0,k[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,L,k,F){const X=a.attributes,J=L.attributes;let j=0;const Q=k.getAttributes();for(const G in Q)if(Q[G].location>=0){const Mt=X[G];let At=J[G];if(At===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),Mt===void 0||Mt.attribute!==At||At&&Mt.data!==At.data)return!0;j++}return a.attributesNum!==j||a.index!==F}function m(M,L,k,F){const X={},J=L.attributes;let j=0;const Q=k.getAttributes();for(const G in Q)if(Q[G].location>=0){let Mt=J[G];Mt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor));const At={};At.attribute=Mt,Mt&&Mt.data&&(At.data=Mt.data),X[G]=At,j++}a.attributes=X,a.attributesNum=j,a.index=F}function v(){const M=a.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function p(M){g(M,0)}function g(M,L){const k=a.newAttributes,F=a.enabledAttributes,X=a.attributeDivisors;k[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),X[M]!==L&&(i.vertexAttribDivisor(M,L),X[M]=L)}function y(){const M=a.newAttributes,L=a.enabledAttributes;for(let k=0,F=L.length;k<F;k++)L[k]!==M[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function _(M,L,k,F,X,J,j){j===!0?i.vertexAttribIPointer(M,L,k,X,J):i.vertexAttribPointer(M,L,k,F,X,J)}function x(M,L,k,F){v();const X=F.attributes,J=k.getAttributes(),j=L.defaultAttributeValues;for(const Q in J){const G=J[Q];if(G.location>=0){let ht=X[Q];if(ht===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){const Mt=ht.normalized,At=ht.itemSize,Gt=t.get(ht);if(Gt===void 0)continue;const ee=Gt.buffer,Y=Gt.type,at=Gt.bytesPerElement,wt=Y===i.INT||Y===i.UNSIGNED_INT||ht.gpuType===Xo;if(ht.isInterleavedBufferAttribute){const ct=ht.data,Ut=ct.stride,kt=ht.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft,ct.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ft=0;Ft<G.locationSize;Ft++)_(G.location+Ft,At/G.locationSize,Y,Mt,Ut*at,(kt+At/G.locationSize*Ft)*at,wt)}else{if(ht.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct,ht.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ct=0;ct<G.locationSize;ct++)_(G.location+ct,At/G.locationSize,Y,Mt,At*at,At/G.locationSize*ct*at,wt)}}else if(j!==void 0){const Mt=j[Q];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(G.location,Mt);break;case 3:i.vertexAttrib3fv(G.location,Mt);break;case 4:i.vertexAttrib4fv(G.location,Mt);break;default:i.vertexAttrib1fv(G.location,Mt)}}}}y()}function A(){P();for(const M in n){const L=n[M];for(const k in L){const F=L[k];for(const X in F)h(F[X].object),delete F[X];delete L[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const k in L){const F=L[k];for(const X in F)h(F[X].object),delete F[X];delete L[k]}delete n[M.id]}function C(M){for(const L in n){const k=n[L];if(k[M.id]===void 0)continue;const F=k[M.id];for(const X in F)h(F[X].object),delete F[X];delete k[M.id]}}function P(){E(),r=!0,a!==s&&(a=s,l(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function _m(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mm(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function ym(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new ui,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||a&&!p)a?h(null):l();else{const y=a?0:n,_=y*4;let x=g.clippingState||null;c.value=x,x=h(m,u,_,f);for(let A=0;A!==_;++A)x[A]=e[A];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,x=f;_!==v;++_,x+=4)r.copy(d[_]).applyMatrix4(y,o),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function bm(i){let t=new WeakMap;function e(r,o){return o===io?r.mapping=Yi:o===so&&(r.mapping=Ji),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===io||o===so)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Dd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class ec extends Ch{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hi=4,Zc=[.125,.215,.35,.446,.526,.582],pi=20,Rr=new ec,Kc=new xt;let Pr=null,Lr=0,Dr=0,Ir=!1;const di=(1+Math.sqrt(5))/2,Oi=1/di,Qc=[new D(-di,Oi,0),new D(di,Oi,0),new D(-Oi,0,di),new D(Oi,0,di),new D(0,di,-Oi),new D(0,di,Oi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class tl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pr,Lr,Dr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Un,format:un,colorSpace:ss,depthBuffer:!1},s=el(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(a)),this._blurMaterial=Em(a,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,Rr)}_sceneToCubeUV(t,e,n,s){const o=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Kc),h.toneMapping=ti,h.autoClear=!1;const f=new fe({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new pt(new We,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Kc),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):y===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));const _=this._cubeSize;ha(s,y*_,g>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new pt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Rr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Qc[(s-a-1)%Qc.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new pt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*pi-1),v=a/m,p=isFinite(a)?1+Math.floor(h*v):pi;p>pi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${pi}`);const g=[];let y=0;for(let C=0;C<pi;++C){const P=C/v,E=Math.exp(-P*P/2);g.push(E),C===0?y+=E:C<p&&(y+=2*E)}for(let C=0;C<g.length;C++)g[C]=g[C]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=g,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;const x=this._sizeLods[s],A=3*x*(s>_-Hi?s-_+Hi:0),T=4*(this._cubeSize-x);ha(e,A,T,3*x,2*x),c.setRenderTarget(e),c.render(d,Rr)}}function Sm(i){const t=[],e=[],n=[];let s=i;const a=i-Hi+1+Zc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-Hi?c=Zc[r-i+Hi-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,p=2,g=1,y=new Float32Array(v*m*f),_=new Float32Array(p*m*f),x=new Float32Array(g*m*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,P=T>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(E,v*m*T),_.set(u,p*m*T);const M=[T,T,T,T,T,T];x.set(M,g*m*T)}const A=new oe;A.setAttribute("position",new xe(y,v)),A.setAttribute("uv",new xe(_,p)),A.setAttribute("faceIndex",new xe(x,g)),t.push(A),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function el(i,t,e){const n=new dn(i,t,e);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){const n=new Float32Array(pi),s=new D(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function nl(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function il(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===io||c===so,h=c===Yi||c===Ji;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Am(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wm(i,t,e,n){const s={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let p=0,g=v.length;p<g;p++)t.remove(v[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let p=0,g=v.length;p<g;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const A=y[_+0],T=y[_+1],C=y[_+2];u.push(A,T,T,C,C,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const A=_+0,T=_+1,C=_+2;u.push(A,T,T,C,C,A)}}else return;const p=new(Mh(u)?Ah:Th)(u,1);p.version=v;const g=a.get(d);g&&t.remove(g),a.set(d,p)}function h(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Cm(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,a,u*r,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function d(u,f,m,v){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)l(u[g]/r,f[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,m);let g=0;for(let y=0;y<m;y++)g+=f[y]*v[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){const n=new WeakMap,s=new re;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let A=o.attributes.position.count*x,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*d),P=new bh(C,A,T,d);P.type=xn,P.needsUpdate=!0;const E=x*4;for(let L=0;L<d;L++){const k=g[L],F=y[L],X=_[L],J=A*T*4*L;for(let j=0;j<k.count;j++){const Q=j*E;m===!0&&(s.fromBufferAttribute(k,j),C[J+Q+0]=s.x,C[J+Q+1]=s.y,C[J+Q+2]=s.z,C[J+Q+3]=0),v===!0&&(s.fromBufferAttribute(F,j),C[J+Q+4]=s.x,C[J+Q+5]=s.y,C[J+Q+6]=s.z,C[J+Q+7]=0),p===!0&&(s.fromBufferAttribute(X,j),C[J+Q+8]=s.x,C[J+Q+9]=s.y,C[J+Q+10]=s.z,C[J+Q+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new it(A,T)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Lm(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class Lh extends Fe{constructor(t,e,n,s,a,r,o,c,l,h=Xi){if(h!==Xi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=xi),n===void 0&&h===Ki&&(n=Zi),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=c!==void 0?c:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Dh=new Fe,sl=new Lh(1,1),Ih=new bh,Uh=new vd,Nh=new Rh,al=[],rl=[],ol=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=al[s];if(a===void 0&&(a=new Float32Array(s),al[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=rl[t];e===void 0&&(e=new Int32Array(t),rl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),Te(e,n)}}function Fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Te(e,n)}}function Om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ol.set(n),i.uniformMatrix4fv(this.addr,!1,ol),Te(e,n)}}function Bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Hm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(sl.compareFunction=_h,a=sl):a=Dh,e.setTexture2D(t||a,s)}function $m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function Ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nh,s)}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function Zm(i){switch(i){case 5126:return Dm;case 35664:return Im;case 35665:return Um;case 35666:return Nm;case 35674:return zm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return Vm;case 35669:case 35673:return Gm;case 5125:return Hm;case 36294:return Wm;case 36295:return jm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Jm}}function Km(i,t){i.uniform1fv(this.addr,t)}function Qm(i,t){const e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function t0(i,t){const e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function e0(i,t){const e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function n0(i,t){const e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i0(i,t){const e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s0(i,t){const e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function c0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function h0(i,t){i.uniform2uiv(this.addr,t)}function u0(i,t){i.uniform3uiv(this.addr,t)}function d0(i,t){i.uniform4uiv(this.addr,t)}function f0(i,t,e){const n=this.cache,s=t.length,a=Ya(e,s);Ee(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Dh,a[r])}function p0(i,t,e){const n=this.cache,s=t.length,a=Ya(e,s);Ee(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Uh,a[r])}function m0(i,t,e){const n=this.cache,s=t.length,a=Ya(e,s);Ee(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Nh,a[r])}function g0(i,t,e){const n=this.cache,s=t.length,a=Ya(e,s);Ee(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ih,a[r])}function v0(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return a0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class x0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zm(e.type)}}class _0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v0(e.type)}}class M0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function hl(i,t){i.seq.push(t),i.map[t.id]=t}function y0(i,t,e){const n=i.name,s=n.length;for(Ur.lastIndex=0;;){const a=Ur.exec(n),r=Ur.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){hl(e,l===void 0?new x0(o,i,t):new _0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new M0(o),hl(e,d)),e=d}}}class za{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);y0(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const b0=37297;let S0=0;function E0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const dl=new jt;function T0(i){Jt._getMatrix(dl,Jt.workingColorSpace,i);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+E0(i.getShaderSource(t),r)}else return s}function A0(i,t){const e=T0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w0(i,t){let e;switch(t){case ih:e="Linear";break;case sh:e="Reinhard";break;case ah:e="Cineon";break;case jo:e="ACESFilmic";break;case rh:e="AgX";break;case oh:e="Neutral";break;case Ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new D;function C0(){Jt.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function P0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function bs(i){return i!==""}function pl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(D0,U0)}const I0=new Map;function U0(i,t){let e=qt[t];if(e===void 0){const n=I0.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uo(e)}const N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(i){return i.replace(N0,z0)}function z0(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function vl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Ji:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function k0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function V0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G0(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=F0(e),l=O0(e),h=B0(e),d=k0(e),u=V0(e),f=R0(e),m=P0(a),v=s.createProgram();let p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bs).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bs).join(`
`),g.length>0&&(g+=`
`)):(p=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),g=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?qt.tonemapping_pars_fragment:"",e.toneMapping!==ti?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),C0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),r=Uo(r),r=pl(r,e),r=ml(r,e),o=Uo(o),o=pl(o,e),o=ml(o,e),r=gl(r),o=gl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+p+r,x=y+g+o,A=ul(s,s.VERTEX_SHADER,_),T=ul(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(T).trim();let J=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,T);else{const Q=fl(s,A,"vertex"),G=fl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Q+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||X==="")&&(j=!1);j&&(L.diagnostics={runnable:J,programLog:k,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:g}})}s.deleteShader(A),s.deleteShader(T),P=new za(s,v),E=L0(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,b0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}let H0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new j0(t),e.set(t,n)),n}}class j0{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}}function X0(i,t,e,n,s,a,r){const o=new Sh,c=new W0,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,M,L,k,F){const X=k.fog,J=F.geometry,j=E.isMeshStandardMaterial?k.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||j),G=Q&&Q.mapping===Xa?Q.image.height:null,ht=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=Mt!==void 0?Mt.length:0;let Gt=0;J.morphAttributes.position!==void 0&&(Gt=1),J.morphAttributes.normal!==void 0&&(Gt=2),J.morphAttributes.color!==void 0&&(Gt=3);let ee,Y,at,wt;if(ht){const se=mn[ht];ee=se.vertexShader,Y=se.fragmentShader}else ee=E.vertexShader,Y=E.fragmentShader,c.update(E),at=c.getVertexShaderID(E),wt=c.getFragmentShaderID(E);const ct=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),kt=F.isInstancedMesh===!0,Ft=F.isBatchedMesh===!0,Qt=!!E.map,K=!!E.matcap,st=!!Q,R=!!E.aoMap,Dt=!!E.lightMap,et=!!E.bumpMap,St=!!E.normalMap,lt=!!E.displacementMap,Nt=!!E.emissiveMap,yt=!!E.metalnessMap,w=!!E.roughnessMap,b=E.anisotropy>0,z=E.clearcoat>0,q=E.dispersion>0,tt=E.iridescence>0,$=E.sheen>0,Ct=E.transmission>0,dt=b&&!!E.anisotropyMap,bt=z&&!!E.clearcoatMap,$t=z&&!!E.clearcoatNormalMap,nt=z&&!!E.clearcoatRoughnessMap,Et=tt&&!!E.iridescenceMap,zt=tt&&!!E.iridescenceThicknessMap,Bt=$&&!!E.sheenColorMap,Tt=$&&!!E.sheenRoughnessMap,Yt=!!E.specularMap,Xt=!!E.specularColorMap,ce=!!E.specularIntensityMap,I=Ct&&!!E.transmissionMap,ft=Ct&&!!E.thicknessMap,W=!!E.gradientMap,Z=!!E.alphaMap,_t=E.alphaTest>0,mt=!!E.alphaHash,Ht=!!E.extensions;let ge=ti;E.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Pe={shaderID:ht,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:Y,defines:E.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&F._colorsTexture!==null,instancing:kt,instancingColor:kt&&F.instanceColor!==null,instancingMorph:kt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ss,alphaToCoverage:!!E.alphaToCoverage,map:Qt,matcap:K,envMap:st,envMapMode:st&&Q.mapping,envMapCubeUVHeight:G,aoMap:R,lightMap:Dt,bumpMap:et,normalMap:St,displacementMap:u&&lt,emissiveMap:Nt,normalMapObjectSpace:St&&E.normalMapType===td,normalMapTangentSpace:St&&E.normalMapType===xh,metalnessMap:yt,roughnessMap:w,anisotropy:b,anisotropyMap:dt,clearcoat:z,clearcoatMap:bt,clearcoatNormalMap:$t,clearcoatRoughnessMap:nt,dispersion:q,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:zt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:Yt,specularColorMap:Xt,specularIntensityMap:ce,transmission:Ct,transmissionMap:I,thicknessMap:ft,gradientMap:W,opaque:E.transparent===!1&&E.blending===ji&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:_t,alphaHash:mt,combine:E.combine,mapUv:Qt&&v(E.map.channel),aoMapUv:R&&v(E.aoMap.channel),lightMapUv:Dt&&v(E.lightMap.channel),bumpMapUv:et&&v(E.bumpMap.channel),normalMapUv:St&&v(E.normalMap.channel),displacementMapUv:lt&&v(E.displacementMap.channel),emissiveMapUv:Nt&&v(E.emissiveMap.channel),metalnessMapUv:yt&&v(E.metalnessMap.channel),roughnessMapUv:w&&v(E.roughnessMap.channel),anisotropyMapUv:dt&&v(E.anisotropyMap.channel),clearcoatMapUv:bt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(E.sheenRoughnessMap.channel),specularMapUv:Yt&&v(E.specularMap.channel),specularColorMapUv:Xt&&v(E.specularColorMap.channel),specularIntensityMapUv:ce&&v(E.specularIntensityMap.channel),transmissionMapUv:I&&v(E.transmissionMap.channel),thicknessMapUv:ft&&v(E.thicknessMap.channel),alphaMapUv:Z&&v(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(St||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Qt||Z),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Qt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:Nt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Re,flipSided:E.side===Ve,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ht&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&E.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(M,E),_(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const M=m[E.type];let L;if(M){const k=mn[M];L=Ds.clone(k.uniforms)}else L=E.uniforms;return L}function A(E,M){let L;for(let k=0,F=h.length;k<F;k++){const X=h[k];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new G0(i,M,E,a),h.push(L)),L}function T(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function q0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _l(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,f,m,v,p){let g=i[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:p},i[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=v,g.group=p),t++,g}function o(d,u,f,m,v,p){const g=r(d,u,f,m,v,p);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function c(d,u,f,m,v,p){const g=r(d,u,f,m,v,p);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function l(d,u){e.length>1&&e.sort(d||$0),n.length>1&&n.sort(u||xl),s.length>1&&s.sort(u||xl)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function Y0(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new _l,i.set(n,[r])):s>=a.length?(r=new _l,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function J0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new xt};break;case"SpotLight":e={position:new D,direction:new D,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Z0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let K0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tg(i){const t=new J0,e=Z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new Zt,r=new Zt;function o(l){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,y=0,_=0,x=0,A=0,T=0,C=0;l.sort(Q0);for(let E=0,M=l.length;E<M;E++){const L=l[E],k=L.color,F=L.intensity,X=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*F,d+=k.g*F,u+=k.b*F;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],F);C++}else if(L.isDirectionalLight){const j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=j,f++}else if(L.isSpotLight){const j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(k).multiplyScalar(F),j.distance=X,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;const Q=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,Q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=Q.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=J,x++}v++}else if(L.isRectAreaLight){const j=t.get(L);j.color.copy(k).multiplyScalar(F),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=j,p++}else if(L.isPointLight){const j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=j,m++}else if(L.isHemisphereLight){const j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(F),j.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[g]=j,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==g||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=f,P.pointLength=m,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=g,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=C,n.version=K0++)}function c(l,h){let d=0,u=0,f=0,m=0,v=0;const p=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){const _=l[g];if(_.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),r.identity(),a.copy(_.matrixWorld),a.premultiply(p),r.extractRotation(a),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(_.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Ml(i){const t=new tg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function eg(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Ml(i),t.set(s,[o])):a>=r.length?(o=new Ml(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class ng extends Si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ig extends Si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rg(i,t,e){let n=new tc;const s=new it,a=new it,r=new re,o=new ng({depthPacking:Qu}),c=new ig,l={},h=e.maxTextureSize,d={[ei]:Ve,[Ve]:ei,[Re]:Re},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:sg,fragmentShader:ag}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new oe;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let g=this.type;this.render=function(T,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(In),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=g!==Ln&&this.type===Ln,X=g===Ln&&this.type!==Ln;for(let J=0,j=T.length;J<j;J++){const Q=T[J],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ht=G.getFrameExtents();if(s.multiply(ht),a.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ht.x),s.x=a.x*ht.x,G.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ht.y),s.y=a.y*ht.y,G.mapSize.y=a.y)),G.map===null||F===!0||X===!0){const At=this.type!==Ln?{minFilter:Ke,magFilter:Ke}:{};G.map!==null&&G.map.dispose(),G.map=new dn(s.x,s.y,At),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const Mt=G.getViewportCount();for(let At=0;At<Mt;At++){const Gt=G.getViewport(At);r.set(a.x*Gt.x,a.y*Gt.y,a.x*Gt.z,a.y*Gt.w),k.viewport(r),G.updateMatrices(Q,At),n=G.getFrustum(),x(C,P,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Ln&&y(G,P),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,M,L)};function y(T,C){const P=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,f,v,null)}function _(T,C,P,E){let M=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=M.uuid,F=C.uuid;let X=l[k];X===void 0&&(X={},l[k]=X);let J=X[F];J===void 0&&(J=M.clone(),X[F]=J,C.addEventListener("dispose",A)),M=J}if(M.visible=C.visible,M.wireframe=C.wireframe,E===Ln?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=P}return M}function x(T,C,P,E,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const F=t.update(T),X=T.material;if(Array.isArray(X)){const J=F.groups;for(let j=0,Q=J.length;j<Q;j++){const G=J[j],ht=X[G.materialIndex];if(ht&&ht.visible){const Mt=_(T,ht,E,M);T.onBeforeShadow(i,T,C,P,F,Mt,G),i.renderBufferDirect(P,null,F,Mt,T,G),T.onAfterShadow(i,T,C,P,F,Mt,G)}}}else if(X.visible){const J=_(T,X,E,M);T.onBeforeShadow(i,T,C,P,F,J,null),i.renderBufferDirect(P,null,F,J,T,null),T.onAfterShadow(i,T,C,P,F,J,null)}}const k=T.children;for(let F=0,X=k.length;F<X;F++)x(k[F],C,P,E,M)}function A(T){T.target.removeEventListener("dispose",A);for(const P in l){const E=l[P],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const og={[Jr]:Zr,[Kr]:eo,[Qr]:no,[$i]:to,[Zr]:Jr,[eo]:Kr,[no]:Qr,[to]:$i};function cg(i,t){function e(){let I=!1;const ft=new re;let W=null;const Z=new re(0,0,0,0);return{setMask:function(_t){W!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),W=_t)},setLocked:function(_t){I=_t},setClear:function(_t,mt,Ht,ge,Pe){Pe===!0&&(_t*=ge,mt*=ge,Ht*=ge),ft.set(_t,mt,Ht,ge),Z.equals(ft)===!1&&(i.clearColor(_t,mt,Ht,ge),Z.copy(ft))},reset:function(){I=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,ft=!1,W=null,Z=null,_t=null;return{setReversed:function(mt){if(ft!==mt){const Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const ge=_t;_t=null,this.setClear(ge)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(mt){W!==mt&&!I&&(i.depthMask(mt),W=mt)},setFunc:function(mt){if(ft&&(mt=og[mt]),Z!==mt){switch(mt){case Jr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=mt}},setLocked:function(mt){I=mt},setClear:function(mt){_t!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){I=!1,W=null,Z=null,_t=null,ft=!1}}}function s(){let I=!1,ft=null,W=null,Z=null,_t=null,mt=null,Ht=null,ge=null,Pe=null;return{setTest:function(se){I||(se?ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(se){ft!==se&&!I&&(i.stencilMask(se),ft=se)},setFunc:function(se,rn,yn){(W!==se||Z!==rn||_t!==yn)&&(i.stencilFunc(se,rn,yn),W=se,Z=rn,_t=yn)},setOp:function(se,rn,yn){(mt!==se||Ht!==rn||ge!==yn)&&(i.stencilOp(se,rn,yn),mt=se,Ht=rn,ge=yn)},setLocked:function(se){I=se},setClear:function(se){Pe!==se&&(i.clearStencil(se),Pe=se)},reset:function(){I=!1,ft=null,W=null,Z=null,_t=null,mt=null,Ht=null,ge=null,Pe=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,p=null,g=null,y=null,_=null,x=null,A=null,T=null,C=new xt(0,0,0),P=0,E=!1,M=null,L=null,k=null,F=null,X=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=Q>=2);let ht=null,Mt={};const At=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ee=new re().fromArray(At),Y=new re().fromArray(Gt);function at(I,ft,W,Z){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<W;Ht++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ft+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const wt={};wt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),r.setFunc($i),et(!1),St(Tc),ct(i.CULL_FACE),R(In);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function kt(I,ft){return d[I]!==ft?(i.bindFramebuffer(I,ft),d[I]=ft,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(I,ft){let W=f,Z=!1;if(I){W=u.get(ft),W===void 0&&(W=[],u.set(ft,W));const _t=I.textures;if(W.length!==_t.length||W[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ht=_t.length;mt<Ht;mt++)W[mt]=i.COLOR_ATTACHMENT0+mt;W.length=_t.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function Qt(I){return m!==I?(i.useProgram(I),m=I,!0):!1}const K={[fi]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};K[Iu]=i.MIN,K[Uu]=i.MAX;const st={[Nu]:i.ZERO,[zu]:i.ONE,[Fu]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Yr]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(I,ft,W,Z,_t,mt,Ht,ge,Pe,se){if(I===In){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(ct(i.BLEND),v=!0),I!==Pu){if(I!==p||se!==E){if((g!==fi||x!==fi)&&(i.blendEquation(i.FUNC_ADD),g=fi,x=fi),se)switch(I){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,_=null,A=null,T=null,C.set(0,0,0),P=0,p=I,E=se}return}_t=_t||ft,mt=mt||W,Ht=Ht||Z,(ft!==g||_t!==x)&&(i.blendEquationSeparate(K[ft],K[_t]),g=ft,x=_t),(W!==y||Z!==_||mt!==A||Ht!==T)&&(i.blendFuncSeparate(st[W],st[Z],st[mt],st[Ht]),y=W,_=Z,A=mt,T=Ht),(ge.equals(C)===!1||Pe!==P)&&(i.blendColor(ge.r,ge.g,ge.b,Pe),C.copy(ge),P=Pe),p=I,E=!1}function Dt(I,ft){I.side===Re?Ut(i.CULL_FACE):ct(i.CULL_FACE);let W=I.side===Ve;ft&&(W=!W),et(W),I.blending===ji&&I.transparent===!1?R(In):R(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function St(I){I!==wu?(ct(i.CULL_FACE),I!==L&&(I===Tc?i.cullFace(i.BACK):I===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),L=I}function lt(I){I!==k&&(j&&i.lineWidth(I),k=I)}function Nt(I,ft,W){I?(ct(i.POLYGON_OFFSET_FILL),(F!==ft||X!==W)&&(i.polygonOffset(ft,W),F=ft,X=W)):Ut(i.POLYGON_OFFSET_FILL)}function yt(I){I?ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function w(I){I===void 0&&(I=i.TEXTURE0+J-1),ht!==I&&(i.activeTexture(I),ht=I)}function b(I,ft,W){W===void 0&&(ht===null?W=i.TEXTURE0+J-1:W=ht);let Z=Mt[W];Z===void 0&&(Z={type:void 0,texture:void 0},Mt[W]=Z),(Z.type!==I||Z.texture!==ft)&&(ht!==W&&(i.activeTexture(W),ht=W),i.bindTexture(I,ft||wt[I]),Z.type=I,Z.texture=ft)}function z(){const I=Mt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function Tt(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Yt(I,ft){let W=l.get(ft);W===void 0&&(W=new WeakMap,l.set(ft,W));let Z=W.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(ft,I.name),W.set(I,Z))}function Xt(I,ft){const Z=l.get(ft).get(I);c.get(ft)!==Z&&(i.uniformBlockBinding(ft,Z,I.__bindingPointIndex),c.set(ft,Z))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,Mt={},d={},u=new WeakMap,f=[],m=null,v=!1,p=null,g=null,y=null,_=null,x=null,A=null,T=null,C=new xt(0,0,0),P=0,E=!1,M=null,L=null,k=null,F=null,X=null,ee.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:Ut,bindFramebuffer:kt,drawBuffers:Ft,useProgram:Qt,setBlending:R,setMaterial:Dt,setFlipSided:et,setCullFace:St,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:yt,activeTexture:w,bindTexture:b,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:Et,texImage3D:zt,updateUBOMapping:Yt,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:nt,texSubImage2D:$,texSubImage3D:Ct,compressedTexSubImage2D:dt,compressedTexSubImage3D:bt,scissor:Bt,viewport:Tt,reset:ce}}function yl(i,t,e,n){const s=lg(n);switch(e){case dh:return i*t;case ph:return i*t;case mh:return i*t*2;case Yo:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case fh:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case co:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Co:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vh:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lg(i){switch(i){case zn:case lh:return{byteLength:1,components:1};case Ls:case hh:case Un:return{byteLength:2,components:1};case qo:case $o:return{byteLength:2,components:4};case xi:case Xo:case xn:return{byteLength:4,components:1};case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hg(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,b){return f?new OffscreenCanvas(w,b):ka("canvas")}function v(w,b,z){let q=1;const tt=yt(w);if((tt.width>z||tt.height>z)&&(q=z/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(q*tt.width),Ct=Math.floor(q*tt.height);d===void 0&&(d=m($,Ct));const dt=b?m($,Ct):d;return dt.width=$,dt.height=Ct,dt.getContext("2d").drawImage(w,0,0,$,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Ct+")."),dt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function p(w){return w.generateMipmaps}function g(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,b,z,q,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=b;if(b===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),b===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){const Ct=tt?qa:Jt.getTransfer(q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Ct===ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(w,b){let z;return w?b===null||b===xi||b===Zi?z=i.DEPTH24_STENCIL8:b===xn?z=i.DEPTH32F_STENCIL8:b===Ls&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Zi?z=i.DEPTH_COMPONENT24:b===xn?z=i.DEPTH_COMPONENT32F:b===Ls&&(z=i.DEPTH_COMPONENT16),z}function A(w,b){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ke&&w.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){const b=w.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function C(w){const b=w.target;b.removeEventListener("dispose",C),M(b)}function P(w){const b=n.get(w);if(b.__webglInit===void 0)return;const z=w.source,q=u.get(z);if(q){const tt=q[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(w),Object.keys(q).length===0&&u.delete(z)}n.remove(w)}function E(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const z=w.source,q=u.get(z);delete q[b.__cacheKey],r.memory.textures--}function M(w){const b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let tt=0;tt<b.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=w.textures;for(let q=0,tt=z.length;q<tt;q++){const $=n.get(z[q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(z[q])}n.remove(w)}let L=0;function k(){L=0}function F(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function X(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function J(w,b){const z=n.get(w);if(w.isVideoTexture&&lt(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,w,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function j(w,b){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Y(z,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Q(w,b){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Y(z,w,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function G(w,b){const z=n.get(w);if(w.version>0&&z.__version!==w.version){at(z,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const ht={[Oa]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Mt={[Ke]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},At={[ed]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[_h]:i.LEQUAL,[id]:i.EQUAL,[rd]:i.GEQUAL,[sd]:i.GREATER,[ad]:i.NOTEQUAL};function Gt(w,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===or||b.magFilter===js||b.magFilter===gi||b.minFilter===vn||b.minFilter===or||b.minFilter===js||b.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ht[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Mt[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==js&&b.minFilter!==gi||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(w,b){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));const q=b.source;let tt=u.get(q);tt===void 0&&(tt={},u.set(q,tt));const $=X(b);if($!==w.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),tt[$].usedTimes++;const Ct=tt[w.__cacheKey];Ct!==void 0&&(tt[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&E(b)),w.__cacheKey=$,w.__webglTexture=tt[$].texture}return z}function Y(w,b,z){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const tt=ee(w,b),$=b.source;e.bindTexture(q,w.__webglTexture,i.TEXTURE0+z);const Ct=n.get($);if($.version!==Ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);const dt=Jt.getPrimaries(Jt.workingColorSpace),bt=b.colorSpace===Yn?null:Jt.getPrimaries(b.colorSpace),$t=b.colorSpace===Yn||dt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let nt=v(b.image,!1,s.maxTextureSize);nt=Nt(b,nt);const Et=a.convert(b.format,b.colorSpace),zt=a.convert(b.type);let Bt=_(b.internalFormat,Et,zt,b.colorSpace,b.isVideoTexture);Gt(q,b);let Tt;const Yt=b.mipmaps,Xt=b.isVideoTexture!==!0,ce=Ct.__version===void 0||tt===!0,I=$.dataReady,ft=A(b,nt);if(b.isDepthTexture)Bt=x(b.format===Ki,b.type),ce&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,nt.width,nt.height,0,Et,zt,null));else if(b.isDataTexture)if(Yt.length>0){Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,Yt[0].width,Yt[0].height);for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Et,zt,Tt.data);b.generateMipmaps=!1}else Xt?(ce&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,nt.width,nt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,Et,zt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,nt.width,nt.height,0,Et,zt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Bt,Yt[0].width,Yt[0].height,nt.depth);for(let W=0,Z=Yt.length;W<Z;W++)if(Tt=Yt[W],b.format!==un)if(Et!==null)if(Xt){if(I)if(b.layerUpdates.size>0){const _t=yl(Tt.width,Tt.height,b.format,b.type);for(const mt of b.layerUpdates){const Ht=Tt.data.subarray(mt*_t/Tt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,mt,Tt.width,Tt.height,1,Et,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Tt.width,Tt.height,nt.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Bt,Tt.width,Tt.height,nt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Tt.width,Tt.height,nt.depth,Et,zt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Bt,Tt.width,Tt.height,nt.depth,0,Et,zt,Tt.data)}else{Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,Yt[0].width,Yt[0].height);for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],b.format!==un?Et!==null?Xt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Et,zt,Tt.data)}else if(b.isDataArrayTexture)if(Xt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Bt,nt.width,nt.height,nt.depth),I)if(b.layerUpdates.size>0){const W=yl(nt.width,nt.height,b.format,b.type);for(const Z of b.layerUpdates){const _t=nt.data.subarray(Z*W/nt.data.BYTES_PER_ELEMENT,(Z+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,Et,zt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Et,zt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,nt.width,nt.height,nt.depth,0,Et,zt,nt.data);else if(b.isData3DTexture)Xt?(ce&&e.texStorage3D(i.TEXTURE_3D,ft,Bt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Et,zt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,nt.width,nt.height,nt.depth,0,Et,zt,nt.data);else if(b.isFramebufferTexture){if(ce)if(Xt)e.texStorage2D(i.TEXTURE_2D,ft,Bt,nt.width,nt.height);else{let W=nt.width,Z=nt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(i.TEXTURE_2D,_t,Bt,W,Z,0,Et,zt,null),W>>=1,Z>>=1}}else if(Yt.length>0){if(Xt&&ce){const W=yt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Bt,W.width,W.height)}for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Et,zt,Tt):e.texImage2D(i.TEXTURE_2D,W,Bt,Et,zt,Tt);b.generateMipmaps=!1}else if(Xt){if(ce){const W=yt(nt);e.texStorage2D(i.TEXTURE_2D,ft,Bt,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,zt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Et,zt,nt);p(b)&&g(q),Ct.__version=$.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function at(w,b,z){if(b.image.length!==6)return;const q=ee(w,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const $=n.get(tt);if(tt.version!==$.__version||q===!0){e.activeTexture(i.TEXTURE0+z);const Ct=Jt.getPrimaries(Jt.workingColorSpace),dt=b.colorSpace===Yn?null:Jt.getPrimaries(b.colorSpace),bt=b.colorSpace===Yn||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const $t=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let Z=0;Z<6;Z++)!$t&&!nt?Et[Z]=v(b.image[Z],!0,s.maxCubemapSize):Et[Z]=nt?b.image[Z].image:b.image[Z],Et[Z]=Nt(b,Et[Z]);const zt=Et[0],Bt=a.convert(b.format,b.colorSpace),Tt=a.convert(b.type),Yt=_(b.internalFormat,Bt,Tt,b.colorSpace),Xt=b.isVideoTexture!==!0,ce=$.__version===void 0||q===!0,I=tt.dataReady;let ft=A(b,zt);Gt(i.TEXTURE_CUBE_MAP,b);let W;if($t){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Yt,zt.width,zt.height);for(let Z=0;Z<6;Z++){W=Et[Z].mipmaps;for(let _t=0;_t<W.length;_t++){const mt=W[_t];b.format!==un?Bt!==null?Xt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Bt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Bt,Tt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,mt.width,mt.height,0,Bt,Tt,mt.data)}}}else{if(W=b.mipmaps,Xt&&ce){W.length>0&&ft++;const Z=yt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Yt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Et[Z].width,Et[Z].height,Bt,Tt,Et[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,Et[Z].width,Et[Z].height,0,Bt,Tt,Et[Z].data);for(let _t=0;_t<W.length;_t++){const Ht=W[_t].image[Z].image;Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Ht.width,Ht.height,Bt,Tt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,Ht.width,Ht.height,0,Bt,Tt,Ht.data)}}else{Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Bt,Tt,Et[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,Bt,Tt,Et[Z]);for(let _t=0;_t<W.length;_t++){const mt=W[_t];Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Bt,Tt,mt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,Bt,Tt,mt.image[Z])}}}p(b)&&g(i.TEXTURE_CUBE_MAP),$.__version=tt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function wt(w,b,z,q,tt,$){const Ct=a.convert(z.format,z.colorSpace),dt=a.convert(z.type),bt=_(z.internalFormat,Ct,dt,z.colorSpace),$t=n.get(b),nt=n.get(z);if(nt.__renderTarget=b,!$t.__hasExternalTextures){const Et=Math.max(1,b.width>>$),zt=Math.max(1,b.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,bt,Et,zt,b.depth,0,Ct,dt,null):e.texImage2D(tt,$,bt,Et,zt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,nt.__webglTexture,0,et(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,nt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const q=b.depthTexture,tt=q&&q.isDepthTexture?q.type:null,$=x(b.stencilBuffer,tt),Ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=et(b);St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,$,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,w)}else{const q=b.textures;for(let tt=0;tt<q.length;tt++){const $=q[tt],Ct=a.convert($.format,$.colorSpace),dt=a.convert($.type),bt=_($.internalFormat,Ct,dt,$.colorSpace),$t=et(b);z&&St(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,bt,b.width,b.height):St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,bt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,bt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);const tt=q.__webglTexture,$=et(b);if(b.depthTexture.format===Xi)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Ki)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(w){const b=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const q=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=q}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,w)}else if(z){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),ct(b.__webglDepthbuffer[q],w,!1);else{const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ct(b.__webglDepthbuffer,w,!1);else{const q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(w,b,z){const q=n.get(w);b!==void 0&&wt(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&kt(w)}function Qt(w){const b=w.texture,z=n.get(w),q=n.get(b);w.addEventListener("dispose",C);const tt=w.textures,$=w.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[dt]=[];for(let bt=0;bt<b.mipmaps.length;bt++)z.__webglFramebuffer[dt][bt]=i.createFramebuffer()}else z.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)z.__webglFramebuffer[dt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,bt=tt.length;dt<bt;dt++){const $t=n.get(tt[dt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&St(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const bt=tt[dt];z.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[dt]);const $t=a.convert(bt.format,bt.colorSpace),nt=a.convert(bt.type),Et=_(bt.internalFormat,$t,nt,bt.colorSpace,w.isXRRenderTarget===!0),zt=et(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,z.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)wt(z.__webglFramebuffer[dt][bt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,bt);else wt(z.__webglFramebuffer[dt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,bt=tt.length;dt<bt;dt++){const $t=tt[dt],nt=n.get($t);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Gt(i.TEXTURE_2D,$t),wt(z.__webglFramebuffer,w,$t,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),p($t)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(dt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),Gt(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)wt(z.__webglFramebuffer[bt],w,b,i.COLOR_ATTACHMENT0,dt,bt);else wt(z.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,dt,0);p(b)&&g(dt),e.unbindTexture()}w.depthBuffer&&kt(w)}function K(w){const b=w.textures;for(let z=0,q=b.length;z<q;z++){const tt=b[z];if(p(tt)){const $=y(w),Ct=n.get(tt).__webglTexture;e.bindTexture($,Ct),g($),e.unbindTexture()}}}const st=[],R=[];function Dt(w){if(w.samples>0){if(St(w)===!1){const b=w.textures,z=w.width,q=w.height;let tt=i.COLOR_BUFFER_BIT;const $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(w),dt=b.length>1;if(dt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const $t=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,tt,i.NEAREST),c===!0&&(st.length=0,R.length=0,st.push(i.COLOR_ATTACHMENT0+bt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(st.push($),R.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const $t=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(w){return Math.min(s.maxSamples,w.samples)}function St(w){const b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(w){const b=r.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Nt(w,b){const z=w.colorSpace,q=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ss&&z!==Yn&&(Jt.getTransfer(z)===ae?(q!==un||tt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=St}function ug(i,t){function e(n,s=Yn){let a;const r=Jt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.BYTE;if(n===hh)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===fh)return i.RGB;if(n===un)return i.RGBA;if(n===ph)return i.LUMINANCE;if(n===mh)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Ia)if(r===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Pa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Pa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===oo||n===co||n===lo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ho||n===uo)return r===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===Mo||n===yo||n===bo||n===So||n===Eo||n===To||n===Ao||n===wo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===po)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Co||n===Ro)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ua)return r===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Po||n===Lo||n===Do)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ua)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class dg extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class be extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fg={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ze({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new $a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vg extends as{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const v=new gg,p=e.getContextAttributes();let g=null,y=null;const _=[],x=[],A=new it;let T=null;const C=new Ze;C.viewport=new re;const P=new Ze;P.viewport=new re;const E=[C,P],M=new dg;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=_[Y];return at===void 0&&(at=new Nr,_[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=_[Y];return at===void 0&&(at=new Nr,_[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=_[Y];return at===void 0&&(at=new Nr,_[Y]=at),at.getHandSpace()};function F(Y){const at=x.indexOf(Y.inputSource);if(at===-1)return;const wt=_[at];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,l||r),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<_.length;Y++){const at=x[Y];at!==null&&(x[Y]=null,_[Y].disconnect(at))}L=null,k=null,v.reset(),t.setRenderTarget(g),f=null,u=null,d=null,s=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const at={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:un,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let at=null,wt=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=p.stencil?Ki:Xi,wt=p.stencil?Zi:xi);const Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new dn(u.textureWidth,u.textureHeight,{format:un,type:zn,depthTexture:new Lh(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Y){for(let at=0;at<Y.removed.length;at++){const wt=Y.removed[at],ct=x.indexOf(wt);ct>=0&&(x[ct]=null,_[ct].disconnect(wt))}for(let at=0;at<Y.added.length;at++){const wt=Y.added[at];let ct=x.indexOf(wt);if(ct===-1){for(let kt=0;kt<_.length;kt++)if(kt>=x.length){x.push(wt),ct=kt;break}else if(x[kt]===null){x[kt]=wt,ct=kt;break}if(ct===-1)break}const Ut=_[ct];Ut&&Ut.connect(wt)}}const j=new D,Q=new D;function G(Y,at,wt){j.setFromMatrixPosition(at.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);const ct=j.distanceTo(Q),Ut=at.projectionMatrix.elements,kt=wt.projectionMatrix.elements,Ft=Ut[14]/(Ut[10]-1),Qt=Ut[14]/(Ut[10]+1),K=(Ut[9]+1)/Ut[5],st=(Ut[9]-1)/Ut[5],R=(Ut[8]-1)/Ut[0],Dt=(kt[8]+1)/kt[0],et=Ft*R,St=Ft*Dt,lt=ct/(-R+Dt),Nt=lt*-R;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ut[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const yt=Ft+lt,w=Qt+lt,b=et-Nt,z=St+(ct-Nt),q=K*Qt/w*yt,tt=st*Qt/w*yt;Y.projectionMatrix.makePerspective(b,z,q,tt,yt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,wt=Y.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),M.near=P.near=C.near=at,M.far=P.far=C.far=wt,(L!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,k=M.far),C.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;const ct=Y.parent,Ut=M.cameras;ht(M,ct);for(let kt=0;kt<Ut.length;kt++)ht(Ut[kt],ct);Ut.length===2?G(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),Mt(Y,M,ct)};function Mt(Y,at,wt){wt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Io*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let At=null;function Gt(Y,at){if(h=at.getViewerPose(l||r),m=at,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let kt=0;kt<wt.length;kt++){const Ft=wt[kt];let Qt=null;if(f!==null)Qt=f.getViewport(Ft);else{const st=d.getViewSubImage(u,Ft);Qt=st.viewport,kt===0&&(t.setRenderTargetTextures(y,st.colorTexture,u.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let K=E[kt];K===void 0&&(K=new Ze,K.layers.enable(kt),K.viewport=new re,E[kt]=K),K.matrix.fromArray(Ft.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ft.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),kt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(K)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const kt=d.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&v.init(t,kt,s.renderState)}}for(let wt=0;wt<_.length;wt++){const ct=x[wt],Ut=_[wt];ct!==null&&Ut!==void 0&&Ut.update(ct,at,l||r)}At&&At(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}const ee=new Ph;ee.setAnimationLoop(Gt),this.setAnimationLoop=function(Y){At=Y},this.dispose=function(){}}}const hi=new sn,xg=new Zt;function _g(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,wh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(p,g):g.isMeshToonMaterial?(a(p,g),d(p,g)):g.isMeshPhongMaterial?(a(p,g),h(p,g)):g.isMeshStandardMaterial?(a(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,x)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),v(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,y,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ve&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ve&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=t.get(g),_=y.envMap,x=y.envMapRotation;_&&(p.envMap.value=_,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),p.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(hi)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(y,A);const T=t.render.frame;a[y.id]!==T&&(u(y),a[y.id]=T)}function h(y){const _=d();y.__bindingPointIndex=_;const x=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=x.length;T<C;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,M=P.length;E<M;E++){const L=P[E];if(f(L,T,E,A)===!0){const k=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let J=0;J<F.length;J++){const j=F[J],Q=v(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,k+X,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,x,A){const T=y.value,C=_+"_"+x;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const P=A[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(y){const _=y.uniforms;let x=0;const A=16;for(let C=0,P=_.length;C<P;C++){const E=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,L=E.length;M<L;M++){const k=E[M],F=Array.isArray(k.value)?k.value:[k.value];for(let X=0,J=F.length;X<J;X++){const j=F[X],Q=v(j),G=x%A,ht=G%Q.boundary,Mt=G+ht;x+=ht,Mt!==0&&A-Mt<Q.storage&&(x+=A-Mt),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Q.storage}}}const T=x%A;return T>0&&(x+=A-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){const _=y.target;_.removeEventListener("dispose",p);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:g}}class yg{constructor(t={}){const{canvas:e=ld(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let p=null,g=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ti,this.toneMappingExposure=1;const x=this;let A=!1,T=0,C=0,P=null,E=-1,M=null;const L=new re,k=new re;let F=null;const X=new xt(0);let J=0,j=e.width,Q=e.height,G=1,ht=null,Mt=null;const At=new re(0,0,j,Q),Gt=new re(0,0,j,Q);let ee=!1;const Y=new tc;let at=!1,wt=!1;const ct=new Zt,Ut=new Zt,kt=new D,Ft=new re,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function st(){return P===null?G:1}let R=n;function Dt(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),R===null){const U="webgl2";if(R=Dt(U,S),R===null)throw Dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,St,lt,Nt,yt,w,b,z,q,tt,$,Ct,dt,bt,$t,nt,Et,zt,Bt,Tt,Yt,Xt,ce,I;function ft(){et=new Am(R),et.init(),Xt=new ug(R,et),St=new Mm(R,et,t,Xt),lt=new cg(R,et),St.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),Nt=new Rm(R),yt=new q0,w=new hg(R,et,lt,yt,St,Xt,Nt),b=new bm(x),z=new Tm(x),q=new Nd(R),ce=new xm(R,q),tt=new wm(R,q,Nt,ce),$=new Lm(R,tt,q,Nt),Bt=new Pm(R,St,w),nt=new ym(yt),Ct=new X0(x,b,z,et,St,ce,nt),dt=new _g(x,yt),bt=new Y0,$t=new eg(et),zt=new vm(x,b,z,lt,$,f,c),Et=new rg(x,$,St),I=new Mg(R,Nt,St,lt),Tt=new _m(R,et,Nt),Yt=new Cm(R,et,Nt),Nt.programs=Ct.programs,x.capabilities=St,x.extensions=et,x.properties=yt,x.renderLists=bt,x.shadowMap=Et,x.state=lt,x.info=Nt}ft();const W=new vg(x,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(j,Q,!1))},this.getSize=function(S){return S.set(j,Q)},this.setSize=function(S,U,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,Q=U,e.width=Math.floor(S*G),e.height=Math.floor(U*G),O===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(j*G,Q*G).floor()},this.setDrawingBufferSize=function(S,U,O){j=S,Q=U,G=O,e.width=Math.floor(S*O),e.height=Math.floor(U*O),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(At)},this.setViewport=function(S,U,O,B){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,U,O,B),lt.viewport(L.copy(At).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,U,O,B){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,U,O,B),lt.scissor(k.copy(Gt).multiplyScalar(G).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){lt.setScissorTest(ee=S)},this.setOpaqueSort=function(S){ht=S},this.setTransparentSort=function(S){Mt=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(S=!0,U=!0,O=!0){let B=0;if(S){let N=!1;if(P!==null){const rt=P.texture.format;N=rt===Ko||rt===Zo||rt===Jo}if(N){const rt=P.texture.type,gt=rt===zn||rt===xi||rt===Ls||rt===Zi||rt===qo||rt===$o,Rt=zt.getClearColor(),Pt=zt.getClearAlpha(),Vt=Rt.r,Wt=Rt.g,Lt=Rt.b;gt?(m[0]=Vt,m[1]=Wt,m[2]=Lt,m[3]=Pt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=Vt,v[1]=Wt,v[2]=Lt,v[3]=Pt,R.clearBufferiv(R.COLOR,0,v))}else B|=R.COLOR_BUFFER_BIT}U&&(B|=R.DEPTH_BUFFER_BIT),O&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),bt.dispose(),$t.dispose(),yt.dispose(),b.dispose(),z.dispose(),$.dispose(),ce.dispose(),I.dispose(),Ct.dispose(),W.dispose(),W.removeEventListener("sessionstart",dc),W.removeEventListener("sessionend",fc),ii.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=Nt.autoReset,U=Et.enabled,O=Et.autoUpdate,B=Et.needsUpdate,N=Et.type;ft(),Nt.autoReset=S,Et.enabled=U,Et.autoUpdate=O,Et.needsUpdate=B,Et.type=N}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){const U=S.target;U.removeEventListener("dispose",Ht),ge(U)}function ge(S){Pe(S),yt.remove(S)}function Pe(S){const U=yt.get(S).programs;U!==void 0&&(U.forEach(function(O){Ct.releaseProgram(O)}),S.isShaderMaterial&&Ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,O,B,N,rt){U===null&&(U=Qt);const gt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=iu(S,U,O,B,N);lt.setMaterial(B,gt);let Pt=O.index,Vt=1;if(B.wireframe===!0){if(Pt=tt.getWireframeAttribute(O),Pt===void 0)return;Vt=2}const Wt=O.drawRange,Lt=O.attributes.position;let te=Wt.start*Vt,le=(Wt.start+Wt.count)*Vt;rt!==null&&(te=Math.max(te,rt.start*Vt),le=Math.min(le,(rt.start+rt.count)*Vt)),Pt!==null?(te=Math.max(te,0),le=Math.min(le,Pt.count)):Lt!=null&&(te=Math.max(te,0),le=Math.min(le,Lt.count));const he=le-te;if(he<0||he===1/0)return;ce.setup(N,B,Rt,O,Pt);let Be,ne=Tt;if(Pt!==null&&(Be=q.get(Pt),ne=Yt,ne.setIndex(Be)),N.isMesh)B.wireframe===!0?(lt.setLineWidth(B.wireframeLinewidth*st()),ne.setMode(R.LINES)):ne.setMode(R.TRIANGLES);else if(N.isLine){let It=B.linewidth;It===void 0&&(It=1),lt.setLineWidth(It*st()),N.isLineSegments?ne.setMode(R.LINES):N.isLineLoop?ne.setMode(R.LINE_LOOP):ne.setMode(R.LINE_STRIP)}else N.isPoints?ne.setMode(R.POINTS):N.isSprite&&ne.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,bn=N._multiDrawCounts,ie=N._multiDrawCount,on=Pt?q.get(Pt).bytesPerElement:1,Ei=yt.get(B).currentProgram.getUniforms();for(let Xe=0;Xe<ie;Xe++)Ei.setValue(R,"_gl_DrawID",Xe),ne.render(It[Xe]/on,bn[Xe])}else if(N.isInstancedMesh)ne.renderInstances(te,he,N.count);else if(O.isInstancedBufferGeometry){const It=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,bn=Math.min(O.instanceCount,It);ne.renderInstances(te,he,bn)}else ne.render(te,he)};function se(S,U,O){S.transparent===!0&&S.side===Re&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,Fs(S,U,O),S.side=ei,S.needsUpdate=!0,Fs(S,U,O),S.side=Re):Fs(S,U,O)}this.compile=function(S,U,O=null){O===null&&(O=S),g=$t.get(O),g.init(U),_.push(g),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),S!==O&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),g.setupLights();const B=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const Rt=rt[gt];se(Rt,O,N),B.add(Rt)}else se(rt,O,N),B.add(rt)}),_.pop(),g=null,B},this.compileAsync=function(S,U,O=null){const B=this.compile(S,U,O);return new Promise(N=>{function rt(){if(B.forEach(function(gt){yt.get(gt).currentProgram.isReady()&&B.delete(gt)}),B.size===0){N(S);return}setTimeout(rt,10)}et.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let rn=null;function yn(S){rn&&rn(S)}function dc(){ii.stop()}function fc(){ii.start()}const ii=new Ph;ii.setAnimationLoop(yn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){rn=S,W.setAnimationLoop(S),S===null?ii.stop():ii.start()},W.addEventListener("sessionstart",dc),W.addEventListener("sessionend",fc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,P),g=$t.get(S,_.length),g.init(U),_.push(g),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ut),wt=this.localClippingEnabled,at=nt.init(this.clippingPlanes,wt),p=bt.get(S,y.length),p.init(),y.push(p),W.enabled===!0&&W.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&tr(rt,U,-1/0,x.sortObjects)}tr(S,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ht,Mt),K=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,K&&zt.addToRenderList(p,S),this.info.render.frame++,at===!0&&nt.beginShadows();const O=g.state.shadowsArray;Et.render(O,S,U),at===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=p.opaque,N=p.transmissive;if(g.setupLights(),U.isArrayCamera){const rt=U.cameras;if(N.length>0)for(let gt=0,Rt=rt.length;gt<Rt;gt++){const Pt=rt[gt];mc(B,N,S,Pt)}K&&zt.render(S);for(let gt=0,Rt=rt.length;gt<Rt;gt++){const Pt=rt[gt];pc(p,S,Pt,Pt.viewport)}}else N.length>0&&mc(B,N,S,U),K&&zt.render(S),pc(p,S,U);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,U),ce.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(g=_[_.length-1],at===!0&&nt.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function tr(S,U,O,B){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){B&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ut);const gt=$.update(S),Rt=S.material;Rt.visible&&p.push(S,gt,Rt,O,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const gt=$.update(S),Rt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ft.copy(gt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){const Pt=gt.groups;for(let Vt=0,Wt=Pt.length;Vt<Wt;Vt++){const Lt=Pt[Vt],te=Rt[Lt.materialIndex];te&&te.visible&&p.push(S,gt,te,O,Ft.z,Lt)}}else Rt.visible&&p.push(S,gt,Rt,O,Ft.z,null)}}const rt=S.children;for(let gt=0,Rt=rt.length;gt<Rt;gt++)tr(rt[gt],U,O,B)}function pc(S,U,O,B){const N=S.opaque,rt=S.transmissive,gt=S.transparent;g.setupLightsView(O),at===!0&&nt.setGlobalState(x.clippingPlanes,O),B&&lt.viewport(L.copy(B)),N.length>0&&zs(N,U,O),rt.length>0&&zs(rt,U,O),gt.length>0&&zs(gt,U,O),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function mc(S,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[B.id]===void 0&&(g.state.transmissionRenderTarget[B.id]=new dn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Un:zn,minFilter:gi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const rt=g.state.transmissionRenderTarget[B.id],gt=B.viewport||L;rt.setSize(gt.z,gt.w);const Rt=x.getRenderTarget();x.setRenderTarget(rt),x.getClearColor(X),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),K&&zt.render(O);const Pt=x.toneMapping;x.toneMapping=ti;const Vt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),g.setupLightsView(B),at===!0&&nt.setGlobalState(x.clippingPlanes,B),zs(S,O,B),w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Lt=0,te=U.length;Lt<te;Lt++){const le=U[Lt],he=le.object,Be=le.geometry,ne=le.material,It=le.group;if(ne.side===Re&&he.layers.test(B.layers)){const bn=ne.side;ne.side=Ve,ne.needsUpdate=!0,gc(he,O,B,Be,ne,It),ne.side=bn,ne.needsUpdate=!0,Wt=!0}}Wt===!0&&(w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt))}x.setRenderTarget(Rt),x.setClearColor(X,J),Vt!==void 0&&(B.viewport=Vt),x.toneMapping=Pt}function zs(S,U,O){const B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=S.length;N<rt;N++){const gt=S[N],Rt=gt.object,Pt=gt.geometry,Vt=B===null?gt.material:B,Wt=gt.group;Rt.layers.test(O.layers)&&gc(Rt,U,O,Pt,Vt,Wt)}}function gc(S,U,O,B,N,rt){S.onBeforeRender(x,U,O,B,N,rt),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,O,B,S,rt),N.transparent===!0&&N.side===Re&&N.forceSinglePass===!1?(N.side=Ve,N.needsUpdate=!0,x.renderBufferDirect(O,U,B,N,S,rt),N.side=ei,N.needsUpdate=!0,x.renderBufferDirect(O,U,B,N,S,rt),N.side=Re):x.renderBufferDirect(O,U,B,N,S,rt),S.onAfterRender(x,U,O,B,N,rt)}function Fs(S,U,O){U.isScene!==!0&&(U=Qt);const B=yt.get(S),N=g.state.lights,rt=g.state.shadowsArray,gt=N.state.version,Rt=Ct.getParameters(S,N.state,rt,U,O),Pt=Ct.getProgramCacheKey(Rt);let Vt=B.programs;B.environment=S.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(S.isMeshStandardMaterial?z:b).get(S.envMap||B.environment),B.envMapRotation=B.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",Ht),Vt=new Map,B.programs=Vt);let Wt=Vt.get(Pt);if(Wt!==void 0){if(B.currentProgram===Wt&&B.lightsStateVersion===gt)return xc(S,Rt),Wt}else Rt.uniforms=Ct.getUniforms(S),S.onBeforeCompile(Rt,x),Wt=Ct.acquireProgram(Rt,Pt),Vt.set(Pt,Wt),B.uniforms=Rt.uniforms;const Lt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),xc(S,Rt),B.needsLights=au(S),B.lightsStateVersion=gt,B.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Wt,B.uniformsList=null,Wt}function vc(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=za.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function xc(S,U){const O=yt.get(S);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function iu(S,U,O,B,N){U.isScene!==!0&&(U=Qt),w.resetTextureUnits();const rt=U.fog,gt=B.isMeshStandardMaterial?U.environment:null,Rt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ss,Pt=(B.isMeshStandardMaterial?z:b).get(B.envMap||gt),Vt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Wt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Lt=!!O.morphAttributes.position,te=!!O.morphAttributes.normal,le=!!O.morphAttributes.color;let he=ti;B.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(he=x.toneMapping);const Be=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=Be!==void 0?Be.length:0,It=yt.get(B),bn=g.state.lights;if(at===!0&&(wt===!0||S!==M)){const Qe=S===M&&B.id===E;nt.setState(B,S,Qe)}let ie=!1;B.version===It.__version?(It.needsLights&&It.lightsStateVersion!==bn.state.version||It.outputColorSpace!==Rt||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==Pt||B.fog===!0&&It.fog!==rt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Wt||It.morphTargets!==Lt||It.morphNormals!==te||It.morphColors!==le||It.toneMapping!==he||It.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,It.__version=B.version);let on=It.currentProgram;ie===!0&&(on=Fs(B,U,N));let Ei=!1,Xe=!1,hs=!1;const ue=on.getUniforms(),pn=It.uniforms;if(lt.useProgram(on.program)&&(Ei=!0,Xe=!0,hs=!0),B.id!==E&&(E=B.id,Xe=!0),Ei||M!==S){lt.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),ud(ct),dd(ct),ue.setValue(R,"projectionMatrix",ct)):ue.setValue(R,"projectionMatrix",S.projectionMatrix),ue.setValue(R,"viewMatrix",S.matrixWorldInverse);const Fn=ue.map.cameraPosition;Fn!==void 0&&Fn.setValue(R,kt.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&ue.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Xe=!0,hs=!0)}if(N.isSkinnedMesh){ue.setOptional(R,N,"bindMatrix"),ue.setOptional(R,N,"bindMatrixInverse");const Qe=N.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ue.setValue(R,"boneTexture",Qe.boneTexture,w))}N.isBatchedMesh&&(ue.setOptional(R,N,"batchingTexture"),ue.setValue(R,"batchingTexture",N._matricesTexture,w),ue.setOptional(R,N,"batchingIdTexture"),ue.setValue(R,"batchingIdTexture",N._indirectTexture,w),ue.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(R,"batchingColorTexture",N._colorsTexture,w));const us=O.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Bt.update(N,O,on),(Xe||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,ue.setValue(R,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(pn.envMap.value=Pt,pn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),Xe&&(ue.setValue(R,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&su(pn,hs),rt&&B.fog===!0&&dt.refreshFogUniforms(pn,rt),dt.refreshMaterialUniforms(pn,B,G,Q,g.state.transmissionRenderTarget[S.id]),za.upload(R,vc(It),pn,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(za.upload(R,vc(It),pn,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(R,"center",N.center),ue.setValue(R,"modelViewMatrix",N.modelViewMatrix),ue.setValue(R,"normalMatrix",N.normalMatrix),ue.setValue(R,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Qe=B.uniformsGroups;for(let Fn=0,On=Qe.length;Fn<On;Fn++){const _c=Qe[Fn];I.update(_c,on),I.bind(_c,on)}}return on}function su(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function au(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,O){yt.get(S.texture).__webglTexture=U,yt.get(S.depthTexture).__webglTexture=O;const B=yt.get(S);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const O=yt.get(S);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,O=0){P=S,T=U,C=O;let B=!0,N=null,rt=!1,gt=!1;if(S){const Pt=yt.get(S);if(Pt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(R.FRAMEBUFFER,null),B=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Pt.__hasExternalTextures)w.rebindTextures(S,yt.get(S.texture).__webglTexture,yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Lt=S.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}const Vt=S.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);const Wt=yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?N=Wt[U][O]:N=Wt[U],rt=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?N=yt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?N=Wt[O]:N=Wt,L.copy(S.viewport),k.copy(S.scissor),F=S.scissorTest}else L.copy(At).multiplyScalar(G).floor(),k.copy(Gt).multiplyScalar(G).floor(),F=ee;if(lt.bindFramebuffer(R.FRAMEBUFFER,N)&&B&&lt.drawBuffers(S,N),lt.viewport(L),lt.scissor(k),lt.setScissorTest(F),rt){const Pt=yt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,O)}else if(gt){const Pt=yt.get(S.texture),Vt=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,O||0,Vt)}E=-1},this.readRenderTargetPixels=function(S,U,O,B,N,rt,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);try{const Pt=S.texture,Vt=Pt.format,Wt=Pt.type;if(!St.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-B&&O>=0&&O<=S.height-N&&R.readPixels(U,O,B,N,Xt.convert(Vt),Xt.convert(Wt),rt)}finally{const Pt=P!==null?yt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,U,O,B,N,rt,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){const Pt=S.texture,Vt=Pt.format,Wt=Pt.type;if(!St.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-B&&O>=0&&O<=S.height-N){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);const Lt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.bufferData(R.PIXEL_PACK_BUFFER,rt.byteLength,R.STREAM_READ),R.readPixels(U,O,B,N,Xt.convert(Vt),Xt.convert(Wt),0);const te=P!==null?yt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,te);const le=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await hd(R,le,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,rt),R.deleteBuffer(Lt),R.deleteSync(le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,O=0){S.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const B=Math.pow(2,-O),N=Math.floor(S.image.width*B),rt=Math.floor(S.image.height*B),gt=U!==null?U.x:0,Rt=U!==null?U.y:0;w.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,gt,Rt,N,rt),lt.unbindTexture()},this.copyTextureToTexture=function(S,U,O=null,B=null,N=0){S.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,O=null);let rt,gt,Rt,Pt,Vt,Wt,Lt,te,le;const he=S.isCompressedTexture?S.mipmaps[N]:S.image;O!==null?(rt=O.max.x-O.min.x,gt=O.max.y-O.min.y,Rt=O.isBox3?O.max.z-O.min.z:1,Pt=O.min.x,Vt=O.min.y,Wt=O.isBox3?O.min.z:0):(rt=he.width,gt=he.height,Rt=he.depth||1,Pt=0,Vt=0,Wt=0),B!==null?(Lt=B.x,te=B.y,le=B.z):(Lt=0,te=0,le=0);const Be=Xt.convert(U.format),ne=Xt.convert(U.type);let It;U.isData3DTexture?(w.setTexture3D(U,0),It=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),It=R.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const bn=R.getParameter(R.UNPACK_ROW_LENGTH),ie=R.getParameter(R.UNPACK_IMAGE_HEIGHT),on=R.getParameter(R.UNPACK_SKIP_PIXELS),Ei=R.getParameter(R.UNPACK_SKIP_ROWS),Xe=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,he.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,he.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt);const hs=S.isDataArrayTexture||S.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const pn=yt.get(S),us=yt.get(U),Qe=yt.get(pn.__renderTarget),Fn=yt.get(us.__renderTarget);lt.bindFramebuffer(R.READ_FRAMEBUFFER,Qe.__webglFramebuffer),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<Rt;On++)hs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(S).__webglTexture,N,Wt+On),S.isDepthTexture?(ue&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,le+On),R.blitFramebuffer(Pt,Vt,rt,gt,Lt,te,rt,gt,R.DEPTH_BUFFER_BIT,R.NEAREST)):ue?R.copyTexSubImage3D(It,N,Lt,te,le+On,Pt,Vt,rt,gt):R.copyTexSubImage2D(It,N,Lt,te,le+On,Pt,Vt,rt,gt);lt.bindFramebuffer(R.READ_FRAMEBUFFER,null),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ue?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(It,N,Lt,te,le,rt,gt,Rt,Be,ne,he.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(It,N,Lt,te,le,rt,gt,Rt,Be,he.data):R.texSubImage3D(It,N,Lt,te,le,rt,gt,Rt,Be,ne,he):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Lt,te,rt,gt,Be,ne,he.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Lt,te,he.width,he.height,Be,he.data):R.texSubImage2D(R.TEXTURE_2D,N,Lt,te,rt,gt,Be,ne,he);R.pixelStorei(R.UNPACK_ROW_LENGTH,bn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ie),R.pixelStorei(R.UNPACK_SKIP_PIXELS,on),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ei),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe),N===0&&U.generateMipmaps&&R.generateMipmap(It),lt.unbindTexture()},this.copyTextureToTexture3D=function(S,U,O=null,B=null,N=0){return S.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,O,B,N)},this.initRenderTarget=function(S){yt.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),lt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,lt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class ic{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bg extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sg extends Fe{constructor(t=null,e=1,n=1,s,a,r,o,c,l=Ke,h=Ke,d,u){super(null,r,o,c,l,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new Zt,Sl=new Zt,da=[],El=new yi,Eg=new Zt,vs=new pt,xs=new bi;class Va extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),El.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),xs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Bi),Sl.multiplyMatrices(n,Bi),vs.matrixWorld=Sl,vs.raycast(t,da);for(let r=0,o=da.length;r<o;r++){const c=da[r];c.instanceId=a,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sg(new Float32Array(s*this.count),s,this.count,Yo,xn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sc extends Si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ga=new D,Ha=new D,Tl=new Zt,_s=new Qo,fa=new bi,zr=new D,Al=new D;class Tg extends _e{constructor(t=new oe,e=new sc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)Ga.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Ha);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=a,t.ray.intersectsSphere(fa)===!1)return;Tl.copy(s).invert(),_s.copy(t.ray).applyMatrix4(Tl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=l){const g=h.getX(v),y=h.getX(v+1),_=pa(this,t,_s,c,g,y);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=pa(this,t,_s,c,v,p);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=l){const g=pa(this,t,_s,c,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=pa(this,t,_s,c,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function pa(i,t,e,n,s,a){const r=i.geometry.attributes.position;if(Ga.fromBufferAttribute(r,s),Ha.fromBufferAttribute(r,a),e.distanceSqToSegment(Ga,Ha,zr,Al)>n)return;zr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zr);if(!(c<t.near||c>t.far))return{distance:c,point:Al.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const wl=new D,Cl=new D;class zh extends Tg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)wl.fromBufferAttribute(e,s),Cl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wl.distanceTo(Cl);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wa extends Si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rl=new Zt,No=new Qo,ma=new bi,ga=new D;class zo extends _e{constructor(t=new oe,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=a,t.ray.intersectsSphere(ma)===!1)return;Rl.copy(s).invert(),No.copy(t.ray).applyMatrix4(Rl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const p=l.getX(m);ga.fromBufferAttribute(d,p),Pl(ga,p,c,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,v=f;m<v;m++)ga.fromBufferAttribute(d,m),Pl(ga,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Pl(i,t,e,n,s,a,r){const o=No.distanceSqToPoint(i);if(o<e){const c=new D;No.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ag extends Fe{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],u=n[s+1]-h,f=(r-h)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new it:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],a=[],r=[],o=new D,c=new Zt;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ie(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,m))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(Ie(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let m=1;m<=t;m++)a[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ac extends Mn{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new it){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wg extends ac{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function rc(){let i=0,t=0,e=0,n=0;function s(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,d){let u=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+d)+(c-o)/d;u*=h,f*=h,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const va=new D,Fr=new rc,Or=new rc,Br=new rc;class Cg extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);const d=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(va.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Fr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,p),Or.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,p),Br.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Fr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Or.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Br.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Fr.calc(c),Or.calc(c),Br.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ll(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*i+e}function Rg(i,t){const e=1-i;return e*e*t}function Pg(i,t){return 2*(1-i)*i*t}function Lg(i,t){return i*i*t}function Cs(i,t,e,n){return Rg(i,t)+Pg(i,e)+Lg(i,n)}function Dg(i,t){const e=1-i;return e*e*e*t}function Ig(i,t){const e=1-i;return 3*e*e*i*t}function Ug(i,t){return 3*(1-i)*i*i*t}function Ng(i,t){return i*i*i*t}function Rs(i,t,e,n,s){return Dg(i,t)+Ig(i,e)+Ug(i,n)+Ng(i,s)}class Fh extends Mn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Rs(t,s.x,a.x,r.x,o.x),Rs(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zg extends Mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Rs(t,s.x,a.x,r.x,o.x),Rs(t,s.y,a.y,r.y,o.y),Rs(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oh extends Mn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fg extends Mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends Mn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Cs(t,s.x,a.x,r.x),Cs(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Og extends Mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Cs(t,s.x,a.x,r.x),Cs(t,s.y,a.y,r.y),Cs(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Ll(o,c.x,l.x,h.x,d.x),Ll(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var Fo=Object.freeze({__proto__:null,ArcCurve:wg,CatmullRomCurve3:Cg,CubicBezierCurve:Fh,CubicBezierCurve3:zg,EllipseCurve:ac,LineCurve:Oh,LineCurve3:Fg,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Og,SplineCurve:kh});class Bg extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Fo[s.type]().fromJSON(s))}return this}}class Dl extends Bg{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Oh(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new Bh(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new Fh(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,a,r,o,c),this}absellipse(t,e,n,s,a,r,o,c){const l=new ac(t,e,n,s,a,r,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oc extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new D,h=new it;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends oe{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let m=0;const v=[],p=n/2;let g=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function y(){const x=new D,A=new D;let T=0;const C=(e-t)/n;for(let P=0;P<=a;P++){const E=[],M=P/a,L=M*(e-t)+t;for(let k=0;k<=s;k++){const F=k/s,X=F*c+o,J=Math.sin(X),j=Math.cos(X);A.x=L*J,A.y=-M*n+p,A.z=L*j,d.push(A.x,A.y,A.z),x.set(J,C,j).normalize(),u.push(x.x,x.y,x.z),f.push(F,1-M),E.push(m++)}v.push(E)}for(let P=0;P<s;P++)for(let E=0;E<a;E++){const M=v[E][P],L=v[E+1][P],k=v[E+1][P+1],F=v[E][P+1];(t>0||E!==0)&&(h.push(M,L,F),T+=3),(e>0||E!==a-1)&&(h.push(L,k,F),T+=3)}l.addGroup(g,T,0),g+=T}function _(x){const A=m,T=new it,C=new D;let P=0;const E=x===!0?t:e,M=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let k=0;k<=s;k++){const X=k/s*c+o,J=Math.cos(X),j=Math.sin(X);C.x=E*j,C.y=p*M,C.z=E*J,d.push(C.x,C.y,C.z),u.push(0,M,0),T.x=J*.5+.5,T.y=j*.5*M+.5,f.push(T.x,T.y),m++}for(let k=0;k<s;k++){const F=A+k,X=L+k;x===!0?h.push(X,X+1,F):h.push(X+1,X,F),P+=3}l.addGroup(g,P,x===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fn extends pe{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cs extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(a.slice(),3)),this.setAttribute("uv",new Kt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new D,x=new D,A=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],x),f(e[T+2],A),c(_,x,A,y)}function c(y,_,x,A){const T=A+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const E=y.clone().lerp(x,P/T),M=_.clone().lerp(x,P/T),L=T-P;for(let k=0;k<=L;k++)k===0&&P===T?C[P][k]=E:C[P][k]=E.clone().lerp(M,k/L)}for(let P=0;P<T;P++)for(let E=0;E<2*(T-P)-1;E++){const M=Math.floor(E/2);E%2===0?(u(C[P][M+1]),u(C[P+1][M]),u(C[P][M])):(u(C[P][M+1]),u(C[P+1][M+1]),u(C[P+1][M]))}}function l(y){const _=new D;for(let x=0;x<a.length;x+=3)_.x=a[x+0],_.y=a[x+1],_.z=a[x+2],_.normalize().multiplyScalar(y),a[x+0]=_.x,a[x+1]=_.y,a[x+2]=_.z}function h(){const y=new D;for(let _=0;_<a.length;_+=3){y.x=a[_+0],y.y=a[_+1],y.z=a[_+2];const x=p(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;r.push(x,1-A)}m(),d()}function d(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],A=r[y+4],T=Math.max(_,x,A),C=Math.min(_,x,A);T>.9&&C<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){const y=new D,_=new D,x=new D,A=new D,T=new it,C=new it,P=new it;for(let E=0,M=0;E<a.length;E+=9,M+=6){y.set(a[E+0],a[E+1],a[E+2]),_.set(a[E+3],a[E+4],a[E+5]),x.set(a[E+6],a[E+7],a[E+8]),T.set(r[M+0],r[M+1]),C.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),A.copy(y).add(_).add(x).divideScalar(3);const L=p(A);v(T,M+0,y,L),v(C,M+2,_,L),v(P,M+4,x,L)}}function v(y,_,x,A){A<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.vertices,t.indices,t.radius,t.details)}}class ja extends cs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ja(t.radius,t.detail)}}const xa=new D,_a=new D,kr=new D,Ma=new nn;class kg extends oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),a=Math.cos(Na*e),r=t.getIndex(),o=t.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<c;m+=3){r?(l[0]=r.getX(m),l[1]=r.getX(m+1),l[2]=r.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:v,b:p,c:g}=Ma;if(v.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Ma.getNormal(kr),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const _=(y+1)%3,x=d[y],A=d[_],T=Ma[h[y]],C=Ma[h[_]],P=`${x}_${A}`,E=`${A}_${x}`;E in u&&u[E]?(kr.dot(u[E].normal)<=a&&(f.push(T.x,T.y,T.z),f.push(C.x,C.y,C.z)),u[E]=null):P in u||(u[P]={index0:l[y],index1:l[_],normal:kr.clone()})}}for(const m in u)if(u[m]){const{index0:v,index1:p}=u[m];xa.fromBufferAttribute(o,v),_a.fromBufferAttribute(o,p),f.push(xa.x,xa.y,xa.z),f.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new Kt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vh extends Dl{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Dl().fromJSON(s))}return this}}const Vg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let a=Gh(i,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l,h,d,u,f;if(n&&(a=Xg(i,t,a,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Is(a,r,e,o,c,f,0),r}};function Gh(i,t,e,n,s){let a,r;if(s===iv(i,t,e,n)>0)for(a=t;a<e;a+=n)r=Il(a,i[a],i[a+1],r);else for(a=e-n;a>=t;a-=n)r=Il(a,i[a],i[a+1],r);return r&&Ja(r,r.next)&&(Ns(r),r=r.next),r}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ja(e,e.next)||me(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Is(i,t,e,n,s,a,r){if(!i)return;!r&&a&&Zg(i,n,s,a);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,a?Hg(i,n,s,a):Gg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ns(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=Wg(_i(i),t,e),Is(i,t,e,n,s,a,2)):r===2&&jg(i,t,e,n,s,a):Is(_i(i),t,e,n,s,a,1);break}}}function Gg(i){const t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;const s=t.x,a=e.x,r=n.x,o=t.y,c=e.y,l=n.y,h=s<a?s<r?s:r:a<r?a:r,d=o<c?o<l?o:l:c<l?c:l,u=s>a?s>r?s:r:a>r?a:r,f=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Wi(s,o,a,c,r,l,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hg(i,t,e,n){const s=i.prev,a=i,r=i.next;if(me(s,a,r)>=0)return!1;const o=s.x,c=a.x,l=r.x,h=s.y,d=a.y,u=r.y,f=o<c?o<l?o:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,v=o>c?o>l?o:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,g=Oo(f,m,t,e,n),y=Oo(v,p,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=g&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==r&&Wi(o,h,c,d,l,u,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==s&&x!==r&&Wi(o,h,c,d,l,u,x.x,x.y)&&me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==r&&Wi(o,h,c,d,l,u,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==s&&x!==r&&Wi(o,h,c,d,l,u,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wg(i,t,e){let n=i;do{const s=n.prev,a=n.next.next;!Ja(s,a)&&Hh(s,n,n.next,a)&&Us(s,a)&&Us(a,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),Ns(n),Ns(n.next),n=i=a),n=n.next}while(n!==i);return _i(n)}function jg(i,t,e,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&tv(r,o)){let c=Wh(r,o);r=_i(r,r.next),c=_i(c,c.next),Is(r,t,e,n,s,a,0),Is(c,t,e,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function Xg(i,t,e,n){const s=[];let a,r,o,c,l;for(a=0,r=t.length;a<r;a++)o=t[a]*n,c=a<r-1?t[a+1]*n:i.length,l=Gh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Qg(l));for(s.sort(qg),a=0;a<s.length;a++)e=$g(s[a],e);return e}function qg(i,t){return i.x-t.x}function $g(i,t){const e=Yg(i,t);if(!e)return t;const n=Wh(e,i);return _i(n,n.next),_i(e,e.next)}function Yg(i,t){let e=t,n=-1/0,s;const a=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=a&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===a))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,d;e=s;do a>=e.x&&e.x>=c&&a!==e.x&&Wi(r<l?a:n,r,c,l,r<l?n:a,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(a-e.x),Us(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Jg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Jg(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=Oo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let t,e,n,s,a,r,o,c,l=1;do{for(e=i,i=null,a=null,r=0;e;){for(r++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;e=n}a.nextZ=null,l*=2}while(r>1);return i}function Oo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,a,r,o){return(s-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(n-o)}function tv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ev(i,t)&&(Us(i,t)&&Us(t,i)&&nv(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Ja(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ja(i,t){return i.x===t.x&&i.y===t.y}function Hh(i,t,e,n){const s=ba(me(i,t,e)),a=ba(me(i,t,n)),r=ba(me(e,n,i)),o=ba(me(e,n,t));return!!(s!==a&&r!==o||s===0&&ya(i,e,t)||a===0&&ya(i,n,t)||r===0&&ya(e,i,n)||o===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function ev(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function nv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wh(i,t){const e=new Bo(i.i,i.x,i.y),n=new Bo(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Il(i,t,e,n){const s=new Bo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iv(i,t,e,n){let s=0;for(let a=t,r=e-n;a<e;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class Ps{static area(t){const e=t.length;let n=0;for(let s=e-1,a=0;a<e;s=a++)n+=t[s].x*t[a].y-t[a].x*t[s].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],a=[];Ul(t),Nl(n,t);let r=t.length;e.forEach(Ul);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Nl(n,e[c]);const o=Vg.triangulate(n,s);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function Ul(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class cc extends oe{constructor(t=new Vh([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];r(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(a,2)),this.computeVertexNormals();function r(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:sv;let _,x=!1,A,T,C,P;g&&(_=g.getSpacedPoints(h),x=!0,u=!1,A=g.computeFrenetFrames(h,!1),T=new D,C=new D,P=new D),u||(p=0,f=0,m=0,v=0);const E=o.extractPoints(l);let M=E.shape;const L=E.holes;if(!Ps.isClockWise(M)){M=M.reverse();for(let K=0,st=L.length;K<st;K++){const R=L[K];Ps.isClockWise(R)&&(L[K]=R.reverse())}}const F=Ps.triangulateShape(M,L),X=M;for(let K=0,st=L.length;K<st;K++){const R=L[K];M=M.concat(R)}function J(K,st,R){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(st,R)}const j=M.length,Q=F.length;function G(K,st,R){let Dt,et,St;const lt=K.x-st.x,Nt=K.y-st.y,yt=R.x-K.x,w=R.y-K.y,b=lt*lt+Nt*Nt,z=lt*w-Nt*yt;if(Math.abs(z)>Number.EPSILON){const q=Math.sqrt(b),tt=Math.sqrt(yt*yt+w*w),$=st.x-Nt/q,Ct=st.y+lt/q,dt=R.x-w/tt,bt=R.y+yt/tt,$t=((dt-$)*w-(bt-Ct)*yt)/(lt*w-Nt*yt);Dt=$+lt*$t-K.x,et=Ct+Nt*$t-K.y;const nt=Dt*Dt+et*et;if(nt<=2)return new it(Dt,et);St=Math.sqrt(nt/2)}else{let q=!1;lt>Number.EPSILON?yt>Number.EPSILON&&(q=!0):lt<-Number.EPSILON?yt<-Number.EPSILON&&(q=!0):Math.sign(Nt)===Math.sign(w)&&(q=!0),q?(Dt=-Nt,et=lt,St=Math.sqrt(b)):(Dt=lt,et=Nt,St=Math.sqrt(b/2))}return new it(Dt/St,et/St)}const ht=[];for(let K=0,st=X.length,R=st-1,Dt=K+1;K<st;K++,R++,Dt++)R===st&&(R=0),Dt===st&&(Dt=0),ht[K]=G(X[K],X[R],X[Dt]);const Mt=[];let At,Gt=ht.concat();for(let K=0,st=L.length;K<st;K++){const R=L[K];At=[];for(let Dt=0,et=R.length,St=et-1,lt=Dt+1;Dt<et;Dt++,St++,lt++)St===et&&(St=0),lt===et&&(lt=0),At[Dt]=G(R[Dt],R[St],R[lt]);Mt.push(At),Gt=Gt.concat(At)}for(let K=0;K<p;K++){const st=K/p,R=f*Math.cos(st*Math.PI/2),Dt=m*Math.sin(st*Math.PI/2)+v;for(let et=0,St=X.length;et<St;et++){const lt=J(X[et],ht[et],Dt);ct(lt.x,lt.y,-R)}for(let et=0,St=L.length;et<St;et++){const lt=L[et];At=Mt[et];for(let Nt=0,yt=lt.length;Nt<yt;Nt++){const w=J(lt[Nt],At[Nt],Dt);ct(w.x,w.y,-R)}}}const ee=m+v;for(let K=0;K<j;K++){const st=u?J(M[K],Gt[K],ee):M[K];x?(C.copy(A.normals[0]).multiplyScalar(st.x),T.copy(A.binormals[0]).multiplyScalar(st.y),P.copy(_[0]).add(C).add(T),ct(P.x,P.y,P.z)):ct(st.x,st.y,0)}for(let K=1;K<=h;K++)for(let st=0;st<j;st++){const R=u?J(M[st],Gt[st],ee):M[st];x?(C.copy(A.normals[K]).multiplyScalar(R.x),T.copy(A.binormals[K]).multiplyScalar(R.y),P.copy(_[K]).add(C).add(T),ct(P.x,P.y,P.z)):ct(R.x,R.y,d/h*K)}for(let K=p-1;K>=0;K--){const st=K/p,R=f*Math.cos(st*Math.PI/2),Dt=m*Math.sin(st*Math.PI/2)+v;for(let et=0,St=X.length;et<St;et++){const lt=J(X[et],ht[et],Dt);ct(lt.x,lt.y,d+R)}for(let et=0,St=L.length;et<St;et++){const lt=L[et];At=Mt[et];for(let Nt=0,yt=lt.length;Nt<yt;Nt++){const w=J(lt[Nt],At[Nt],Dt);x?ct(w.x,w.y+_[h-1].y,_[h-1].x+R):ct(w.x,w.y,d+R)}}}Y(),at();function Y(){const K=s.length/3;if(u){let st=0,R=j*st;for(let Dt=0;Dt<Q;Dt++){const et=F[Dt];Ut(et[2]+R,et[1]+R,et[0]+R)}st=h+p*2,R=j*st;for(let Dt=0;Dt<Q;Dt++){const et=F[Dt];Ut(et[0]+R,et[1]+R,et[2]+R)}}else{for(let st=0;st<Q;st++){const R=F[st];Ut(R[2],R[1],R[0])}for(let st=0;st<Q;st++){const R=F[st];Ut(R[0]+j*h,R[1]+j*h,R[2]+j*h)}}n.addGroup(K,s.length/3-K,0)}function at(){const K=s.length/3;let st=0;wt(X,st),st+=X.length;for(let R=0,Dt=L.length;R<Dt;R++){const et=L[R];wt(et,st),st+=et.length}n.addGroup(K,s.length/3-K,1)}function wt(K,st){let R=K.length;for(;--R>=0;){const Dt=R;let et=R-1;et<0&&(et=K.length-1);for(let St=0,lt=h+p*2;St<lt;St++){const Nt=j*St,yt=j*(St+1),w=st+Dt+Nt,b=st+et+Nt,z=st+et+yt,q=st+Dt+yt;kt(w,b,z,q)}}}function ct(K,st,R){c.push(K),c.push(st),c.push(R)}function Ut(K,st,R){Ft(K),Ft(st),Ft(R);const Dt=s.length/3,et=y.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Qt(et[0]),Qt(et[1]),Qt(et[2])}function kt(K,st,R,Dt){Ft(K),Ft(st),Ft(Dt),Ft(st),Ft(R),Ft(Dt);const et=s.length/3,St=y.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Qt(St[0]),Qt(St[1]),Qt(St[3]),Qt(St[1]),Qt(St[2]),Qt(St[3])}function Ft(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Qt(K){a.push(K.x),a.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return av(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fo[s.type]().fromJSON(s)),new cc(n,t.options)}}const sv={generateTopUV:function(i,t,e,n,s){const a=t[e*3],r=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(a,r),new it(o,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,a){const r=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[a*3],p=t[a*3+1],g=t[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new it(r,1-c),new it(l,1-d),new it(u,1-m),new it(v,1-g)]:[new it(o,1-c),new it(h,1-d),new it(f,1-m),new it(p,1-g)]}};function av(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class je extends cs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new je(t.radius,t.detail)}}class _n extends cs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _n(t.radius,t.detail)}}class ni extends oe{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new D,m=new it;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const g=a+p/n*r;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){const p=v*(n+1);for(let g=0;g<n;g++){const y=g+p,_=y,x=y+n+1,A=y+n+2,T=y+1;o.push(_,x,T),o.push(x,A,T)}}this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class gn extends oe{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new D,u=new D,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const y=[],_=g/n;let x=0;g===0&&r===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const T=A/e;d.x=-t*Math.cos(s+T*a)*Math.sin(r+_*o),d.y=t*Math.cos(r+_*o),d.z=t*Math.sin(s+T*a)*Math.sin(r+_*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(T+x,1-_),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const _=h[g][y+1],x=h[g][y],A=h[g+1][y],T=h[g+1][y+1];(g!==0||r>0)&&f.push(_,x,T),(g!==n-1||c<Math.PI)&&f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Za extends cs{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Ge extends oe{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*a,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,p=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(v,p,y),r.push(p,g,y)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rv extends ze{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class He extends Si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lc extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Vr=new Zt,zl=new D,Fl=new D;class jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(zl),Fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fl),e.updateMatrixWorld(),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ol=new Zt,Ms=new D,Gr=new D;class ov extends jh{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),Gr.copy(n.position),Gr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gr),n.updateMatrixWorld(),s.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Ol.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol)}}class cv extends lc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lv extends jh{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hv extends lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new lv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uv extends lc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class dv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Bl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Bl(){return performance.now()}class fv extends zh{constructor(t=10,e=10,n=4473924,s=8947848){n=new xt(n),s=new xt(s);const a=e/2,r=t/e,o=t/2,c=[],l=[];for(let u=0,f=0,m=-o;u<=e;u++,m+=r){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);const v=u===a?n:s;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}const h=new oe;h.setAttribute("position",new Kt(c,3)),h.setAttribute("color",new Kt(l,3));const d=new sc({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const Xh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pv=new ec(-1,1,1,-1,0,1);class mv extends oe{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const gv=new mv;class hc{constructor(t){this._mesh=new pt(gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vv extends ls{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ds.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new hc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class kl extends ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class xv extends ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _v{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vv(Xh),this.copyPass.material.blending=In,this.clock=new dv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}kl!==void 0&&(r instanceof kl?n=!0:r instanceof xv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mv extends ls{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const yv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ts extends ls{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new xt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(a,r,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new dn(a,r,{type:Un});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new dn(a,r,{type:Un});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=yv;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new it(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xh;this.copyUniforms=Ds.clone(h.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xt,this.oldClearAlpha=1,this.basic=new fe,this.fsQuad=new hc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ts.BlurDirectionX=new it(1,0);ts.BlurDirectionY=new it(0,1);const bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Sv extends ls{constructor(){super();const t=bv;this.uniforms=Ds.clone(t.uniforms),this.material=new rv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ve=Math.PI,Qn=(i,t=1)=>new xt(i).multiplyScalar(t),Ev=(i,t=1,e={})=>new fe({color:Qn(i,t),toneMapped:!1,...e});function qh(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function $h(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);const n=new Ag(e);return n.wrapS=n.wrapT=Oa,n.anisotropy=4,n.colorSpace=Ye,n}const Tv=()=>$h(256,(i,t)=>{i.fillStyle="#2c3644",i.fillRect(0,0,t,t);for(const[e,n]of[[0,0],[t/2,0],[0,t/2],[t/2,t/2]]){i.fillStyle=(e+n)%t===0?"#3a4658":"#334052",i.fillRect(e+3,n+3,t/2-6,t/2-6),i.fillStyle="#566880";for(const[s,a]of[[10,10],[t/2-14,10],[10,t/2-14],[t/2-14,t/2-14]])i.fillRect(e+s,n+a,4,4)}i.strokeStyle="#121820",i.lineWidth=3,i.strokeRect(1,1,t-2,t-2),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke()}),Av=()=>$h(256,(i,t)=>{i.fillStyle="#1c0e1a",i.fillRect(0,0,t,t),i.strokeStyle="#6a2448",i.lineWidth=3;const e=32,n=Math.sqrt(3)*e;for(let s=-1;s<t/(1.5*e)+1;s++)for(let a=-1;a<t/n+1;a++){const r=a*n+(s%2?n/2:0),o=s*1.5*e;i.beginPath();for(let c=0;c<6;c++){const l=ve/6+c*ve/3;i.lineTo(r+Math.cos(l)*e,o+Math.sin(l)*e)}i.closePath(),i.stroke()}});function Ka(i,t){const e=i.visual,n=i.radio,s=t.mat(new He({color:e.suelo,roughness:.85,metalness:.1,flatShading:i.id==="obsidiana"})),a=new pt(t.geo(new oc(n+.5,i.id==="obsidiana"?18:96)),s);a.rotation.x=-ve/2,t.grupo.add(a);const r=new pt(t.geo(new ni(n+.4,160,96)),t.mat(new fe({color:e.fondo})));r.rotation.x=-ve/2,r.position.y=.05,t.grupo.add(r);const o=new pt(t.geo(new Ge(n+.4,.2,8,160)),t.mat(Ev(e.borde,.4)));return o.rotation.x=ve/2,o.position.y=.3,t.grupo.add(o),t.borde=o,t.colorBorde=e.borde,t.colorBordeJefe=e.bordeJefe,a}function Ue(i,t,e,n,s){const a=new Va(i.geo(t),i.mat(e),n.length);return n.forEach((r,o)=>{a.setMatrixAt(o,r),s&&a.setColorAt(o,s[o])}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.frustumCulled=!1,i.grupo.add(a),a}const ye=(i,t,e,n,s,a,r=0,o=0,c=0)=>new Zt().compose(new D(i,t,e),new Mi().setFromEuler(new sn(o,r,c)),new D(n,s,a));function Yh(i,t){const e=i.visual,n=i.radio;Ka(i,t);const[s,a,r]=e.rejilla,o=new fv(n*2,Math.round(n),s,a);t.geo(o.geometry),t.mat(o.material),o.position.y=.02,o.material.transparent=!0,o.material.opacity=r,t.grupo.add(o);const c=28,l=[],h=[];for(let u=0;u<c;u++){const f=u/c*ve*2;l.push(ye(Math.cos(f)*(n+.4),2,Math.sin(f)*(n+.4),1,1,1)),h.push(Qn(e.pilares[u%2],.35))}const d=Ue(t,new We(.5,4,.5),new fe({color:16777215,toneMapped:!1}),l,h);return{actualizar(u){for(let f=0;f<c;f++){const m=f/c*ve*2,v=.8+.3*Math.sin(u*2+f);d.setMatrixAt(f,ye(Math.cos(m)*(n+.4),2*v,Math.sin(m)*(n+.4),1,v,1))}d.instanceMatrix.needsUpdate=!0}}}function wv(i,t){const e=i.visual,n=i.radio,s=qh(7);Ka(i,t);const a=[],r=[];for(const m of i.obstaculos)a.push(ye(m.x,m.r*.34,m.z,m.r*(.95+s()*.1),m.r*.72,m.r*(.95+s()*.1),s()*6.28,s()*.3,s()*.3)),r.push(ye(m.x,.06,m.z,m.r,m.r,1,0,-ve/2));Ue(t,new je(1,0),new He({color:e.roca,flatShading:!0,roughness:.9,metalness:.1,emissive:4209244,emissiveIntensity:.6}),a),Ue(t,new ni(1.02,1.2,28),new fe({color:Qn(9071816,.32),transparent:!0,opacity:.7,side:Re,toneMapped:!1,depthWrite:!1}),r);const o=[];for(let m=0;m<46;m++){const v=s()*6.28,p=n+10+s()*70,g=2+s()*9;o.push(ye(Math.cos(v)*p,-3+s()*16,Math.sin(v)*p,g,g*(.6+s()*.5),g,s()*6.28,s()*6,s()*6))}const c=Ue(t,new ja(1,0),new He({color:e.rocaFondo,flatShading:!0,roughness:1,metalness:0}),o),l=320,h=new Float32Array(l*3);for(let m=0;m<l;m++){const v=s()*6.28,p=Math.sqrt(s())*(n+14);h.set([Math.cos(v)*p,.5+s()*9,Math.sin(v)*p],m*3)}const d=t.geo(new oe);d.setAttribute("position",new xe(h,3));const u=new zo(d,t.mat(new Wa({color:9075384,size:.16,transparent:!0,opacity:.35,depthWrite:!1,fog:!1})));t.grupo.add(u);const f=[];for(let m=0;m<40;m++){const v=m/40*ve*2,p=.8+s()*.5;f.push(ye(Math.cos(v)*(n+.9),.4,Math.sin(v)*(n+.9),p,p*.6,p,s()*6))}return Ue(t,new ja(1,0),new He({color:4867424,flatShading:!0,roughness:1}),f),{actualizar(m,v){c.rotation.y+=v*.004,u.rotation.y+=v*.01}}}function Cv(i,t){const e=i.visual,n=i.radio,s=qh(11),a=Ka(i,t),r=t.tex(Tv());r.repeat.set(n*2/6.5,n*2/6.5),a.material.map=r,a.material.color.set(16777215),a.material.needsUpdate=!0;const o=i.obstaculos.filter(A=>A.tipo==="modulo"),c=i.obstaculos.filter(A=>A.tipo==="soporte"),l=[],h=[],d=[];for(const A of o)l.push(ye(A.x,1.3,A.z,A.r,1,A.r)),h.push(ye(A.x,2.62,A.z,A.r*1.02,1,A.r*1.02));for(const A of c)l.push(ye(A.x,1.7,A.z,A.r,1.3,A.r)),h.push(ye(A.x,3.42,A.z,A.r*1.02,1,A.r*1.02)),d.push(ye(A.x,.07,A.z,A.r*1.4,A.r*1.4,1,0,-ve/2));Ue(t,new pe(1,1,2.6,10),new He({color:6978194,flatShading:!0,roughness:.7,metalness:.3,emissive:2766408,emissiveIntensity:1}),l),Ue(t,new ni(.72,.9,10),new fe({color:Qn(e.luces[1],.55),side:Re,toneMapped:!1}),h.map(A=>{const T=new Zt().makeRotationX(-ve/2);return A.clone().multiply(T)})),d.length&&Ue(t,new ni(.75,1,24),new fe({color:Qn(e.luces[0],.4),side:Re,toneMapped:!1}),d);const u=30,f=[],m=[];for(let A=0;A<u;A++){const T=A/u*ve*2;f.push(ye(Math.cos(T)*(n+.6),.5,Math.sin(T)*(n+.6),.5,.5,.5,T)),m.push(Qn(e.luces[A%2],.4))}const v=Ue(t,new We(1,1,1),new fe({color:16777215,toneMapped:!1}),f,m),p=Array.from({length:u},()=>s()*6.28),g=Array.from({length:u},()=>.6+s()*1.4),y=new xt,_=[];for(let A=0;A<12;A++){const T=A/12*ve*2+.13;_.push(ye(Math.cos(T)*(n+5),3,Math.sin(T)*(n+5),1.2,6,1.2,T))}Ue(t,new We(1,1,1),new He({color:1844014,flatShading:!0,roughness:.8,metalness:.4}),_);let x=0;return{actualizar(A,T){if(x+=T,!(x<.12)){x=0;for(let C=0;C<u;C++){const P=.25+.75*Math.max(0,Math.sin(A*g[C]+p[C]))**3;v.setColorAt(C,y.copy(Qn(e.luces[C%2],.45*P)))}v.instanceColor.needsUpdate=!0}}}}function Rv(i,t){const e=i.visual,n=i.radio,s=Ka(i,t),a=t.tex(Av());a.repeat.set(n*2/9,n*2/9),s.material.map=a,s.material.color.set(16777215),s.material.needsUpdate=!0;const r=i.obstaculos.filter(u=>u.tipo==="hex"),o=i.obstaculos.filter(u=>u.tipo==="nodo"),c=new He({color:e.hex,flatShading:!0,roughness:.7,metalness:.2,emissive:4858944,emissiveIntensity:1});Ue(t,new pe(1,1.06,2.8,6),c,r.map(u=>ye(u.x,1.4,u.z,u.r,1,u.r,ve/6))),Ue(t,new pe(1,1.08,3.4,6),c,o.map(u=>ye(u.x,1.7,u.z,u.r,1,u.r,ve/6)));const l=new fe({color:Qn(e.energia,.5),toneMapped:!1,side:Re});Ue(t,new ni(.62,.86,6),l,[...r.map(u=>ye(u.x,2.85,u.z,u.r,u.r,1,0,-ve/2,ve/6)),...o.map(u=>ye(u.x,3.45,u.z,u.r,u.r,1,0,-ve/2,ve/6))]),Ue(t,new _n(1,0),l,o.map(u=>ye(u.x,3.9,u.z,1,.7,1)));const h=[];for(const u of o){const f=Math.hypot(u.x,u.z),m=Math.atan2(u.z,u.x),v=(f+20)/2,p=f-20-u.r;h.push(ye(Math.cos(m)*(v+u.r/2),.06,Math.sin(m)*(v+u.r/2),.5,.05,p,-m+ve/2))}Ue(t,new We(1,1,1),l,h);const d=[];for(let u=0;u<24;u++){const f=u/24*ve*2;d.push(ye(Math.cos(f)*(n+.9),1.1,Math.sin(f)*(n+.9),.8,1,.8,ve/6))}return Ue(t,new pe(1,1.1,2.2,6),c,d),{actualizar(u){const f=.38+.22*(.5+.5*Math.sin(u*.8));l.color.set(e.energia).multiplyScalar(f)}}}const Pv={nexo:Yh,obsidiana:wv,estacion:Cv,enjambre:Rv};function Lv(i){const t={geos:[],mats:[],texs:[]},e={grupo:new be,borde:null,colorBorde:0,colorBordeJefe:0,geo:a=>(t.geos.push(a),a),mat:a=>(t.mats.push(a),a),tex:a=>(t.texs.push(a),a)},n=(Pv[i.id]||Yh)(i,e),s=i.id==="nexo"?.4:.45;return{grupo:e.grupo,actualizar(a,r,o){n.actualizar(a,r),e.borde.material.color.set(o?e.colorBordeJefe:e.colorBorde).multiplyScalar(o?.6:s)},liberar(){e.grupo.removeFromParent(),t.geos.forEach(a=>a.dispose()),t.mats.forEach(a=>{a.map&&(a.map=null),a.dispose()}),t.texs.forEach(a=>a.dispose()),e.grupo.clear()}}}function Dv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new oe;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=Vl(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const m=Vl(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Vl(i){let t,e,n,s=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new xe(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Se={global:{brillo:1,velAnim:1,autoluz:.5},dron:{armadura:11550808},enjambre:{armadura:12614208},asteroide:{armadura:8671440},interceptor:{armadura:7104728},fragmentador:{armadura:8018600},fragmento:{armadura:6966424},perforador:{armadura:9081768,taladro:14721056,luzB:16747034},medusa:{armadura:8014536,tentaculo:5913248,luzB:12095743},centinelaM:{armadura:6966424,torre:8949924},gusano:{armadura:6965900,luzB:16726562},gusanoSeg:{armadura:6177410},sembrador:{armadura:13936668,gris:8028820,luzB:16722474,luzC:16773312},mina:{armadura:6054516,luzB:16722474},coloso:{cuerpo:3811424,placaA:8017072,placaB:5913746,fragmento:7096992,nucleo:16747034,grieta:16752688,calido:16773328},mantenimiento:{armadura:9082538,franja:14725152,luzB:16756768},soldador:{armadura:8753316,franja:14725152,luzB:16747050,luzC:12579071},torretaS:{armadura:8029336,oxido:9067066,canon:4870756},carguero:{armadura:8029334,franja:14725152,oscuro:4870756,luzB:16726576},arana:{armadura:9082024,cable:3817550,luzB:16726576},escudero:{armadura:8753316,franja:14725152,luzB:16756768,luzC:4901119},guardian:{acero:8029336,acero2:6581890,franja:14725152,nucleo:2793727,alarma:16724016,canon:4870756},larva:{armadura:14182560,luzB:16726586},zangano:{armadura:10494032,ala:13656232,luzB:16724048},escupidor:{armadura:10494032,hueso:14207152,luzB:16726672},acorazado:{armadura:10100816,hueso:14207152,luzB:16734848,luzC:16726586},tejedor:{armadura:10100816,hueso:14207152,luzB:16734880},incubadora:{armadura:10100816,hueso:14207152,luzB:16730768},reina:{cuerpo:10496612,hueso:14207152,apendice:9058960,nucleo:16726648,huevo:16730768,cristal:16738976},matriz:{cuerpo:4855856,placaA:11548e3,placaB:8003648,canon:9189976,ojo:16722517,aro:16722797,punta:16747034}};function es(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * ${Se.global.autoluz.toFixed(2)};`)},i}const Gl=D,ot=Math.PI,Hl=new xt(16777215);function H(i){const t=i.map(([e,n={}])=>{const s=e.index?e.toNonIndexed():e.clone();return s.applyMatrix4(new Zt().compose(new Gl(...n.p||[0,0,0]),new Mi().setFromEuler(new sn(...n.r||[0,0,0])),new Gl(...n.s||[1,1,1]))),s.deleteAttribute("uv"),s});return Dv(t)}const V=(i,t,e,n,s,a)=>[new We(i,t,e),{p:n,r:s,s:a}],Ot=(i,t,e,n)=>[new _n(1,0),{p:n,s:[i,t,e]}];function ns(i,t,e,n,s,a=.05){const r=ot/6-n,o=ot/6-n*2.2,c=new Vh;c.moveTo(t*Math.cos(i-o),t*Math.sin(i-o)),c.lineTo(e*Math.cos(i-r),e*Math.sin(i-r)),c.lineTo(e*Math.cos(i+r),e*Math.sin(i+r)),c.lineTo(t*Math.cos(i+o),t*Math.sin(i+o)),c.closePath();const l=new cc(c,{depth:s,bevelEnabled:!0,bevelThickness:a,bevelSize:a,bevelSegments:1});return l.rotateX(-ot/2),l.translate(0,-s/2,0),l}const Wl={dron:1,enjambre:1.2,asteroide:.3,interceptor:.7,fragmentador:.4,fragmento:1,mantenimiento:.7,soldador:.9,torretaS:.2,carguero:.3,arana:.9,escudero:.5,larva:1,zangano:1.1,escupidor:.6,acorazado:.3,tejedor:.6,incubadora:.3,perforador:.6,medusa:.3,centinelaM:.2,gusano:.4,gusanoSeg:.4,sembrador:.3,mina:0},Iv=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/e));function Uv(){return[{tipo:"a",geo:()=>H([V(.62,.5,.62,[0,-.06,0])])},{tipo:"a",geo:()=>H([[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].slice(1).map(([t,e])=>[new We(.9,.5,.9),{p:[t*.56,0,e*.56],r:[.1*e,0,-.1*t]}])),anim:t=>{const e=1-.13*t.a;return{sx:e,sy:1,sz:e}}},{tipo:"b",luz:t=>1.1+1.4*t.a,geo:()=>H([Ot(.32,.2,.32,[0,.34,0]),V(1.9,.05,.07,[0,.27,0]),V(.07,.05,1.9,[0,.27,0]),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,e])=>V(.16,.12,.16,[t*1.02,-.1,e*1.02]))])}]}function Nv(){const i=s=>{const a=new oe,r=s;return a.setAttribute("position",new xe(new Float32Array([r*.22,0,.2,r*1.25,0,-.95,r*.3,0,-.7]),3)),a.computeVertexNormals(),a},t=()=>H([[i(1)],[i(-1)]]),e=()=>H([V(.06,.05,1.54,[.735,.03,-.375],[0,2.41,0]),V(.06,.05,1.54,[-.735,.03,-.375],[0,-2.41,0]),V(.14,.1,.3,[1.18,0,-.88]),V(.14,.1,.3,[-1.18,0,-.88])]),n=s=>({sx:1-.45*s.a,sy:1,sz:1});return[{tipo:"a",geo:()=>H([[new fn(.5,2,3),{r:[ot/2,0,0],s:[1,1,.7]}]])},{tipo:"a",dobleCara:!0,geo:t,anim:n},{tipo:"b",luz:s=>1.1+1.6*s.a,geo:()=>H([Ot(.2,.14,.3,[0,.2,.35]),V(.14,.12,.22,[.22,0,-.95]),V(.14,.12,.22,[-.22,0,-.95])])},{tipo:"b",luz:s=>1+1*s.a,geo:e,anim:n}]}function zv(){return[{tipo:"a",geo:()=>H(Array.from({length:6},(e,n)=>[ns(n*ot/3,.34,1,.06,.5)]))},{tipo:"b",luz:()=>1.5,geo:()=>H([[new pe(.3,.3,.12,6),{p:[0,.02,0]}],Ot(.28,.2,.28,[0,.3,0])])},{tipo:"b",luz:e=>.7+1.8*e.dmg,geo:()=>H(Array.from({length:6},(e,n)=>{const s=n*ot/3+ot/6,a=Math.cos(s)*.68,r=-Math.sin(s)*.68;return V(.08,.06,.62,[a,.14,r],[0,Math.atan2(a,r),0])}))}]}function Fv(){const i=t=>[new gn(.97,8,6,0,1.15,.5,2.1),{r:[.35*(t-1),t*2*ot/3,.2*(t-1)]}];return[{tipo:"a",geo:()=>H([[new je(.58,1)]])},{tipo:"a",dobleCara:!0,geo:()=>H([i(0),i(1),i(2)]),anim:t=>({ry:t.t*(1.5+3.6*t.a)*Se.global.velAnim+t.id,sx:1,sy:1,sz:1})},{tipo:"b",luz:t=>1.3+1.6*t.a,geo:()=>H([Ot(.3,.2,.46,[0,.5,.18])])}]}function Ov(){return[{tipo:"a",geo:()=>H([[new je(1,0),{s:[1,.72,.92],r:[.3,.5,.1]}]])},{tipo:"a",geo:()=>H([[.4,1.35,.4],[2.5,1.3,.34],[4.4,1.4,.3]].map(([e,n,s])=>Ot(s,s*.8,s,[Math.sin(e)*n,.1,Math.cos(e)*n]))),anim:e=>({ry:Math.sin(e.t*1.1+e.id)*.25})},{tipo:"b",luz:e=>.9+1.5*e.a,geo:()=>H([[0,.5],[1.05,.5],[2.1,.5],[3.15,.5],[4.2,.5]].map(([e,n],s)=>V(.09,.07,1.25,[Math.sin(e)*.55,.52,Math.cos(e)*.55],[0,e+(s%2?.25:-.2),0])))}]}function Bv(){return[{tipo:"a",geo:()=>H([[new Za(1,0),{s:[1,.8,1]}]])},{tipo:"b",luz:i=>1.2+1.2*i.a,geo:()=>H([Ot(.28,.2,.28,[0,.35,0])])}]}function kv(){return[{tipo:"a",geo:()=>H([V(.85,.5,1.7,[0,0,-.1]),V(.55,.4,.5,[0,.3,-.35]),V(.28,.5,.9,[.6,-.02,-.55],[0,-.2,0]),V(.28,.5,.9,[-.6,-.02,-.55],[0,.2,0])])},{tipo:"a",c:"taladro",geo:()=>H([[new pe(.46,.52,.22,6),{p:[0,0,.8],r:[ot/2,0,0]}]])},{tipo:"a",c:"taladro",geo:()=>H([[new fn(.4,1.25,5),{p:[0,0,1.35],r:[ot/2,0,0]}],V(1,.07,.3,[0,0,1]),V(.07,1,.3,[0,0,1])]),anim:t=>({rz:t.t*(7+26*t.a)})},{tipo:"b",g:"luzB",luz:t=>.9+2.2*t.a,geo:()=>H([V(.2,.2,.3,[.6,0,-1.02]),V(.2,.2,.3,[-.6,0,-1.02]),Ot(.16,.16,.2,[0,0,2])])}]}function Vv(){const e=(a,r)=>{const o=a*2*ot/7+r*.3,c=.7+r*.36;return[Math.sin(o)*c,-.05-r*.03,Math.cos(o)*c,o]};return[{tipo:"a",dobleCara:!0,geo:()=>H([[new gn(1,8,4,0,ot*2,0,ot/2),{s:[.95,.5,.95],p:[0,0,0]}]]),anim:a=>({sx:1+.05*Math.sin(a.t*2.2+a.id),sy:1+.08*Math.sin(a.t*2.2+a.id+1),sz:1+.05*Math.sin(a.t*2.2+a.id)})},{tipo:"a",c:"tentaculo",geo:()=>H(Array.from({length:7},(a,r)=>Array.from({length:5},(o,c)=>{const[l,h,d,u]=e(r,c);return V(.3-c*.04,.14,.55,[l,h,d],[0,u+ot/2-.15,0])})).flat()),anim:a=>({ry:Math.sin(a.t*.9+a.id)*.22})},{tipo:"b",luz:a=>1+1.4*a.a,geo:()=>H(Array.from({length:7},(a,r)=>{const[o,c,l]=e(r,4);return Ot(.12,.12,.16,[o*1.12,c,l*1.12])})),anim:a=>({ry:Math.sin(a.t*.9+a.id)*.22})},{tipo:"b",g:"luzB",luz:a=>1.6+1.4*a.a+.5*Math.sin(a.t*3+a.id),geo:()=>H([Ot(.4,.34,.4,[0,.62,0])])}]}function Gv(){const i=()=>H([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>[new We(.2,.2,1.2),{p:[e*.85,-.05,n*.85],r:[0,Math.atan2(e,n),0]}]).concat([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>V(.42,.14,.42,[e*1.3,-.28,n*1.3])))),t=e=>({ry:e.ang});return[{tipo:"a",geo:()=>H([[new je(.95,0),{s:[1,.55,1],p:[0,-.1,0]}]])},{tipo:"a",c:"torre",geo:i},{tipo:"a",c:"torre",geo:()=>H([V(.85,.4,.85,[0,.4,0]),V(.5,.2,.5,[0,.66,-.1]),V(.36,.34,.9,[0,.42,.75])]),anim:t},{tipo:"b",luz:e=>.9+2.4*e.a,geo:()=>H([V(.26,.26,.3,[0,.42,1.26]),Ot(.2,.12,.2,[0,.8,-.1])]),anim:t}]}function Hv(){return[{tipo:"a",geo:()=>H([[new _n(1,0),{s:[.95,.62,1.2]}],V(.18,.2,.6,[.55,.05,.85],[0,.4,0]),V(.18,.2,.6,[-.55,.05,.85],[0,-.4,0])])},{tipo:"b",g:"luzB",luz:i=>1.4+1.2*i.a+.4*Math.sin(i.t*5+i.id),geo:()=>H([Ot(.3,.2,.34,[0,.45,.1])])},{tipo:"b",luz:i=>.8+.8*i.a,geo:()=>H([V(.07,.06,1,[.3,.56,.25],[0,.2,0]),V(.07,.06,1,[-.3,.56,.25],[0,-.2,0])])}]}function Wv(){return[{tipo:"a",geo:()=>H([[new _n(1,0),{s:[1,.66,.95]}]])},{tipo:"b",luz:i=>.8+.7*Math.sin(i.t*4+i.id),geo:()=>H([V(1.3,.06,.08,[0,.52,0],[0,.3,0])])}]}function jv(){const i=t=>[new pe(.34,.34,1.3,6),{p:[t,0,-.1],r:[ot/2,0,0]}];return[{tipo:"a",geo:()=>H([[new pe(1,1.1,.5,6),{r:[0,ot/6,0]}],V(.5,.4,.5,[0,.1,1]),V(1,.3,.2,[0,0,-1])])},{tipo:"a",c:"gris",geo:()=>H([i(1.25),i(-1.25),[new pe(.46,.5,.45,6),{p:[0,.4,0]}],V(.5,.18,.18,[.7,.05,0]),V(.5,.18,.18,[-.7,.05,0])])},{tipo:"b",g:"luzB",luz:t=>.7+2.2*t.a,geo:()=>H([Ot(.13,.13,.13,[1.25,.34,.45]),Ot(.13,.13,.13,[-1.25,.34,.45]),Ot(.13,.13,.13,[0,.12,1.3]),Ot(.1,.1,.1,[.6,.3,-.9]),Ot(.1,.1,.1,[-.6,.3,-.9])])},{tipo:"b",g:"luzC",luz:t=>1+.8*t.a,geo:()=>H([Ot(.2,.14,.2,[0,.72,0])])}]}function Xv(){const i=()=>[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].map(([t,e])=>[new fn(.16,.5,4),{p:[t*.75,0,e*.75],r:[e*ot/2,0,-t*ot/2]}]);return[{tipo:"a",geo:()=>H([[new je(.6,0)],...i()])},{tipo:"b",g:"luzB",luz:t=>t.a,geo:()=>H([Ot(.2,.2,.2,[0,.62,0])])}]}function qv(){const i=e=>[V(.5,.18,.2,[e*.78,0,.05]),V(.18,.18,.62,[e*.98,0,.38]),[new pe(.13,.13,.24,6),{p:[e*.7,0,.05],r:[ot/2,0,0]}]],t=e=>[V(.1,.14,.4,[e*.84,0,.88],[0,e*.35,0]),V(.1,.14,.4,[e*1.12,0,.88],[0,-e*.35,0])];return[{tipo:"a",geo:()=>H([[new pe(.55,.6,.6,8),{p:[0,0,0]}],V(.5,.12,.3,[0,.34,-.1]),...i(1),...i(-1)])},{tipo:"a",c:"franja",geo:()=>H([[new pe(.62,.62,.12,8),{p:[0,-.12,0]}],...t(1),...t(-1)]),anim:e=>({sx:1+.12*Math.sin(e.t*6+e.id)})},{tipo:"b",g:"luzB",luz:e=>1.1+1.3*Math.sin(e.t*5+e.id)*.5+.7*e.a,geo:()=>H([Ot(.2,.12,.3,[0,.4,.15])])}]}function $v(){return[{tipo:"a",geo:()=>H([V(.6,.34,.95,[0,.08,.05]),V(.28,.3,.45,[0,.12,.7]),V(.3,.1,.4,[0,.28,-.1])])},{tipo:"a",geo:()=>H([V(.4,.18,1.8,[0,0,0],[0,ot/4,0]),V(.4,.18,1.8,[0,0,0],[0,-ot/4,0])])},{tipo:"a",c:"franja",geo:()=>H([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>V(.46,.2,.34,[e*.64,.01,n*.64],[0,Math.atan2(e,n),0])))},{tipo:"b",g:"luzC",luz:e=>1.1+2.2*e.a,geo:()=>H([Ot(.14,.14,.3,[0,.1,1.12])])},{tipo:"b",g:"luzB",luz:e=>.4+2*e.a*(.6+.4*Math.sin(e.t*40+e.id)),geo:()=>H([Ot(.07,.07,.07,[.15,.1,1.4]),Ot(.06,.06,.06,[-.18,.1,1.5]),Ot(.05,.05,.05,[.02,.1,1.65])])}]}function Yv(){const i=e=>({ry:e.ang});return[{tipo:"a",geo:()=>H([V(1.9,.3,1.9,[0,-.2,0]),V(1,.25,.7,[-1,-.12,.6],[0,.5,.1]),V(.8,.22,.9,[1,-.1,-.7],[.1,-.4,0]),V(.5,.2,.5,[.9,-.1,1],[0,.8,0])])},{tipo:"a",c:"oxido",geo:()=>H([V(.7,.14,.5,[-.7,.02,-.7],[0,.4,0]),V(.5,.12,.4,[.8,0,.9],[0,-.6,0]),V(.12,.5,.12,[-.95,.15,.3],[.5,0,.3])])},{tipo:"a",geo:()=>H([V(1,.5,1,[0,.3,0]),V(.6,.2,.6,[0,.62,-.05])]),anim:i},{tipo:"a",c:"canon",geo:()=>H([V(.2,.2,1.2,[.24,.32,1.05]),V(.2,.2,1.2,[-.24,.32,1.05])]),anim:i},{tipo:"b",luz:e=>1+2.2*e.a,geo:()=>H([Ot(.2,.14,.2,[0,.72,.1]),V(.12,.12,.2,[.24,.32,1.7]),V(.12,.12,.2,[-.24,.32,1.7])]),anim:i}]}function Jv(){return[{tipo:"a",geo:()=>H([V(1.05,.62,2.3,[0,0,.05]),V(.7,.5,.35,[0,.02,1.38]),V(1.2,.2,.2,[0,.38,-.5]),V(1.2,.2,.2,[0,.38,.5])])},{tipo:"a",c:"oscuro",geo:()=>H([V(.8,.5,.55,[0,0,-1.4]),V(.3,.4,.5,[.45,0,-1.4]),V(.3,.4,.5,[-.45,0,-1.4]),V(.14,.7,2.4,[.56,0,.05]),V(.14,.7,2.4,[-.56,0,.05])])},{tipo:"a",c:"franja",geo:()=>H([-.8,-.1,.6].map(i=>V(.85,.08,.38,[0,.34,i])).concat([V(.85,.08,.38,[0,.34,1.2])]))},{tipo:"b",g:"luzB",luz:i=>.9+1.2*i.a,geo:()=>H([V(.12,.14,.14,[.3,.12,1.58]),V(.12,.14,.14,[-.3,.12,1.58])])},{tipo:"b",g:"luzC",luz:i=>1.2+.5*Math.sin(i.t*8+i.id),geo:()=>H([V(.5,.3,.12,[0,0,-1.7]),V(.3,.2,.1,[.45,0,-1.72]),V(.3,.2,.1,[-.45,0,-1.72])])}]}function Zv(){const i=[.7,-.7,1.57,-1.57,2.45,-2.45],t=(n,s)=>{const a=n>0?1:-1,r=n+a*.55;return[V(.12,.12,.7,[Math.sin(n)*.62,0,Math.cos(n)*.62],[0,n,0]),V(.1,.1,.7,[Math.sin(n)*1.05+Math.sin(r)*.3,-.04,Math.cos(n)*1.05+Math.cos(r)*.3],[0,r,0])]},e=n=>{const s=n>0?1:-1,a=n+s*.55;return Ot(.1,.1,.1,[Math.sin(n)*1.05+Math.sin(a)*.68,-.04,Math.cos(n)*1.05+Math.cos(a)*.68])};return[{tipo:"a",geo:()=>H([[new pe(.4,.45,.4,6)],V(.3,.12,.3,[0,.26,-.1])])},{tipo:"a",c:"cable",geo:()=>H(i.flatMap((n,s)=>t(n))),anim:n=>({ry:Math.sin(n.t*10+n.id)*.1})},{tipo:"b",luz:n=>.8+1.8*(.5+.5*Math.sin(n.t*22+n.id*3))+n.a,geo:()=>H(i.map(e)),anim:n=>({ry:Math.sin(n.t*10+n.id)*.1})},{tipo:"b",g:"luzB",luz:()=>1.2,geo:()=>H([V(.26,.08,.12,[0,.3,.28])])}]}function Kv(){return[{tipo:"a",geo:()=>H([V(.7,.4,1,[0,0,-.1]),V(.28,.3,.6,[.55,-.03,-.1],[0,.18,0]),V(.28,.3,.6,[-.55,-.03,-.1],[0,-.18,0]),V(.06,.5,.06,[.25,.3,-.6]),V(.06,.5,.06,[-.25,.3,-.6])])},{tipo:"a",c:"franja",geo:()=>H([V(.3,.32,.3,[.58,0,-.18],[0,.18,0]),V(.3,.32,.3,[-.58,0,-.18],[0,-.18,0])])},{tipo:"b",g:"luzB",luz:i=>1.3+.4*Math.sin(i.t*4+i.id),geo:()=>H([Ot(.22,.16,.22,[0,.28,-.1])])},{tipo:"b",g:"luzC",luz:i=>.55+.6*i.h,geo:()=>H([[new pe(.72,.72,.05,6),{p:[0,.05,.95]}],[new pe(.28,.28,.07,6),{p:[0,.07,.95]}]])}]}function Qv(){const i=(t,e)=>Ot(e,e*.8,e*.8,[0,0,t]);return[{tipo:"a",geo:()=>H([i(.45,.5),i(.1,.58)])},{tipo:"a",geo:()=>H([i(-.3,.5),i(-.65,.36)]),anim:t=>({ry:Math.sin(t.t*7+t.id)*.35})},{tipo:"b",g:"luzB",luz:t=>1.3+1.2*t.a,geo:()=>H([Ot(.14,.12,.14,[0,.12,.82])])}]}function tx(){const i=(t,e)=>{const n=new oe;return n.setAttribute("position",new xe(new Float32Array([t*.18,0,e,t*1.25,0,e-.25,t*.3,0,e-.85]),3)),n.computeVertexNormals(),n};return[{tipo:"a",geo:()=>H([Ot(.18,.14,.62,[0,0,-.1]),Ot(.22,.18,.3,[0,.02,.3]),V(.08,.1,.36,[.16,0,.62],[0,.4,0]),V(.08,.1,.36,[-.16,0,.62],[0,-.4,0])])},{tipo:"a",c:"ala",dobleCara:!0,geo:()=>H([[i(1,.3)],[i(-1,.3)],[i(1,-.1)],[i(-1,-.1)]]),anim:t=>({sx:.7+.3*Math.sin(t.t*38+t.id),sy:1,sz:1})},{tipo:"b",g:"luzB",luz:t=>1.2+1.2*t.a,geo:()=>H([[new fn(.07,.55,4),{p:[0,0,1.05],r:[ot/2,0,0]}]])}]}function ex(){return[{tipo:"a",geo:()=>H([Ot(.38,.3,.55,[0,0,.45]),V(.3,.14,.5,[.5,0,.2],[0,.5,0]),V(.3,.14,.5,[-.5,0,.2],[0,-.5,0]),V(.16,.16,.5,[.55,0,.55],[0,.3,0]),V(.16,.16,.5,[-.55,0,.55],[0,-.3,0])])},{tipo:"a",c:"hueso",geo:()=>H([[new pe(.16,.2,.9,6),{p:[0,0,1.15],r:[ot/2,0,0]}],[new Ge(.78,.09,4,8),{p:[0,.02,-.35],r:[ot/2,0,0]}],V(.1,.12,.5,[.5,.05,.9],[0,-.5,0]),V(.1,.12,.5,[-.5,.05,.9],[0,.5,0])])},{tipo:"b",g:"luzB",luz:i=>1+1.6*i.a+.2*Math.sin(i.t*3+i.id),geo:()=>H([[new je(.66,1),{p:[0,.05,-.35],s:[1,.8,1]}]]),anim:i=>({sx:1+.06*Math.sin(i.t*3+i.id),sy:1,sz:1+.06*i.a})}]}function nx(){const i=(t,e)=>V(.42,.22,.9,[t*.95,-.08,e*.7],[0,Math.atan2(t,e)*.8,0]);return[{tipo:"a",geo:()=>H([i(1,1),i(-1,1),i(1,-1),i(-1,-1),V(.7,.3,.5,[0,0,.95]),V(.3,.2,.4,[.35,.1,1.22],[0,.4,0]),V(.3,.2,.4,[-.35,.1,1.22],[0,-.4,0])])},{tipo:"a",c:"hueso",geo:()=>H([[new pe(.95,1,.5,6),{p:[0,.1,-.05],r:[0,ot/6,0]}],Ot(.4,.3,.4,[0,.5,-.05])])},{tipo:"b",g:"luzB",luz:t=>.7+1*t.dmg+.4*t.a,geo:()=>H([0,1,2].map(t=>V(.07,.06,.8,[Math.sin(t*ot/3)*0,.38,0],[0,t*ot/3,0])))},{tipo:"b",g:"luzC",luz:()=>1.4,geo:()=>H([Ot(.07,.07,.07,[.2,.2,1.2]),Ot(.07,.07,.07,[-.2,.2,1.2])])}]}function ix(){const t=r=>-ot+(r+.5)*(2*ot/8),e=r=>[Math.sin(r)*.95,.1,Math.cos(r)*.95],n=r=>{const o=r+(Math.sin(r)>0?.25:-.25);return[Math.sin(o)*1.75,-.05,Math.cos(o)*1.75,o]};return[{tipo:"a",geo:()=>H([Ot(.3,.26,.75,[0,.05,-.1]),Ot(.32,.26,.42,[0,.05,.55])])},{tipo:"a",c:"hueso",geo:()=>H([[new fn(.16,.8,4),{p:[0,.22,-.05],r:[ot/2,0,0]}],V(.08,.1,.4,[.18,.05,.9],[0,.4,0]),V(.08,.1,.4,[-.18,.05,.9],[0,-.4,0])])},{tipo:"a",c:"hueso",geo:()=>H(Array.from({length:8},(r,o)=>{const c=t(o),[l,h,d]=e(c),[u,f,m]=n(c);return[V(.1,.1,.8,[l*.5,.05,d*.5],[0,c,0]),V(.08,.08,.95,[(l+u)/2,.03,(d+m)/2],[0,Math.atan2(u-l,m-d),0])]}).flat())},{tipo:"b",luz:r=>.8+.8*Math.sin(r.t*3+r.id)*.5+.8*r.a,geo:()=>H(Array.from({length:8},(r,o)=>{const[c,,l]=n(t(o)),[h,,d]=n(t((o+1)%8));return V(.045,.04,Math.hypot(h-c,d-l),[(c+h)/2,0,(l+d)/2],[0,Math.atan2(h-c,d-l),0])}))},{tipo:"b",g:"luzB",luz:()=>1.5,geo:()=>H([Ot(.14,.1,.2,[0,.3,.1])])}]}function sx(){const i=[[0,-.15],[.5,-.5],[-.5,-.5],[.52,.2],[-.52,.2],[0,.35]];return[{tipo:"a",geo:()=>H([Ot(1.1,.5,1,[0,-.05,-.1]),...[[1,1],[-1,1],[1,-1],[-1,-1]].map(([t,e])=>V(.36,.2,.85,[t*.95,-.15,e*.6],[0,t*e*.5,0]))])},{tipo:"a",c:"hueso",geo:()=>H([Ot(.5,.2,.3,[0,.12,1]),V(.12,.2,.6,[.4,.05,1.15],[0,.5,0]),V(.12,.2,.6,[-.4,.05,1.15],[0,-.5,0]),...i.map(([t,e])=>[new Ge(.31,.06,4,6),{p:[t,.38,e],r:[ot/2,0,0]}])])},{tipo:"b",g:"luzB",luz:t=>.9+.5*Math.sin(t.t*3+t.id)+1.8*t.a,geo:()=>H(i.map(([t,e])=>[new je(.28,0),{p:[t,.42,e],s:[1,.85,1]}]))},{tipo:"b",g:"luzB",luz:()=>1.4,geo:()=>H([Ot(.07,.07,.07,[.2,.15,1.2]),Ot(.07,.07,.07,[-.2,.15,1.2])])}]}const Hr={dron:Uv,enjambre:Nv,asteroide:zv,interceptor:Fv,fragmentador:Ov,fragmento:Bv,perforador:kv,medusa:Vv,centinelaM:Gv,gusano:Hv,gusanoSeg:Wv,sembrador:jv,mina:Xv,mantenimiento:qv,soldador:$v,torretaS:Yv,carguero:Jv,arana:Zv,escudero:Kv,larva:Qv,zangano:tx,escupidor:ex,acorazado:nx,tejedor:ix,incubadora:sx},ax={dron:1,enjambre:1,asteroide:.9,interceptor:1.2,fragmentador:1,fragmento:.8,perforador:1,medusa:1.5,centinelaM:.9,gusano:.9,gusanoSeg:.8,sembrador:1.1,mina:.5,mantenimiento:1,soldador:1,torretaS:.9,carguero:1,arana:.9,escudero:1.1,larva:.6,zangano:1.2,escupidor:1,acorazado:.9,tejedor:1,incubadora:1},rx={enjambre:1.35,asteroide:.95,zangano:1.4,larva:1.1},ox=(i,t)=>t?Se[i][t]:Je[i]?Je[i].color:16722474;class cx{constructor(t,e){this.cap=e,this.mallas={},this.col={};const n=new He({color:16777215,flatShading:!0,roughness:.7,metalness:.05});es(n);const s=n.clone();es(s),s.side=Re;const a=new fe({color:16777215,toneMapped:!1});for(const r of Object.keys(Hr))this.col[r]={},this.mallas[r]=Hr[r]().map(o=>{o.col=new xt(o.tipo==="a"?Se[r][o.c||"armadura"]:ox(r,o.g));const c=new Va(o.geo(),o.tipo==="a"?o.dobleCara?s:n:a,e[r]);return c.count=0,c.frustumCulled=!1,c.setColorAt(0,Hl),t.add(c),{def:o,malla:c}});this.base=new Zt,this.local=new Zt,this.o=new _e,this.o2=new _e,this.c=new xt,this.p={}}actualizar(t,e,n,s,a=[]){const r={};for(const v in Hr)r[v]=0;const{o,o2:c,c:l,base:h,local:d,p:u}=this,f=Se.global,m=(v,p,g,y,_,x,A=0)=>{const T=r[v]++;if(T>=this.cap[v])return;const C=ax[v]+(v==="mina"?0:Math.sin(n*2.2*f.velAnim+u.id)*.1);o.position.set(p,C,g),o.rotation.order="YXZ",o.rotation.set(0,y,A),o.rotation.y+=Math.sin(n*60+u.id)*.1*u.h*Wl[v],o.scale.setScalar(_*(1+.16*u.h*Wl[v])),o.updateMatrix(),h.copy(o.matrix);for(const{def:P,malla:E}of this.mallas[v]){if(P.anim){const M=P.anim(u);c.position.set(0,0,0),c.rotation.set(0,M.ry||0,M.rz||0),c.scale.set(M.sx??1,M.sy??1,M.sz??1),c.updateMatrix(),d.multiplyMatrices(h,c.matrix),E.setMatrixAt(T,d)}else E.setMatrixAt(T,h);P.tipo==="a"?l.copy(P.col).lerp(Hl,u.h*.4).multiplyScalar(x?.75:1):l.copy(P.col).multiplyScalar((P.luz?P.luz(u):1.2)*f.brillo*(1+u.h*.9)*(x?.35:1)),E.setColorAt(T,l)}};for(const v of t){const p=v.tipo;if(!r.hasOwnProperty(p)||v.def.jefe)continue;const g=e.x-v.x,y=e.z-v.z,_=Math.hypot(g,y),x=Math.atan2(g,y),A=v.def;p==="interceptor"?u.a=v.t1<.8&&_<26?1-v.t1/.8:0:p==="centinelaM"||p==="torretaS"?u.a=v.t1<.7&&_<A.dispara.alcance?1-v.t1/.7:0:p==="escupidor"?u.a=v.t1<.8&&_<26?1-v.t1/.8:0:p==="incubadora"?u.a=v.t1<.9?1-v.t1/.9:0:p==="tejedor"?u.a=_<A.red.radio?1-_/A.red.radio:0:p==="sembrador"?u.a=v.t1<.8?1-v.t1/.8:0:p==="perforador"||p==="soldador"?u.a=v.pf.fase==="aviso"?1-v.pf.t/A.embiste.aviso:v.pf.fase==="embiste"?1:0:p==="medusa"?u.a=_<A.gravedad.radio?1-_/A.gravedad.radio:0:u.a=Iv(A.radio+.9+4.5,_,4.5),u.dmg=1-Math.max(0,v.hp)/v.hpMax,u.h=Math.min(1,(s.get(v.id)||0)/.12),u.t=n,u.id=v.id,u.ang=x;const T=v.automata.estado==="Aturdido";let C=x;p==="asteroide"?C=n*.22+v.id+(T?Math.sin(n*30)*.06:0):p==="fragmentador"?C=n*.35+v.id:p==="medusa"?C=n*.25+v.id:p==="centinelaM"||p==="torretaS"?C=v.id:(p==="perforador"||p==="soldador")&&v.pf.fase==="embiste"&&(C=Math.atan2(v.pf.dx,v.pf.dz));const P=p==="enjambre"?Math.sin(n*7+v.id)*.18:T?Math.sin(n*30)*(p==="asteroide"?.06:.08):0;if((p==="centinelaM"||p==="torretaS")&&(u.ang-=C),m(p,v.x,v.z,C,A.radio*(rx[p]||1),T,P),p==="gusano"){let E=v.x,M=v.z;for(const L of v.seg){const k=Math.atan2(E-L.x,M-L.z);u.a=0,m("gusanoSeg",L.x,L.z,k,A.cuerpo.radio,T),E=L.x,M=L.z}}}u.h=0,u.dmg=0,u.ang=0;for(const v of a)u.id=v.id,u.t=n,u.a=v.arma>0?Math.sin(n*4+v.id)>.3?.5:.1:Math.sin(n*14)>0?1.4:.35,v.vida<2.5&&Math.sin(n*20)>0&&(u.a=0),m("mina",v.x,v.z,n*.5+v.id,v.radio*.65,!1);for(const v in this.mallas)for(const{malla:p}of this.mallas[v])p.count=Math.min(r[v],this.cap[v]),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}let Sa=null;function lx(){if(Sa)return Sa;const i=H([0,2,4].map(u=>[ns(u*ot/3,1.05,3.15,.05,.9,.08)])),t=H([1,3,5].map(u=>[ns(u*ot/3,1.05,3.15,.05,.9,.08)])),e=H([[new je(2.4,0),{s:[1,.55,1]}]]),n=H([[new pe(1.15,1.25,.3,6),{p:[0,.55,0]}]]),s=H([Ot(.78,.5,.78,[0,.95,0])]),a=H(Array.from({length:6},(u,f)=>{const m=f*ot/3+ot/6,v=Math.cos(m)*2.1,p=-Math.sin(m)*2.1;return V(.12,.08,1.8,[v,.55,p],[0,Math.atan2(v,p),0])})),r=H([[new pe(.62,.74,.8,6),{p:[0,0,1.95]}],V(.46,.44,.9,[0,0,2.35])]),o=H([V(.34,.34,.26,[0,0,2.6])]),c=H([V(.9,.5,1,[0,0,0])]),l=H([V(.5,.12,.5,[0,.27,0])]),h=new Ge(4.9,.12,6,12,.85),d=H(Array.from({length:6},(u,f)=>[h,{r:[0,0,f*ot/3]}]));return Sa={placasA:i,placasB:t,cuerpo:e,lecho:n,ojo:s,costuras:a,carcasa:r,punta:o,puertoC:c,puertoL:l,aro:d},Sa}function hx(i){const t=Se.matriz,e=lx(),n=[],s=T=>{const C=es(new He({color:T,flatShading:!0,roughness:.7,metalness:.05,emissive:0}));return n.push(C),C},a=T=>{const C=new fe({color:T,toneMapped:!1});return n.push(C),C},r=new be,o=new be,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.placaA),d=s(t.placaB),u=s(t.canon),f=a(t.ojo),m=a(t.aro),v=a(t.aro);o.add(new pt(e.cuerpo,l),new pt(e.lecho,u),new pt(e.placasA,h),new pt(e.placasB,d),new pt(e.costuras,m),new pt(e.ojo,f));const p=i.def.canones,g=[],y=[],_=[],x=[];for(let T=0;T<p.n;T++){const C=p.fase+T*2*ot/p.n,P=new be;P.position.y=.55,P.rotation.y=Math.atan2(Math.cos(C),Math.sin(C)),P.add(new pt(e.carcasa,u));const E=a(t.punta);g.push(E);const M=new pt(e.punta,E);P.add(M),o.add(P),_.push({g:P,th:P.rotation.y}),x.push(M)}for(const T of[-1,1]){const C=new be;C.position.set(T*3,.3,0),C.rotation.y=T>0?ot/2:-ot/2,C.add(new pt(e.puertoC,u));const P=a(t.punta);y.push(P),C.add(new pt(e.puertoL,P)),o.add(C)}const A=new pt(e.aro,v);return A.rotation.x=ot/2,A.position.y=.3,r.add(o,A),r.scale.setScalar(c),r.userData={retro:0,cans:_,tips:x,mats:n,mCuerpo:l,mA:h,mB:d,mOjo:f,mAro:v,mCost:m,puntas:g,puertos:y,aro:A,cuerpoG:o,c0:new xt(t.ojo),cA:new xt(t.punta)},r}const ux=new xt;function dx(i,t,e,n,s){const a=i.userData,r=t.hp<t.hpMax*.4,o=Se.global.velAnim,c=Se.global.brillo;i.position.y=1.5+Math.sin(e*1.4*o)*.15,a.aro.rotation.z+=n*(r?.9:.45)*o;const l=.5+.5*Math.sin(e*(r?7:3)*o);a.mOjo.color.copy(a.c0).multiplyScalar((1.1+l*.8+(r?.6:0))*c).lerp(ux.set(16777215),s*.6),a.mAro.color.set(Se.matriz.aro).multiplyScalar((r?1.5:.9)*c),a.mCost.color.set(Se.matriz.aro).multiplyScalar((r?1.2:.7)*c),a.cuerpoG.scale.setScalar(r?1.03+l*.01:1);const h=t.t2<.9?1-t.t2/.9:0,d=t.t1<.8?1-t.t1/.8:0;for(const f of a.puntas)f.color.copy(a.cA).multiplyScalar((.55+h*2.2)*c);for(const f of a.puertos)f.color.copy(a.cA).multiplyScalar((.2+d*2)*c);const u=s*.3;a.mCuerpo.emissive.setScalar(u*.5),a.mA.emissive.setScalar(u),a.mB.emissive.setScalar(u),a.retro=Math.max(0,a.retro-n*4),a.cans.forEach((f,m)=>{const v=-a.retro*.45;f.g.position.set(Math.sin(f.th)*v,.55,Math.cos(f.th)*v),a.tips[m].scale.setScalar(1+a.retro*.9)})}function jl(i){i.userData.mats.forEach(t=>t.dispose())}let Ea=null;function fx(){if(Ea)return Ea;const i=H([0,2,4].map(c=>[ns(c*ot/3,1.7,4,.07,1.1,.1)])),t=H([1,3,5].map(c=>[ns(c*ot/3,1.7,4,.07,.8,.1)])),e=H([[new je(2,0),{s:[1,.55,1]}]]),n=H([Ot(1,.8,1,[0,.7,0])]),s=H(Array.from({length:6},(c,l)=>{const h=l*ot/3,d=Math.cos(h)*1.6,u=-Math.sin(h)*1.6;return V(.14,.08,1.7,[d,.62,u],[0,Math.atan2(d,u),0])})),a=H([V(.9,.3,.9,[0,0,0])]),r=H(Array.from({length:6},(c,l)=>[new Ge(2.5,.09,5,12,.7),{r:[0,0,l*ot/3+.15]}])),o=[[1,1],[.7,1.3],[.55,.9],[.8,1.1],[.6,.8],[.9,1.2],[.5,1]].map(([c],l)=>H([Ot(c*.9,c*.6,c*.8,[0,0,0])]));return Ea={plA:i,plB:t,cuerpo:e,nucleo:n,grietas:s,puerto:a,aro:r,frag:o},Ea}function px(i){const t=Se.coloso,e=fx(),n=[],s=x=>{const A=es(new He({color:x,flatShading:!0,roughness:.75,metalness:.05,emissive:0}));return n.push(A),A},a=x=>{const A=new fe({color:x,toneMapped:!1});return n.push(A),A},r=new be,o=new be,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.placaA),d=s(t.placaB),u=s(t.fragmento),f=a(t.nucleo),m=a(t.grieta);a(t.grieta);const v=new pt(e.aro,m);v.position.y=.3,o.add(new pt(e.cuerpo,l),new pt(e.nucleo,f),new pt(e.grietas,m),v),new pt(e.plA,h),new pt(e.plB,d);const p=[];for(let x=0;x<6;x++){const A=new pt(ns(x*ot/3,1.7,4,.07,x%2?.8:1.1,.1),x%2?d:h);A.userData.dir=[Math.cos(x*ot/3),-Math.sin(x*ot/3)],o.add(A),p.push(A)}const g=i.def.canones,y=[];for(let x=0;x<g.n;x++){const A=g.fase+x*2*ot/g.n,T=new be;T.position.set(Math.cos(A)*3,.45,Math.sin(A)*3),T.rotation.y=Math.atan2(Math.cos(A),Math.sin(A));const C=a(t.grieta);y.push(C),T.add(new pt(e.puerto,C)),o.add(T)}const _=e.frag.map((x,A)=>{const T=new pt(x,u);return T.userData={a:A*2*ot/e.frag.length,r:5+A%3*.5,v:.35+A%2*.2,h:1.3+A%3*.5},o.add(T),T});return r.add(o),r.scale.setScalar(c),r.userData={retro:0,mats:n,mCuerpo:l,mA:h,mB:d,mNuc:f,mGr:m,placas:p,frags:_,aro:v,cuerpoG:o,cN:new xt(t.nucleo),cG:new xt(t.grieta),cW:new xt(t.calido),puertos:y},r}function mx(i,t,e,n,s){const a=i.userData,r=t.hp<t.hpMax*.4,o=Se.global.velAnim,c=Se.global.brillo;i.position.y=1.4+Math.sin(e*1.2*o)*.15;const l=.5+.5*Math.sin(e*(r?6:2.5)*o);a.mNuc.color.copy(a.cN).lerp(a.cW,.25+.35*l+s*.4).multiplyScalar((1.1+l*.7+(r?.6:0))*c),a.mGr.color.copy(a.cG).multiplyScalar((r?1.5:.8+.3*l)*c);const h=t.t2<.9?1-t.t2/.9:0,d=t.t1<.8?1-t.t1/.8:0;for(const f of a.puertos)f.color.copy(a.cG).multiplyScalar((.5+h*2.4+d*.8)*c);a.aro.rotation.y+=n*(r?.8:.35)*o,a.retro=Math.max(0,a.retro-n*3.5);for(const f of a.placas){const m=.9*h-.35*a.retro+(r?Math.sin(e*25+f.userData.dir[0]*7)*.04:0);f.position.set(f.userData.dir[0]*m,0,f.userData.dir[1]*m)}for(const f of a.frags){const m=f.userData,v=m.a+e*m.v*o;f.position.set(Math.cos(v)*m.r,m.h+Math.sin(e*1.5+m.a)*.3,Math.sin(v)*m.r),f.rotation.set(e*.8+m.a,e*.6,0)}const u=s*.3;a.mCuerpo.emissive.setScalar(u*.5),a.mA.emissive.setScalar(u),a.mB.emissive.setScalar(u)}let Ta=null;function gx(){if(Ta)return Ta;const i=(h,d=0)=>(h.rotateX(ot/2),h.translate(0,d,0),h),t=H([[i(new Ge(3,.55,5,16)),{s:[1,.7,1]}]]),e=H([[i(new Ge(1.75,.28,4,12))],...[0,1,2,3].map(h=>V(.5,.3,1.45,[Math.sin(h*ot/2)*2.35,0,Math.cos(h*ot/2)*2.35],[0,h*ot/2,0])),...[0,1,2,3].map(h=>V(.32,.22,1.45,[Math.sin(h*ot/2+ot/4)*2.35,0,Math.cos(h*ot/2+ot/4)*2.35],[0,h*ot/2+ot/4,0]))]),n=H([0,1,2,3].map(h=>V(.95,.12,.55,[Math.sin(h*ot/2+ot/4)*3,.4,Math.cos(h*ot/2+ot/4)*3],[0,h*ot/2+ot/4+ot/2,0]))),s=H([Ot(1,.7,1,[0,.35,0])]),a=H([[i(new Ge(1.3,.07,4,12),.3)]]),r=H(Array.from({length:8},(h,d)=>{const u=ot/8+d*ot/4;return V(.3,.14,.2,[Math.sin(u)*3.02,.46,Math.cos(u)*3.02],[0,u+ot/2,0])})),o=H([V(1.05,.6,1.3,[0,0,0]),V(.6,.3,.5,[0,.4,-.2])]),c=H([V(.22,.22,1.4,[.3,.05,1.1]),V(.22,.22,1.4,[-.3,.05,1.1])]),l=H([V(.16,.16,.2,[.3,.05,1.85]),V(.16,.16,.2,[-.3,.05,1.85])]);return Ta={anillo:t,interior:e,franjas:n,nucleo:s,aroN:a,alarmas:r,bloque:o,canones:c,puntas:l},Ta}function vx(i){const t=Se.guardian,e=gx(),n=[],s=A=>{const T=es(new He({color:A,flatShading:!0,roughness:.75,metalness:.1,emissive:0}));return n.push(T),T},a=A=>{const T=new fe({color:A,toneMapped:!1});return n.push(T),T},r=new be,o=new be,c=i.mini?.8:1,l=s(t.acero),h=s(t.acero2),d=s(t.franja),u=s(t.canon),f=a(t.nucleo),m=a(t.nucleo),v=a(t.alarma),p=new pt(e.interior,h);o.add(new pt(e.anillo,l),p,new pt(e.franjas,d),new pt(e.nucleo,f),new pt(e.alarmas,v));const g=new pt(e.aroN,m);o.add(g);const y=i.def.canones,_=[],x=[];for(let A=0;A<y.n;A++){const T=y.fase+A*2*ot/y.n,C=new be,P=3.15;C.position.set(Math.cos(T)*P,.15,Math.sin(T)*P),C.rotation.y=Math.atan2(Math.cos(T),Math.sin(T));const E=a(t.alarma);x.push(E),C.add(new pt(e.bloque,u),new pt(e.canones,u),new pt(e.puntas,E)),o.add(C),_.push({g:C,x0:C.position.x,z0:C.position.z,ac:T})}return r.add(o),r.scale.setScalar(c),r.userData={retro:0,mats:n,mAn:l,mIn:h,mFr:d,mCa:u,mNuc:f,mAro:m,mAl:v,puntas:x,brazos:_,aro:g,interior:p,cuerpoG:o,cN:new xt(t.nucleo),cA:new xt(t.alarma),cW:new xt(12577023)},r}function xx(i,t,e,n,s){const a=i.userData,r=t.hp<t.hpMax*.4,o=Se.global.velAnim,c=Se.global.brillo;i.position.y=1.3+Math.sin(e*1.1*o)*.12;const l=.5+.5*Math.sin(e*(r?6:2.5)*o);a.mNuc.color.copy(a.cN).lerp(a.cW,.15+.3*l+s*.5).multiplyScalar((1.2+l*.7+(r?.5:0))*c),a.mAro.color.copy(a.cN).multiplyScalar((.9+.5*l)*c),a.interior.rotation.y+=n*(r?.5:.2)*o,a.aro.rotation.y-=n*.6*o,a.mAl.color.copy(a.cA).multiplyScalar((Math.sin(e*(r?14:4)*o)>0?1.6:.35)*c);const h=t.t2<.9?1-t.t2/.9:0,d=t.t1<.8?1-t.t1/.8:0;for(const f of a.puntas)f.color.copy(a.cA).multiplyScalar((.5+h*2.4)*c);a.retro=Math.max(0,a.retro-n*4),a.brazos.forEach(f=>{const m=-a.retro*.55-h*.12+d*0;f.g.position.set(f.x0+Math.cos(f.ac)*m,.15,f.z0+Math.sin(f.ac)*m)});const u=s*.3;a.mAn.emissive.setScalar(u),a.mIn.emissive.setScalar(u),a.mCa.emissive.setScalar(u*.7)}let Aa=null;function _x(){if(Aa)return Aa;const i=(u,f,m,v=0)=>(u.rotateX(ot/2),u.rotateY(f),u.translate(Math.sin(f)*m,v,Math.cos(f)*m),u),t=H([[new je(2.3,0),{s:[1,.5,1]}]]),e=H(Array.from({length:8},(u,f)=>[i(new fn(.3,1.5,4),f*ot/4+ot/8,1.45,.65)])),n=H([0,1,2,3].map(u=>V(.5,.25,1.3,[Math.sin(u*ot/2+ot/4)*.95,.55,Math.cos(u*ot/2+ot/4)*.95],[0,u*ot/2+ot/4,0]))),s=H([Ot(1.15,.9,1.15,[0,.8,0])]),a=u=>[new Ge(.8,.13,4,6),{p:[Math.sin(u)*2.5,.3,Math.cos(u)*2.5],r:[ot/2,0,0]}],r=H([0,1,2,3].map(u=>a(u*ot/2))),o=H([[new je(.68,1),{s:[1,.8,1]}]]),c=H([V(.7,.45,1.5,[0,0,1]),V(.18,.3,.9,[.4,.1,.8],[0,.3,0]),V(.18,.3,.9,[-.4,.1,.8],[0,-.3,0])]),l=H([V(.5,.36,1.4,[.3,.05,2.35],[0,-.28,0]),V(.4,.3,1.2,[.2,.05,3.25],[0,.18,0])]),h=H([V(.16,.22,.9,[.4,.3,1.3],[0,.2,0]),V(.16,.22,.9,[-.4,.3,1.3],[0,-.2,0])]),d=H([[new fn(.3,1,4),{p:[.25,.05,4],r:[ot/2,0,0]}]]);return Aa={cuerpo:t,corona:e,marco:n,cristal:s,aros:r,huevo:o,seg1:c,seg2:l,hueso:h,punta:d},Aa}function Mx(i){const t=Se.reina,e=_x(),n=[],s=y=>{const _=es(new He({color:y,flatShading:!0,roughness:.7,metalness:.02,emissive:0}));return n.push(_),_},a=y=>{const _=new fe({color:y,toneMapped:!1});return n.push(_),_},r=new be,o=new be,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.hueso),d=s(t.apendice),u=a(t.nucleo),f=a(t.huevo);o.add(new pt(e.cuerpo,l),new pt(e.corona,h),new pt(e.marco,h),new pt(e.cristal,u),new pt(e.aros,h));const m=[];for(let y=0;y<4;y++){const _=y*ot/2,x=new pt(e.huevo,f);x.position.set(Math.sin(_)*2.5,.55,Math.cos(_)*2.5),x.userData.a=_,o.add(x),m.push(x)}const v=i.def.canones,p=[],g=[];for(let y=0;y<v.n;y++){const _=v.fase+y*2*ot/v.n,x=new be;x.position.set(0,.25,0),x.rotation.y=Math.atan2(Math.cos(_),Math.sin(_));const A=a(t.cristal);g.push(A),x.add(new pt(e.seg1,d),new pt(e.seg2,d),new pt(e.hueso,h),new pt(e.punta,A)),o.add(x),p.push({g:x,k:y,ac:_})}return r.add(o),r.scale.setScalar(c),r.userData={retro:0,mats:n,mCu:l,mHu:h,mAp:d,mNuc:u,mHv:f,puntas:g,brazos:p,huevos:m,cuerpoG:o,cN:new xt(t.nucleo),cH:new xt(t.huevo),cC:new xt(t.cristal),cW:new xt(16763100)},r}function yx(i,t,e,n,s){const a=i.userData,r=t.hp<t.hpMax*.4,o=Se.global.velAnim,c=Se.global.brillo;i.position.y=1.3+Math.sin(e*1.3*o)*.14;const l=.5+.5*Math.sin(e*(r?6.5:2.6)*o),h=t.t2<.9?1-t.t2/.9:0,d=t.t1<.8?1-t.t1/.8:0;a.mNuc.color.copy(a.cN).lerp(a.cW,.15+.25*l+s*.5).multiplyScalar((1.2+l*.8+(r?.5:0))*c),a.mHv.color.copy(a.cH).multiplyScalar((.55+.3*l+d*1.4)*c),a.huevos.forEach(f=>f.scale.setScalar(1+.05*Math.sin(e*3*o+f.userData.a)+d*.18));for(const f of a.puntas)f.color.copy(a.cC).multiplyScalar((.6+h*2.3)*c);a.retro=Math.max(0,a.retro-n*3.5),a.brazos.forEach((f,m)=>{const v=Math.sin(e*1.4*o+m*1.7)*.06;f.g.rotation.y=Math.atan2(Math.cos(f.ac),Math.sin(f.ac))+v+h*.04*(m%2?1:-1);const p=-a.retro*.6;f.g.position.set(Math.cos(f.ac)*p,.25,Math.sin(f.ac)*p)}),a.cuerpoG.scale.setScalar(r?1.03+l*.012:1);const u=s*.3;a.mCu.emissive.setScalar(u*.5),a.mHu.emissive.setScalar(u*.6),a.mAp.emissive.setScalar(u*.6)}const we={cian:61695,magenta:16722902,lima:13041408,rojo:16726832,amarillo:16765952},Xl=197389,ki=300,ql=450,$l=120,Yl={centella:{w:1,l:1,ax:1,az:1},vanguardia:{w:1.5,l:.9,ax:.75,az:.8},espectro:{w:.62,l:1.3,ax:1.1,az:1.3},colmena:{w:1.2,l:.95,ax:.9,az:.9}},wa={nodriza:[hx,dx],coloso:[px,mx],guardian:[vx,xx],reina:[Mx,yx]},bx={dron:ki,enjambre:ki,asteroide:80,interceptor:80,fragmentador:60,fragmento:ki,mantenimiento:60,soldador:60,torretaS:30,carguero:30,arana:ki,escudero:60,larva:ki,zangano:ki,escupidor:60,acorazado:60,tejedor:30,incubadora:30,perforador:60,medusa:40,centinelaM:30,gusano:30,gusanoSeg:220,sembrador:40,mina:80},Gi={luzNave:5,brilloNave:.3,escudo:.05,extras:.45},de=new _e,Vi=new xt,Ss=(i,t={})=>new fe({color:i,toneMapped:!1,...t}),Rn=(i,t={})=>Ss(new xt(i).multiplyScalar(Gi.extras),t),Sx=(i,t,e=1)=>new zh(new kg(i),new sc({color:t,transparent:e<1,opacity:e,toneMapped:!1}));class Ex{constructor(t,e,n={}){this.cont=t,this.cb=n,this.t=0,this.sacudida=0,this.zoom=1,this.efimeros=[],this.jefes=new Map,this.orbs=[],this.renderer=new yg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1:1.5)),this.renderer.toneMapping=jo,this.renderer.setClearColor(Xl),this.cont.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.scene=new bg,this.scene.fog=new ic(Xl,.0105),this.camera=new Ze(52,1,.1,700),this.camPos=new D(0,26,17),this.camera.position.copy(this.camPos),this.compositor=new _v(this.renderer),this.compositor.addPass(new Mv(this.scene,this.camera)),this.bloom=new ts(new it(256,256),.2,.4,.78),this.compositor.addPass(this.bloom),this.compositor.addPass(new Sv),this.bloomActivo=!0,this.mapa=null,this.glowNave=we.cian,this.retro=0,this.casco=0,this.mundo(),this.nave(),this.instancias(),this.particulas(),this.efectos(),this.renderer.domElement.addEventListener("wheel",s=>{this.zoom=Math.min(1.5,Math.max(.7,this.zoom+Math.sign(s.deltaY)*.06))},{passive:!0}),window.addEventListener("resize",()=>this.redimensionar()),this.vincular(e),this.redimensionar()}mundo(){const t=this.scene;this.luzAmb=new uv(3820186,1.1),t.add(this.luzAmb),this.sol=new hv(7129599,.7),this.sol.position.set(10,30,10),t.add(this.sol);const e=2600,n=new Float32Array(e*3),s=new Float32Array(e*3),a=[16777215,6744319,16743408,12034559].map(c=>new xt(c));for(let c=0;c<e;c++){const l=Math.random()*2-1,h=Math.random()*6.283,d=190+Math.random()*120,u=Math.sqrt(1-l*l);n.set([d*u*Math.cos(h),Math.abs(d*l)*.8+6,d*u*Math.sin(h)],c*3);const f=a[Math.floor(Math.random()*4)];s.set([f.r,f.g,f.b],c*3)}const r=new oe;r.setAttribute("position",new xe(n,3)),r.setAttribute("color",new xe(s,3)),this.estrellas=new zo(r,new Wa({size:1.3,vertexColors:!0,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1})),t.add(this.estrellas);const o=new pt(new gn(55,48,32),new ze({uniforms:{c1:{value:new xt(1182266)},c2:{value:new xt(16722902)}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 c1; uniform vec3 c2; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.6); gl_FragColor = vec4(mix(c1, c2, f), 1.0); }",fog:!1}));o.position.set(-170,30,-260),t.add(o),this.planeta=o}cargarMapa(t){this.mapa&&this.mapa.liberar();const e=t.visual;this.mapa=Lv(t),this.scene.add(this.mapa.grupo),this.renderer.setClearColor(e.fondo),this.scene.fog.color.setHex(e.fondo),this.scene.fog.density=e.niebla,this.luzAmb.color.setHex(e.ambiente[0]),this.luzAmb.intensity=e.ambiente[1],this.sol.color.setHex(e.sol[0]),this.sol.intensity=e.sol[1],this.cfgMapa=t}nave(){const t=new be;this.cuerpoMat=new He({color:659504,emissive:we.cian,emissiveIntensity:Gi.brilloNave,roughness:.4,metalness:.5});const e=new pt(new fn(.55,2.4,6),this.cuerpoMat);this.cuerpoM=e,e.rotation.x=Math.PI/2,t.add(e),e.add(Sx(new fn(.55,2.4,6),12582143));const n=new oe;n.setAttribute("position",new xe(new Float32Array([0,0,.6,1.9,0,-1.1,.35,0,-.9,0,0,.6,-.35,0,-.9,-1.9,0,-1.1]),3)),n.computeVertexNormals(),this.alas=new pt(n,new fe({color:we.magenta,side:Re,toneMapped:!1,transparent:!0,opacity:.65})),t.add(this.alas),this.motor=new pt(new gn(.3,12,12),Rn(12578559)),this.motor.position.z=-1.25,t.add(this.motor),this.escudo=new pt(new gn(2,20,14),new fe({color:we.cian,transparent:!0,opacity:0,blending:$n,depthWrite:!1,toneMapped:!1,color:2792102})),t.add(this.escudo),this.luzNave=new cv(we.cian,Gi.luzNave,16,1.8),this.luzNave.position.y=3,t.add(this.luzNave),this.extras=new be,t.add(this.extras),this.evoClave="",this.pop=0,this.halo=null,this.corona=[],t.scale.setScalar(1.3),this.scene.add(t),this.naveG=t;for(let s=0;s<8;s++){const a=new pt(new je(.55,1),Rn(we.lima));a.visible=!1,this.scene.add(a),this.orbs.push(a)}}instancias(){const t=(e,n,s)=>{const a=new Va(e,n,s);return a.count=0,a.frustumCulled=!1,this.scene.add(a),a};this.enemigos=new cx(this.scene,bx),this.golpes=new Map,this.iG=t(new _n(.42,0),Ss(we.lima),ql),this.iB=t(new We(.28,.28,1.8),Ss(we.cian),$l),this.iBE=t(new _n(.62,0),Ss(16719693),400),this.iBEn=t(new gn(.26,8,6),Ss(16777215),400)}particulas(){this.NP=1400;const t=new oe;this.pPos=new Float32Array(this.NP*3).fill(1e4),this.pCol=new Float32Array(this.NP*3),this.pVel=new Float32Array(this.NP*3),this.pVida=new Float32Array(this.NP),t.setAttribute("position",new xe(this.pPos,3)),t.setAttribute("color",new xe(this.pCol,3)),this.parts=new zo(t,new Wa({size:.5,vertexColors:!0,transparent:!0,blending:$n,depthWrite:!1,toneMapped:!1})),this.parts.frustumCulled=!1,this.scene.add(this.parts),this.pIdx=0}efectos(){this.NF=16,this.flashes=[],this.fi=0;const t=new gn(1,8,6);for(let e=0;e<this.NF;e++){const n=new pt(t,new fe({color:16777215,transparent:!0,opacity:0,blending:$n,depthWrite:!1,toneMapped:!1}));n.visible=!1,this.scene.add(n),this.flashes.push({m:n,vida:0,max:1,esc:1})}this.NG=64,this.gi=0,this.frag=new Va(new Za(.3,0),new fe({color:16777215,toneMapped:!1}),this.NG),this.frag.frustumCulled=!1,this.frag.count=this.NG,this.scene.add(this.frag),this.gPos=new Float32Array(this.NG*3),this.gVel=new Float32Array(this.NG*3),this.gVida=new Float32Array(this.NG),this.gMax=new Float32Array(this.NG).fill(1);for(let e=0;e<this.NG;e++)de.position.set(0,-50,0),de.scale.setScalar(0),de.updateMatrix(),this.frag.setMatrixAt(e,de.matrix),this.frag.setColorAt(e,Vi.set(16777215))}get reducido(){return!this.bloomActivo}destello(t,e,n,s,a=1,r=.12){const o=this.flashes[this.fi++%this.NF];o.m.position.set(t,e,n),o.m.material.color.set(s),o.m.visible=!0,o.vida=o.max=r,o.esc=a*(this.reducido?.7:1),o.m.scale.setScalar(o.esc*.6)}fragmentos(t,e,n,s,a=7){this.reducido&&(s=Math.ceil(s/3));for(let r=0;r<s;r++){const o=this.gi++%this.NG,c=Math.random()*6.283,l=a*(.5+Math.random()*.7);this.gPos.set([t,1,e],o*3),this.gVel.set([Math.cos(c)*l,2+Math.random()*4,Math.sin(c)*l],o*3),this.gVida[o]=this.gMax[o]=.35+Math.random()*.25,this.frag.setColorAt(o,Vi.set(n).multiplyScalar(.85))}this.frag.instanceColor&&(this.frag.instanceColor.needsUpdate=!0)}sacude(t){this.reducido||(this.sacudida=Math.max(this.sacudida,Math.min(t,.9)))}emitir(t,e,n,s,a=20,r=6,o=.7){this.reducido&&(a=Math.ceil(a*.4));const c=Vi.set(s);for(let l=0;l<a;l++){const h=this.pIdx++%this.NP,d=Math.random()*6.283,u=r*(.3+Math.random()*.9),f=(Math.random()-.3)*u*.7;this.pPos.set([t,e,n],h*3),this.pVel.set([Math.cos(d)*u,f,Math.sin(d)*u],h*3),this.pCol.set([c.r,c.g,c.b],h*3),this.pVida[h]=o*(.5+Math.random()*.7)}}anillo(t,e,n,s,a){const r=new pt(new ni(.92,1,72),new fe({color:s,transparent:!0,opacity:.9,side:Re,blending:$n,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.set(t,.5,e),r.scale.setScalar(.3),this.scene.add(r),this.efimeros.push({obj:r,vida:a,max:a,radio:n,tipo:"anillo"})}rayo(t,e,n,s,a){const r=new D().subVectors(e,t),o=r.length(),c=new pt(new pe(1,1,1,8,1,!0),new fe({color:n,transparent:!0,opacity:1,blending:$n,depthWrite:!1,toneMapped:!1}));c.position.copy(t).addScaledVector(r,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),r.normalize()),c.scale.set(s,o,s),this.scene.add(c),this.efimeros.push({obj:c,vida:a,max:a,radio:s,tipo:"rayo"})}fx(t){const e=(a,r)=>this.cb.sonido&&this.cb.sonido(a,r),n=this.sim.jugador,s=(a,r)=>[n.x+Math.cos(a)*r,n.z+Math.sin(a)*r];switch(t.tipo){case"disparo":{const[a,r]=s(t.a??n.dir,1.9);this.destello(a,1.1,r,11532543,.5,.08),this.retro=Math.max(this.retro,.45),e("laser");break}case"repulsor":{this.anillo(t.x,t.z,t.radio,5105919,.45),this.destello(t.x,1,t.z,12057343,1.2,.14),e("pulso");break}case"pulso":{this.anillo(t.x,t.z,t.radio,12593840,.45),this.anillo(t.x,t.z,t.radio*.7,7346792,.6),this.destello(n.x,1,n.z,16740584,1.4,.14),this.retro=Math.max(this.retro,.3),e("pulso");break}case"riel":{this.rayo(new D(t.x,1,t.z),new D(t.x2,1,t.z2),12098048,.12,.28);const[a,r]=s(t.a??n.dir,2.1);this.destello(a,1.1,r,16769882,.9,.12),this.retro=1,e("riel");break}case"impacto":{if(t.id==null)break;(this.golpes.get(t.id)||0)<.03&&(this.emitir(t.x,1,t.z,Je[t.enemigo]?Je[t.enemigo].color:16777215,t.enemigo==="nodriza"?2:3,4,.25),this.golpes.set(t.id,.12));break}case"explosion":{const a=Je[t.enemigo].color,r=!!Je[t.enemigo].jefe,o=["asteroide","fragmentador","medusa","sembrador","centinelaM","gusano","carguero","torretaS","escudero","acorazado","incubadora","tejedor","escupidor"].includes(t.enemigo),c=r&&t.mini?.7:1;r?(this.destello(t.x,2,t.z,new xt(a).lerp(new xt(16777215),.6).getHex(),4.5*c,.3),this.anillo(t.x,t.z,13*c,a,.7),this.emitir(t.x,1.5,t.z,a,70*c,15,.9),this.fragmentos(t.x,t.z,a,14,11),this.sacude(.9)):o?(this.destello(t.x,1.2,t.z,14725375,2.6,.18),this.anillo(t.x,t.z,3.4,a,.25),this.emitir(t.x,1,t.z,a,18,7,.45),this.fragmentos(t.x,t.z,a,7,8),this.sacude(.15)):(this.destello(t.x,1,t.z,16777215,1,.1),this.emitir(t.x,1,t.z,a,8,6,.4),this.fragmentos(t.x,t.z,a,3,6)),e("explosion",t.enemigo);break}case"golpe":{if(this.casco=1,this.sacude(.4),t.a!=null){const[a,r]=s(t.a,1.5);this.destello(a,1.2,r,16728144,1.1,.14)}else this.destello(n.x,1.2,n.z,16728144,1.4,.14);this.emitir(t.x,1,t.z,we.rojo,12,6,.4),e("golpe"),this.cb.alGolpe&&this.cb.alGolpe();break}case"absorbido":{if(this.escudoPulso=1,this.anillo(n.x,n.z,3.2,2799816,.3),t.a!=null){const[a,r]=s(t.a,1.9);this.destello(a,1.1,r,8055032,.9,.16)}break}case"esquive":this.emitir(t.x,1,t.z,we.cian,20,5,.45),e("esquive");break;case"nivel":this.anillo(this.sim.jugador.x,this.sim.jugador.z,9,we.lima,.7),e("nivel");break;case"evolucion":{this.pop=1,this.anillo(n.x,n.z,7,we.cian,.6),this.emitir(n.x,1,n.z,16777215,26,8,.7);break}case"mejora":{const a=["laser","pulso","orbitas","repulsor","riel"],r=new xt(t.css).getHex();t.cat==="VIDA"?(this.anillo(n.x,n.z,5,65436,.6),this.emitir(n.x,.8,n.z,65436,24,3,.9)):a.includes(t.icono)?(this.anillo(n.x,n.z,4.5,r,.5),this.destello(n.x+Math.sin(n.dir)*1.9,1.1,n.z+Math.cos(n.dir)*1.9,r,1.1,.2),this.retro=.6):t.icono==="vel"||t.icono==="esquive"?(this.emitir(n.x-Math.sin(n.dir)*1.3,.9,n.z-Math.cos(n.dir)*1.3,we.cian,30,9,.5),this.destello(n.x-Math.sin(n.dir)*1.5,1,n.z-Math.cos(n.dir)*1.5,11532543,1.2,.2)):this.anillo(n.x,n.z,4.5,r,.5);break}case"recoger":e("recoger");break;case"carga":e("carga");break;case"oleada":e("oleada");break;case"jefe":this.sacude(.8),e("jefe");break;case"invoca":this.anillo(t.x,t.z,7,this.sim.jefe&&this.sim.jefe.def.color?this.sim.jefe.def.color:11545208,.6);break;case"rafaga":{const a=this.sim.jefe;if(a){const r=a.def.canones,o=a.mini?.8:1;for(let c=0;c<r.n;c++){const l=r.fase+c*2*Math.PI/r.n;this.destello(a.x+Math.cos(l)*r.radio*o,2.1,a.z+Math.sin(l)*r.radio*o,16743080,1.5*o,.16)}}for(const r of this.jefes.values())r.userData.retro=1;this.anillo(t.x,t.z,6,this.sim.jefe?this.sim.jefe.def.color:16722797,.4),e("emp");break}case"mina":this.destello(t.x,.6,t.z,16726576,.8,.12);break;case"incuba":this.anillo(t.x,t.z,3.4,16730768,.4),this.emitir(t.x,1,t.z,16730768,8,4,.4);break;case"escudoE":this.destello(t.x,1.1,t.z,8052991,.7,.1);break;case"minaFin":t.boom?(this.destello(t.x,1,t.z,16752736,2.2,.16),this.anillo(t.x,t.z,3.6,16734768,.28),this.emitir(t.x,1,t.z,16742960,14,7,.4),this.sacude(.2),e("explosion","asteroide")):this.emitir(t.x,.6,t.z,16734768,6,4,.3);break;case"disparoE":this.destello(t.x,1.2,t.z,16734842,.8,.1),e("emp");break;case"victoria":e("victoria");break;case"derrota":{this.emitir(n.x,1,n.z,we.cian,90,14,1.1),this.sacude(.9),e("derrota");break}}}vincular(t){this.sim=t;for(const[,e]of this.jefes)this.scene.remove(e);for(const[,e]of this.jefes)jl(e);this.jefes.clear(),t.on("fx",e=>this.fx(e)),t.on("cambio",e=>{e.tipo==="escenario"&&this.cargarMapa(e.escenario)}),this.cargarMapa(t.escenario),this.camPos.set(0,26*this.zoom,17*this.zoom)}pantalla(t,e,n=2){const s=new D(t,n,e).project(this.camera),a=this.cont.clientWidth||window.innerWidth,r=this.cont.clientHeight||window.innerHeight;return{x:(s.x*.5+.5)*a,y:(-s.y*.5+.5)*r}}setBloom(t){this.bloomActivo=t}redimensionar(){const t=this.cont.clientWidth||window.innerWidth,e=this.cont.clientHeight||window.innerHeight;this.renderer.setSize(t,e),this.compositor.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}crearJefe(t){const e=(wa[t.tipo]||wa.nodriza)[0](t);return this.scene.add(e),this.jefes.set(t.id,e),e}evolucionar(){const t=this.sim.jugador,e=this.sim.stats.mejoras.length,n=t.armas,s=this.sim.nave,a=s.paleta,r=Yl[s.id]||Yl.centella,o=`${s.id}|${e}|${n.laser||0}|${n.pulso||0}|${n.riel||0}|${n.orbitas||0}|${t.hpMax}|${this.sim.cargasMax}`;if(o===this.evoClave)return;this.evoClave=o;for(const m of[...this.extras.children])this.extras.remove(m),m.traverse(v=>{v.geometry&&v.geometry.dispose()});this.halo=null,this.corona=[];const c=this.extras,l=Math.min(1,e/16);this.glowNave=a.glow,this.cuerpoM.scale.set(r.w,r.l,r.w),this.alas.scale.set(r.ax,1,r.az),this.cuerpoMat.color.setHex(a.cuerpo),this.luzNave.color.setHex(a.glow),this.iB.material.color.setHex(a.glow),this.motor.position.z=-1.25*r.l,this.escudo.material.color.setHex(new xt(a.glow).multiplyScalar(.6).getHex());const h=Vi.clone().set(a.ala).lerp(new xt(a.acento),l).getHex();this.alas.material.color.setHex(h),this.cuerpoMat.emissive.setHex(new xt(a.glow).lerp(new xt(16777215),l*.1).getHex()),this.cuerpoMat.emissiveIntensity=Gi.brilloNave+l*.12;const d=(m,v,p,g,y,_,x)=>{const A=new pt(new We(m,v,p),Rn(g));return A.position.set(y,_,x),c.add(A),A},u=(m,v,p)=>{const g=new oe;g.setAttribute("position",new xe(new Float32Array([0,0,.2,1.3*m,0,-1.3,.3,0,-.9,0,0,.2,-.3,0,-.9,-1.3*m,0,-1.3]),3));const y=new pt(g,new fe({color:p,side:Re,toneMapped:!1,transparent:!0,opacity:.6}));y.position.set(0,.12,v),c.add(y)};if(s.id==="vanguardia"){for(const m of[-1,1])d(.5,.34,1.7,a.ala,m*.95,0,-.1),d(.34,.2,.5,a.acento,m*.95,.12,.85);d(1.1,.22,.45,a.acento,0,0,1.15)}else if(s.id==="espectro")for(const m of[-1,1])d(.07,.7,1.1,a.glow,m*.32,.32,-.9),d(.06,.06,2,a.acento,m*.5,0,.5);else if(s.id==="colmena"){const m=new pt(new Ge(1.35,.07,6,6),Rn(a.glow));m.rotation.x=Math.PI/2,c.add(m),this.halo=m;for(let v=0;v<3;v++){const p=v/3*Math.PI*2+.5,g=new pt(new _n(.25,0),Rn(a.ala));g.position.set(Math.cos(p)*.85,.15,Math.sin(p)*.85-.2),c.add(g)}}if(e>=2&&u(1.2,-.2,h),e>=4)for(const m of[-1,1]){const v=new pt(new pe(.2,.28,1.5,8),new He({color:a.cuerpo,emissive:a.glow,emissiveIntensity:.4}));v.rotation.x=Math.PI/2,v.position.set(m*1.1,0,-.6),c.add(v);const p=new pt(new gn(.2,8,8),Rn(16777215));p.position.set(m*1.1,0,-1.4),c.add(p)}if(e>=6&&(u(1.7,-.5,a.glow),d(.15,.5,1.6,a.glow,0,.5,-.2)),e>=9){const m=new pt(new Ge(1.9,.06,6,56),Rn(a.glow));m.rotation.x=Math.PI/2,c.add(m),this.halo=m}if(e>=12)for(const m of[-1,1])d(.12,.12,2.4,a.acento,m*2.1,0,-.7);if(e>=16)for(let m=0;m<4;m++){const v=new pt(new _n(.28,0),Rn(a.acento));c.add(v),this.corona.push(v)}if((n.laser||0)>=2)for(const m of[-.45,.45])d(.12,.12,1.1+.15*n.laser,a.glow,m,.05,1.1);if(n.riel&&d(.2,.2,2.6,we.amarillo,0,.45,.9),n.pulso){const m=new pt(new Ge(1.15+.08*n.pulso,.07,6,40),Rn(we.magenta));m.rotation.x=Math.PI/2,m.position.y=-.25,c.add(m)}const f=Math.min(4,Math.floor((t.hpMax-s.hp)/25));for(let m=0;m<f;m++){const v=m/4*Math.PI*2+.8;d(.55,.12,.8,65436,Math.cos(v)*.75,.38,Math.sin(v)*.7)}}sincronizar(t){const e=this.sim,n=e.jugador;this.evolucionar();const s=e.stats.mejoras.length;this.pop=Math.max(0,this.pop-t*2.2),this.naveG.scale.setScalar(Math.min(1.9,1.3*(1+.04*s))*(1+this.pop*.35)),this.halo&&(this.halo.rotation.z+=t*2),this.corona.forEach((d,u)=>{const f=this.t*1.6+u*Math.PI/2;d.position.set(Math.cos(f)*1.7,.9+Math.sin(this.t*3+u)*.15,Math.sin(f)*1.7),d.rotation.y+=t*3}),this.naveG.position.set(n.x,1,n.z);let a=n.dir-this.naveG.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),this.naveG.rotation.y+=a*Math.min(1,t*14);const r=(n.vx||0)*Math.cos(n.dir)-(n.vz||0)*Math.sin(n.dir);this.naveG.rotation.z+=(-r*.05-this.naveG.rotation.z)*Math.min(1,t*8);const o=Math.hypot(n.vx||0,n.vz||0);this.motor.scale.setScalar(.8+Math.sin(this.t*40)*.2+Math.min(1,o/12)*.6),this.escudo.material.opacity=(n.inv>0?Gi.escudo+Math.sin(this.t*40)*.03:0)+(this.escudoPulso||0)*.12,this.naveG.visible=e.fase!=="derrota",o>2&&Math.random()<.7&&this.emitir(n.x-Math.sin(n.dir)*1.3,.9,n.z-Math.cos(n.dir)*1.3,n.dash.t>0?16777215:this.glowNave,1,1.2,.35),n.dash.t>0&&this.emitir(n.x,1,n.z,this.glowNave,3,2,.4);const c=e.orbitasPos();this.orbs.forEach((d,u)=>{const f=c[u];d.visible=!!f,f&&(d.position.set(f.x,1,f.z),d.rotation.y+=t*4)});const l=new Set;for(const[d,u]of this.golpes)u-t<=0?this.golpes.delete(d):this.golpes.set(d,u-t);for(const d of e.enemigos){if(!d.def.jefe)continue;l.add(d.id);const u=this.jefes.get(d.id)||this.crearJefe(d);u.position.x=d.x,u.position.z=d.z,(wa[d.tipo]||wa.nodriza)[1](u,d,this.t,t,Math.min(1,(this.golpes.get(d.id)||0)/.12))}this.enemigos.actualizar(e.enemigos,n,this.t,this.golpes,e.minas);for(const[d,u]of[...this.jefes])l.has(d)||(this.scene.remove(u),jl(u),this.jefes.delete(d));let h=0;for(const d of e.gemas){if(h>=ql)break;de.position.set(d.x,.8+Math.sin(this.t*3+d.x)*.15,d.z),de.rotation.set(0,this.t*2+d.z,0),de.scale.setScalar(d.v>3?1.6:1),de.updateMatrix(),this.iG.setMatrixAt(h,de.matrix),this.iG.setColorAt(h,Vi.set(d.v>3?we.amarillo:we.lima)),h++}this.iG.count=h,this.iG.instanceMatrix.needsUpdate=!0,this.iG.instanceColor&&(this.iG.instanceColor.needsUpdate=!0),h=0;for(const d of e.balas){if(h>=$l)break;de.position.set(d.x,1,d.z),de.rotation.set(0,Math.atan2(d.vx,d.vz),0),de.scale.setScalar(1),de.updateMatrix(),this.iB.setMatrixAt(h++,de.matrix)}this.iB.count=h,this.iB.instanceMatrix.needsUpdate=!0,h=0;for(const d of e.balasE){if(h>=400)break;de.position.set(d.x,1,d.z),de.rotation.set(0,this.t*6+h,0),de.scale.setScalar(1),de.updateMatrix(),this.iBE.setMatrixAt(h,de.matrix),this.iBEn.setMatrixAt(h,de.matrix),h++}this.iBE.count=h,this.iBEn.count=h,this.iBE.instanceMatrix.needsUpdate=!0,this.iBEn.instanceMatrix.needsUpdate=!0}actualizar(t){t=Math.min(t,.1),this.t+=t;const e=this.sim,n=e.jugador;this.sincronizar(t);const s=new D(n.x*.92,26*this.zoom,n.z*.92+17*this.zoom);this.camPos.lerp(s,Math.min(1,t*5)),this.camera.position.copy(this.camPos),this.sacudida>.01&&(this.sacudida=Math.max(0,this.sacudida-t*2.8),this.camera.position.x+=(Math.random()-.5)*this.sacudida*.8,this.camera.position.y+=(Math.random()-.5)*this.sacudida*.8),this.camera.lookAt(n.x*.92,0,n.z*.92),this.luzNave.intensity=Gi.luzNave+Math.sin(this.t*6)*1,this.mapa.actualizar(this.t,t,!!e.jefe),this.estrellas.rotation.y+=t*.004;for(const a of this.efimeros){a.vida-=t;const r=Math.max(0,a.vida/a.max);a.tipo==="rayo"?(a.obj.material.opacity=r,a.obj.scale.x=a.obj.scale.z=a.radio*(.3+r*.7)):(a.obj.scale.setScalar(.3+(1-r)*a.radio),a.obj.material.opacity=r*.9)}this.efimeros=this.efimeros.filter(a=>a.vida>0?!0:(this.scene.remove(a.obj),a.obj.geometry.dispose(),a.obj.material.dispose(),!1));for(const a of this.flashes){if(a.vida<=0)continue;a.vida-=t;const r=Math.max(0,a.vida/a.max);a.m.material.opacity=r*.9,a.m.scale.setScalar(a.esc*(.6+(1-r)*.7)),a.vida<=0&&(a.m.visible=!1)}for(let a=0;a<this.NG;a++){if(this.gVida[a]<=0)continue;this.gVida[a]-=t;const r=Math.max(0,this.gVida[a]/this.gMax[a]),o=a*3;this.gPos[o]+=this.gVel[o]*t,this.gPos[o+1]+=this.gVel[o+1]*t,this.gPos[o+2]+=this.gVel[o+2]*t,this.gVel[o+1]-=14*t,de.position.set(this.gPos[o],Math.max(.1,this.gPos[o+1]),this.gPos[o+2]),de.rotation.set(this.t*8+a,this.t*6,0),de.scale.setScalar(r>0?r:0),de.updateMatrix(),this.frag.setMatrixAt(a,de.matrix),this.frag.instanceMatrix.needsUpdate=!0}this.retro=Math.max(0,this.retro-t*7),this.casco=Math.max(0,this.casco-t*5),this.escudoPulso=Math.max(0,(this.escudoPulso||0)-t*4),this.cuerpoM.position.z=-this.retro*.28,this.extras.position.z=-this.retro*.28,this.alas.position.z=-this.retro*.1,this.cuerpoMat.emissive.setHex(this.glowNave).lerp(Vi.set(16724032),this.casco*.8);for(let a=0;a<this.NP;a++){if(this.pVida[a]<=0){this.pPos[a*3]=1e4;continue}this.pVida[a]-=t,this.pPos[a*3]+=this.pVel[a*3]*t,this.pPos[a*3+1]+=this.pVel[a*3+1]*t,this.pPos[a*3+2]+=this.pVel[a*3+2]*t,this.pVel[a*3+1]-=6*t,this.pCol[a*3]*=.97,this.pCol[a*3+1]*=.97,this.pCol[a*3+2]*=.97}this.parts.geometry.attributes.position.needsUpdate=!0,this.parts.geometry.attributes.color.needsUpdate=!0,this.bloomActivo?this.compositor.render():this.renderer.render(this.scene,this.camera)}}const Tx="http://www.w3.org/2000/svg",Pn=(i,t={},e)=>{const n=document.createElementNS(Tx,i);for(const s in t)n.setAttribute(s,t[s]);return e&&(n.textContent=e),n},ko=70,Vo=26;function Jl(i,t){const e=t[0]-i[0],n=t[1]-i[1],s=Math.min(ko/2/Math.abs(e||1e-9),Vo/2/Math.abs(n||1e-9));return[i[0]+e*s,i[1]+n*s]}class Ax{constructor(t,e,n,s){this.svg=t,this.modelo=e,this.nodos={},this.arcos=[];const a=Pn("defs");for(const[o,c]of[["f","#4a5fb0"],["fc","#00c8d8"],["fa","#ffffff"]]){const l=Pn("marker",{id:`ar-${o}`,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:6,markerHeight:6,orient:"auto-start-reverse"});l.appendChild(Pn("path",{d:"M0,0 L8,4 L0,8 z",fill:c})),a.appendChild(l)}t.appendChild(a);const r=o=>e.eventos.find(c=>c.id===o).controlable;for(const[o,c,l]of e.transiciones){const h=n[o],d=n[l],u=Jl(h,d),f=Jl(d,h),m=(u[0]+f[0])/2,v=(u[1]+f[1])/2,p=-(f[1]-u[1]),g=f[0]-u[0],y=Math.hypot(p,g)||1,_=m+p/y*24,x=v+g/y*24,A=r(c),T=Pn("path",{d:`M${u[0]},${u[1]} Q${_},${x} ${f[0]},${f[1]}`,class:`arco ${A?"con":"unc"}`,"marker-end":`url(#ar-${A?"fc":"f"})`}),C=Pn("text",{x:(u[0]+2*_+f[0])/4,y:(u[1]+2*x+f[1])/4-3,class:`etq ${A?"con":""}`},c+(A?"*":""));t.appendChild(T),t.appendChild(C),this.arcos.push({de:o,ev:c,path:T,txt:C,ctrl:A})}for(const o of e.estados){const c=Pn("g",{class:"nodo"});c.style.setProperty("--cn",s[o]),c.appendChild(Pn("rect",{x:n[o][0]-ko/2,y:n[o][1]-Vo/2,width:ko,height:Vo,rx:7})),c.appendChild(Pn("text",{x:n[o][0],y:n[o][1]},o)),t.appendChild(c),this.nodos[o]=c}t.appendChild(Pn("text",{x:4,y:184,class:"etq",style:"text-anchor:start"},"* evento controlable (Σc)"))}actualizar(t){for(const e in this.nodos)this.nodos[e].classList.toggle("actual",e===t);for(const e of this.arcos){const n=e.de===t;e.path.setAttribute("class",`arco ${e.ctrl?"con":"unc"}${n?" activo":""}`),e.path.setAttribute("marker-end",`url(#ar-${n?"fa":e.ctrl?"fc":"f"})`)}}}function Ca(i,t,e,n,s=6){const a=n/2,r=a-s,o=r/e;let c=i*o,l=t*o;const h=Math.hypot(c,l);return h>r&&(c*=r/h,l*=r/h),{x:a+c,y:a+l}}const wx=i=>Math.PI-i,Cx=i=>`#${i.toString(16).padStart(6,"0")}`,Ra={fps:20,borde:"rgba(255,43,214,.55)",fondo:"rgba(3,3,13,.62)",jugador:"#00f0ff"};class Rx{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.sim=e,this.acum=0,this.t=0,this.tam=0,this.ajustar(),window.addEventListener("resize",()=>this.ajustar())}vincular(t){this.sim=t}ajustar(){const t=this.cv.clientWidth||150,e=Math.min(window.devicePixelRatio||1,2);this.cv.width=this.cv.height=Math.round(t*e),this.tam=t,this.dpr=e}actualizar(t){this.t+=t,this.acum+=t,this.acum>=1/Ra.fps&&(this.acum=0,this.dibujar())}dibujar(){const t=this.ctx,e=this.tam,n=this.sim,s=n.escenario,a=s?s.radio:ou.radio,r=e/2;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,e,e);const o=r-6;if(t.fillStyle=Ra.fondo,t.beginPath(),t.arc(r,r,r-1,0,7),t.fill(),t.strokeStyle="rgba(0,240,255,.12)",t.lineWidth=1,t.beginPath(),t.arc(r,r,o*.5,0,7),t.stroke(),t.strokeStyle=n.jefe?"rgba(255,60,60,.9)":Ra.borde,t.lineWidth=2,t.beginPath(),t.arc(r,r,o,0,7),t.stroke(),s){t.fillStyle="rgba(150,150,175,.28)",t.strokeStyle="rgba(190,190,210,.35)",t.lineWidth=1;for(const u of s.obstaculos){const f=Ca(u.x,u.z,a,e),m=Math.max(1.5,u.r/a*(r-6));t.beginPath(),t.arc(f.x,f.y,m,0,7),t.fill(),t.stroke()}}const c=Math.max(1.6,e/70);for(const u of n.enemigos){if(u.def.jefe)continue;const f=Ca(u.x,u.z,a,e),m=u.tipo==="asteroide"?c*1.5:u.tipo==="enjambre"?c*.85:c;t.fillStyle=Cx(Je[u.tipo].color),t.beginPath(),t.arc(f.x,f.y,m,0,7),t.fill()}for(const u of n.enemigos){if(!u.def.jefe)continue;const f=Ca(u.x,u.z,a,e),m=c*3.4*(1+.08*Math.sin(this.t*5));t.save(),t.translate(f.x,f.y),t.fillStyle="#1d0a13";const v="#"+(u.def.color||16722797).toString(16).padStart(6,"0");t.strokeStyle=v,t.lineWidth=2,t.beginPath();for(let p=0;p<6;p++){const g=p*Math.PI/3;t.lineTo(Math.cos(g)*m,Math.sin(g)*m)}t.closePath(),t.fill(),t.stroke(),t.fillStyle=v,t.beginPath(),t.arc(0,0,m*.35,0,7),t.fill(),t.restore()}const l=n.jugador,h=Ca(l.x,l.z,a,e),d=c*3;t.save(),t.translate(h.x,h.y),t.rotate(wx(l.dir)),t.fillStyle=Ra.jugador,t.strokeStyle="#03030d",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-d),t.lineTo(d*.75,d*.8),t.lineTo(0,d*.35),t.lineTo(-d*.75,d*.8),t.closePath(),t.stroke(),t.fill(),t.restore()}}const vt=i=>document.getElementById(i),Px={Intacta:[50,60],Danada:[180,60],Critica:[310,60],Destruida:[310,150]},Zl={Intacta:"#00f0ff",Danada:"#ffd400",Critica:"#ff7a1a",Destruida:"#ff1f3d"},Wr=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Lx=i=>Object.keys(i).filter(t=>!["dron","enjambre","asteroide","interceptor","nodriza"].includes(t)).reduce((t,e)=>t+(i[e]||0),0);class Dx{constructor(t,e,n){this.sim=t,this.escena=e,this.sonido=n,this.acum=0,this.teclas=new Set,this.joy=null,this.toastT=null,this.pistaT=null,this.grafo=new Ax(vt("grafo"),qr,Px,Zl),this.mapa=new Rx(vt("minimapa"),t),this.armar(),this.vincular(t)}get movil(){return document.documentElement.dataset.modo==="celular"}vincular(t){this.limpiarEntrada(),this.sim=t,this.mapa&&this.mapa.vincular(t),this.armasHtml="",this.cartasHtml="",vt("hud").classList.remove("en-pausa"),vt("log").innerHTML="",this.bloqueo=!1,clearTimeout(this.trBandeja),this.cerrarBandeja(!0);for(const e of["fundido","escenario-titulo","cuenta"])vt(e).classList.remove("on");t.on("log",e=>this.linea(e)),t.on("cambio",e=>this.alCambio(e)),this.movil||this.pista("WASD para moverte · ESPACIO para esquivar · tus armas disparan solas",7e3),this.dibujar()}armar(){vt("b-lab").onclick=()=>this.lab(),vt("b-pausa").onclick=()=>this.pausa(),vt("b-sonido").onclick=()=>{vt("b-sonido").textContent=this.sonido.alternar()?"🔇":"🔊"},vt("b-bloom").onclick=()=>this.brillo(),vt("b-ayuda").onclick=()=>this.ayuda(!0),vt("b-cerrar-ayuda").onclick=()=>this.ayuda(!1),vt("b-esq-tactil").onpointerdown=h=>{h.preventDefault(),!this.sim.pausado&&this.sim.activa&&this.sim.pedirEsquive()};const t={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]},e=()=>{if(this.joy)return;let h=0,d=0;for(const f of this.teclas)t[f]&&(h+=t[f][0],d+=t[f][1]);const u=Math.hypot(h,d)||1;this.sim.entrada={x:h/u,z:d/u}};window.addEventListener("keydown",h=>{if(!vt("titulo").classList.contains("oculto")||document.querySelector("dialog[open]"))return;const d=h.key.toLowerCase();if((t[d]||d===" ")&&h.preventDefault(),!h.repeat)if(t[d])this.teclas.add(d),e();else if(d===" ")this.sim.pedirEsquive();else if(["1","2","3"].includes(d)&&this.sim.eligiendo){const u=this.sim.opciones[Number(d)-1];u&&this.elegir(u.id)}else d==="p"||d==="escape"?this.pausa():d==="l"?this.lab():d==="m"?vt("b-sonido").click():d==="q"?this.brillo():d==="h"&&this.ayuda(vt("ayuda").classList.contains("oculto"))}),window.addEventListener("keyup",h=>{this.teclas.delete(h.key.toLowerCase()),e()});const n=vt("joy"),s=vt("joy-base"),a=vt("joy-punta");n.addEventListener("pointerdown",h=>{if(this.joy||!this.movil||this.sim.pausado||!this.sim.activa)return;h.preventDefault(),n.setPointerCapture(h.pointerId);const d=n.getBoundingClientRect();this.joy={id:h.pointerId,x:h.clientX,y:h.clientY},s.style.left=`${h.clientX-d.left}px`,s.style.top=`${h.clientY-d.top}px`,n.classList.add("activo")}),n.addEventListener("pointermove",h=>{var v;if(h.pointerId!==((v=this.joy)==null?void 0:v.id))return;const d=h.clientX-this.joy.x,u=h.clientY-this.joy.y,f=Math.hypot(d,u),m=1/Math.max(29,f);this.sim.entrada=f<4?{x:0,z:0}:{x:d*m,z:u*m},a.style.transform=`translate(${d*m*22}px, ${u*m*22}px)`});for(const h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,d=>{var u;d.pointerId===((u=this.joy)==null?void 0:u.id)&&this.limpiarEntrada()});const r=this.escena.renderer.domElement;let o=null;const c=h=>{const d=h.targetTouches;if(!this.movil||d.length!==2||vt("hud").classList.contains("oculto")){o=null;return}const[u,f]=d,m=Math.max(1,Math.hypot(u.clientX-f.clientX,u.clientY-f.clientY));if(!o||h.type!=="touchmove"){o={distancia:m,zoom:this.escena.zoom};return}this.escena.zoom=Math.max(1,Math.min(1.4,o.zoom*o.distancia/m))};for(const h of["touchstart","touchmove","touchend","touchcancel"])r.addEventListener(h,c,{passive:!0});const l=()=>{this.limpiarEntrada(),this.movil&&!vt("hud").classList.contains("oculto")&&!this.sim.pausado&&this.pausa()};window.addEventListener("blur",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),matchMedia("(orientation: portrait)").addEventListener("change",h=>{h.matches&&this.movil&&l()})}limpiarEntrada(){var n;const t=(n=this.joy)==null?void 0:n.id,e=vt("joy");this.joy=null,t!=null&&e.hasPointerCapture(t)&&e.releasePointerCapture(t),e.classList.remove("activo"),vt("joy-base").style.left=vt("joy-base").style.top=vt("joy-punta").style.transform="",this.teclas.clear(),this.sim.entrada={x:0,z:0}}pausa(){!this.sim.activa&&this.sim.fase!=="transicion"&&!this.sim.pausado||(this.limpiarEntrada(),this.sim.pausado=!this.sim.pausado,vt("hud").classList.toggle("en-pausa",this.sim.pausado),!this.sim.pausado&&this.movil&&vt("lab").classList.add("oculto"),vt("b-pausa").textContent=this.sim.pausado?"▶":"⏸",this.pista(this.sim.pausado?this.movil?"Pausa · toca ▶ para continuar":"PAUSA — P para continuar":""))}lab(){vt("lab").classList.toggle("oculto")}brillo(){this.escena.setBloom(!this.escena.bloomActivo),vt("b-bloom").style.opacity=this.escena.bloomActivo?1:.45}ayuda(t){vt("ayuda").classList.toggle("oculto",!t)}linea(t){const e=document.createElement("div");e.className=t.tipo,e.textContent=t.texto;const n=vt("log");for(n.appendChild(e);n.children.length>4;)n.removeChild(n.firstChild);setTimeout(()=>e.remove(),7e3)}pista(t,e=0){const n=vt("pista");n.style.display=t?"block":"none",n.textContent=t||"",clearTimeout(this.pistaT),t&&e&&(this.pistaT=setTimeout(()=>{n.style.display="none"},e))}destello(){const t=vt("flash");t.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.remove("on")))}alCambio(t){const e=t.tipo;if(["derrota","victoria","transicion","escenario"].includes(e)&&this.limpiarEntrada(),e==="opciones")clearTimeout(this.trBandeja),this.trBandeja=setTimeout(()=>this.mostrarMejoras(),this.bloqueo?280:0);else if(e==="mejora")this.marcar(t.id),this.avisar(t.opcion),this.bloqueo=!0;else if(e==="sigue")clearTimeout(this.trBandeja),this.trBandeja=setTimeout(()=>this.cerrarBandeja(),this.bloqueo?280:0);else if(e==="victoria"||e==="derrota")clearTimeout(this.trBandeja),this.cerrarBandeja(!0),vt("fundido").classList.remove("on"),setTimeout(()=>this.fin(),e==="victoria"?1500:1100);else if(e==="transicion")vt("fundido").classList.add("on"),this.pista("¡Escenario superado!",2500);else if(e==="escenario"){const n=t.escenario,s=vt("escenario-titulo");s.querySelector("b").textContent=n.nombre,s.style.setProperty("--ac",n.visual.acento),s.classList.add("on");const a=t.nave;vt("nave-linea").innerHTML=a?`NAVE: <b>${a.nombre.toUpperCase()}</b> · ${a.rol}<br><span>${a.nota}</span><br><em>Elige ${jr.elecciones} mejoras de tu nave anterior para llevarte</em>`:"",vt("fundido").classList.remove("on")}else if(e==="cuenta"){const n=vt("cuenta");t.n>0?(n.textContent=t.n,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")):(n.classList.remove("on"),vt("escenario-titulo").classList.remove("on"))}}elegir(t){this.sim.pausado||this.bloqueo||!this.sim.eligiendo||!this.movil&&performance.now()-(this.abiertaT||0)<Xr.guardia*1e3||this.sim.elegirMejora(t)}marcar(t){document.querySelectorAll("#m-cartas .carta").forEach(e=>e.classList.add(e.dataset.id===t?"elegida":"otra"))}avisar(t){if(!t)return;const e=this.sim.jugador,n=this.escena.pantalla(e.x,e.z,3.2),s=vt("aviso-mejora");s.textContent=t.beneficio,s.style.color=t.css,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,s.classList.remove("on"),s.offsetWidth,s.classList.add("on")}cerrarBandeja(t=!1){const e=vt("bandeja");if(this.cartasHtml="",this.bloqueo=!1,t||e.classList.contains("oculto")){e.classList.add("oculto"),e.classList.remove("sale");return}e.classList.add("sale"),clearTimeout(this.trSale),this.trSale=setTimeout(()=>{e.classList.add("oculto"),e.classList.remove("sale")},220)}mostrarMejoras(){const t=this.sim;if(!t.eligiendo)return;clearTimeout(this.trSale),this.sonido.tocar("nivel"),this.pista("");const e=vt("m-cartas"),n=a=>String(a).replace(/</g,"&lt;");e.innerHTML=t.opciones.map((a,r)=>`
      <button type="button" class="carta" data-id="${a.id}" style="--c:${a.css}">
        <span class="cabecera"><span class="ico">${Go(a.icono)}</span><kbd>${r+1}</kbd></span>
        <strong class="nombre">${n(this.movil&&a.id.startsWith("p:")?a.beneficio:a.titulo)}</strong>
        <span class="ben">${n(a.beneficio)}</span>
        ${a.nota?`<span class="nota">${n(a.nota)}</span>`:""}
        <span class="det">${n(a.detalle||a.desc||"")}</span>
      </button>`).join(""),e.querySelectorAll(".carta").forEach(a=>{let r=null;a.onpointerdown=o=>{this.movil&&o.pointerType==="touch"&&r===null&&(r=o.pointerId,a.setPointerCapture(r))},a.onpointerup=o=>{o.pointerId===r&&(r=null,a.contains(document.elementFromPoint(o.clientX,o.clientY))&&this.elegir(a.dataset.id))},a.onpointercancel=a.onlostpointercapture=o=>{o.pointerId===r&&(r=null)},a.onclick=o=>{var c;this.movil&&(o.pointerType==="touch"||(c=o.sourceCapabilities)!=null&&c.firesTouchEvents)||this.elegir(a.dataset.id)}});const s=vt("bandeja");s.classList.remove("oculto","sale"),s.style.animation="none",s.offsetWidth,s.style.animation="",this.bloqueo=!1,this.abiertaT=performance.now()}fin(){const t=this.sim.informe(),e=t.resultado==="victoria";let n=0;try{n=Number(localStorage.getItem("orbita9-mejor")||0),t.puntos>n&&(n=t.puntos,localStorage.setItem("orbita9-mejor",String(n)),t.record=!0)}catch{}const s=t.porOleada.map(o=>`<tr><td>${o.n}</td><td>${o.bajas}</td><td>${o.dano}</td></tr>`).join(""),a=Object.entries(t.armas).map(([o,c])=>`${Jn[o].nombre} ${c}`).join(" · "),r=vt("fin");r.className=`pantalla ${e?"victoria":"derrota"}`,r.innerHTML=`<div class="caja-titulo" style="max-width:820px">
      <div class="sub">${e?"MISIÓN CUMPLIDA":"FIN DEL VIAJE"}</div>
      <h2>${e?"VICTORIA · LA MATRIZ CAYÓ":`DERROTA · LLEGASTE A LA OLEADA ${t.oleada}`}</h2>
      <div class="fin-grid">
        <div><b>${t.puntos}</b><span>PUNTOS${t.record?" · ¡RÉCORD!":""}</span></div><div><b>${t.totalBajas}</b><span>ENEMIGOS DESTRUIDOS</span></div>
        <div><b>${Wr(t.tiempo)}</b><span>TIEMPO</span></div><div><b>${t.nivel}</b><span>NIVEL</span></div>
        <div><b>${t.oleada}/${Es}</b><span>OLEADA</span></div><div><b>${t.esquives}</b><span>ESQUIVES</span></div>
        <div><b>${t.danoRecibido}</b><span>DAÑO RECIBIDO</span></div><div><b>${n}</b><span>MEJOR PUNTAJE</span></div>
      </div>
      <p class="fin-armas">Armas: ${a}</p>
      <p class="nota">Escenarios superados: ${t.escenarios} · Bajas: ${t.bajas.dron} centinelas · ${t.bajas.enjambre} avispas · ${t.bajas.asteroide} bastiones · ${t.bajas.interceptor} orbes · ${t.bajas.nodriza} matrices · ${Lx(t.bajas)} otros (minas, jefes y criaturas de otros mapas)</p>
      <table class="fin-tabla"><tr><th>Oleada</th><th>Bajas</th><th>Daño recibido</th></tr>${s}</table>
      <div class="fin-botones"><button id="f-jugar" class="b-gran">↻ JUGAR DE NUEVO</button><button id="f-json">⬇ Informe (JSON)</button></div></div>`,Mu(t.puntos,r.querySelector(".fin-botones")),vt("f-jugar").onclick=()=>this.alReiniciar&&this.alReiniciar(),vt("f-json").onclick=()=>{const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),o.download="informe-orbita9.json",o.click()}}actualizar(t){this.sim.eligiendo&&vt("bandeja").classList.contains("oculto")&&!this.bloqueo&&this.mostrarMejoras(),this.mapa.actualizar(t),this.acum+=t,this.acum>=.08&&(this.acum=0,this.dibujar())}dibujar(){const t=this.sim,e=t.jugador,n=Math.max(0,e.hp)/e.hpMax,s=vt("h-vida");s.style.width=`${n*100}%`,s.style.background=n>.66?"#00f0ff":n>.33?"#ffd400":"#ff3b5c",vt("h-hp").textContent=Math.ceil(e.hp),vt("h-nivel").textContent=`${t.nave.nombre.toUpperCase()} · NIVEL ${e.nivel} · ETAPA ${t.etapa()}`,vt("h-xp").style.width=`${e.xp/e.xpSig*100}%`,vt("h-escenario").textContent=t.escenario.nombre,vt("h-oleada").textContent=`OLEADA ${t.oleada}/${Es}`,vt("h-tiempo").textContent=Wr(t.tiempo);const a=vt("jefe-caja");if(a.classList.toggle("oculto",!t.jefe),t.jefe){const h=a.firstElementChild,d=(t.jefe.def.nombre||"JEFE").toUpperCase();h.textContent!==d&&(h.textContent=d)}t.jefe&&(vt("h-jefe").style.width=`${Math.max(0,t.jefe.hp/t.jefe.hpMax*100)}%`);const r=e.cd.repulsor>.2?Wr(Math.ceil(e.cd.repulsor)):"listo",o=Object.entries(e.armas).map(([h,d])=>`<div class="arma" style="--c:${Jn[h].css}"><b>${Jn[h].icono}</b><small>${Jn[h].nombre} ${h==="repulsor"?r:d}</small></div>`).join("");o!==this.armasHtml&&(vt("armas").innerHTML=o,this.armasHtml=o);const c=t.energia(),l=Array.from({length:c.maximo},(h,d)=>`<i class="${d<c.cargas?"on":"rec"}"></i>`).join("");vt("cargas").dataset.h!==l&&(vt("cargas").innerHTML=l,vt("cargas").dataset.h=l),vt("lab").classList.contains("oculto")||this.pintarLab(c)}pintarLab(t){const e=this.sim,n=e.jugador;this.grafo.actualizar(n.automata.estado);const s=n.automata.eventosActivos();vt("sel-info").innerHTML=`Estado: <b style="color:${Zl[n.automata.estado]}">${n.automata.estado}</b> · vida <b>${Math.ceil(n.hp)}</b>/${n.hpMax}<br>Eventos habilitados: ${s.join(", ")||"—"}`;const a=Array.from({length:t.maximo},(c,l)=>`<i class="${l<t.cargas?"libre":"riel"}"></i>`).join("");vt("fichas").dataset.h!==a&&(vt("fichas").innerHTML=a,vt("fichas").dataset.h=a),vt("marcado").innerHTML=`M = (Carga <b>${t.cargas}</b>, Recargando <b>${t.recargando}</b>)<br>Carga + Recargando = ${t.cargas} + ${t.recargando} = <b class="${t.invariante?"lima":"mag"}">${t.cargas+t.recargando}</b> = C ${t.invariante?"✔":"✘"}`;const r=c=>`<span class="${e.red.habilitada(c)?"si":"no"}">${c} ${e.red.habilitada(c)?"✔":"✘"}</span>`;vt("trans").innerHTML=r("t_esquivar")+r("t_recargar");const o={};for(const c of e.enemigos){const l=`${c.def.nombre}: ${c.automata.estado}`;o[l]=(o[l]||0)+1}vt("enem").innerHTML=Object.entries(o).map(([c,l])=>`${c} × <b>${l}</b>`).join("<br>")||"—"}}class Ix{constructor(){this.ctx=null,this.silencio=!1,this.ultimo={}}iniciar(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.maestro=this.ctx.createGain(),this.maestro.gain.value=.28,this.maestro.connect(this.ctx.destination);const t=this.ctx.sampleRate;this.ruido=this.ctx.createBuffer(1,t,t);const e=this.ruido.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1;this.zumbido()}catch{this.ctx=null}}alternar(){return this.silencio=!this.silencio,this.maestro&&(this.maestro.gain.value=this.silencio?0:.28),this.silencio}zumbido(){const t=this.ctx.createOscillator(),e=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.value=55,e.type="sine",e.frequency.value=55.7,n.gain.value=.06,t.connect(n),e.connect(n),n.connect(this.maestro),t.start(),e.start()}nota(t,e,n,s="sine",a=.3,r=0){const o=this.ctx,c=o.currentTime+r,l=o.createOscillator(),h=o.createGain();l.type=s,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),h.gain.setValueAtTime(a,c),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h),h.connect(this.maestro),l.start(c),l.stop(c+n+.02)}soplo(t,e=.3,n=800){const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.ruido;const o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(80,a+t);const c=s.createGain();c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(.001,a+t),r.connect(o),o.connect(c),c.connect(this.maestro),r.start(a),r.stop(a+t)}tocar(t,e){if(!this.ctx||this.silencio)return;const n=performance.now();if(!(n-(this.ultimo[t]||0)<45))switch(this.ultimo[t]=n,t){case"laser":this.nota(1500,500,.1,"square",.07);break;case"pulso":this.nota(300,70,.4,"sawtooth",.2),this.soplo(.25,.12,2500);break;case"riel":this.nota(120,40,.5,"sawtooth",.35),this.nota(2400,300,.25,"square",.1),this.soplo(.4,.25,4e3);break;case"explosion":e==="nodriza"||e==="coloso"?(this.soplo(1.8,.7,1200),this.nota(90,25,1.6,"sawtooth",.4)):this.soplo(e==="asteroide"?.5:.28,.35,1800);break;case"emp":this.nota(900,200,.3,"triangle",.18);break;case"falla":this.nota(400,60,.7,"sawtooth",.3),this.soplo(.5,.25,3e3);break;case"construir":this.nota(440,880,.12,"triangle",.25),this.nota(880,1320,.14,"triangle",.2,.1);break;case"vender":this.nota(660,330,.18,"triangle",.22);break;case"oleada":this.nota(110,220,.9,"sawtooth",.28),this.nota(165,330,.9,"sawtooth",.2,.15);break;case"ok":this.nota(520,780,.16,"triangle",.22),this.nota(780,1040,.2,"triangle",.2,.12);break;case"onda":this.nota(80,400,.6,"sawtooth",.35),this.soplo(.7,.4,3e3);break;case"esquive":this.nota(300,1200,.18,"sawtooth",.18),this.soplo(.15,.15,5e3);break;case"nivel":[440,660,880].forEach((s,a)=>this.nota(s,s*1.5,.25,"triangle",.22,a*.09));break;case"recoger":this.nota(900+Math.random()*300,1400,.06,"sine",.08);break;case"carga":this.nota(500,900,.1,"triangle",.12);break;case"jefe":this.nota(70,40,1.4,"sawtooth",.4),this.nota(75,45,1.4,"square",.15);break;case"error":this.nota(200,120,.2,"square",.15);break;case"golpe":this.nota(140,50,.3,"sawtooth",.35);break;case"victoria":[523,659,784,1046].forEach((s,a)=>this.nota(s,s,.35,"triangle",.25,a*.15));break;case"derrota":[392,330,262,196].forEach((s,a)=>this.nota(s,s*.9,.5,"sawtooth",.25,a*.22));break}}}const Ne=i=>document.getElementById(i),Jh=document.querySelectorAll('input[name="modo"]'),Zh=matchMedia("(orientation: portrait)");function uc(i){document.documentElement.dataset.modo=i;for(const t of Jh)t.checked=t.value===i;Ne("b-jugar").disabled=i==="celular"&&Zh.matches}uc(matchMedia("(pointer: coarse)").matches?"celular":"computador");for(const i of Jh)i.onchange=()=>uc(i.value);Zh.addEventListener("change",()=>uc(document.documentElement.dataset.modo));const Qa=new Ix;let vi=new th({semilla:Date.now()%1e5+1}),an;const is=new Ex(Ne("escena"),vi,{sonido:(i,t)=>Qa.tocar(i,t),alGolpe:()=>an&&an.destello()});an=new Dx(vi,is,Qa);window.__orbita={sim:vi,escena:is,hud:an};function Ux(){vi=new th({semilla:Date.now()%1e5+1}),is.vincular(vi),an.vincular(vi),Ne("b-pausa").textContent="⏸",Ne("fin").className="pantalla oculto",window.__orbita={sim:vi,escena:is,hud:an}}an.alReiniciar=Ux;try{const i=Number(localStorage.getItem("orbita9-mejor")||0);i&&(Ne("mejor").textContent=`Tu mejor puntaje: ${i}`)}catch{}yu();const Nx=ru();let Kh=!1;const Qh=document.documentElement,tu=document.fullscreenEnabled&&typeof Qh.requestFullscreen=="function";Ne("opcion-pantalla").hidden=Ne("b-pantalla").hidden=!tu;async function eu(){try{document.fullscreenElement?await document.exitFullscreen():await Qh.requestFullscreen()}catch{an.pista("El navegador no permitió la pantalla completa.",3e3)}}Ne("b-pantalla").onclick=eu;document.addEventListener("fullscreenchange",()=>{const i=document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa";Ne("b-pantalla").setAttribute("aria-label",i),Ne("b-pantalla").title=i});Ne("b-jugar").onclick=()=>{_u()&&(an.pista(""),an.movil&&(tu&&Ne("pedir-pantalla").checked&&!document.fullscreenElement&&eu(),is.setBloom(!1),Ne("b-bloom").style.opacity=.45),Qa.iniciar(),Ne("titulo").classList.add("oculto"),Ne("hud").classList.remove("oculto"),Kh=!0,Nx(Ne("alias").value))};window.addEventListener("pointerdown",()=>Qa.iniciar(),{once:!0});let Kl=performance.now();function nu(i){const t=Math.min(.1,(i-Kl)/1e3);Kl=i,Kh&&(an.sim.avanzar(t),an.actualizar(t)),is.actualizar(t),requestAnimationFrame(nu)}requestAnimationFrame(nu);
