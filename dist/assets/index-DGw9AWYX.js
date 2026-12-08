(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();class Yr{constructor(t){this.modelo=t,this.nombre=t.nombre,this.delta=new Map;for(const[e,n,s]of t.transiciones)this.delta.set(`${e}|${n}`,s);this.estado=t.inicial,this.historial=[]}eventosActivos(t=this.estado){return this.modelo.eventos.map(e=>e.id).filter(e=>this.delta.has(`${t}|${e}`))}puede(t,e=this.estado){return this.delta.has(`${e}|${t}`)}siguiente(t,e=this.estado){return this.delta.get(`${e}|${t}`)}ejecutar(t){const e=this.delta.get(`${this.estado}|${t}`);if(e===void 0)throw new Error(`δ(${this.estado}, ${t}) no está definida`);return this.historial.push({evento:t,de:this.estado,a:e}),this.estado=e,e}esMarcado(t=this.estado){return this.modelo.marcados.includes(t)}esControlable(t){const e=this.modelo.eventos.find(n=>n.id===t);return!!e&&e.controlable}codigo(t){const e=this.modelo.eventos.find(n=>n.id===t);return e?e.codigo:t}palabra(){return this.historial.map(t=>this.codigo(t.evento)).join("")}reiniciar(){this.estado=this.modelo.inicial,this.historial=[]}acepta(t){let e=this.modelo.inicial;for(const n of t){const s=this.modelo.eventos.find(a=>a.codigo===n);if(!s)return!1;const r=this.delta.get(`${e}|${s.id}`);if(r===void 0)return!1;e=r}return this.modelo.marcados.includes(e)}}class Jr{constructor(t){this.modelo=t,this.lugares=t.lugares,this.transiciones=t.transiciones,this.pre=t.pre,this.post=t.post,this.A=this.post.map((e,n)=>e.map((s,r)=>s-this.pre[n][r])),this.k=this.lugares.map(e=>e.k),this.estricta=this.lugares.map(e=>e.capacidad==="estricta"),this.M0=this.lugares.map(e=>e.m0),this.M=[...this.M0],this.historial=[]}indiceT(t){if(typeof t=="number")return t;const e=this.transiciones.findIndex(n=>n.id===t||n.nombre===t);if(e<0)throw new Error(`transición desconocida: ${t}`);return e}indiceP(t){const e=this.lugares.findIndex(n=>n.id===t||n.nombre===t);if(e<0)throw new Error(`lugar desconocido: ${t}`);return e}habilitadaEn(t,e){const n=this.indiceT(e);for(let s=0;s<t.length;s++)if(t[s]<this.pre[n][s]||this.estricta[s]&&t[s]!==1/0&&t[s]+this.A[n][s]>this.k[s])return!1;return!0}habilitada(t){return this.habilitadaEn(this.M,t)}habilitadasEn(t){return this.transiciones.map((e,n)=>n).filter(e=>this.habilitadaEn(t,e))}habilitadas(){return this.habilitadasEn(this.M)}motivoBloqueo(t){const e=this.indiceT(t);for(let n=0;n<this.M.length;n++)if(this.M[n]<this.pre[e][n])return{lugar:this.lugares[n].nombre,tipo:"falta_token",falta:this.pre[e][n]-this.M[n]};for(let n=0;n<this.M.length;n++)if(this.estricta[n]&&this.M[n]+this.A[e][n]>this.k[n])return{lugar:this.lugares[n].nombre,tipo:"capacidad"};return null}siguienteMarcado(t,e){const n=this.indiceT(e),s=this.transiciones.map((r,a)=>a===n?1:0);return t.map((r,a)=>r+s.reduce((o,c,l)=>o+this.A[l][a]*c,0))}disparar(t){const e=this.indiceT(t);if(!this.habilitada(e)){const s=this.motivoBloqueo(e);throw new Error(`${this.transiciones[e].nombre} no está habilitada${s?` (${s.lugar})`:""}`)}const n=this.M;return this.M=this.siguienteMarcado(this.M,e),this.historial.push({transicion:this.transiciones[e].nombre,antes:n,despues:this.M}),this.M}conflictos(){const t=this.habilitadas(),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){const r=this.lugares.filter((a,o)=>this.pre[t[n]][o]>0&&this.pre[t[s]][o]>0).map(a=>a.nombre);r.length&&e.push({t1:this.transiciones[t[n]].nombre,t2:this.transiciones[t[s]].nombre,lugares:r})}return e}esMuertoEn(t){return this.habilitadasEn(t).length===0}esMuerto(){return this.esMuertoEn(this.M)}marcado(){const t={};return this.lugares.forEach((e,n)=>{t[e.nombre]=this.M[n]}),t}reiniciar(t=this.M0){this.M=[...t],this.historial=[]}}class Zh{constructor(){this.ahora=0,this.cola=[],this.contador=0,this.pausado=!1,this.velocidad=1,this.manejador=null}_menor(t,e){return t.t<e.t||t.t===e.t&&t.n<e.n}programar(t,e){const n={t,n:this.contador++,evento:e},s=this.cola;s.push(n);let r=s.length-1;for(;r>0;){const a=r-1>>1;if(!this._menor(s[r],s[a]))break;[s[r],s[a]]=[s[a],s[r]],r=a}return n}programarEn(t,e){return this.programar(this.ahora+t,e)}proximo(){return this.cola.length?this.cola[0].t:1/0}_sacar(){const t=this.cola,e=t[0],n=t.pop();if(t.length){t[0]=n;let s=0;for(;;){const r=2*s+1,a=r+1;let o=s;if(r<t.length&&this._menor(t[r],t[o])&&(o=r),a<t.length&&this._menor(t[a],t[o])&&(o=a),o===s)break;[t[s],t[o]]=[t[o],t[s]],s=o}}return e}avanzar(t){if(this.pausado||t<=0)return 0;const e=this.ahora+t;let n=0;for(;this.cola.length&&this.cola[0].t<=e;){const s=this._sacar();this.ahora=s.t,typeof s.evento=="function"?s.evento(this.ahora):this.manejador&&this.manejador(s.evento,this.ahora),n++}return this.ahora=e,n}pausar(){this.pausado=!0}reanudar(){this.pausado=!1}alternarPausa(){return this.pausado=!this.pausado,this.pausado}setVelocidad(t){this.velocidad=t}}class Kh{constructor(t=1){this.estado=t>>>0}siguiente(){this.estado=this.estado+1831565813>>>0;let t=this.estado;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}entero(t,e){return t+Math.floor(this.siguiente()*(e-t+1))}exponencial(t){return-Math.log(1-this.siguiente())*t}elegir(t){return t[this.entero(0,t.length-1)]}}const ys=(i,t,e)=>({id:i,codigo:t,controlable:e,observable:!0}),Fa={nombre:"Nave",estados:["Intacta","Danada","Critica","Destruida"],inicial:"Intacta",marcados:["Intacta"],eventos:[ys("golpe","G",!1),ys("curar","C",!0)],transiciones:[["Intacta","golpe","Danada"],["Danada","golpe","Critica"],["Critica","golpe","Destruida"],["Danada","curar","Intacta"],["Critica","curar","Danada"]]},Qh={nombre:"Enemigo",estados:["Persiguiendo","Aturdido","Destruido"],inicial:"Persiguiendo",marcados:["Destruido"],eventos:[ys("aturdir","U",!1),ys("recuperar","V",!1),ys("destruir","K",!1)],transiciones:[["Persiguiendo","aturdir","Aturdido"],["Aturdido","recuperar","Persiguiendo"],["Persiguiendo","destruir","Destruido"],["Aturdido","destruir","Destruido"]]};function Zr(i=2){return{nombre:`Esquive (C=${i})`,lugares:[{id:"p1",nombre:"Carga",m0:i,k:i,capacidad:"estricta"},{id:"p2",nombre:"Recargando",m0:0,k:i,capacidad:"estricta"}],transiciones:[{id:"t1",nombre:"t_esquivar"},{id:"t2",nombre:"t_recargar"}],pre:[[1,0],[0,1]],post:[[0,1],[1,0]]}}const tu={radio:53},Is=1/60,eu=40,Ss=8,Fn={hp:100,velocidad:12,iman:5.5,radio:.9,invulnerable:.7},On={distancia:9,duracion:.22,invulnerable:.45,recarga:3.2,cargas:2,maxCargas:4},ui={laser:{id:"laser",nombre:"Láser",css:"#00f0ff",icono:"⚡",desc:"Dispara solo al enemigo más cercano."},pulso:{id:"pulso",nombre:"Pulso",css:"#ff2bd6",icono:"◎",desc:"Onda alrededor de ti que empuja y daña."},orbitas:{id:"orbitas",nombre:"Órbitas",css:"#c6ff00",icono:"✦",desc:"Esferas que giran y golpean al contacto."},repulsor:{id:"repulsor",nombre:"Repulsor",css:"#4de8ff",icono:"◍",desc:"Con 8 enemigos a 18 unidades o menos, lanza una onda. Cerca golpea por 6 y empuja más fuerte."},riel:{id:"riel",nombre:"Riel",css:"#ffd400",icono:"➤",desc:"Disparo que atraviesa a todos en línea."}},hc=5,Bn={laser:(i,t)=>({cada:.55/(1+.14*(i-1))/t.cadencia,balas:1+Math.floor((i-1)/2),dano:(9+3*(i-1))*t.dano,vel:34,rango:24}),pulso:(i,t)=>({cada:Math.max(1.4,3.2-.35*(i-1))/t.cadencia,radio:5.5+.9*(i-1),dano:(12+5*(i-1))*t.dano,empuje:4+i}),orbitas:(i,t)=>({cantidad:i+1,radio:4.2+.2*i,vel:2.6+.15*i,dano:(7+2.5*(i-1))*t.dano,golpe:.45}),repulsor:(i,t)=>({cada:(6.5-.6*(i-1))/t.cadencia,radio:18+1.5*(i-1),minimo:Math.max(5,9-i),dano:6+2*(i-1),empuje:5+1.2*i}),riel:(i,t)=>({cada:Math.max(1.5,3.4-.4*(i-1))/t.cadencia,dano:(45+18*(i-1))*t.dano,ancho:1.3,largo:40})},Ye={dron:{id:"dron",nombre:"Centinela",hp:14,vel:6.4,dano:8,xp:1,radio:.8,color:16726832},enjambre:{id:"enjambre",nombre:"Avispa",hp:6,vel:9.2,dano:5,xp:1,radio:.55,color:16747034},asteroide:{id:"asteroide",nombre:"Bastión",hp:95,vel:3.4,dano:18,xp:4,radio:1.9,color:11554303,divide:3},interceptor:{id:"interceptor",nombre:"Orbe",hp:36,vel:5.2,dano:6,xp:3,radio:1,color:9403391,distancia:15,dispara:{cada:2.3,vel:15,dano:10}},nodriza:{id:"nodriza",nombre:"La Matriz",hp:3400,vel:2.4,dano:24,xp:40,radio:3.6,color:16719701,jefe:!0,canones:{n:4,fase:Math.PI/4,radio:2.6},invoca:{cada:5.5,cantidad:4},rafaga:{cada:4.2,balas:14,vel:13,dano:9}},fragmentador:{id:"fragmentador",nombre:"Fragmentador",hp:75,vel:3,dano:14,xp:4,radio:1.7,color:16747034,divide:3,divideTipo:"fragmento"},fragmento:{id:"fragmento",nombre:"Fragmento",hp:8,vel:8,dano:5,xp:1,radio:.5,color:16747034},perforador:{id:"perforador",nombre:"Perforador",hp:42,vel:5,dano:14,xp:3,radio:1.2,color:16758784,embiste:{alcance:15,aviso:.7,vel:20,dur:.6,espera:2.4}},medusa:{id:"medusa",nombre:"Medusa gravitacional",hp:85,vel:2.6,dano:10,xp:4,radio:1.7,color:15259903,gravedad:{radio:13,fuerza:3.5}},centinelaM:{id:"centinelaM",nombre:"Centinela minero",hp:60,vel:0,dano:8,xp:4,radio:1.5,color:16738842,fijo:!0,dispara:{cada:2.6,vel:16,dano:9,alcance:30}},gusano:{id:"gusano",nombre:"Gusano de obsidiana",hp:90,vel:5.2,dano:12,xp:5,radio:1.1,color:16730666,cuerpo:{n:5,paso:1.5,radio:.9}},sembrador:{id:"sembrador",nombre:"Sembrador de minas",hp:75,vel:3.4,dano:10,xp:5,radio:1.7,color:16764992,distancia:16,mina:{cada:3.2,vida:14,dano:12,radio:1.5,arma:.9,max:14}},coloso:{id:"coloso",nombre:"Coloso de obsidiana",hp:3400,vel:2,dano:26,xp:45,radio:4.2,color:16747034,jefe:!0,canones:{n:6,fase:Math.PI/6,radio:3.6},invoca:{cada:6.5,cantidad:4,tipo:"fragmento"},rafaga:{cada:4.6,balas:12,vel:12,dano:11}},mantenimiento:{id:"mantenimiento",nombre:"Dron de mantenimiento",hp:30,vel:5.4,dano:9,xp:2,radio:1,color:16756768,repara:{radio:8,ritmo:5}},soldador:{id:"soldador",nombre:"Soldador",hp:26,vel:6,dano:12,xp:3,radio:.95,color:7000319,embiste:{alcance:11,aviso:.55,vel:17,dur:.45,espera:2}},torretaS:{id:"torretaS",nombre:"Torreta de seguridad",hp:70,vel:0,dano:8,xp:4,radio:1.4,color:3193087,fijo:!0,dispara:{cada:2.4,vel:17,dano:8,alcance:30,doble:!0}},carguero:{id:"carguero",nombre:"Carguero blindado",hp:170,vel:3,dano:20,xp:6,radio:1.9,color:16762912,divide:3,divideTipo:"dron"},arana:{id:"arana",nombre:"Araña de cables",hp:32,vel:7,dano:10,xp:3,radio:.9,color:4237567,zigzag:{amp:.9,freq:5.5}},escudero:{id:"escudero",nombre:"Escudero",hp:60,vel:4.2,dano:10,xp:4,radio:1.1,color:4901119,escudo:{arco:Math.PI*.85,reduce:.25}},guardian:{id:"guardian",nombre:"Guardián de la Estación",hp:3400,vel:1.8,dano:26,xp:45,radio:4,color:2793727,jefe:!0,canones:{n:4,fase:0,radio:3.9},invoca:{cada:6,cantidad:3,tipo:"mantenimiento"},rafaga:{cada:4.4,balas:16,vel:12,dano:10}},larva:{id:"larva",nombre:"Larva",hp:10,vel:4.6,dano:5,xp:1,radio:.7,color:16738976,grupo:4},zangano:{id:"zangano",nombre:"Zángano",hp:8,vel:10,dano:6,xp:1,radio:.6,color:16722517,zigzag:{amp:.6,freq:8}},escupidor:{id:"escupidor",nombre:"Escupidor",hp:45,vel:4,dano:8,xp:3,radio:1.2,color:16726666,distancia:14,dispara:{cada:2.6,vel:10,dano:9}},acorazado:{id:"acorazado",nombre:"Acorazado",hp:150,vel:3.2,dano:16,xp:5,radio:1.6,color:16738960,divide:2,divideTipo:"larva"},tejedor:{id:"tejedor",nombre:"Tejedor",hp:40,vel:4.8,dano:9,xp:4,radio:1,color:16730768,red:{radio:9,lentitud:.6}},incubadora:{id:"incubadora",nombre:"Incubadora",hp:85,vel:2.6,dano:8,xp:5,radio:1.6,color:16726648,incuba:{cada:4.5,cantidad:2,tipo:"larva",max:14}},reina:{id:"reina",nombre:"Reina del Enjambre",hp:3600,vel:2,dano:26,xp:48,radio:4.4,color:16726648,jefe:!0,canones:{n:4,fase:Math.PI/4,radio:3.8},invoca:{cada:5.5,cantidad:5,tipo:"zangano"},rafaga:{cada:4.6,balas:14,vel:12,dano:10}}},nu=1200,iu=i=>Math.max(.2,.85-.08*i);function su(i,t="nexo"){if(t==="enjambre"){const n=[["larva",10]];return i>=2&&n.push(["zangano",5]),i>=3&&n.push(["escupidor",2.5]),i>=4&&n.push(["acorazado",2.5]),i>=5&&n.push(["tejedor",1.6]),i>=6&&n.push(["incubadora",1.5]),n}const e=[["dron",10]];return i>=2&&e.push(["enjambre",5]),t==="obsidiana"?(i>=2&&e.push(["fragmentador",2.5]),i>=3&&e.push(["perforador",3]),i>=4&&e.push(["medusa",1.5]),i>=5&&e.push(["centinelaM",1.3],["gusano",1.6]),i>=6&&e.push(["sembrador",1.6]),e):t==="estacion"?(i>=2&&e.push(["mantenimiento",4]),i>=3&&e.push(["soldador",4],["escudero",3]),i>=4&&e.push(["torretaS",1.8]),i>=5&&e.push(["carguero",2.2]),i>=6&&e.push(["arana",3]),e):(i>=3&&e.push(["asteroide",2+i*.2]),i>=4&&e.push(["interceptor",3]),e)}const uc={centinelaM:3,medusa:3,sembrador:3,gusano:3,perforador:8,mantenimiento:6,soldador:8,torretaS:3,carguero:4,escudero:8,arana:10,escupidor:6,acorazado:6,tejedor:3,incubadora:3},$n={hp:.8,aparicion:.9,adelanto:3,jefe:2,dano:.2,rafaga:10,minIntervalo:.12},fc=i=>({hp:1+$n.hp*i,jefe:1+$n.jefe*i,dano:1+$n.dano*i,aparicion:1+$n.aparicion*i}),Us=(i,t=0,e=1)=>Math.round((6+2*i)*(.4+.6*e)*(1+.5*t)),Ns=[{id:"centella",nombre:"Centella",rol:"Equilibrada",nota:"Láser rápido. Ideal para empezar.",hp:100,vel:1,iman:1,dano:1,cadencia:1,regen:0,esquives:2,armas:{laser:1},paleta:{glow:61695,ala:16722902,acento:16765952,cuerpo:659504}},{id:"vanguardia",nombre:"Vanguardia",rol:"Tanque",nota:"Más vida y repara el casco. Empieza con Pulso.",hp:150,vel:.9,iman:1,dano:1.05,cadencia:1,regen:.5,esquives:2,armas:{pulso:2,laser:1},paleta:{glow:16747034,ala:16734746,acento:16765952,cuerpo:2757640}},{id:"espectro",nombre:"Espectro",rol:"Veloz",nota:"Muy rápida, 3 esquives y Riel. Poca vida.",hp:85,vel:1.22,iman:1.2,dano:1,cadencia:1.1,regen:0,esquives:3,armas:{riel:2,laser:2},paleta:{glow:8060828,ala:2817948,acento:16777215,cuerpo:535068}},{id:"colmena",nombre:"Colmena",rol:"Orbital",nota:"Aros que giran a tu alrededor, imán grande.",hp:120,vel:1.05,iman:1.6,dano:1.05,cadencia:1,regen:.3,esquives:2,armas:{orbitas:3,laser:1},paleta:{glow:16734900,ala:11555071,acento:16769264,cuerpo:2755114}}],dc=i=>Ns[(i%Ns.length+Ns.length)%Ns.length],Oa={elecciones:2,armaMax:3},Kr=240,Ba={lentitud:1,suavidad:8,guardia:.45},pc={salida:.9,entrada:.9,cuenta:3,limpieza:14},zs=53,ru=1.7;function Fs(i,t,e,n,s,r,a){const o=Math.hypot(n-t,s-e),c=Math.max(2,Math.round(o/(r*ru))+1),l=[];for(let h=0;h<c;h++)l.push({g:i,tipo:a,x:+(t+(n-t)*h/(c-1)).toFixed(2),z:+(e+(s-e)*h/(c-1)).toFixed(2),r});return l}const yn=(i,t,e,n,s)=>({g:i,tipo:t,x:+(Math.cos(e*Math.PI/180)*n).toFixed(2),z:+(Math.sin(e*Math.PI/180)*n).toFixed(2),r:s}),Os=[{id:"nexo",nombre:"NEXO DIGITAL",jefe:"nodriza",radio:zs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[],visual:{fondo:197389,niebla:.0105,ambiente:[3820186,1.1],sol:[7129599,.7],suelo:461602,rejilla:[8006298,2105450,.2],borde:16722902,bordeJefe:16726832,pilares:[61695,16722902],acento:"#ff2bd6"}},{id:"obsidiana",nombre:"CINTURÓN DE OBSIDIANA",jefe:"coloso",radio:zs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[{g:"A",tipo:"roca",x:-28,z:-16,r:4.4},{g:"A",tipo:"roca",x:-23.5,z:-19.8,r:2.8},{g:"B",tipo:"roca",x:27,z:-24,r:4},{g:"B",tipo:"roca",x:31.5,z:-20,r:2.6},{g:"C",tipo:"roca",x:34,z:14,r:4.6},{g:"C",tipo:"roca",x:30,z:19,r:2.8},{g:"D",tipo:"roca",x:-8,z:32,r:4.2},{g:"D",tipo:"roca",x:-14,z:29,r:3},{g:"E",tipo:"roca",x:-32,z:17,r:3.6},{g:"F",tipo:"roca",x:6,z:-38,r:3.4}],visual:{fondo:328714,niebla:.0095,ambiente:[8025752,1.5],sol:[12101887,.75],suelo:4867680,rejilla:null,borde:9071816,bordeJefe:16726832,pilares:[9071816,5917320],acento:"#9a7ad8",roca:9077920,rocaFondo:1644066}},{id:"estacion",nombre:"ESTACIÓN ABANDONADA",jefe:"guardian",radio:zs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[...Fs("W1",-27,-9,-27,9,2,"modulo"),...Fs("W2",20,-28,32,-22,2,"modulo"),...Fs("W3",-18,28,-6,36,2,"modulo"),...Fs("W4",24,24,34,12,2,"modulo"),{g:"M1",tipo:"soporte",x:0,z:-36,r:3},{g:"M2",tipo:"soporte",x:-34,z:-24,r:3},{g:"M3",tipo:"soporte",x:14,z:40,r:3},{g:"M4",tipo:"soporte",x:38,z:-4,r:3}],visual:{fondo:263690,niebla:.01,ambiente:[9083576,1.5],sol:[13162751,.7],suelo:16777215,rejilla:null,borde:2783948,bordeJefe:16726832,pilares:[2783948,14195242],acento:"#d89a2a",luces:[2783948,14195242]}},{id:"enjambre",nombre:"NÚCLEO DEL ENJAMBRE",jefe:"reina",radio:zs,inicio:{x:0,z:0},aparicion:{distancia:30,jefe:26,libre:2},obstaculos:[yn("P1","hex",15,31,3.4),yn("P2","hex",75,31,3.4),yn("P3","hex",135,31,3.4),yn("P4","hex",195,31,3.4),yn("P5","hex",255,31,3.4),yn("P6","hex",315,31,3.4),yn("N1","nodo",45,38,4.6),yn("N2","nodo",165,38,4.6),yn("N3","nodo",285,38,4.6)],visual:{fondo:459528,niebla:.0105,ambiente:[9067138,1.5],sol:[16751304,.55],suelo:16777215,rejilla:null,borde:12592218,bordeJefe:16726832,pilares:[12592218,9050736],acento:"#e0306a",hex:8014448,energia:13641834}}],Qr=i=>Os[(i%Os.length+Os.length)%Os.length];function Bs(i,t,e,n=0){for(const s of i.obstaculos)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}class au{constructor(){this.h=new Map}on(t,e){this.h.has(t)||this.h.set(t,[]),this.h.get(t).push(e)}emit(t,e){(this.h.get(t)||[]).forEach(n=>n(e))}}const ti=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);class jl extends au{constructor({semilla:t=1}={}){super(),this.rng=new Kh(t),this.reloj=new Zh,this.reloj.manejador=e=>this.atender(e),this.fase="jugando",this.escIdx=0,this.escenario=Qr(0),this.escenariosCompletados=0,this.fd=fc(0),this.minas=[],this.escalaTiempo=1,this.t0=0,this.cierre=null,this.transicion=null,this.tAbs=0,this.pausado=!1,this.velocidad=1,this.acum=0,this.sigId=1,this.registro=[],this.jugador={x:0,z:0,dir:0,hp:Fn.hp,hpMax:Fn.hp,nivel:1,xp:0,xpSig:Us(1),inv:0,dash:{t:0,dx:0,dz:1},mods:{vel:1,iman:1,dano:1,cadencia:1,regen:0},armas:{laser:1},cd:{laser:.2,pulso:1.5,riel:2},orbAng:0,automata:new Yr(Fa)},this.cargasMax=On.cargas,this.red=new Jr(Zr(this.cargasMax)),this.previo=null,this.heredadas=new Set,this.enemigos=[],this.gemas=[],this.balas=[],this.balasE=[],this.opciones=[],this.pendientes=0,this.entrada={x:0,z:0},this.oleada=0,this.jefe=null,this.jefeFinal=!1,this.stats={bajas:{dron:0,enjambre:0,asteroide:0,interceptor:0,nodriza:0,coloso:0,fragmentador:0,fragmento:0,perforador:0,medusa:0,centinelaM:0,gusano:0,sembrador:0},danoRecibido:0,esquives:0,golpes:0,mejoras:[],porOleada:[]},this._ini={t:0,dano:0,bajas:0},this.reloj.programarEn(1.2,{k:"spawn"}),this.cambiarOleada(1),this.equiparNave(0)}get tiempo(){return this.reloj.ahora}get eligiendo(){return this.fase==="mejora"||this.fase==="transicion"&&!!this.transicion&&!!this.transicion.herencia&&this.opciones.length>0}get nave(){return dc(this.escIdx)}get activa(){return this.fase==="jugando"||this.fase==="mejora"}log(t,e="info"){this.registro.push({t:this.tiempo,texto:t,tipo:e}),this.registro.length>60&&this.registro.shift(),this.emit("log",{texto:t,tipo:e})}fx(t){this.emit("fx",t)}totalBajas(){return Object.values(this.stats.bajas).reduce((t,e)=>t+e,0)}energia(){const t=this.red.marcado();return{cargas:t.Carga,recargando:t.Recargando,maximo:this.cargasMax,invariante:t.Carga+t.Recargando===this.cargasMax}}pedirEsquive(){const t=this.jugador;if(!this.activa||t.dash.t>0||!this.red.habilitada("t_esquivar"))return!1;this.red.disparar("t_esquivar"),this.reloj.programarEn(On.recarga,{k:"recargar"});let e=this.entrada.x,n=this.entrada.z;Math.hypot(e,n)<.1&&(e=Math.sin(t.dir),n=Math.cos(t.dir));const s=Math.hypot(e,n)||1;return t.dash={t:On.duracion,dx:e/s,dz:n/s},t.inv=Math.max(t.inv,On.invulnerable),this.stats.esquives++,this.fx({tipo:"esquive",x:t.x,z:t.z}),!0}atender(t){if(t.k==="spawn")this.activa&&!this.cierre&&this.aparecer(),this.reloj.programarEn(this.rng.exponencial(Math.max($n.minIntervalo,iu(this.oleada+$n.adelanto*this.escenariosCompletados)/this.fd.aparicion)),{k:"spawn"});else if(t.k==="recargar")this.red.habilitada("t_recargar")&&(this.red.disparar("t_recargar"),this.fx({tipo:"carga"}));else if(t.k==="e"){const e=this.enemigos.find(n=>n.id===t.id);e&&e.automata.estado==="Aturdido"&&e.automata.ejecutar("recuperar")}}crear(t,e,n,s={}){const r=Ye[t],a=this.escenario.radio+8,o=Math.hypot(e,n);o>a&&(e*=a/o,n*=a/o);const c={id:this.sigId++,tipo:t,def:r,x:e,z:n,hp:s.hp??r.hp*this.fd.hp,hpMax:s.hp??r.hp*this.fd.hp,dano:r.dano*this.fd.dano,automata:new Yr(Qh),golpeOrb:0,t1:r.dispara?r.dispara.cada*this.rng.siguiente():r.mina?r.mina.cada*this.rng.siguiente():r.incuba?r.incuba.cada*this.rng.siguiente():0,t2:0,fx:0,fz:1,mini:!!s.mini,vx:0,vz:0};return r.embiste&&(c.pf={fase:"busca",t:0,dx:0,dz:1,cd:.2+this.rng.siguiente()*.8}),r.cuerpo&&(c.seg=Array.from({length:r.cuerpo.n},()=>({x:e,z:n}))),r.jefe&&(c.t1=r.invoca.cada*.6,c.t2=r.rafaga.cada*.5),this.enemigos.push(c),c}puntoAparicion(t){const e=this.jugador,n=this.escenario.aparicion,s=this.escenario;if(Ye[t].fijo){for(let r=0;r<24;r++){const a=this.rng.siguiente()*Math.PI*2,o=18+this.rng.siguiente()*(s.radio-30),c=Math.cos(a)*o,l=Math.sin(a)*o;if(Math.hypot(c-e.x,l-e.z)>=20&&!Bs(s,c,l,4))return{x:c,z:l}}return null}for(let r=0;r<12;r++){const a=this.rng.siguiente()*Math.PI*2,o=e.x+Math.cos(a)*n.distancia,c=e.z+Math.sin(a)*n.distancia;if(!Bs(s,o,c,n.libre+2))return{x:o,z:c}}return{x:e.x+n.distancia,z:e.z}}aparecer(){if(this.enemigos.length>=Kr)return;const t=this.oleada+$n.adelanto*this.escenariosCompletados,e=su(t,this.escenario.id),n=e.reduce((c,[,l])=>c+l,0);let s=this.rng.siguiente()*n,r=e[0][0];for(const[c,l]of e)if((s-=l)<=0){r=c;break}uc[r]&&this.enemigos.filter(c=>c.tipo===r).length>=uc[r]*(1+this.escenariosCompletados*.5)&&(r="dron");const a=this.puntoAparicion(r)||this.puntoAparicion("dron"),o=Ye[r].fijo&&!this.puntoAparicion(r)?"dron":r;if(o==="enjambre")for(let c=0;c<6;c++)this.crear("enjambre",a.x+(this.rng.siguiente()-.5)*4,a.z+(this.rng.siguiente()-.5)*4);else if(Ye[o].grupo)for(let c=0;c<Ye[o].grupo;c++)this.crear(o,a.x+(this.rng.siguiente()-.5)*3,a.z+(this.rng.siguiente()-.5)*3);else this.crear(o,a.x,a.z)}rafagaInicial(){const t=Math.round($n.rafaga*this.escenariosCompletados);for(let e=0;e<t&&this.enemigos.length<Kr;e++)this.aparecer()}cambiarOleada(t){this.oleada=t,this.jugador.xpSig=Us(this.jugador.nivel,this.escenariosCompletados,t);const e=this._ini;t>1&&this.stats.porOleada.push({n:t-1,dano:Math.round(this.stats.danoRecibido-e.dano),bajas:this.totalBajas()-e.bajas}),this._ini={t:this.tiempo,dano:this.stats.danoRecibido,bajas:this.totalBajas()},this.log(`Oleada ${t}/${Ss}`,"wave"),this.fx({tipo:"oleada",n:t}),t===4&&this.invocarJefe(!0),t===Ss&&this.invocarJefe(!1)}invocarJefe(t){const e=this.jugador,n=this.escenario.aparicion,s=this.escenario.jefe||"nodriza",r=Ye[s];let a=0,o=0,c=0;for(let h=0;h<24&&(a=this.rng.siguiente()*Math.PI*2,o=e.x+Math.cos(a)*n.jefe,c=e.z+Math.sin(a)*n.jefe,!!Bs(this.escenario,o,c,r.radio+2));h++);const l=this.crear(s,o,c,{hp:(t?nu:r.hp)*this.fd.jefe,mini:t});this.jefe=l,t||(this.jefeFinal=!0),this.log(t?`¡${r.nombre} se acerca!`:`¡JEFE FINAL: ${r.nombre}!`,"bad"),this.fx({tipo:"jefe",mini:t})}danar(t,e){if(t.automata.estado==="Destruido"||(t.hp-=e,this.fx({tipo:"impacto",x:t.x,z:t.z,id:t.id,enemigo:t.tipo}),t.hp>0))return;t.automata.ejecutar("destruir"),this.stats.bajas[t.tipo]=(this.stats.bajas[t.tipo]||0)+1,this.fx({tipo:"explosion",x:t.x,z:t.z,enemigo:t.tipo,mini:t.mini});const n=t.def.jefe?t.mini?14:24:1;for(let s=0;s<n;s++)this.gemas.push({x:t.x+(n>1?(this.rng.siguiente()-.5)*6:0),z:t.z+(n>1?(this.rng.siguiente()-.5)*6:0),v:t.def.jefe?Math.ceil(t.def.xp/(t.mini?2.2:1.6)/n*3):t.def.xp,v0:0});if(this.gemas.length>420&&this.gemas.splice(0,this.gemas.length-420),t.def.divide)for(let s=0;s<t.def.divide;s++)this.crear(t.def.divideTipo||"enjambre",t.x+(this.rng.siguiente()-.5)*2,t.z+(this.rng.siguiente()-.5)*2);t.def.jefe&&(this.log(t.mini?`${t.def.nombre} (mini) destruido`:"¡JEFE DERROTADO!","ok"),t.mini||(this.cierre={t:0}))}sincronizarNave(){const t=this.jugador,e=t.automata,n=t.hp/t.hpMax;for(let s=0;s<4;s++)t.hp<=0&&e.estado==="Critica"||n<=.33&&e.estado==="Danada"||n<=.66&&e.estado==="Intacta"?e.ejecutar("golpe"):(n>.66&&e.estado==="Danada"||n>.33&&e.estado==="Critica")&&e.ejecutar("curar")}herir(t,e=null,n=null){const s=this.jugador;if(!this.activa)return!1;const r=e===null?null:Math.atan2(n-s.z,e-s.x);return s.inv>0?(this.tiempo-(this._abs||-9)>.3&&(this._abs=this.tiempo,this.fx({tipo:"absorbido",x:s.x,z:s.z,a:r})),!1):(s.hp-=t,s.inv=Fn.invulnerable,this.stats.danoRecibido+=t,this.stats.golpes++,this.sincronizarNave(),this.fx({tipo:"golpe",x:s.x,z:s.z,a:r}),s.hp<=0&&(s.hp=0,this.terminar("derrota")),!0)}curar(t){const e=this.jugador;e.hp=Math.min(e.hpMax,e.hp+t),this.sincronizarNave()}terminar(t){this.fase==="victoria"||this.fase==="derrota"||(this.fase=t,this.log(t==="victoria"?"¡VICTORIA!":"Tu nave fue destruida",t==="victoria"?"ok":"bad"),this.fx({tipo:t}),this.emit("cambio",{tipo:t}))}equiparNave(t){const e=dc(t),n=this.jugador;n.hpMax=e.hp,n.hp=e.hp,n.nivel=1,n.xp=0,n.xpSig=Us(1,this.escenariosCompletados),n.mods={vel:e.vel,iman:e.iman,dano:e.dano,cadencia:e.cadencia,regen:e.regen},n.armas={...e.armas},n.cd={};for(const s of Object.keys(n.armas))n.cd[s]=.4+.2*Object.keys(n.cd).length;n.orbAng=0,n.inv=0,n.automata=new Yr(Fa),this.cargasMax=e.esquives,this.red=new Jr(Zr(e.esquives)),this.stats.mejoras=[],this.pendientes=0,this.opciones=[],this.heredadas=new Set,this.emit("cambio",{tipo:"nave",nave:e})}generarHerencia(){const t=this.jugador,e=this.previo||{armas:{}},n=[],s=Object.entries(e.armas).sort((o,c)=>c[1]-o[1]).slice(0,2);for(const[o,c]of s){if(this.heredadas.has(`h:arma:${o}`))continue;const l=ui[o],h=t.armas[o]||0,f=Math.min(c,Oa.armaMax);h>=hc||n.push({id:`h:arma:${o}`,titulo:`Herencia: ${l.nombre}`,cat:"HERENCIA",icono:o,css:l.css,beneficio:h?`${l.nombre} +1 nivel`:`${l.nombre} nivel ${f}`,detalle:h?`Tu ${l.nombre} sube un nivel.`:`Te llevas tu ${l.nombre} al nivel ${f}.`,desc:"",peso:3,k:f})}const r=(o,c,l,h,f,u,d)=>{this.heredadas.has(`h:${o}`)||n.push({id:`h:${o}`,titulo:`Herencia: ${d}`,cat:"HERENCIA",icono:l,css:h,beneficio:f,detalle:u,desc:u,peso:1.5})};r("p:dano","DAÑO","dano","#ff7a1a","+15 % daño","Afecta a todas tus armas.","Potencia"),r("p:cadencia","CADENCIA","cadencia","#ffd400","+12 % cadencia","Tus armas disparan más seguido.","Recarga rápida"),r("p:vida","VIDA","vida","#00ff9c","+25 vida máxima","Más resistencia.","Casco reforzado"),r("p:vel","MOVILIDAD","vel","#7aa2ff","+12 % velocidad","Tu nave se mueve más rápido.","Motores"),this.cargasMax<On.maxCargas&&r("p:esquive","MOVILIDAD","esquive","#00f0ff","+1 esquive","Un esquive más seguido.","Esquive extra"),r("p:regen","VIDA","regen","#00ff9c","+0.6 vida/s","Regeneración continua.","Reparación");const a=[];for(;a.length<3&&n.length;){const o=n.reduce((h,f)=>h+f.peso,0);let c=this.rng.siguiente()*o,l=0;for(;l<n.length-1&&!((c-=n[l].peso)<=0);l++);a.push(n.splice(l,1)[0])}return a}beneficioArma(t,e){const n={dano:1,cadencia:1},s=Bn[t](e,n),r=Bn[t](e+1,n),a=(c,l)=>Math.round((l/c-1)*100),o=c=>c.toFixed(0);return t==="laser"?{beneficio:r.balas>s.balas?`+${r.balas-s.balas} proyectil`:`+${a(s.dano,r.dano)} % daño`,detalle:`Daño ${o(s.dano)} → ${o(r.dano)}, cadencia +${Math.round((s.cada/r.cada-1)*100)} %, ${r.balas} proyectil(es)`}:t==="repulsor"?{beneficio:"+Empuje",detalle:`Con ${r.minimo} enemigos cerca: hasta ${r.dano} de daño, radio ${r.radio.toFixed(1)} y más empuje.`}:t==="pulso"?{beneficio:`+${a(s.dano,r.dano)} % daño`,detalle:`Radio ${s.radio.toFixed(1)} → ${r.radio.toFixed(1)}, cada ${r.cada.toFixed(1)} s`}:t==="orbitas"?{beneficio:`+${r.cantidad-s.cantidad} aro`,detalle:`${r.cantidad} esferas, daño ${o(s.dano)} → ${o(r.dano)}`}:{beneficio:`+${a(s.dano,r.dano)} % daño`,detalle:`Daño ${o(s.dano)} → ${o(r.dano)}, cada ${r.cada.toFixed(1)} s`}}generarOpciones(){const t=this.jugador,e=[],n={repulsor:"Empuje",pulso:"Onda",orbitas:"Aros",riel:"Rayo",laser:"Disparo"};for(const a of Object.keys(ui)){const o=t.armas[a]||0,c=ui[a];if(o===0)e.push({id:`arma:${a}`,titulo:`Nueva arma: ${c.nombre}`,desc:c.desc,detalle:c.desc,css:c.css,icono:a,cat:"NUEVA ARMA",beneficio:n[a],peso:3});else if(o<hc){const l=this.beneficioArma(a,o);e.push({id:`arma:${a}`,titulo:`${c.nombre} nivel ${o+1}`,desc:l.detalle,detalle:l.detalle,css:c.css,icono:a,cat:c.nombre.toUpperCase(),beneficio:l.beneficio,peso:2})}}const s=(a,o,c,l,h,f,u,d=1)=>e.push({id:a,cat:o,icono:c,css:l,beneficio:h,detalle:f,desc:f,titulo:u,peso:d});s("p:vel","MOVILIDAD","vel","#7aa2ff","+12 % velocidad","Tu nave se mueve más rápido.","Motores"),s("p:dano","DAÑO","dano","#ff7a1a","+15 % daño","Afecta a todas tus armas.","Potencia"),s("p:cadencia","CADENCIA","cadencia","#ffd400","+12 % cadencia","Todas tus armas disparan más seguido.","Recarga rápida"),s("p:iman","IMÁN","iman","#c6ff00","+40 % imán","Recoges cristales desde más lejos.","Imán"),s("p:vida","VIDA","vida","#00ff9c","+25 vida máxima","También recupera 25 de vida.","Casco reforzado"),s("p:regen","VIDA","regen","#00ff9c","+0.6 vida/s","Regeneración continua.","Reparación"),this.cargasMax<On.maxCargas&&s("p:esquive","MOVILIDAD","esquive","#00f0ff","+1 esquive","Puedes esquivar una vez más seguida.","Esquive extra",1.5),t.hp<t.hpMax*.7&&s("p:curar","VIDA","curar","#00ff9c",`Cura ${Math.round(Math.min(t.hpMax*.5,t.hpMax-t.hp))} de vida`,"Cura el 50 % de tu vida máxima (sin pasar del máximo).","Botiquín",2.5);const r=[];for(;r.length<3&&e.length;){const a=e.reduce((l,h)=>l+h.peso,0);let o=this.rng.siguiente()*a,c=0;for(;c<e.length-1&&!((o-=e[c].peso)<=0);c++);r.push(e.splice(c,1)[0])}return r}elegirMejora(t){let e=t;if(!this.eligiendo)return!1;const n=this.fase==="transicion",s=this.jugador,r=this.opciones.find(a=>a.id===e);if(!r)return!1;if(n&&(this.heredadas.add(e),e=e.slice(2)),r.k&&e.startsWith("arma:")){const a=e.slice(5);s.armas[a]=(s.armas[a]||0)>0?s.armas[a]+1:r.k,s.cd[a]=.5}else if(e.startsWith("arma:")){const a=e.slice(5);s.armas[a]=(s.armas[a]||0)+1,s.armas[a]===1&&(s.cd[a]=.5)}else if(e==="p:vel")s.mods.vel*=1.12;else if(e==="p:dano")s.mods.dano*=1.15;else if(e==="p:cadencia")s.mods.cadencia*=1.12;else if(e==="p:iman")s.mods.iman*=1.4;else if(e==="p:vida")s.hpMax+=25,this.curar(25);else if(e==="p:regen")s.mods.regen+=.6;else if(e==="p:curar")this.curar(s.hpMax*.5);else if(e==="p:esquive"){const a=this.red.M;this.cargasMax++,this.red=new Jr(Zr(this.cargasMax)),this.red.M=[a[0]+1,a[1]]}return this.stats.mejoras.push(r.titulo),this.fx({tipo:"evolucion",etapa:this.etapa()}),this.fx({tipo:"mejora",id:e,cat:r.cat,icono:r.icono,css:r.css,x:s.x,z:s.z}),this.pendientes--,this.emit("cambio",{tipo:"mejora",id:t,opcion:r}),this.pendientes>0?(this.opciones=n?this.generarHerencia():this.generarOpciones(),this.emit("cambio",{tipo:"opciones"})):n?(this.opciones=[],this.transicion.herencia=!1,this.emit("cambio",{tipo:"sigue"})):(this.fase="jugando",this.opciones=[],this.emit("cambio",{tipo:"sigue"})),!0}etapa(){return Math.floor(this.stats.mejoras.length/3)+1}ganarXp(t){const e=this.jugador;for(e.xp+=t;e.xp>=e.xpSig;)e.xp-=e.xpSig,e.nivel++,e.xpSig=Us(e.nivel,this.escenariosCompletados,this.oleada),this.pendientes++,this.fx({tipo:"nivel"})}masCercano(t){const e=this.jugador;let n=null,s=t;for(const r of this.enemigos){if(r.automata.estado==="Destruido")continue;const a=ti(r,e)-r.def.radio;a<s&&(s=a,n=r)}return n}armar(t){const e=this.jugador,n=e.mods;for(const s of Object.keys(e.armas)){const r=e.armas[s];if(s==="orbitas"){const a=Bn.orbitas(r,n);e.orbAng+=a.vel*t;for(const o of this.enemigos)if(o.golpeOrb-=t,!(o.golpeOrb>0||o.automata.estado==="Destruido"))for(let c=0;c<a.cantidad;c++){const l=e.orbAng+c*Math.PI*2/a.cantidad,h=e.x+Math.cos(l)*a.radio,f=e.z+Math.sin(l)*a.radio;if(Math.hypot(o.x-h,o.z-f)<.9+o.def.radio){this.danar(o,a.dano),o.golpeOrb=a.golpe;break}}continue}if(e.cd[s]-=t,!(e.cd[s]>0)){if(s==="laser"){const a=Bn.laser(r,n),o=this.masCercano(a.rango);if(!o){e.cd.laser=.05;continue}e.cd.laser=a.cada;const c=Math.atan2(o.z-e.z,o.x-e.x);for(let l=0;l<a.balas;l++){const h=c+(l-(a.balas-1)/2)*.14;this.balas.push({x:e.x,z:e.z,vx:Math.cos(h)*a.vel,vz:Math.sin(h)*a.vel,dano:a.dano,vida:1.1})}this.fx({tipo:"disparo",arma:"laser",x:e.x,z:e.z,a:c})}else if(s==="pulso"){const a=Bn.pulso(r,n);if(!this.masCercano(a.radio*1.2)){e.cd.pulso=.1;continue}e.cd.pulso=a.cada,this.fx({tipo:"pulso",x:e.x,z:e.z,radio:a.radio});for(const o of this.minas)Math.hypot(o.x-e.x,o.z-e.z)<a.radio&&(o.vida=0,this.fx({tipo:"minaFin",x:o.x,z:o.z,boom:!1}));this.minas=this.minas.filter(o=>o.vida>0);for(const o of[...this.enemigos]){if(o.automata.estado==="Destruido")continue;const c=ti(o,e);if(!(c>a.radio+o.def.radio)&&(this.danar(o,a.dano),o.automata.estado!=="Destruido"&&!o.def.jefe)){const l=c||1;o.x+=(o.x-e.x)/l*a.empuje,o.z+=(o.z-e.z)/l*a.empuje,o.automata.estado==="Persiguiendo"&&(o.automata.ejecutar("aturdir"),this.reloj.programarEn(.6,{k:"e",id:o.id,ev:"recuperar"}))}}}else if(s==="repulsor"){const a=Bn.repulsor(r,n),o=this.enemigos.filter(c=>c.automata.estado!=="Destruido"&&ti(c,e)<=a.radio);if(o.length<a.minimo){e.cd.repulsor=.2;continue}e.cd.repulsor=a.cada,this.fx({tipo:"repulsor",x:e.x,z:e.z,radio:a.radio});for(const c of o){const l=Math.min(1,1.3333333333333333-ti(c,e)/a.radio);if(this.danar(c,Math.round(a.dano*l)),c.automata.estado==="Destruido"||c.def.jefe||c.def.fijo)continue;const h=Math.atan2(c.z-e.z,c.x-e.x),f=a.empuje*l/(1+.6*c.def.radio);c.x+=Math.cos(h)*f,c.z+=Math.sin(h)*f,this.empujar(c,c.def.radio)}}else if(s==="riel"){const a=Bn.riel(r,n);let o=null,c=-1;for(const u of this.enemigos){if(u.automata.estado==="Destruido")continue;ti(u,e)<30&&u.hp>c&&(c=u.hp,o=u)}if(!o){e.cd.riel=.1;continue}e.cd.riel=a.cada;const l=Math.atan2(o.z-e.z,o.x-e.x),h=Math.cos(l),f=Math.sin(l);this.fx({tipo:"riel",a:l,x:e.x,z:e.z,x2:e.x+h*a.largo,z2:e.z+f*a.largo});for(const u of[...this.enemigos]){if(u.automata.estado==="Destruido")continue;const d=u.x-e.x,g=u.z-e.z,x=d*h+g*f,p=Math.abs(d*f-g*h);x>0&&x<a.largo&&p<a.ancho+u.def.radio&&this.danar(u,a.dano)}}}}}empujar(t,e){for(const n of this.escenario.obstaculos){const s=t.x-n.x,r=t.z-n.z,a=n.r+e;if(Math.abs(s)>a||Math.abs(r)>a)continue;const o=s*s+r*r;if(o<a*a){const c=Math.sqrt(o)||.001;t.x=n.x+s/c*a,t.z=n.z+r/c*a}}}moverJugador(t,e=!0){const n=this.jugador,s=this.escenario.radio;n.inv>0&&(n.inv-=t),e&&n.mods.regen>0&&n.hp<n.hpMax&&(n.hp=Math.min(n.hpMax,n.hp+n.mods.regen*t),this.sincronizarNave());let r=this.entrada.x,a=this.entrada.z;const o=Math.hypot(r,a);o>1&&(r/=o,a/=o),o>.05&&(n.dir=Math.atan2(r,a));const c=e&&this.lentoJ||1;let l=r*Fn.velocidad*n.mods.vel*c,h=a*Fn.velocidad*n.mods.vel*c;if(n.dash.t>0){n.dash.t-=t;const d=On.distancia/On.duracion;l=n.dash.dx*d,h=n.dash.dz*d}n.x+=l*t,n.z+=h*t,n.vx=l,n.vz=h;const f=Math.hypot(n.x,n.z),u=s-1;f>u&&(n.x*=u/f,n.z*=u/f),this.empujar(n,Fn.radio)}paso(t=Is){if(this.fase==="transicion"){this.pasoTransicion(t);return}if(!this.activa)return;this.reloj.avanzar(t);const e=Math.min(Ss,Math.floor((this.tiempo-this.t0)/eu)+1);e!==this.oleada&&this.cambiarOleada(e),this.moverJugador(t),this.armar(t),this.moverEnemigos(t),this.moverBalas(t),this.moverGemas(t),this.enemigos=this.enemigos.filter(n=>n.automata.estado!=="Destruido"),this.jefe&&this.jefe.automata.estado==="Destruido"&&(this.jefe=null),this.pendientes>0&&this.fase==="jugando"&&(this.opciones=this.generarOpciones(),this.fase="mejora",this.emit("cambio",{tipo:"opciones"})),this.cierre&&this.fase==="jugando"&&this.avanzarCierre(t)}avanzarCierre(t){const e=this.cierre;if(e.t+=t,e.t>pc.limpieza){for(const n of this.enemigos)n.automata.estado!=="Destruido"&&(n.automata.ejecutar("destruir"),this.fx({tipo:"explosion",x:n.x,z:n.z,enemigo:n.tipo,mini:!1}));this.enemigos=this.enemigos.filter(n=>n.automata.estado!=="Destruido"),this.balasE.length=0}if(this.minas.length=0,!(this.enemigos.length||this.balasE.length||this.pendientes>0)){for(const n of this.gemas)this.ganarXp(n.v);this.gemas=[],!(this.pendientes>0)&&this.iniciarTransicion()}}iniciarTransicion(){this.fase="transicion",this.cierre=null,this.balas.length=0,this.balasE.length=0,this.minas.length=0,this.jefe=null,this.escenariosCompletados++,this.transicion={t:0,cambiado:!1,cuenta:null,siguiente:Qr(this.escIdx+1)},this.log(`Escenario superado: ${this.escenario.nombre}`,"ok"),this.emit("cambio",{tipo:"transicion"})}pasoTransicion(t){const e=this.transicion,n=pc,s=this.jugador;if(e.herencia||(e.t+=t),this.moverJugador(t,!1),!e.cambiado&&e.t>=n.salida&&(e.cambiado=!0,this.escIdx++,this.escenario=Qr(this.escIdx),s.x=this.escenario.inicio.x,s.z=this.escenario.inicio.z,s.dash.t=0,s.inv=0,this.t0=this.tiempo,this.oleada=0,this.jefeFinal=!1,this.minas.length=0,this.fd=fc(this.escenariosCompletados),this.cambiarOleada(1),this.previo={armas:{...s.armas},mods:{...s.mods}},this.equiparNave(this.escIdx),this.emit("cambio",{tipo:"escenario",escenario:this.escenario,nave:this.nave}),e.herencia=!0,this.pendientes=Oa.elecciones,this.opciones=this.generarHerencia(),this.opciones.length?this.emit("cambio",{tipo:"opciones"}):(e.herencia=!1,this.pendientes=0)),!e.cambiado||e.herencia)return;const r=e.t-n.salida-n.entrada;if(r<0)return;const a=n.cuenta-Math.floor(r);a<=0?(this.fase="jugando",this.transicion=null,this.rafagaInicial(),this.emit("cambio",{tipo:"cuenta",n:0}),this.emit("cambio",{tipo:"sigue"})):a!==e.cuenta&&(e.cuenta=a,this.emit("cambio",{tipo:"cuenta",n:a}))}moverEnemigos(t){const e=this.jugador,n=this.fd;let s=1;for(const a of this.enemigos){if(a.automata.estado==="Destruido")continue;const o=a.def,c=ti(a,e)||.001,l=(e.x-a.x)/c,h=(e.z-a.z)/c;if(a.fx=l,a.fz=h,a.automata.estado==="Persiguiendo"){let f=o.vel,u=l,d=h,g=!1;if(o.jefe?c<13&&(f=0):o.distancia&&(c<o.distancia?f=-f*.5:c<o.distancia+2&&(f=0),a.x+=-h*2.2*t,a.z+=l*2.2*t),o.embiste){const p=a.pf,m=o.embiste;p.fase==="busca"?(c<m.alcance&&(p.cd-=t),p.cd<=0&&c<m.alcance&&c>5&&(p.fase="aviso",p.t=m.aviso)):p.fase==="aviso"?(p.t-=t,f=0,p.dx=l,p.dz=h,p.t<=0&&(p.fase="embiste",p.t=m.dur)):(p.t-=t,u=p.dx,d=p.dz,f=m.vel,g=!0,(p.t<=0||Bs(this.escenario,a.x+u*1.2,a.z+d*1.2,o.radio))&&(p.fase="busca",p.cd=m.espera))}const x=o.cuerpo?{amp:.7,freq:3.2}:o.zigzag;if(x){const p=Math.sin(this.tiempo*x.freq+a.id)*x.amp,m=Math.hypot(l-h*p,h+l*p)||1;u=(l-h*p)/m,d=(h+l*p)/m}if(o.repara)for(const p of this.enemigos)p!==a&&!p.def.jefe&&p.hp<p.hpMax&&p.automata.estado!=="Destruido"&&ti(p,a)<o.repara.radio&&(p.hp=Math.min(p.hpMax,p.hp+o.repara.ritmo*t));if(o.red&&c<o.red.radio&&(s=Math.min(s,o.red.lentitud)),o.incuba&&(a.t1-=t,a.t1<=0&&(a.t1=o.incuba.cada,this.enemigos.filter(p=>p.tipo===o.incuba.tipo).length<o.incuba.max*(1+this.escenariosCompletados*.5)&&this.enemigos.length<Kr))){for(let p=0;p<o.incuba.cantidad;p++)this.crear(o.incuba.tipo,a.x+(this.rng.siguiente()-.5)*3,a.z+(this.rng.siguiente()-.5)*3);this.fx({tipo:"incuba",x:a.x,z:a.z})}if(o.gravedad&&c<o.gravedad.radio){const p=o.gravedad.fuerza*(1-c/o.gravedad.radio)*t;e.x+=l*p,e.z+=h*p,this.empujar(e,Fn.radio);const m=Math.hypot(e.x,e.z),y=this.escenario.radio-1;m>y&&(e.x*=y/m,e.z*=y/m)}if(!o.fijo)if(f>0&&!g){const[p,m]=this.rodear(a,u,d);a.x+=p*f*t,a.z+=m*f*t}else f>0?(a.x+=u*f*t,a.z+=d*f*t):(a.x+=l*f*t,a.z+=h*f*t);if(o.dispara&&(a.t1-=t,a.t1<=0&&c<(o.dispara.alcance||26))){a.t1=o.dispara.cada;const p=o.dispara;for(const m of p.doble?[-.55,.55]:[0])this.balasE.push({x:a.x-h*m,z:a.z+l*m,vx:l*p.vel,vz:h*p.vel,dano:p.dano*n.dano,vida:3.2});this.fx({tipo:"disparoE",x:a.x,z:a.z,cual:a.tipo})}if(o.mina&&(a.t1-=t,a.t1<=0&&c<40&&(a.t1=o.mina.cada,this.minas.push({id:this.sigId++,x:a.x,z:a.z,vida:o.mina.vida,arma:o.mina.arma,dano:o.mina.dano*n.dano,radio:o.mina.radio}),this.minas.length>o.mina.max*(1+this.escenariosCompletados*.5)&&this.minas.shift(),this.fx({tipo:"mina",x:a.x,z:a.z}))),o.cuerpo){let p=a.x,m=a.z;for(const y of a.seg){const _=p-y.x,v=m-y.z,A=Math.hypot(_,v);A>o.cuerpo.paso&&(y.x=p-_/A*o.cuerpo.paso,y.z=m-v/A*o.cuerpo.paso),this.empujar(y,o.cuerpo.radio*.8),p=y.x,m=y.z}}if(o.jefe){if(a.t1-=t,a.t2-=t,a.t1<=0){a.t1=o.invoca.cada;for(let p=0;p<o.invoca.cantidad;p++)this.crear(o.invoca.tipo||"dron",a.x+(this.rng.siguiente()-.5)*6,a.z+(this.rng.siguiente()-.5)*6);this.fx({tipo:"invoca",x:a.x,z:a.z})}if(a.t2<=0){a.t2=o.rafaga.cada*(a.hp<a.hpMax*.4?.7:1);const p=o.rafaga,m=this.rng.siguiente()*6.28,y=o.canones,_=a.mini?.8:1;for(let v=0;v<p.balas;v++){const A=m+v*Math.PI*2/p.balas,T=Math.round((A-y.fase)/(Math.PI*2/y.n)),C=y.fase+T*(Math.PI*2/y.n);this.balasE.push({x:a.x+Math.cos(C)*y.radio*_,z:a.z+Math.sin(C)*y.radio*_,vx:Math.cos(A)*p.vel,vz:Math.sin(A)*p.vel,dano:p.dano*n.dano,vida:4})}this.fx({tipo:"rafaga",x:a.x,z:a.z})}}}if(c<o.radio+.9&&this.herir(a.dano,a.x,a.z),o.cuerpo){for(const f of a.seg)if(Math.hypot(f.x-e.x,f.z-e.z)<o.cuerpo.radio+.9){this.herir(a.dano,f.x,f.z);break}}}this.lentoJ=s,this.moverMinas(t);const r=new Map;for(const a of this.enemigos){const o=`${Math.floor(a.x/3)},${Math.floor(a.z/3)}`;(r.get(o)||r.set(o,[]).get(o)).push(a)}for(const[a,o]of r){const[c,l]=a.split(",").map(Number);for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const u=r.get(`${c+h},${l+f}`);if(u)for(const d of o)for(const g of u){if(d.id>=g.id)continue;const x=g.x-d.x,p=g.z-d.z,m=(d.def.radio+g.def.radio)*.8,y=x*x+p*p;if(y<m*m&&y>1e-6){const _=Math.sqrt(y),v=(m-_)*.5,A=d.def.jefe?0:1,T=g.def.jefe?0:1;d.x-=x/_*v*A,d.z-=p/_*v*A,g.x+=x/_*v*T,g.z+=p/_*v*T}}}}for(const a of this.enemigos){this.empujar(a,a.def.radio);const o=Math.hypot(a.x,a.z),c=this.escenario.radio+9;o>c&&(a.x*=c/o,a.z*=c/o)}}moverMinas(t){const e=this.jugador;for(const n of this.minas)n.vida-=t,n.arma-=t,n.arma<=0&&Math.hypot(n.x-e.x,n.z-e.z)<n.radio?(this.herir(n.dano,n.x,n.z),n.vida=0,this.fx({tipo:"minaFin",x:n.x,z:n.z,boom:!0})):n.vida<=0&&this.fx({tipo:"minaFin",x:n.x,z:n.z,boom:!1});this.minas=this.minas.filter(n=>n.vida>0)}toca(t,e,n,s){if(Math.hypot(t.x-e,t.z-n)<t.def.radio+s)return!0;if(t.seg){for(const r of t.seg)if(Math.hypot(r.x-e,r.z-n)<t.def.cuerpo.radio+s)return!0}return!1}rodear(t,e,n){const s=this.escenario.obstaculos;if(!s.length)return[e,n];let r=0,a=0,o=!1;for(const f of s){const u=f.x-t.x,d=f.z-t.z,g=f.r+t.def.radio+1.4,x=5+t.def.radio,p=u*e+d*n;if(p<=0||p>g+x)continue;const m=e*d-n*u;if(Math.abs(m)>=g)continue;o=!0,t.lado||(t.lado=m>=0?-1:1);const y=1-p/(g+x);r+=-n*t.lado*(.6+1.6*y),a+=e*t.lado*(.6+1.6*y)}if(!o)return t.lado=0,[e,n];const c=e+r,l=n+a,h=Math.hypot(c,l)||1;return[c/h,l/h]}bloqueada(t){for(const e of this.escenario.obstaculos)if((t.x-e.x)**2+(t.z-e.z)**2<(e.r*.95)**2)return!0;return!1}moverBalas(t){const e=this.jugador;for(const n of this.balas){n.x+=n.vx*t,n.z+=n.vz*t,n.vida-=t;for(const s of this.enemigos)if(s.automata.estado!=="Destruido"&&this.toca(s,n.x,n.z,.45)){let r=n.dano;if(s.def.escudo){const a=n.x-s.x,o=n.z-s.z,c=Math.hypot(a,o)||1;(a*s.fx+o*s.fz)/c>Math.cos(s.def.escudo.arco/2)&&(r*=s.def.escudo.reduce,(s.escT=s.escT||0)<=this.tiempo&&(s.escT=this.tiempo+.15,this.fx({tipo:"escudoE",x:n.x,z:n.z})))}this.danar(s,r),n.vida=0;break}}for(const n of this.balas)if(n.vida>0){if(this.bloqueada(n))n.vida=0;else for(const s of this.minas)if(s.vida>0&&Math.hypot(s.x-n.x,s.z-n.z)<1){s.vida=0,n.vida=0,this.fx({tipo:"minaFin",x:s.x,z:s.z,boom:!1});break}}this.minas=this.minas.filter(n=>n.vida>0),this.balas=this.balas.filter(n=>n.vida>0);for(const n of this.balasE)n.x+=n.vx*t,n.z+=n.vz*t,n.vida-=t,Math.hypot(n.x-e.x,n.z-e.z)<1.1&&this.herir(n.dano,n.x-n.vx*.05,n.z-n.vz*.05)&&(n.vida=0);for(const n of this.balasE)n.vida>0&&this.bloqueada(n)&&(n.vida=0);this.balasE=this.balasE.filter(n=>n.vida>0)}moverGemas(t){const e=this.jugador,n=Fn.iman*e.mods.iman,s=[];for(const r of this.gemas){const a=Math.hypot(e.x-r.x,e.z-r.z);(a<n||r.v0>0)&&(r.v0=Math.min(40,(r.v0||8)+40*t),r.x+=(e.x-r.x)/(a||1)*r.v0*t,r.z+=(e.z-r.z)/(a||1)*r.v0*t),a<1.2?(this.ganarXp(r.v),this.fx({tipo:"recoger"})):s.push(r)}this.gemas=s}avanzar(t,e=Ba.lentitud){if(this.pausado)return;this.escalaTiempo+=((this.fase==="mejora"?e:1)-this.escalaTiempo)*Math.min(1,t*Ba.suavidad),this.acum+=t*this.velocidad*this.escalaTiempo;let n=0;for(;this.acum>=Is&&n++<240;)this.paso(Is),this.acum-=Is}orbitasPos(){const t=this.jugador,e=t.armas.orbitas;if(!e)return[];const n=Bn.orbitas(e,t.mods);return Array.from({length:n.cantidad},(s,r)=>{const a=t.orbAng+r*Math.PI*2/n.cantidad;return{x:t.x+Math.cos(a)*n.radio,z:t.z+Math.sin(a)*n.radio}})}informe(){const t=this.stats,e=this.jugador,n=this.totalBajas(),s=n*10+Math.floor(this.tiempo)*2+e.nivel*50+(this.fase==="victoria"?1e3:0);return{resultado:this.fase,tiempo:this.tiempo,oleada:this.oleada,nivel:e.nivel,bajas:{...t.bajas},totalBajas:n,danoRecibido:Math.round(t.danoRecibido),esquives:t.esquives,armas:{...e.armas},escenarios:this.escenariosCompletados,mejoras:[...t.mejoras],porOleada:t.porOleada,puntos:s}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uo="170",ou=0,mc=1,cu=2,Xl=1,lu=2,Rn=3,Zn=0,Ve=1,Ce=2,Ln=0,Hi=1,Xn=2,gc=3,xc=4,hu=5,li=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,xu=202,vu=203,Va=204,Ga=205,_u=206,Mu=207,yu=208,Su=209,bu=210,Eu=211,Tu=212,Au=213,wu=214,Ha=0,ka=1,Wa=2,ji=3,ja=4,Xa=5,qa=6,$a=7,ql=0,Cu=1,Ru=2,Jn=0,$l=1,Yl=2,Jl=3,No=4,Pu=5,Zl=6,Kl=7,Ql=300,Xi=301,qi=302,Ya=303,Ja=304,Vr=306,Dr=1e3,fi=1001,Za=1002,Ze=1003,Lu=1004,Vs=1005,mn=1006,ta=1007,di=1008,Un=1009,th=1010,eh=1011,As=1012,zo=1013,mi=1014,gn=1015,Dn=1016,Fo=1017,Oo=1018,$i=1020,nh=35902,ih=1021,sh=1022,ln=1023,rh=1024,ah=1025,ki=1026,Yi=1027,Bo=1028,Vo=1029,oh=1030,Go=1031,Ho=1033,Tr=33776,Ar=33777,wr=33778,Cr=33779,Ka=35840,Qa=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37808,ao=37809,oo=37810,co=37811,lo=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,xo=37819,vo=37820,_o=37821,Rr=36492,Mo=36494,yo=36495,ch=36283,So=36284,bo=36285,Eo=36286,Du=3200,Iu=3201,lh=0,Uu=1,qn="",$e="srgb",es="srgb-linear",Gr="linear",re="srgb",Si=7680,vc=519,Nu=512,zu=513,Fu=514,hh=515,Ou=516,Bu=517,Vu=518,Gu=519,_c=35044,Mc="300 es",Pn=2e3,Ir=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pr=Math.PI/180,To=180/Math.PI;function is(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function ea(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,a,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],_=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return r[0]=a*x+o*y+c*A,r[3]=a*p+o*_+c*T,r[6]=a*m+o*v+c*C,r[1]=l*x+h*y+f*A,r[4]=l*p+h*_+f*T,r[7]=l*m+h*v+f*C,r[2]=u*x+d*y+g*A,r[5]=u*p+d*_+g*T,r[8]=u*m+d*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new jt;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){const i=Ur("canvas");return i.style.display="block",i}const yc={};function vs(i){i in yc||(yc[i]=!0,console.warn(i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ju(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Sc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],Ec=[.3127,.329],Tc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[es]:{primaries:Sc,whitePoint:Ec,transfer:Gr,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Sc,whitePoint:Ec,transfer:re,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let bi;class qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Ur("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $u=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ia(s[a].image)):r.push(ia(s[a]))}else r=ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yu=0;class Ne extends ns{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=fi,s=fi,r=mn,a=di,o=ln,c=Un,l=Ne.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=is(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Ql;Ne.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,A=(m+1)/2,T=(h+u)/4,C=(f+x)/4,P=(g+p)/4;return _>v&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ju extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dh extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zu extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let p=1-o;const m=c*u+l*d+h*g+f*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),T=Math.atan2(A,m*y);p=Math.sin(p*T)/A,o=Math.sin(o*T)/A}const v=o*y;if(c=c*p+u*v,l=l*p+d*v,h=h*p+g*v,f=f*p+x*v,p===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-o*d,t[e+2]=l*g+h*d+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new D,wc=new xi;class vi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Hs.subVectors(this.max,hs),Ei.subVectors(t.a,hs),Ti.subVectors(t.b,hs),Ai.subVectors(t.c,hs),Vn.subVectors(Ti,Ei),Gn.subVectors(Ai,Ti),ei.subVectors(Ei,Ai);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-ei.z,ei.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,ei.z,0,-ei.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-ei.y,ei.x,0];return!ra(e,Ei,Ti,Ai,Hs)||(e=[1,0,0,0,1,0,0,0,1],!ra(e,Ei,Ti,Ai,Hs))?!1:(ks.crossVectors(Vn,Gn),e=[ks.x,ks.y,ks.z],ra(e,Ei,Ti,Ai,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new D,new D,new D,new D,new D,new D,new D,new D],an=new D,Gs=new vi,Ei=new D,Ti=new D,Ai=new D,Vn=new D,Gn=new D,ei=new D,hs=new D,Hs=new D,ks=new D,ni=new D;function ra(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ni.fromArray(i,r);const o=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),l=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ku=new vi,us=new D,aa=new D;class _i{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(aa)),this.expandByPoint(us.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new D,oa=new D,Ws=new D,Hn=new D,ca=new D,js=new D,la=new D;class ko{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oa.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(oa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=Hn.dot(this.direction),c=-Hn.dot(Ws),l=Hn.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oa).addScaledVector(Ws,u),d}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),js.subVectors(n,t),la.crossVectors(ca,js);let a=this.direction.dot(la),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,t);const c=o*this.direction.dot(js.crossVectors(Hn,js));if(c<0)return null;const l=o*this.direction.dot(ca.cross(Hn));if(l<0||c+l>a)return null;const h=-o*Hn.dot(la);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,p){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,p)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,d=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qu,t,tf)}lookAt(t,e,n){const s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),kn.crossVectors(n,Xe),kn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),kn.crossVectors(n,Xe)),kn.normalize(),Xs.crossVectors(Xe,kn),s[0]=kn.x,s[4]=Xs.x,s[8]=Xe.x,s[1]=kn.y,s[5]=Xs.y,s[9]=Xe.y,s[2]=kn.z,s[6]=Xs.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],v=n[11],A=n[15],T=s[0],C=s[4],P=s[8],E=s[12],M=s[1],L=s[5],V=s[9],F=s[13],X=s[2],J=s[6],j=s[10],Q=s[14],H=s[3],ht=s[7],Mt=s[11],At=s[15];return r[0]=a*T+o*M+c*X+l*H,r[4]=a*C+o*L+c*J+l*ht,r[8]=a*P+o*V+c*j+l*Mt,r[12]=a*E+o*F+c*Q+l*At,r[1]=h*T+f*M+u*X+d*H,r[5]=h*C+f*L+u*J+d*ht,r[9]=h*P+f*V+u*j+d*Mt,r[13]=h*E+f*F+u*Q+d*At,r[2]=g*T+x*M+p*X+m*H,r[6]=g*C+x*L+p*J+m*ht,r[10]=g*P+x*V+p*j+m*Mt,r[14]=g*E+x*F+p*Q+m*At,r[3]=y*T+_*M+v*X+A*H,r[7]=y*C+_*L+v*J+A*ht,r[11]=y*P+_*V+v*j+A*Mt,r[15]=y*E+_*F+v*Q+A*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+x*(+e*c*d-e*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+p*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=f*p*l-x*u*l+x*c*d-o*p*d-f*c*m+o*u*m,_=g*u*l-h*p*l-g*c*d+a*p*d+h*c*m-a*u*m,v=h*x*l-g*f*l+g*o*d-a*x*d-h*o*m+a*f*m,A=g*f*c-h*x*c-g*o*u+a*x*u+h*o*p-a*f*p,T=e*y+n*_+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(x*u*r-f*p*r-x*s*d+n*p*d+f*s*m-n*u*m)*C,t[2]=(o*p*r-x*c*r+x*s*l-n*p*l-o*s*m+n*c*m)*C,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*C,t[4]=_*C,t[5]=(h*p*r-g*u*r+g*s*d-e*p*d-h*s*m+e*u*m)*C,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*m-e*c*m)*C,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*d+e*c*d)*C,t[8]=v*C,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*m-e*f*m)*C,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*m+e*o*m)*C,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*C,t[12]=A*C,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*p+e*f*p)*C,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*p-e*o*p)*C,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,g=r*f,x=a*h,p=a*f,m=o*f,y=c*l,_=c*h,v=c*f,A=n.x,T=n.y,C=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+v)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+_)*C,s[9]=(p-y)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const a=wi.set(s[4],s[5],s[6]).length(),o=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const l=1/r,h=1/a,f=1/o;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=f,on.elements[9]*=f,on.elements[10]*=f,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Pn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,g;if(o===Pn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ir)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,d=(n+s)*h;let g,x;if(o===Pn)g=(a+r)*f,x=-2*f;else if(o===Ir)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new D,on=new Zt,Qu=new D(0,0,0),tf=new D(1,1,1),kn=new D,Xs=new D,Xe=new D,Cc=new Zt,Rc=new xi;class en{constructor(t=0,e=0,n=0,s=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ef=0;const Pc=new D,Ci=new xi,En=new Zt,qs=new D,fs=new D,nf=new D,sf=new xi,Lc=new D(1,0,0),Dc=new D(0,1,0),Ic=new D(0,0,1),Uc={type:"added"},rf={type:"removed"},Ri={type:"childadded",child:null},ha={type:"childremoved",child:null};class _e extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new D,e=new en,n=new xi,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new jt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(fs,qs,this.up):En.lookAt(qs,fs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(En),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new D(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new D,Tn=new D,ua=new D,An=new D,Pi=new D,Li=new D,Nc=new D,fa=new D,da=new D,pa=new D,ma=new ae,ga=new ae,xa=new ae;class tn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Tn.subVectors(n,e),ua.subVectors(t,e);const a=cn.dot(cn),o=cn.dot(Tn),c=cn.dot(ua),l=Tn.dot(Tn),h=Tn.dot(ua),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ma.setScalar(0),ga.setScalar(0),xa.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ma,r.x),a.addScaledVector(ga,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Tn.subVectors(t,e),cn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),cn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Pi.subVectors(s,n),Li.subVectors(r,n),fa.subVectors(t,n);const c=Pi.dot(fa),l=Li.dot(fa);if(c<=0&&l<=0)return e.copy(n);da.subVectors(t,s);const h=Pi.dot(da),f=Li.dot(da);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Pi,a);pa.subVectors(t,r);const d=Pi.dot(pa),g=Li.dot(pa);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Li,o);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Nc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Nc,o);const m=1/(p+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Pi,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Hu(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=va(a,r,t+1/3),this.g=va(a,r,t),this.b=va(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Jt.fromWorkingColorSpace(Le.copy(this),t),Math.round(De(Le.r*255,0,255))*65536+Math.round(De(Le.g*255,0,255))*256+Math.round(De(Le.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=$e){Jt.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL($s);const n=ea(Wn.h,$s.h,e),s=ea(Wn.s,$s.s,e),r=ea(Wn.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new vt;vt.NAMES=mh;let af=0;class Mi extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=is(),this.name="",this.blending=Hi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class de extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new D,Ys=new it;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}}class gh extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xh extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let of=0;const Qe=new Zt,_a=new _e,Di=new D,qe=new vi,ds=new vi,Ae=new D;class oe extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?xh:gh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(qe.min,ds.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,ds.max),qe.expandByPoint(Ae)):(qe.expandByPoint(ds.min),qe.expandByPoint(ds.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(Di.fromBufferAttribute(t,l),Ae.add(Di)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new D,c[P]=new D;const l=new D,h=new D,f=new D,u=new it,d=new it,g=new it,x=new D,p=new D;function m(P,E,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(x),o[E].add(x),o[M].add(x),c[P].add(p),c[E].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,V=M.count;for(let F=L,X=L+V;F<X;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new D,v=new D,A=new D,T=new D;function C(P){A.fromBufferAttribute(s,P),T.copy(A);const E=o[P];_.copy(E),_.sub(A.multiplyScalar(A.dot(E))).normalize(),v.crossVectors(T,E);const L=v.dot(c[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,V=M.count;for(let F=L,X=L+V;F<X;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new ve(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zc=new Zt,ii=new ko,Js=new _i,Fc=new D,Zs=new D,Ks=new D,Qs=new D,Ma=new D,tr=new D,Oc=new D,er=new D;class pt extends _e{constructor(t=new oe,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(Ma.fromBufferAttribute(f,t),a?tr.addScaledVector(Ma,h):tr.addScaledVector(Ma.sub(e),h))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Js.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Js,Fc)===null||ii.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(zc.copy(r).invert(),ii.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){const T=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);s=nr(this,m,t,n,l,h,f,T,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const y=o.getX(p),_=o.getX(p+1),v=o.getX(p+2);s=nr(this,a,t,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){const T=v,C=v+1,P=v+2;s=nr(this,m,t,n,l,h,f,T,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const y=p,_=p+1,v=p+2;s=nr(this,a,t,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function cf(i,t,e,n,s,r,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zn,o),c===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(er);return l<e.near||l>e.far?null:{distance:l,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Zs),i.getVertexPosition(c,Ks),i.getVertexPosition(l,Qs);const h=cf(i,t,e,n,Zs,Ks,Qs,Oc);if(h){const f=new D;tn.getBarycoord(Oc,Zs,Ks,Qs,f),s&&(h.uv=tn.getInterpolatedAttribute(s,o,c,l,f,new it)),r&&(h.uv1=tn.getInterpolatedAttribute(r,o,c,l,f,new it)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,c,l,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};tn.getNormal(Zs,Ks,Qs,u.normal),h.face=u,h.barycoord=f}return h}class ke extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function g(x,p,m,y,_,v,A,T,C,P,E){const M=v/C,L=A/P,V=v/2,F=A/2,X=T/2,J=C+1,j=P+1;let Q=0,H=0;const ht=new D;for(let Mt=0;Mt<j;Mt++){const At=Mt*L-F;for(let Ht=0;Ht<J;Ht++){const ee=Ht*M-V;ht[x]=ee*y,ht[p]=At*_,ht[m]=X,l.push(ht.x,ht.y,ht.z),ht[x]=0,ht[p]=0,ht[m]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(Ht/C),f.push(1-Mt/P),Q+=1}}for(let Mt=0;Mt<P;Mt++)for(let At=0;At<C;At++){const Ht=u+At+J*Mt,ee=u+At+J*(Mt+1),Y=u+(At+1)+J*(Mt+1),rt=u+(At+1)+J*Mt;c.push(Ht,ee,rt),c.push(ee,Y,rt),H+=6}o.addGroup(d,H,E),d+=H,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Ji(i[e]);for(const s in n)t[s]=n[s]}return t}function lf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const ws={clone:Ji,merge:ze};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class _h extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new D,Bc=new it,Vc=new it;class Je extends _h{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,Vc),e.subVectors(Vc,Bc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Ui=1;class ff extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Ii,Ui,t,e);s.layers=this.layers,this.add(s);const r=new Je(Ii,Ui,t,e);r.layers=this.layers,this.add(r);const a=new Je(Ii,Ui,t,e);a.layers=this.layers,this.add(a);const o=new Je(Ii,Ui,t,e);o.layers=this.layers,this.add(o);const c=new Je(Ii,Ui,t,e);c.layers=this.layers,this.add(c);const l=new Je(Ii,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mh extends Ne{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class df extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Ln});r.uniforms.tEquirect.value=e;const a=new pt(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=mn),new ff(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ya=new D,pf=new D,mf=new jt;class oi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ya.subVectors(n,e).cross(pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mf.getNormalMatrix(t),s=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new _i,ir=new D;class Wo{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,p-d,v-m).normalize(),n[1].setComponents(c+r,u+l,p+d,v+m).normalize(),n[2].setComponents(c+a,u+h,p+g,v+y).normalize(),n[3].setComponents(c-a,u-h,p-g,v-y).normalize(),n[4].setComponents(c-o,u-f,p-x,v-_).normalize(),e===Pn)n[5].setComponents(c+o,u+f,p+x,v+_).normalize();else if(e===Ir)n[5].setComponents(o,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gf(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class Hr extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const y=m*u-a;for(let _=0;_<l;_++){const v=_*f-r;g.push(v,-y,0),x.push(0,0,1),p.push(_/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){const _=y+l*m,v=y+l*(m+1),A=y+1+l*(m+1),T=y+1+l*m;d.push(_,v,T),d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.width,t.height,t.widthSegments,t.heightSegments)}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sd=`#ifdef USE_GRADIENTMAP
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
}`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pd=`PhysicalMaterial material;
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
#endif`,md=`struct PhysicalMaterial {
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
}`,gd=`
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,Vp=`#define STANDARD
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,kp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:xf,alphahash_pars_fragment:vf,alphamap_fragment:_f,alphamap_pars_fragment:Mf,alphatest_fragment:yf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:wf,beginnormal_vertex:Cf,bsdfs:Rf,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Nf,color_fragment:zf,color_pars_fragment:Ff,color_pars_vertex:Of,color_vertex:Bf,common:Vf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:kf,displacementmap_vertex:Wf,emissivemap_fragment:jf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:$f,envmap_fragment:Yf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Zf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:ld,envmap_vertex:Qf,fog_vertex:td,fog_pars_vertex:ed,fog_fragment:nd,fog_pars_fragment:id,gradientmap_pars_fragment:sd,lightmap_pars_fragment:rd,lights_lambert_fragment:ad,lights_lambert_pars_fragment:od,lights_pars_begin:cd,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:fd,lights_phong_pars_fragment:dd,lights_physical_fragment:pd,lights_physical_pars_fragment:md,lights_fragment_begin:gd,lights_fragment_maps:xd,lights_fragment_end:vd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Sd,map_fragment:bd,map_pars_fragment:Ed,map_particle_fragment:Td,map_particle_pars_fragment:Ad,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Rd,morphcolor_vertex:Pd,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Id,normal_fragment_begin:Ud,normal_fragment_maps:Nd,normal_pars_fragment:zd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Gd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:kd,opaque_fragment:Wd,packing:jd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:$d,dithering_pars_fragment:Yd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Qd,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:cp,tonemapping_pars_fragment:lp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:fp,uv_pars_vertex:dp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:xp,backgroundCube_vert:vp,backgroundCube_frag:_p,cube_vert:Mp,cube_frag:yp,depth_vert:Sp,depth_frag:bp,distanceRGBA_vert:Ep,distanceRGBA_frag:Tp,equirect_vert:Ap,equirect_frag:wp,linedashed_vert:Cp,linedashed_frag:Rp,meshbasic_vert:Pp,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Ip,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:zp,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:Vp,meshphysical_frag:Gp,meshtoon_vert:Hp,meshtoon_frag:kp,points_vert:Wp,points_frag:jp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:$p,sprite_frag:Yp},ut={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},dn={basic:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ze([ut.points,ut.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ze([ut.common,ut.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ze([ut.sprite,ut.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ze([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ze([ut.lights,ut.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};dn.physical={uniforms:ze([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const sr={r:0,b:0,g:0},ri=new en,Jp=new Zt;function Zp(i,t,e,n,s,r,a){const o=new vt(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const v=g(y);v===null?m(o,c):v&&v.isColor&&(m(v,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,_){const v=g(_);v&&(v.isCubeTexture||v.mapping===Vr)?(h===void 0&&(h=new pt(new ke(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ji(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ri.copy(_.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(ri)),h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new Hr(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ji(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(sr,vh(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(o,c)},render:x,addToRenderList:p}}function Kp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(M,L,V,F,X){let J=!1;const j=f(F,V,L);r!==j&&(r=j,l(r.object)),J=d(M,F,V,X),J&&g(M,F,V,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(M,L,V,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,L,V){const F=V.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let J=X[L.id];J===void 0&&(J={},X[L.id]=J);let j=J[F];return j===void 0&&(j=u(c()),J[F]=j),j}function u(M){const L=[],V=[],F=[];for(let X=0;X<e;X++)L[X]=0,V[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:F,object:M,attributes:{},index:null}}function d(M,L,V,F){const X=r.attributes,J=L.attributes;let j=0;const Q=V.getAttributes();for(const H in Q)if(Q[H].location>=0){const Mt=X[H];let At=J[H];if(At===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),Mt===void 0||Mt.attribute!==At||At&&Mt.data!==At.data)return!0;j++}return r.attributesNum!==j||r.index!==F}function g(M,L,V,F){const X={},J=L.attributes;let j=0;const Q=V.getAttributes();for(const H in Q)if(Q[H].location>=0){let Mt=J[H];Mt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor));const At={};At.attribute=Mt,Mt&&Mt.data&&(At.data=Mt.data),X[H]=At,j++}r.attributes=X,r.attributesNum=j,r.index=F}function x(){const M=r.newAttributes;for(let L=0,V=M.length;L<V;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){const V=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;V[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),X[M]!==L&&(i.vertexAttribDivisor(M,L),X[M]=L)}function y(){const M=r.newAttributes,L=r.enabledAttributes;for(let V=0,F=L.length;V<F;V++)L[V]!==M[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function _(M,L,V,F,X,J,j){j===!0?i.vertexAttribIPointer(M,L,V,X,J):i.vertexAttribPointer(M,L,V,F,X,J)}function v(M,L,V,F){x();const X=F.attributes,J=V.getAttributes(),j=L.defaultAttributeValues;for(const Q in J){const H=J[Q];if(H.location>=0){let ht=X[Q];if(ht===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){const Mt=ht.normalized,At=ht.itemSize,Ht=t.get(ht);if(Ht===void 0)continue;const ee=Ht.buffer,Y=Ht.type,rt=Ht.bytesPerElement,wt=Y===i.INT||Y===i.UNSIGNED_INT||ht.gpuType===zo;if(ht.isInterleavedBufferAttribute){const ct=ht.data,Ut=ct.stride,Vt=ht.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<H.locationSize;Ft++)m(H.location+Ft,ct.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)p(H.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ft=0;Ft<H.locationSize;Ft++)_(H.location+Ft,At/H.locationSize,Y,Mt,Ut*rt,(Vt+At/H.locationSize*Ft)*rt,wt)}else{if(ht.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct,ht.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ct=0;ct<H.locationSize;ct++)p(H.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ct=0;ct<H.locationSize;ct++)_(H.location+ct,At/H.locationSize,Y,Mt,At*rt,At/H.locationSize*ct*rt,wt)}}else if(j!==void 0){const Mt=j[Q];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(H.location,Mt);break;case 3:i.vertexAttrib3fv(H.location,Mt);break;case 4:i.vertexAttrib4fv(H.location,Mt);break;default:i.vertexAttrib1fv(H.location,Mt)}}}}y()}function A(){P();for(const M in n){const L=n[M];for(const V in L){const F=L[V];for(const X in F)h(F[X].object),delete F[X];delete L[V]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const V in L){const F=L[V];for(const X in F)h(F[X].object),delete F[X];delete L[V]}delete n[M.id]}function C(M){for(const L in n){const V=n[L];if(V[M.id]===void 0)continue;const F=V[M.id];for(const X in F)h(F[X].object),delete F[X];delete V[M.id]}}function P(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Qp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function em(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new oi,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const y=r?0:n,_=y*4;let v=m.clippingState||null;c.value=v,v=h(g,u,_,d);for(let A=0;A!==_;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function nm(i){let t=new WeakMap;function e(a,o){return o===Ya?a.mapping=Xi:o===Ja&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ya||o===Ja)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new df(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class jo extends _h{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vi=4,Gc=[.125,.215,.35,.446,.526,.582],hi=20,Sa=new jo,Hc=new vt;let ba=null,Ea=0,Ta=0,Aa=!1;const ci=(1+Math.sqrt(5))/2,Ni=1/ci,kc=[new D(-ci,Ni,0),new D(ci,Ni,0),new D(-Ni,0,ci),new D(Ni,0,ci),new D(0,ci,-Ni),new D(0,ci,Ni),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,Ea,Ta),this._renderer.xr.enabled=Aa,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Dn,format:ln,colorSpace:es,depthBuffer:!1},s=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(r)),this._blurMaterial=sm(r,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s){const o=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Hc),h.toneMapping=Jn,h.autoClear=!1;const d=new de({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new pt(new ke,d);let x=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Hc),x=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):y===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const _=this._cubeSize;rr(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;rr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new pt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):hi;p>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);const m=[];let y=0;for(let C=0;C<hi;++C){const P=C/x,E=Math.exp(-P*P/2);m.push(E),C===0?y+=E:C<p&&(y+=2*E)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const v=this._sizeLods[s],A=3*v*(s>_-Vi?s-_+Vi:0),T=4*(this._cubeSize-v);rr(e,A,T,3*v,2*v),c.setRenderTarget(e),c.render(f,Sa)}}function im(i){const t=[],e=[],n=[];let s=i;const r=i-Vi+1+Gc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Vi?c=Gc[a-i+Vi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),_=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,P=T>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(E,x*g*T),_.set(u,p*g*T);const M=[T,T,T,T,T,T];v.set(M,m*g*T)}const A=new oe;A.setAttribute("position",new ve(y,x)),A.setAttribute("uv",new ve(_,p)),A.setAttribute("faceIndex",new ve(v,m)),t.push(A),s>Vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(i,t,e){const n=new hn(i,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sm(i,t,e){const n=new Float32Array(hi),s=new D(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Xc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function qc(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Xo(){return`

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
	`}function rm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ya||c===Ja,h=c===Xi||c===qi;if(l||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Wc(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Wc(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function am(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,g=f.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){const A=y[_+0],T=y[_+1],C=y[_+2];u.push(A,T,T,C,C,A)}}else if(g!==void 0){const y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){const A=_+0,T=_+1,C=_+2;u.push(A,T,T,C,C,A)}}else return;const p=new(uh(u)?xh:gh)(u,1);p.version=x;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function cm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(u,d,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/a,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function lm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hm(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let A=o.attributes.position.count*v,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*f),P=new dh(C,A,T,f);P.type=gn,P.needsUpdate=!0;const E=v*4;for(let L=0;L<f;L++){const V=m[L],F=y[L],X=_[L],J=A*T*4*L;for(let j=0;j<V.count;j++){const Q=j*E;g===!0&&(s.fromBufferAttribute(V,j),C[J+Q+0]=s.x,C[J+Q+1]=s.y,C[J+Q+2]=s.z,C[J+Q+3]=0),x===!0&&(s.fromBufferAttribute(F,j),C[J+Q+4]=s.x,C[J+Q+5]=s.y,C[J+Q+6]=s.z,C[J+Q+7]=0),p===!0&&(s.fromBufferAttribute(X,j),C[J+Q+8]=s.x,C[J+Q+9]=s.y,C[J+Q+10]=s.z,C[J+Q+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new it(A,T)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function um(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Sh extends Ne{constructor(t,e,n,s,r,a,o,c,l,h=ki){if(h!==ki&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=mi),n===void 0&&h===Yi&&(n=$i),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new Ne,$c=new Sh(1,1),Eh=new dh,Th=new Zu,Ah=new Mh,Yc=[],Jc=[],Zc=new Float32Array(16),Kc=new Float32Array(9),Qc=new Float32Array(4);function ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kr(i,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),Te(e,n)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Te(e,n)}}function vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Te(e,n)}}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($c.compareFunction=hh,r=$c):r=bh,e.setTexture2D(t||r,s)}function Cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Th,s)}function Rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ah,s)}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eh,s)}function Lm(i){switch(i){case 5126:return fm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return _m;case 35667:case 35671:return Mm;case 35668:case 35672:return ym;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(i,t){i.uniform1fv(this.addr,t)}function Im(i,t){const e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Um(i,t){const e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Nm(i,t){const e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function zm(i,t){const e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fm(i,t){const e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Om(i,t){const e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Gm(i,t){i.uniform3iv(this.addr,t)}function Hm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Wm(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function Xm(i,t){i.uniform4uiv(this.addr,t)}function qm(i,t,e){const n=this.cache,s=t.length,r=kr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bh,r[a])}function $m(i,t,e){const n=this.cache,s=t.length,r=kr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Th,r[a])}function Ym(i,t,e){const n=this.cache,s=t.length,r=kr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ah,r[a])}function Jm(i,t,e){const n=this.cache,s=t.length,r=kr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Eh,r[a])}function Zm(i){switch(i){case 5126:return Dm;case 35664:return Im;case 35665:return Um;case 35666:return Nm;case 35674:return zm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return km;case 36294:return Wm;case 36295:return jm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Jm}}class Km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lm(e.type)}}class Qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}}class t0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function tl(i,t){i.seq.push(t),i.map[t.id]=t}function e0(i,t,e){const n=i.name,s=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),a=wa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){tl(e,l===void 0?new Km(o,i,t):new Qm(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new t0(o),tl(e,f)),e=f}}}class Lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);e0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function el(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const n0=37297;let i0=0;function s0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nl=new jt;function r0(i){Jt._getMatrix(nl,Jt.workingColorSpace,i);const t=`mat3( ${nl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function il(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s0(i.getShaderSource(t),a)}else return s}function a0(i,t){const e=r0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o0(i,t){let e;switch(t){case $l:e="Linear";break;case Yl:e="Reinhard";break;case Jl:e="Cineon";break;case No:e="ACESFilmic";break;case Zl:e="AgX";break;case Kl:e="Neutral";break;case Pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ar=new D;function c0(){Jt.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function h0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _s(i){return i!==""}function sl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(f0,p0)}const d0=new Map;function p0(i,t){let e=qt[t];if(e===void 0){const n=d0.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}const m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(i){return i.replace(m0,g0)}function g0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function v0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function M0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ql:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function y0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=x0(e),l=v0(e),h=_0(e),f=M0(e),u=y0(e),d=l0(e),g=h0(r),x=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`)):(p=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?o0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),c0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=Ao(a),a=sl(a,e),a=rl(a,e),o=Ao(o),o=sl(o,e),o=rl(o,e),a=al(a),o=al(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+p+a,v=y+m+o,A=el(s,s.VERTEX_SHADER,_),T=el(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(T).trim();let J=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{const Q=il(s,A,"vertex"),H=il(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+Q+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||X==="")&&(j=!1);j&&(L.diagnostics={runnable:J,programLog:V,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:m}})}s.deleteShader(A),s.deleteShader(T),P=new Lr(s,x),E=u0(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,n0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let b0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T0(t),e.set(t,n)),n}}class T0{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}}function A0(i,t,e,n,s,r,a){const o=new ph,c=new E0,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,M,L,V,F){const X=V.fog,J=F.geometry,j=E.isMeshStandardMaterial?V.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||j),H=Q&&Q.mapping===Vr?Q.image.height:null,ht=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=Mt!==void 0?Mt.length:0;let Ht=0;J.morphAttributes.position!==void 0&&(Ht=1),J.morphAttributes.normal!==void 0&&(Ht=2),J.morphAttributes.color!==void 0&&(Ht=3);let ee,Y,rt,wt;if(ht){const se=dn[ht];ee=se.vertexShader,Y=se.fragmentShader}else ee=E.vertexShader,Y=E.fragmentShader,c.update(E),rt=c.getVertexShaderID(E),wt=c.getFragmentShaderID(E);const ct=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Vt=F.isInstancedMesh===!0,Ft=F.isBatchedMesh===!0,Qt=!!E.map,K=!!E.matcap,st=!!Q,R=!!E.aoMap,Dt=!!E.lightMap,et=!!E.bumpMap,bt=!!E.normalMap,lt=!!E.displacementMap,Nt=!!E.emissiveMap,yt=!!E.metalnessMap,w=!!E.roughnessMap,S=E.anisotropy>0,z=E.clearcoat>0,q=E.dispersion>0,tt=E.iridescence>0,$=E.sheen>0,Ct=E.transmission>0,ft=S&&!!E.anisotropyMap,St=z&&!!E.clearcoatMap,$t=z&&!!E.clearcoatNormalMap,nt=z&&!!E.clearcoatRoughnessMap,Et=tt&&!!E.iridescenceMap,zt=tt&&!!E.iridescenceThicknessMap,Bt=$&&!!E.sheenColorMap,Tt=$&&!!E.sheenRoughnessMap,Yt=!!E.specularMap,Xt=!!E.specularColorMap,ce=!!E.specularIntensityMap,I=Ct&&!!E.transmissionMap,dt=Ct&&!!E.thicknessMap,W=!!E.gradientMap,Z=!!E.alphaMap,_t=E.alphaTest>0,mt=!!E.alphaHash,kt=!!E.extensions;let ge=Jn;E.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Re={shaderID:ht,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:Y,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&F._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&F.instanceColor!==null,instancingMorph:Vt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:es,alphaToCoverage:!!E.alphaToCoverage,map:Qt,matcap:K,envMap:st,envMapMode:st&&Q.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:Dt,bumpMap:et,normalMap:bt,displacementMap:u&&lt,emissiveMap:Nt,normalMapObjectSpace:bt&&E.normalMapType===Uu,normalMapTangentSpace:bt&&E.normalMapType===lh,metalnessMap:yt,roughnessMap:w,anisotropy:S,anisotropyMap:ft,clearcoat:z,clearcoatMap:St,clearcoatNormalMap:$t,clearcoatRoughnessMap:nt,dispersion:q,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:zt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:Yt,specularColorMap:Xt,specularIntensityMap:ce,transmission:Ct,transmissionMap:I,thicknessMap:dt,gradientMap:W,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:_t,alphaHash:mt,combine:E.combine,mapUv:Qt&&x(E.map.channel),aoMapUv:R&&x(E.aoMap.channel),lightMapUv:Dt&&x(E.lightMap.channel),bumpMapUv:et&&x(E.bumpMap.channel),normalMapUv:bt&&x(E.normalMap.channel),displacementMapUv:lt&&x(E.displacementMap.channel),emissiveMapUv:Nt&&x(E.emissiveMap.channel),metalnessMapUv:yt&&x(E.metalnessMap.channel),roughnessMapUv:w&&x(E.roughnessMap.channel),anisotropyMapUv:ft&&x(E.anisotropyMap.channel),clearcoatMapUv:St&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(E.sheenRoughnessMap.channel),specularMapUv:Yt&&x(E.specularMap.channel),specularColorMapUv:Xt&&x(E.specularColorMap.channel),specularIntensityMapUv:ce&&x(E.specularIntensityMap.channel),transmissionMapUv:I&&x(E.transmissionMap.channel),thicknessMapUv:dt&&x(E.thicknessMap.channel),alphaMapUv:Z&&x(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(bt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Qt||Z),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Qt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===re,decodeVideoTextureEmissive:Nt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ce,flipSided:E.side===Ve,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function m(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(M,E),_(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const M=g[E.type];let L;if(M){const V=dn[M];L=ws.clone(V.uniforms)}else L=E.uniforms;return L}function A(E,M){let L;for(let V=0,F=h.length;V<F;V++){const X=h[V];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new S0(i,M,E,r),h.push(L)),L}function T(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function w0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ll(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,g,x,p){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function o(f,u,d,g,x,p){const m=a(f,u,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,u,d,g,x,p){const m=a(f,u,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||C0),n.length>1&&n.sort(u||cl),s.length>1&&s.sort(u||cl)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function R0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ll,i.set(n,[a])):s>=r.length?(a=new ll,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new vt};break;case"SpotLight":e={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function L0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D0=0;function I0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U0(i){const t=new P0,e=L0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new Zt,a=new Zt;function o(l){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,_=0,v=0,A=0,T=0,C=0;l.sort(I0);for(let E=0,M=l.length;E<M;E++){const L=l[E],V=L.color,F=L.intensity,X=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*F,f+=V.g*F,u+=V.b*F;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],F);C++}else if(L.isDirectionalLight){const j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=j,d++}else if(L.isSpotLight){const j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(V).multiplyScalar(F),j.distance=X,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[x]=j;const Q=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,Q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=Q.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=J,v++}x++}else if(L.isRectAreaLight){const j=t.get(L);j.color.copy(V).multiplyScalar(F),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=j,p++}else if(L.isPointLight){const j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const Q=L.shadow,H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=j,g++}else if(L.isHemisphereLight){const j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(F),j.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[m]=j,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=C,n.version=D0++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const _=l[m];if(_.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function hl(i){const t=new U0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function N0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new hl(i),t.set(s,[o])):r>=a.length?(o=new hl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class z0 extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class F0 extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,t,e){let n=new Wo;const s=new it,r=new it,a=new ae,o=new z0({depthPacking:Iu}),c=new F0,l={},h=e.maxTextureSize,f={[Zn]:Ve,[Ve]:Zn,[Ce]:Ce},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:O0,fragmentShader:B0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new oe;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new pt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let m=this.type;this.render=function(T,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ln),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=m!==Rn&&this.type===Rn,X=m===Rn&&this.type!==Rn;for(let J=0,j=T.length;J<j;J++){const Q=T[J],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ht=H.getFrameExtents();if(s.multiply(ht),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||F===!0||X===!0){const At=this.type!==Rn?{minFilter:Ze,magFilter:Ze}:{};H.map!==null&&H.map.dispose(),H.map=new hn(s.x,s.y,At),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const Mt=H.getViewportCount();for(let At=0;At<Mt;At++){const Ht=H.getViewport(At);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),V.viewport(a),H.updateMatrices(Q,At),n=H.getFrustum(),v(C,P,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Rn&&y(H,P),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,M,L)};function y(T,C){const P=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,d,x,null)}function _(T,C,P,E){let M=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const V=M.uuid,F=C.uuid;let X=l[V];X===void 0&&(X={},l[V]=X);let J=X[F];J===void 0&&(J=M.clone(),X[F]=J,C.addEventListener("dispose",A)),M=J}if(M.visible=C.visible,M.wireframe=C.wireframe,E===Rn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=i.properties.get(M);V.light=P}return M}function v(T,C,P,E,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const F=t.update(T),X=T.material;if(Array.isArray(X)){const J=F.groups;for(let j=0,Q=J.length;j<Q;j++){const H=J[j],ht=X[H.materialIndex];if(ht&&ht.visible){const Mt=_(T,ht,E,M);T.onBeforeShadow(i,T,C,P,F,Mt,H),i.renderBufferDirect(P,null,F,Mt,T,H),T.onAfterShadow(i,T,C,P,F,Mt,H)}}}else if(X.visible){const J=_(T,X,E,M);T.onBeforeShadow(i,T,C,P,F,J,null),i.renderBufferDirect(P,null,F,J,T,null),T.onAfterShadow(i,T,C,P,F,J,null)}}const V=T.children;for(let F=0,X=V.length;F<X;F++)v(V[F],C,P,E,M)}function A(T){T.target.removeEventListener("dispose",A);for(const P in l){const E=l[P],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const G0={[Ha]:ka,[Wa]:qa,[ja]:$a,[ji]:Xa,[ka]:Ha,[qa]:Wa,[$a]:ja,[Xa]:ji};function H0(i,t){function e(){let I=!1;const dt=new ae;let W=null;const Z=new ae(0,0,0,0);return{setMask:function(_t){W!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),W=_t)},setLocked:function(_t){I=_t},setClear:function(_t,mt,kt,ge,Re){Re===!0&&(_t*=ge,mt*=ge,kt*=ge),dt.set(_t,mt,kt,ge),Z.equals(dt)===!1&&(i.clearColor(_t,mt,kt,ge),Z.copy(dt))},reset:function(){I=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,dt=!1,W=null,Z=null,_t=null;return{setReversed:function(mt){if(dt!==mt){const kt=t.get("EXT_clip_control");dt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const ge=_t;_t=null,this.setClear(ge)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(mt){W!==mt&&!I&&(i.depthMask(mt),W=mt)},setFunc:function(mt){if(dt&&(mt=G0[mt]),Z!==mt){switch(mt){case Ha:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=mt}},setLocked:function(mt){I=mt},setClear:function(mt){_t!==mt&&(dt&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){I=!1,W=null,Z=null,_t=null,dt=!1}}}function s(){let I=!1,dt=null,W=null,Z=null,_t=null,mt=null,kt=null,ge=null,Re=null;return{setTest:function(se){I||(se?ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(se){dt!==se&&!I&&(i.stencilMask(se),dt=se)},setFunc:function(se,sn,_n){(W!==se||Z!==sn||_t!==_n)&&(i.stencilFunc(se,sn,_n),W=se,Z=sn,_t=_n)},setOp:function(se,sn,_n){(mt!==se||kt!==sn||ge!==_n)&&(i.stencilOp(se,sn,_n),mt=se,kt=sn,ge=_n)},setLocked:function(se){I=se},setClear:function(se){Re!==se&&(i.clearStencil(se),Re=se)},reset:function(){I=!1,dt=null,W=null,Z=null,_t=null,mt=null,kt=null,ge=null,Re=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,_=null,v=null,A=null,T=null,C=new vt(0,0,0),P=0,E=!1,M=null,L=null,V=null,F=null,X=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Q=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),j=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),j=Q>=2);let ht=null,Mt={};const At=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),ee=new ae().fromArray(At),Y=new ae().fromArray(Ht);function rt(I,dt,W,Z){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<W;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(dt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const wt={};wt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(ji),et(!1),bt(mc),ct(i.CULL_FACE),R(Ln);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Vt(I,dt){return f[I]!==dt?(i.bindFramebuffer(I,dt),f[I]=dt,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Ft(I,dt){let W=d,Z=!1;if(I){W=u.get(dt),W===void 0&&(W=[],u.set(dt,W));const _t=I.textures;if(W.length!==_t.length||W[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,kt=_t.length;mt<kt;mt++)W[mt]=i.COLOR_ATTACHMENT0+mt;W.length=_t.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function Qt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const K={[li]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};K[du]=i.MIN,K[pu]=i.MAX;const st={[mu]:i.ZERO,[gu]:i.ONE,[xu]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(I,dt,W,Z,_t,mt,kt,ge,Re,se){if(I===Ln){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),I!==hu){if(I!==p||se!==E){if((m!==li||v!==li)&&(i.blendEquation(i.FUNC_ADD),m=li,v=li),se)switch(I){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,_=null,A=null,T=null,C.set(0,0,0),P=0,p=I,E=se}return}_t=_t||dt,mt=mt||W,kt=kt||Z,(dt!==m||_t!==v)&&(i.blendEquationSeparate(K[dt],K[_t]),m=dt,v=_t),(W!==y||Z!==_||mt!==A||kt!==T)&&(i.blendFuncSeparate(st[W],st[Z],st[mt],st[kt]),y=W,_=Z,A=mt,T=kt),(ge.equals(C)===!1||Re!==P)&&(i.blendColor(ge.r,ge.g,ge.b,Re),C.copy(ge),P=Re),p=I,E=!1}function Dt(I,dt){I.side===Ce?Ut(i.CULL_FACE):ct(i.CULL_FACE);let W=I.side===Ve;dt&&(W=!W),et(W),I.blending===Hi&&I.transparent===!1?R(Ln):R(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function bt(I){I!==ou?(ct(i.CULL_FACE),I!==L&&(I===mc?i.cullFace(i.BACK):I===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),L=I}function lt(I){I!==V&&(j&&i.lineWidth(I),V=I)}function Nt(I,dt,W){I?(ct(i.POLYGON_OFFSET_FILL),(F!==dt||X!==W)&&(i.polygonOffset(dt,W),F=dt,X=W)):Ut(i.POLYGON_OFFSET_FILL)}function yt(I){I?ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function w(I){I===void 0&&(I=i.TEXTURE0+J-1),ht!==I&&(i.activeTexture(I),ht=I)}function S(I,dt,W){W===void 0&&(ht===null?W=i.TEXTURE0+J-1:W=ht);let Z=Mt[W];Z===void 0&&(Z={type:void 0,texture:void 0},Mt[W]=Z),(Z.type!==I||Z.texture!==dt)&&(ht!==W&&(i.activeTexture(W),ht=W),i.bindTexture(I,dt||wt[I]),Z.type=I,Z.texture=dt)}function z(){const I=Mt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function Tt(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Yt(I,dt){let W=l.get(dt);W===void 0&&(W=new WeakMap,l.set(dt,W));let Z=W.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(dt,I.name),W.set(I,Z))}function Xt(I,dt){const Z=l.get(dt).get(I);c.get(dt)!==Z&&(i.uniformBlockBinding(dt,Z,I.__bindingPointIndex),c.set(dt,Z))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,Mt={},f={},u=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,_=null,v=null,A=null,T=null,C=new vt(0,0,0),P=0,E=!1,M=null,L=null,V=null,F=null,X=null,ee.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ut,bindFramebuffer:Vt,drawBuffers:Ft,useProgram:Qt,setBlending:R,setMaterial:Dt,setFlipSided:et,setCullFace:bt,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:yt,activeTexture:w,bindTexture:S,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:Et,texImage3D:zt,updateUBOMapping:Yt,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:nt,texSubImage2D:$,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Bt,viewport:Tt,reset:ce}}function ul(i,t,e,n){const s=k0(n);switch(e){case ih:return i*t;case rh:return i*t;case ah:return i*t*2;case Bo:return i*t/s.components*s.byteLength;case Vo:return i*t/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case Go:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Ho:return i*t*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Mo:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case So:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bo:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(i){switch(i){case Un:case th:return{byteLength:1,components:1};case As:case eh:case Dn:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case mi:case zo:case gn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return d?new OffscreenCanvas(w,S):Ur("canvas")}function x(w,S,z){let q=1;const tt=yt(w);if((tt.width>z||tt.height>z)&&(q=z/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(q*tt.width),Ct=Math.floor(q*tt.height);f===void 0&&(f=g($,Ct));const ft=S?g($,Ct):f;return ft.width=$,ft.height=Ct,ft.getContext("2d").drawImage(w,0,0,$,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Ct+")."),ft}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function p(w){return w.generateMipmaps}function m(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,S,z,q,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=S;if(S===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),S===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),S===i.RGBA){const Ct=tt?Gr:Jt.getTransfer(q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Ct===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(w,S){let z;return w?S===null||S===mi||S===$i?z=i.DEPTH24_STENCIL8:S===gn?z=i.DEPTH32F_STENCIL8:S===As&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===$i?z=i.DEPTH_COMPONENT24:S===gn?z=i.DEPTH_COMPONENT32F:S===As&&(z=i.DEPTH_COMPONENT16),z}function A(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ze&&w.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){const S=w.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function C(w){const S=w.target;S.removeEventListener("dispose",C),M(S)}function P(w){const S=n.get(w);if(S.__webglInit===void 0)return;const z=w.source,q=u.get(z);if(q){const tt=q[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(w),Object.keys(q).length===0&&u.delete(z)}n.remove(w)}function E(w){const S=n.get(w);i.deleteTexture(S.__webglTexture);const z=w.source,q=u.get(z);delete q[S.__cacheKey],a.memory.textures--}function M(w){const S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let tt=0;tt<S.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=w.textures;for(let q=0,tt=z.length;q<tt;q++){const $=n.get(z[q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[q])}n.remove(w)}let L=0;function V(){L=0}function F(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function X(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function J(w,S){const z=n.get(w);if(w.isVideoTexture&&lt(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,w,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function j(w,S){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Y(z,w,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Q(w,S){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Y(z,w,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function H(w,S){const z=n.get(w);if(w.version>0&&z.__version!==w.version){rt(z,w,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const ht={[Dr]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},Mt={[Ze]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},At={[Nu]:i.NEVER,[Gu]:i.ALWAYS,[zu]:i.LESS,[hh]:i.LEQUAL,[Fu]:i.EQUAL,[Vu]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function Ht(w,S){if(S.type===gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===ta||S.magFilter===Vs||S.magFilter===di||S.minFilter===mn||S.minFilter===ta||S.minFilter===Vs||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ht[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ht[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ht[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Mt[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Mt[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Vs&&S.minFilter!==di||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let tt=u.get(q);tt===void 0&&(tt={},u.set(q,tt));const $=X(S);if($!==w.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[$].usedTimes++;const Ct=tt[w.__cacheKey];Ct!==void 0&&(tt[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&E(S)),w.__cacheKey=$,w.__webglTexture=tt[$].texture}return z}function Y(w,S,z){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const tt=ee(w,S),$=S.source;e.bindTexture(q,w.__webglTexture,i.TEXTURE0+z);const Ct=n.get($);if($.version!==Ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);const ft=Jt.getPrimaries(Jt.workingColorSpace),St=S.colorSpace===qn?null:Jt.getPrimaries(S.colorSpace),$t=S.colorSpace===qn||ft===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let nt=x(S.image,!1,s.maxTextureSize);nt=Nt(S,nt);const Et=r.convert(S.format,S.colorSpace),zt=r.convert(S.type);let Bt=_(S.internalFormat,Et,zt,S.colorSpace,S.isVideoTexture);Ht(q,S);let Tt;const Yt=S.mipmaps,Xt=S.isVideoTexture!==!0,ce=Ct.__version===void 0||tt===!0,I=$.dataReady,dt=A(S,nt);if(S.isDepthTexture)Bt=v(S.format===Yi,S.type),ce&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,nt.width,nt.height,0,Et,zt,null));else if(S.isDataTexture)if(Yt.length>0){Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,Yt[0].width,Yt[0].height);for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Et,zt,Tt.data);S.generateMipmaps=!1}else Xt?(ce&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,nt.width,nt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,Et,zt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,nt.width,nt.height,0,Et,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Yt[0].width,Yt[0].height,nt.depth);for(let W=0,Z=Yt.length;W<Z;W++)if(Tt=Yt[W],S.format!==ln)if(Et!==null)if(Xt){if(I)if(S.layerUpdates.size>0){const _t=ul(Tt.width,Tt.height,S.format,S.type);for(const mt of S.layerUpdates){const kt=Tt.data.subarray(mt*_t/Tt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,mt,Tt.width,Tt.height,1,Et,kt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Tt.width,Tt.height,nt.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Bt,Tt.width,Tt.height,nt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Tt.width,Tt.height,nt.depth,Et,zt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Bt,Tt.width,Tt.height,nt.depth,0,Et,zt,Tt.data)}else{Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,Yt[0].width,Yt[0].height);for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],S.format!==ln?Et!==null?Xt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Tt.width,Tt.height,Et,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,W,Bt,Tt.width,Tt.height,0,Et,zt,Tt.data)}else if(S.isDataArrayTexture)if(Xt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,nt.width,nt.height,nt.depth),I)if(S.layerUpdates.size>0){const W=ul(nt.width,nt.height,S.format,S.type);for(const Z of S.layerUpdates){const _t=nt.data.subarray(Z*W/nt.data.BYTES_PER_ELEMENT,(Z+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,Et,zt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Et,zt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,nt.width,nt.height,nt.depth,0,Et,zt,nt.data);else if(S.isData3DTexture)Xt?(ce&&e.texStorage3D(i.TEXTURE_3D,dt,Bt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Et,zt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,nt.width,nt.height,nt.depth,0,Et,zt,nt.data);else if(S.isFramebufferTexture){if(ce)if(Xt)e.texStorage2D(i.TEXTURE_2D,dt,Bt,nt.width,nt.height);else{let W=nt.width,Z=nt.height;for(let _t=0;_t<dt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Bt,W,Z,0,Et,zt,null),W>>=1,Z>>=1}}else if(Yt.length>0){if(Xt&&ce){const W=yt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Bt,W.width,W.height)}for(let W=0,Z=Yt.length;W<Z;W++)Tt=Yt[W],Xt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Et,zt,Tt):e.texImage2D(i.TEXTURE_2D,W,Bt,Et,zt,Tt);S.generateMipmaps=!1}else if(Xt){if(ce){const W=yt(nt);e.texStorage2D(i.TEXTURE_2D,dt,Bt,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,zt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Et,zt,nt);p(S)&&m(q),Ct.__version=$.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function rt(w,S,z){if(S.image.length!==6)return;const q=ee(w,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const $=n.get(tt);if(tt.version!==$.__version||q===!0){e.activeTexture(i.TEXTURE0+z);const Ct=Jt.getPrimaries(Jt.workingColorSpace),ft=S.colorSpace===qn?null:Jt.getPrimaries(S.colorSpace),St=S.colorSpace===qn||Ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let Z=0;Z<6;Z++)!$t&&!nt?Et[Z]=x(S.image[Z],!0,s.maxCubemapSize):Et[Z]=nt?S.image[Z].image:S.image[Z],Et[Z]=Nt(S,Et[Z]);const zt=Et[0],Bt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Yt=_(S.internalFormat,Bt,Tt,S.colorSpace),Xt=S.isVideoTexture!==!0,ce=$.__version===void 0||q===!0,I=tt.dataReady;let dt=A(S,zt);Ht(i.TEXTURE_CUBE_MAP,S);let W;if($t){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,zt.width,zt.height);for(let Z=0;Z<6;Z++){W=Et[Z].mipmaps;for(let _t=0;_t<W.length;_t++){const mt=W[_t];S.format!==ln?Bt!==null?Xt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Bt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Bt,Tt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Yt,mt.width,mt.height,0,Bt,Tt,mt.data)}}}else{if(W=S.mipmaps,Xt&&ce){W.length>0&&dt++;const Z=yt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Et[Z].width,Et[Z].height,Bt,Tt,Et[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,Et[Z].width,Et[Z].height,0,Bt,Tt,Et[Z].data);for(let _t=0;_t<W.length;_t++){const kt=W[_t].image[Z].image;Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,kt.width,kt.height,Bt,Tt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,kt.width,kt.height,0,Bt,Tt,kt.data)}}else{Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Bt,Tt,Et[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,Bt,Tt,Et[Z]);for(let _t=0;_t<W.length;_t++){const mt=W[_t];Xt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Bt,Tt,mt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Yt,Bt,Tt,mt.image[Z])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),$.__version=tt.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function wt(w,S,z,q,tt,$){const Ct=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),St=_(z.internalFormat,Ct,ft,z.colorSpace),$t=n.get(S),nt=n.get(z);if(nt.__renderTarget=S,!$t.__hasExternalTextures){const Et=Math.max(1,S.width>>$),zt=Math.max(1,S.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,St,Et,zt,S.depth,0,Ct,ft,null):e.texImage2D(tt,$,St,Et,zt,0,Ct,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,nt.__webglTexture,0,et(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,nt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){const q=S.depthTexture,tt=q&&q.isDepthTexture?q.type:null,$=v(S.stencilBuffer,tt),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=et(S);bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,w)}else{const q=S.textures;for(let tt=0;tt<q.length;tt++){const $=q[tt],Ct=r.convert($.format,$.colorSpace),ft=r.convert($.type),St=_($.internalFormat,Ct,ft,$.colorSpace),$t=et(S);z&&bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,St,S.width,S.height):bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);const tt=q.__webglTexture,$=et(S);if(S.depthTexture.format===ki)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Yi)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Vt(w){const S=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const q=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=q}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,w)}else if(z){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[q],w,!1);else{const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,w,!1);else{const q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(w,S,z){const q=n.get(w);S!==void 0&&wt(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Vt(w)}function Qt(w){const S=w.texture,z=n.get(w),q=n.get(S);w.addEventListener("dispose",C);const tt=w.textures,$=w.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let St=0;St<S.mipmaps.length;St++)z.__webglFramebuffer[ft][St]=i.createFramebuffer()}else z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)z.__webglFramebuffer[ft]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ft=0,St=tt.length;ft<St;ft++){const $t=n.get(tt[ft]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&bt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const St=tt[ft];z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const $t=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),Et=_(St.internalFormat,$t,nt,St.colorSpace,w.isXRRenderTarget===!0),zt=et(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)wt(z.__webglFramebuffer[ft][St],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,St);else wt(z.__webglFramebuffer[ft],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,St=tt.length;ft<St;ft++){const $t=tt[ft],nt=n.get($t);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Ht(i.TEXTURE_2D,$t),wt(z.__webglFramebuffer,w,$t,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p($t)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ft=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),Ht(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)wt(z.__webglFramebuffer[St],w,S,i.COLOR_ATTACHMENT0,ft,St);else wt(z.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,ft,0);p(S)&&m(ft),e.unbindTexture()}w.depthBuffer&&Vt(w)}function K(w){const S=w.textures;for(let z=0,q=S.length;z<q;z++){const tt=S[z];if(p(tt)){const $=y(w),Ct=n.get(tt).__webglTexture;e.bindTexture($,Ct),m($),e.unbindTexture()}}}const st=[],R=[];function Dt(w){if(w.samples>0){if(bt(w)===!1){const S=w.textures,z=w.width,q=w.height;let tt=i.COLOR_BUFFER_BIT;const $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(w),ft=S.length>1;if(ft)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<S.length;St++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const $t=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,tt,i.NEAREST),c===!0&&(st.length=0,R.length=0,st.push(i.COLOR_ATTACHMENT0+St),w.depthBuffer&&w.resolveDepthBuffer===!1&&(st.push($),R.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const $t=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(w){return Math.min(s.maxSamples,w.samples)}function bt(w){const S=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(w){const S=a.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Nt(w,S){const z=w.colorSpace,q=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==es&&z!==qn&&(Jt.getTransfer(z)===re?(q!==ln||tt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Ft,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=bt}function j0(i,t){function e(n,s=qn){let r;const a=Jt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===ln)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Ho)return i.RGBA_INTEGER;if(n===Tr||n===Ar||n===wr||n===Cr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_o)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Mo||n===yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===So||n===bo||n===Eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class X0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q0={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:$0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z0 extends ns{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const x=new J0,p=e.getContextAttributes();let m=null,y=null;const _=[],v=[],A=new it;let T=null;const C=new Je;C.viewport=new ae;const P=new Je;P.viewport=new ae;const E=[C,P],M=new X0;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ca,_[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ca,_[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Ca,_[Y]=rt),rt.getHandSpace()};function F(Y){const rt=v.indexOf(Y.inputSource);if(rt===-1)return;const wt=_[rt];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,l||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<_.length;Y++){const rt=v[Y];rt!==null&&(v[Y]=null,_[Y].disconnect(rt))}L=null,V=null,x.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const rt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hn(d.framebufferWidth,d.framebufferHeight,{format:ln,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let rt=null,wt=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=p.stencil?Yi:ki,wt=p.stencil?$i:mi);const Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hn(u.textureWidth,u.textureHeight,{format:ln,type:Un,depthTexture:new Sh(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(Y){for(let rt=0;rt<Y.removed.length;rt++){const wt=Y.removed[rt],ct=v.indexOf(wt);ct>=0&&(v[ct]=null,_[ct].disconnect(wt))}for(let rt=0;rt<Y.added.length;rt++){const wt=Y.added[rt];let ct=v.indexOf(wt);if(ct===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=v.length){v.push(wt),ct=Vt;break}else if(v[Vt]===null){v[Vt]=wt,ct=Vt;break}if(ct===-1)break}const Ut=_[ct];Ut&&Ut.connect(wt)}}const j=new D,Q=new D;function H(Y,rt,wt){j.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);const ct=j.distanceTo(Q),Ut=rt.projectionMatrix.elements,Vt=wt.projectionMatrix.elements,Ft=Ut[14]/(Ut[10]-1),Qt=Ut[14]/(Ut[10]+1),K=(Ut[9]+1)/Ut[5],st=(Ut[9]-1)/Ut[5],R=(Ut[8]-1)/Ut[0],Dt=(Vt[8]+1)/Vt[0],et=Ft*R,bt=Ft*Dt,lt=ct/(-R+Dt),Nt=lt*-R;if(rt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Nt),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ut[10]===-1)Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const yt=Ft+lt,w=Qt+lt,S=et-Nt,z=bt+(ct-Nt),q=K*Qt/w*yt,tt=st*Qt/w*yt;Y.projectionMatrix.makePerspective(S,z,q,tt,yt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let rt=Y.near,wt=Y.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),M.near=P.near=C.near=rt,M.far=P.far=C.far=wt,(L!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,V=M.far),C.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;const ct=Y.parent,Ut=M.cameras;ht(M,ct);for(let Vt=0;Vt<Ut.length;Vt++)ht(Ut[Vt],ct);Ut.length===2?H(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),Mt(Y,M,ct)};function Mt(Y,rt,wt){wt===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=To*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let At=null;function Ht(Y,rt){if(h=rt.getViewerPose(l||a),g=rt,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ct=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Vt=0;Vt<wt.length;Vt++){const Ft=wt[Vt];let Qt=null;if(d!==null)Qt=d.getViewport(Ft);else{const st=f.getViewSubImage(u,Ft);Qt=st.viewport,Vt===0&&(t.setRenderTargetTextures(y,st.colorTexture,u.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let K=E[Vt];K===void 0&&(K=new Je,K.layers.enable(Vt),K.viewport=new ae,E[Vt]=K),K.matrix.fromArray(Ft.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ft.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Vt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(K)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Vt=f.getDepthInformation(wt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let wt=0;wt<_.length;wt++){const ct=v[wt],Ut=_[wt];ct!==null&&Ut!==void 0&&Ut.update(ct,rt,l||a)}At&&At(Y,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const ee=new yh;ee.setAnimationLoop(Ht),this.setAnimationLoop=function(Y){At=Y},this.dispose=function(){}}}const ai=new en,K0=new Zt;function Q0(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ve&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ve&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(p.envMap.value=_,ai.copy(v),ai.x*=-1,ai.y*=-1,ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(ai)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(y,A);const T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function h(y){const _=f();y.__bindingPointIndex=_;const v=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=v.length;T<C;T++){const P=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,M=P.length;E<M;E++){const L=P[E];if(d(L,T,E,A)===!0){const V=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let J=0;J<F.length;J++){const j=F[J],Q=x(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,V+X,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,A){const T=y.value,C=_+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const P=A[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){const _=y.uniforms;let v=0;const A=16;for(let C=0,P=_.length;C<P;C++){const E=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,L=E.length;M<L;M++){const V=E[M],F=Array.isArray(V.value)?V.value:[V.value];for(let X=0,J=F.length;X<J;X++){const j=F[X],Q=x(j),H=v%A,ht=H%Q.boundary,Mt=H+ht;v+=ht,Mt!==0&&A-Mt<Q.storage&&(v+=A-Mt),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=Q.storage}}}const T=v%A;return T>0&&(v+=A-T),y.__size=v,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){const _=y.target;_.removeEventListener("dispose",p);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class eg{constructor(t={}){const{canvas:e=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Jn,this.toneMappingExposure=1;const v=this;let A=!1,T=0,C=0,P=null,E=-1,M=null;const L=new ae,V=new ae;let F=null;const X=new vt(0);let J=0,j=e.width,Q=e.height,H=1,ht=null,Mt=null;const At=new ae(0,0,j,Q),Ht=new ae(0,0,j,Q);let ee=!1;const Y=new Wo;let rt=!1,wt=!1;const ct=new Zt,Ut=new Zt,Vt=new D,Ft=new ae,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function st(){return P===null?H:1}let R=n;function Dt(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),R===null){const U="webgl2";if(R=Dt(U,b),R===null)throw Dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let et,bt,lt,Nt,yt,w,S,z,q,tt,$,Ct,ft,St,$t,nt,Et,zt,Bt,Tt,Yt,Xt,ce,I;function dt(){et=new am(R),et.init(),Xt=new j0(R,et),bt=new tm(R,et,t,Xt),lt=new H0(R,et),bt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),Nt=new lm(R),yt=new w0,w=new W0(R,et,lt,yt,bt,Xt,Nt),S=new nm(v),z=new rm(v),q=new gf(R),ce=new Kp(R,q),tt=new om(R,q,Nt,ce),$=new um(R,tt,q,Nt),Bt=new hm(R,bt,w),nt=new em(yt),Ct=new A0(v,S,z,et,bt,ce,nt),ft=new Q0(v,yt),St=new R0,$t=new N0(et),zt=new Zp(v,S,z,lt,$,d,c),Et=new V0(v,$,bt),I=new tg(R,Nt,bt,lt),Tt=new Qp(R,et,Nt),Yt=new cm(R,et,Nt),Nt.programs=Ct.programs,v.capabilities=bt,v.extensions=et,v.properties=yt,v.renderLists=St,v.shadowMap=Et,v.state=lt,v.info=Nt}dt();const W=new Z0(v,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(j,Q,!1))},this.getSize=function(b){return b.set(j,Q)},this.setSize=function(b,U,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,Q=U,e.width=Math.floor(b*H),e.height=Math.floor(U*H),O===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(j*H,Q*H).floor()},this.setDrawingBufferSize=function(b,U,O){j=b,Q=U,H=O,e.width=Math.floor(b*O),e.height=Math.floor(U*O),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,U,O,B){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,U,O,B),lt.viewport(L.copy(At).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,U,O,B){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,U,O,B),lt.scissor(V.copy(Ht).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){lt.setScissorTest(ee=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){Mt=b},this.getClearColor=function(b){return b.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(b=!0,U=!0,O=!0){let B=0;if(b){let N=!1;if(P!==null){const at=P.texture.format;N=at===Ho||at===Go||at===Vo}if(N){const at=P.texture.type,gt=at===Un||at===mi||at===As||at===$i||at===Fo||at===Oo,Rt=zt.getClearColor(),Pt=zt.getClearAlpha(),Gt=Rt.r,Wt=Rt.g,Lt=Rt.b;gt?(g[0]=Gt,g[1]=Wt,g[2]=Lt,g[3]=Pt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Gt,x[1]=Wt,x[2]=Lt,x[3]=Pt,R.clearBufferiv(R.COLOR,0,x))}else B|=R.COLOR_BUFFER_BIT}U&&(B|=R.DEPTH_BUFFER_BIT),O&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),St.dispose(),$t.dispose(),yt.dispose(),S.dispose(),z.dispose(),$.dispose(),ce.dispose(),I.dispose(),Ct.dispose(),W.dispose(),W.removeEventListener("sessionstart",nc),W.removeEventListener("sessionend",ic),Qn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=Nt.autoReset,U=Et.enabled,O=Et.autoUpdate,B=Et.needsUpdate,N=Et.type;dt(),Nt.autoReset=b,Et.enabled=U,Et.autoUpdate=O,Et.needsUpdate=B,Et.type=N}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function kt(b){const U=b.target;U.removeEventListener("dispose",kt),ge(U)}function ge(b){Re(b),yt.remove(b)}function Re(b){const U=yt.get(b).programs;U!==void 0&&(U.forEach(function(O){Ct.releaseProgram(O)}),b.isShaderMaterial&&Ct.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,O,B,N,at){U===null&&(U=Qt);const gt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=$h(b,U,O,B,N);lt.setMaterial(B,gt);let Pt=O.index,Gt=1;if(B.wireframe===!0){if(Pt=tt.getWireframeAttribute(O),Pt===void 0)return;Gt=2}const Wt=O.drawRange,Lt=O.attributes.position;let te=Wt.start*Gt,le=(Wt.start+Wt.count)*Gt;at!==null&&(te=Math.max(te,at.start*Gt),le=Math.min(le,(at.start+at.count)*Gt)),Pt!==null?(te=Math.max(te,0),le=Math.min(le,Pt.count)):Lt!=null&&(te=Math.max(te,0),le=Math.min(le,Lt.count));const he=le-te;if(he<0||he===1/0)return;ce.setup(N,B,Rt,O,Pt);let Oe,ne=Tt;if(Pt!==null&&(Oe=q.get(Pt),ne=Yt,ne.setIndex(Oe)),N.isMesh)B.wireframe===!0?(lt.setLineWidth(B.wireframeLinewidth*st()),ne.setMode(R.LINES)):ne.setMode(R.TRIANGLES);else if(N.isLine){let It=B.linewidth;It===void 0&&(It=1),lt.setLineWidth(It*st()),N.isLineSegments?ne.setMode(R.LINES):N.isLineLoop?ne.setMode(R.LINE_LOOP):ne.setMode(R.LINE_STRIP)}else N.isPoints?ne.setMode(R.POINTS):N.isSprite&&ne.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,Mn=N._multiDrawCounts,ie=N._multiDrawCount,rn=Pt?q.get(Pt).bytesPerElement:1,yi=yt.get(B).currentProgram.getUniforms();for(let je=0;je<ie;je++)yi.setValue(R,"_gl_DrawID",je),ne.render(It[je]/rn,Mn[je])}else if(N.isInstancedMesh)ne.renderInstances(te,he,N.count);else if(O.isInstancedBufferGeometry){const It=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Mn=Math.min(O.instanceCount,It);ne.renderInstances(te,he,Mn)}else ne.render(te,he)};function se(b,U,O){b.transparent===!0&&b.side===Ce&&b.forceSinglePass===!1?(b.side=Ve,b.needsUpdate=!0,Ds(b,U,O),b.side=Zn,b.needsUpdate=!0,Ds(b,U,O),b.side=Ce):Ds(b,U,O)}this.compile=function(b,U,O=null){O===null&&(O=b),m=$t.get(O),m.init(U),_.push(m),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),b!==O&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const B=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const at=N.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){const Rt=at[gt];se(Rt,O,N),B.add(Rt)}else se(at,O,N),B.add(at)}),_.pop(),m=null,B},this.compileAsync=function(b,U,O=null){const B=this.compile(b,U,O);return new Promise(N=>{function at(){if(B.forEach(function(gt){yt.get(gt).currentProgram.isReady()&&B.delete(gt)}),B.size===0){N(b);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let sn=null;function _n(b){sn&&sn(b)}function nc(){Qn.stop()}function ic(){Qn.start()}const Qn=new yh;Qn.setAnimationLoop(_n),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(b){sn=b,W.setAnimationLoop(b),b===null?Qn.stop():Qn.start()},W.addEventListener("sessionstart",nc),W.addEventListener("sessionend",ic),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,P),m=$t.get(b,_.length),m.init(U),_.push(m),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ut),wt=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,wt),p=St.get(b,y.length),p.init(),y.push(p),W.enabled===!0&&W.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&$r(at,U,-1/0,v.sortObjects)}$r(b,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ht,Mt),K=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,K&&zt.addToRenderList(p,b),this.info.render.frame++,rt===!0&&nt.beginShadows();const O=m.state.shadowsArray;Et.render(O,b,U),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=p.opaque,N=p.transmissive;if(m.setupLights(),U.isArrayCamera){const at=U.cameras;if(N.length>0)for(let gt=0,Rt=at.length;gt<Rt;gt++){const Pt=at[gt];rc(B,N,b,Pt)}K&&zt.render(b);for(let gt=0,Rt=at.length;gt<Rt;gt++){const Pt=at[gt];sc(p,b,Pt,Pt.viewport)}}else N.length>0&&rc(B,N,b,U),K&&zt.render(b),sc(p,b,U);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,U),ce.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],rt===!0&&nt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function $r(b,U,O,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){B&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ut);const gt=$.update(b),Rt=b.material;Rt.visible&&p.push(b,gt,Rt,O,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const gt=$.update(b),Rt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ft.copy(gt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){const Pt=gt.groups;for(let Gt=0,Wt=Pt.length;Gt<Wt;Gt++){const Lt=Pt[Gt],te=Rt[Lt.materialIndex];te&&te.visible&&p.push(b,gt,te,O,Ft.z,Lt)}}else Rt.visible&&p.push(b,gt,Rt,O,Ft.z,null)}}const at=b.children;for(let gt=0,Rt=at.length;gt<Rt;gt++)$r(at[gt],U,O,B)}function sc(b,U,O,B){const N=b.opaque,at=b.transmissive,gt=b.transparent;m.setupLightsView(O),rt===!0&&nt.setGlobalState(v.clippingPlanes,O),B&&lt.viewport(L.copy(B)),N.length>0&&Ls(N,U,O),at.length>0&&Ls(at,U,O),gt.length>0&&Ls(gt,U,O),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function rc(b,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new hn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Dn:Un,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const at=m.state.transmissionRenderTarget[B.id],gt=B.viewport||L;at.setSize(gt.z,gt.w);const Rt=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(X),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),K&&zt.render(O);const Pt=v.toneMapping;v.toneMapping=Jn;const Gt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),rt===!0&&nt.setGlobalState(v.clippingPlanes,B),Ls(b,O,B),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Lt=0,te=U.length;Lt<te;Lt++){const le=U[Lt],he=le.object,Oe=le.geometry,ne=le.material,It=le.group;if(ne.side===Ce&&he.layers.test(B.layers)){const Mn=ne.side;ne.side=Ve,ne.needsUpdate=!0,ac(he,O,B,Oe,ne,It),ne.side=Mn,ne.needsUpdate=!0,Wt=!0}}Wt===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}v.setRenderTarget(Rt),v.setClearColor(X,J),Gt!==void 0&&(B.viewport=Gt),v.toneMapping=Pt}function Ls(b,U,O){const B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=b.length;N<at;N++){const gt=b[N],Rt=gt.object,Pt=gt.geometry,Gt=B===null?gt.material:B,Wt=gt.group;Rt.layers.test(O.layers)&&ac(Rt,U,O,Pt,Gt,Wt)}}function ac(b,U,O,B,N,at){b.onBeforeRender(v,U,O,B,N,at),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,U,O,B,b,at),N.transparent===!0&&N.side===Ce&&N.forceSinglePass===!1?(N.side=Ve,N.needsUpdate=!0,v.renderBufferDirect(O,U,B,N,b,at),N.side=Zn,N.needsUpdate=!0,v.renderBufferDirect(O,U,B,N,b,at),N.side=Ce):v.renderBufferDirect(O,U,B,N,b,at),b.onAfterRender(v,U,O,B,N,at)}function Ds(b,U,O){U.isScene!==!0&&(U=Qt);const B=yt.get(b),N=m.state.lights,at=m.state.shadowsArray,gt=N.state.version,Rt=Ct.getParameters(b,N.state,at,U,O),Pt=Ct.getProgramCacheKey(Rt);let Gt=B.programs;B.environment=b.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(b.isMeshStandardMaterial?z:S).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",kt),Gt=new Map,B.programs=Gt);let Wt=Gt.get(Pt);if(Wt!==void 0){if(B.currentProgram===Wt&&B.lightsStateVersion===gt)return cc(b,Rt),Wt}else Rt.uniforms=Ct.getUniforms(b),b.onBeforeCompile(Rt,v),Wt=Ct.acquireProgram(Rt,Pt),Gt.set(Pt,Wt),B.uniforms=Rt.uniforms;const Lt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),cc(b,Rt),B.needsLights=Jh(b),B.lightsStateVersion=gt,B.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Wt,B.uniformsList=null,Wt}function oc(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Lr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function cc(b,U){const O=yt.get(b);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function $h(b,U,O,B,N){U.isScene!==!0&&(U=Qt),w.resetTextureUnits();const at=U.fog,gt=B.isMeshStandardMaterial?U.environment:null,Rt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:es,Pt=(B.isMeshStandardMaterial?z:S).get(B.envMap||gt),Gt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Wt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Lt=!!O.morphAttributes.position,te=!!O.morphAttributes.normal,le=!!O.morphAttributes.color;let he=Jn;B.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(he=v.toneMapping);const Oe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=Oe!==void 0?Oe.length:0,It=yt.get(B),Mn=m.state.lights;if(rt===!0&&(wt===!0||b!==M)){const Ke=b===M&&B.id===E;nt.setState(B,b,Ke)}let ie=!1;B.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Mn.state.version||It.outputColorSpace!==Rt||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==Pt||B.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==Wt||It.morphTargets!==Lt||It.morphNormals!==te||It.morphColors!==le||It.toneMapping!==he||It.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,It.__version=B.version);let rn=It.currentProgram;ie===!0&&(rn=Ds(B,U,N));let yi=!1,je=!1,os=!1;const ue=rn.getUniforms(),fn=It.uniforms;if(lt.useProgram(rn.program)&&(yi=!0,je=!0,os=!0),B.id!==E&&(E=B.id,je=!0),yi||M!==b){lt.buffers.depth.getReversed()?(ct.copy(b.projectionMatrix),ju(ct),Xu(ct),ue.setValue(R,"projectionMatrix",ct)):ue.setValue(R,"projectionMatrix",b.projectionMatrix),ue.setValue(R,"viewMatrix",b.matrixWorldInverse);const Nn=ue.map.cameraPosition;Nn!==void 0&&Nn.setValue(R,Vt.setFromMatrixPosition(b.matrixWorld)),bt.logarithmicDepthBuffer&&ue.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,je=!0,os=!0)}if(N.isSkinnedMesh){ue.setOptional(R,N,"bindMatrix"),ue.setOptional(R,N,"bindMatrixInverse");const Ke=N.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ue.setValue(R,"boneTexture",Ke.boneTexture,w))}N.isBatchedMesh&&(ue.setOptional(R,N,"batchingTexture"),ue.setValue(R,"batchingTexture",N._matricesTexture,w),ue.setOptional(R,N,"batchingIdTexture"),ue.setValue(R,"batchingIdTexture",N._indirectTexture,w),ue.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(R,"batchingColorTexture",N._colorsTexture,w));const cs=O.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&Bt.update(N,O,rn),(je||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,ue.setValue(R,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(fn.envMap.value=Pt,fn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),je&&(ue.setValue(R,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&Yh(fn,os),at&&B.fog===!0&&ft.refreshFogUniforms(fn,at),ft.refreshMaterialUniforms(fn,B,H,Q,m.state.transmissionRenderTarget[b.id]),Lr.upload(R,oc(It),fn,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Lr.upload(R,oc(It),fn,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(R,"center",N.center),ue.setValue(R,"modelViewMatrix",N.modelViewMatrix),ue.setValue(R,"normalMatrix",N.normalMatrix),ue.setValue(R,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Ke=B.uniformsGroups;for(let Nn=0,zn=Ke.length;Nn<zn;Nn++){const lc=Ke[Nn];I.update(lc,rn),I.bind(lc,rn)}}return rn}function Yh(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Jh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,O){yt.get(b.texture).__webglTexture=U,yt.get(b.depthTexture).__webglTexture=O;const B=yt.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const O=yt.get(b);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,O=0){P=b,T=U,C=O;let B=!0,N=null,at=!1,gt=!1;if(b){const Pt=yt.get(b);if(Pt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(R.FRAMEBUFFER,null),B=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Pt.__hasExternalTextures)w.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Lt=b.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(gt=!0);const Wt=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?N=Wt[U][O]:N=Wt[U],at=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?N=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?N=Wt[O]:N=Wt,L.copy(b.viewport),V.copy(b.scissor),F=b.scissorTest}else L.copy(At).multiplyScalar(H).floor(),V.copy(Ht).multiplyScalar(H).floor(),F=ee;if(lt.bindFramebuffer(R.FRAMEBUFFER,N)&&B&&lt.drawBuffers(b,N),lt.viewport(L),lt.scissor(V),lt.setScissorTest(F),at){const Pt=yt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,O)}else if(gt){const Pt=yt.get(b.texture),Gt=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,O||0,Gt)}E=-1},this.readRenderTargetPixels=function(b,U,O,B,N,at,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);try{const Pt=b.texture,Gt=Pt.format,Wt=Pt.type;if(!bt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&O>=0&&O<=b.height-N&&R.readPixels(U,O,B,N,Xt.convert(Gt),Xt.convert(Wt),at)}finally{const Pt=P!==null?yt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,U,O,B,N,at,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){const Pt=b.texture,Gt=Pt.format,Wt=Pt.type;if(!bt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-B&&O>=0&&O<=b.height-N){lt.bindFramebuffer(R.FRAMEBUFFER,Rt);const Lt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.bufferData(R.PIXEL_PACK_BUFFER,at.byteLength,R.STREAM_READ),R.readPixels(U,O,B,N,Xt.convert(Gt),Xt.convert(Wt),0);const te=P!==null?yt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,te);const le=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wu(R,le,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,at),R.deleteBuffer(Lt),R.deleteSync(le),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,O=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-O),N=Math.floor(b.image.width*B),at=Math.floor(b.image.height*B),gt=U!==null?U.x:0,Rt=U!==null?U.y:0;w.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,gt,Rt,N,at),lt.unbindTexture()},this.copyTextureToTexture=function(b,U,O=null,B=null,N=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],U=arguments[2],N=arguments[3]||0,O=null);let at,gt,Rt,Pt,Gt,Wt,Lt,te,le;const he=b.isCompressedTexture?b.mipmaps[N]:b.image;O!==null?(at=O.max.x-O.min.x,gt=O.max.y-O.min.y,Rt=O.isBox3?O.max.z-O.min.z:1,Pt=O.min.x,Gt=O.min.y,Wt=O.isBox3?O.min.z:0):(at=he.width,gt=he.height,Rt=he.depth||1,Pt=0,Gt=0,Wt=0),B!==null?(Lt=B.x,te=B.y,le=B.z):(Lt=0,te=0,le=0);const Oe=Xt.convert(U.format),ne=Xt.convert(U.type);let It;U.isData3DTexture?(w.setTexture3D(U,0),It=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),It=R.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const Mn=R.getParameter(R.UNPACK_ROW_LENGTH),ie=R.getParameter(R.UNPACK_IMAGE_HEIGHT),rn=R.getParameter(R.UNPACK_SKIP_PIXELS),yi=R.getParameter(R.UNPACK_SKIP_ROWS),je=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,he.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,he.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt);const os=b.isDataArrayTexture||b.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const fn=yt.get(b),cs=yt.get(U),Ke=yt.get(fn.__renderTarget),Nn=yt.get(cs.__renderTarget);lt.bindFramebuffer(R.READ_FRAMEBUFFER,Ke.__webglFramebuffer),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let zn=0;zn<Rt;zn++)os&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,N,Wt+zn),b.isDepthTexture?(ue&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,le+zn),R.blitFramebuffer(Pt,Gt,at,gt,Lt,te,at,gt,R.DEPTH_BUFFER_BIT,R.NEAREST)):ue?R.copyTexSubImage3D(It,N,Lt,te,le+zn,Pt,Gt,at,gt):R.copyTexSubImage2D(It,N,Lt,te,le+zn,Pt,Gt,at,gt);lt.bindFramebuffer(R.READ_FRAMEBUFFER,null),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ue?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(It,N,Lt,te,le,at,gt,Rt,Oe,ne,he.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(It,N,Lt,te,le,at,gt,Rt,Oe,he.data):R.texSubImage3D(It,N,Lt,te,le,at,gt,Rt,Oe,ne,he):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Lt,te,at,gt,Oe,ne,he.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Lt,te,he.width,he.height,Oe,he.data):R.texSubImage2D(R.TEXTURE_2D,N,Lt,te,at,gt,Oe,ne,he);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ie),R.pixelStorei(R.UNPACK_SKIP_PIXELS,rn),R.pixelStorei(R.UNPACK_SKIP_ROWS,yi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,je),N===0&&U.generateMipmaps&&R.generateMipmap(It),lt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,O=null,B=null,N=0){return b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,O,B,N)},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,lt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class qo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ng extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ig extends Ne{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fl extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new Zt,dl=new Zt,or=[],pl=new vi,sg=new Zt,ps=new pt,ms=new _i;class Nr extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),pl.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),ms.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),dl.multiplyMatrices(n,zi),ps.matrixWorld=dl,ps.raycast(t,or);for(let a=0,o=or.length;a<o;a++){const c=or[a];c.instanceId=r,c.object=this,e.push(c)}or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ig(new Float32Array(s*this.count),s,this.count,Bo,gn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $o extends Mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new D,Fr=new D,ml=new Zt,gs=new ko,cr=new _i,Ra=new D,gl=new D;class rg extends _e{constructor(t=new oe,e=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zr.fromBufferAttribute(e,s-1),Fr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zr.distanceTo(Fr);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;ml.copy(s).invert(),gs.copy(t.ray).applyMatrix4(ml);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=l){const m=h.getX(x),y=h.getX(x+1),_=lr(this,t,gs,c,m,y);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(d),m=lr(this,t,gs,c,x,p);m&&e.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=l){const m=lr(this,t,gs,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){const x=lr(this,t,gs,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function lr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(zr.fromBufferAttribute(a,s),Fr.fromBufferAttribute(a,r),e.distanceSqToSegment(zr,Fr,Ra,gl)>n)return;Ra.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ra);if(!(c<t.near||c>t.far))return{distance:c,point:gl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const xl=new D,vl=new D;class wh extends rg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xl.fromBufferAttribute(e,s),vl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xl.distanceTo(vl);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Or extends Mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _l=new Zt,wo=new ko,hr=new _i,ur=new D;class Co extends _e{constructor(t=new oe,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;_l.copy(s).invert(),wo.copy(t.ray).applyMatrix4(_l);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=u,x=d;g<x;g++){const p=l.getX(g);ur.fromBufferAttribute(f,p),Ml(ur,p,c,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,x=d;g<x;g++)ur.fromBufferAttribute(f,g),Ml(ur,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ml(i,t,e,n,s,r,a){const o=wo.distanceSqToPoint(i);if(o<e){const c=new D;wo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ag extends Ne{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new it:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,c=new Zt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(De(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yo extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new it){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class og extends Yo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const fr=new D,Pa=new Jo,La=new Jo,Da=new Jo;class cg extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),l=fr);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Pa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,p),La.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,p),Da.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),La.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Da.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Pa.calc(c),La.calc(c),Da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function lg(i,t){const e=1-i;return e*e*t}function hg(i,t){return 2*(1-i)*i*t}function ug(i,t){return i*i*t}function bs(i,t,e,n){return lg(i,t)+hg(i,e)+ug(i,n)}function fg(i,t){const e=1-i;return e*e*e*t}function dg(i,t){const e=1-i;return 3*e*e*i*t}function pg(i,t){return 3*(1-i)*i*i*t}function mg(i,t){return i*i*i*t}function Es(i,t,e,n,s){return fg(i,t)+dg(i,e)+pg(i,n)+mg(i,s)}class Ch extends vn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gg extends vn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rh extends vn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xg extends vn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends vn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vg extends vn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y),bs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lh extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(yl(o,c.x,l.x,h.x,f.x),yl(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var Ro=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:cg,CubicBezierCurve:Ch,CubicBezierCurve3:gg,EllipseCurve:Yo,LineCurve:Rh,LineCurve3:xg,QuadraticBezierCurve:Ph,QuadraticBezierCurve3:vg,SplineCurve:Lh});class _g extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ro[s.type]().fromJSON(s))}return this}}class Sl extends _g{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rh(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ph(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Ch(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Yo(t,e,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zo extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new D,h=new it;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const x=[],p=n/2;let m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function y(){const v=new D,A=new D;let T=0;const C=(e-t)/n;for(let P=0;P<=r;P++){const E=[],M=P/r,L=M*(e-t)+t;for(let V=0;V<=s;V++){const F=V/s,X=F*c+o,J=Math.sin(X),j=Math.cos(X);A.x=L*J,A.y=-M*n+p,A.z=L*j,f.push(A.x,A.y,A.z),v.set(J,C,j).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-M),E.push(g++)}x.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const M=x[E][P],L=x[E+1][P],V=x[E+1][P+1],F=x[E][P+1];(t>0||E!==0)&&(h.push(M,L,F),T+=3),(e>0||E!==r-1)&&(h.push(L,V,F),T+=3)}l.addGroup(m,T,0),m+=T}function _(v){const A=g,T=new it,C=new D;let P=0;const E=v===!0?t:e,M=v===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,p*M,0),u.push(0,M,0),d.push(.5,.5),g++;const L=g;for(let V=0;V<=s;V++){const X=V/s*c+o,J=Math.cos(X),j=Math.sin(X);C.x=E*j,C.y=p*M,C.z=E*J,f.push(C.x,C.y,C.z),u.push(0,M,0),T.x=J*.5+.5,T.y=j*.5*M+.5,d.push(T.x,T.y),g++}for(let V=0;V<s;V++){const F=A+V,X=L+V;v===!0?h.push(X,X+1,F):h.push(X+1,X,F),P+=3}l.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class un extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rs extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new D,v=new D,A=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],v),d(e[T+2],A),c(_,v,A,y)}function c(y,_,v,A){const T=A+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const E=y.clone().lerp(v,P/T),M=_.clone().lerp(v,P/T),L=T-P;for(let V=0;V<=L;V++)V===0&&P===T?C[P][V]=E:C[P][V]=E.clone().lerp(M,V/L)}for(let P=0;P<T;P++)for(let E=0;E<2*(T-P)-1;E++){const M=Math.floor(E/2);E%2===0?(u(C[P][M+1]),u(C[P+1][M]),u(C[P][M])):(u(C[P][M+1]),u(C[P+1][M+1]),u(C[P+1][M]))}}function l(y){const _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const v=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(v,1-A)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const _=a[y+0],v=a[y+2],A=a[y+4],T=Math.max(_,v,A),C=Math.min(_,v,A);T>.9&&C<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){const v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const y=new D,_=new D,v=new D,A=new D,T=new it,C=new it,P=new it;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),T.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),A.copy(y).add(_).add(v).divideScalar(3);const L=p(A);x(T,M+0,y,L),x(C,M+2,_,L),x(P,M+4,v,L)}}function x(y,_,v,A){A<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.vertices,t.indices,t.radius,t.details)}}class Br extends rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Br(t.radius,t.detail)}}const dr=new D,pr=new D,Ia=new D,mr=new tn;class Mg extends oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Pr*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:x,b:p,c:m}=mr;if(x.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),mr.getNormal(Ia),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const _=(y+1)%3,v=f[y],A=f[_],T=mr[h[y]],C=mr[h[_]],P=`${v}_${A}`,E=`${A}_${v}`;E in u&&u[E]?(Ia.dot(u[E].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(C.x,C.y,C.z)),u[E]=null):P in u||(u[P]={index0:l[y],index1:l[_],normal:Ia.clone()})}}for(const g in u)if(u[g]){const{index0:x,index1:p}=u[g];dr.fromBufferAttribute(o,x),pr.fromBufferAttribute(o,p),d.push(dr.x,dr.y,dr.z),d.push(pr.x,pr.y,pr.z)}this.setAttribute("position",new Kt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Dh extends Sl{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Sl().fromJSON(s))}return this}}const yg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ih(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,d;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Cs(r,a,e,o,c,d,0),a}};function Ih(i,t,e,n,s){let r,a;if(s===Fg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=bl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=bl(r,i[r],i[r+1],a);return a&&Wr(a,a.next)&&(Ps(a),a=a.next),a}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||me(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Lg(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?bg(i,n,s,r):Sg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ps(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Eg(gi(i),t,e),Cs(i,t,e,n,s,r,2)):a===2&&Tg(i,t,e,n,s,r):Cs(gi(i),t,e,n,s,r,1);break}}}function Sg(i){const t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Gi(s,o,r,c,a,l,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(me(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,x=o>c?o>l?o:l:c>l?c:l,p=h>f?h>u?h:u:f>u?f:u,m=Po(d,g,t,e,n),y=Po(x,p,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Gi(o,h,c,f,l,u,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Gi(o,h,c,f,l,u,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Gi(o,h,c,f,l,u,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Gi(o,h,c,f,l,u,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Eg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Wr(s,r)&&Uh(s,n,n.next,r)&&Rs(s,r)&&Rs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ps(n),Ps(n.next),n=i=r),n=n.next}while(n!==i);return gi(n)}function Tg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ug(a,o)){let c=Nh(a,o);a=gi(a,a.next),c=gi(c,c.next),Cs(a,t,e,n,s,r,0),Cs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ag(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Ih(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ig(l));for(s.sort(wg),r=0;r<s.length;r++)e=Cg(s[r],e);return e}function wg(i,t){return i.x-t.x}function Cg(i,t){const e=Rg(i,t);if(!e)return t;const n=Nh(e,i);return gi(n,n.next),gi(e,e.next)}function Rg(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Rs(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Pg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Pg(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function Lg(i,t,e,n){let s=i;do s.z===0&&(s.z=Po(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Po(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ig(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ug(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(Rs(i,t)&&Rs(t,i)&&zg(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Wr(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Uh(i,t,e,n){const s=xr(me(i,t,e)),r=xr(me(i,t,n)),a=xr(me(e,n,i)),o=xr(me(e,n,t));return!!(s!==r&&a!==o||s===0&&gr(i,e,t)||r===0&&gr(i,n,t)||a===0&&gr(e,i,n)||o===0&&gr(e,t,n))}function gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rs(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function zg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nh(i,t){const e=new Lo(i.i,i.x,i.y),n=new Lo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bl(i,t,e,n){const s=new Lo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ts{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];El(t),Tl(n,t);let a=t.length;e.forEach(El);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Tl(n,e[c]);const o=yg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function El(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ko extends oe{constructor(t=new Dh([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Og;let _,v=!1,A,T,C,P;m&&(_=m.getSpacedPoints(h),v=!0,u=!1,A=m.computeFrenetFrames(h,!1),T=new D,C=new D,P=new D),u||(p=0,d=0,g=0,x=0);const E=o.extractPoints(l);let M=E.shape;const L=E.holes;if(!Ts.isClockWise(M)){M=M.reverse();for(let K=0,st=L.length;K<st;K++){const R=L[K];Ts.isClockWise(R)&&(L[K]=R.reverse())}}const F=Ts.triangulateShape(M,L),X=M;for(let K=0,st=L.length;K<st;K++){const R=L[K];M=M.concat(R)}function J(K,st,R){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(st,R)}const j=M.length,Q=F.length;function H(K,st,R){let Dt,et,bt;const lt=K.x-st.x,Nt=K.y-st.y,yt=R.x-K.x,w=R.y-K.y,S=lt*lt+Nt*Nt,z=lt*w-Nt*yt;if(Math.abs(z)>Number.EPSILON){const q=Math.sqrt(S),tt=Math.sqrt(yt*yt+w*w),$=st.x-Nt/q,Ct=st.y+lt/q,ft=R.x-w/tt,St=R.y+yt/tt,$t=((ft-$)*w-(St-Ct)*yt)/(lt*w-Nt*yt);Dt=$+lt*$t-K.x,et=Ct+Nt*$t-K.y;const nt=Dt*Dt+et*et;if(nt<=2)return new it(Dt,et);bt=Math.sqrt(nt/2)}else{let q=!1;lt>Number.EPSILON?yt>Number.EPSILON&&(q=!0):lt<-Number.EPSILON?yt<-Number.EPSILON&&(q=!0):Math.sign(Nt)===Math.sign(w)&&(q=!0),q?(Dt=-Nt,et=lt,bt=Math.sqrt(S)):(Dt=lt,et=Nt,bt=Math.sqrt(S/2))}return new it(Dt/bt,et/bt)}const ht=[];for(let K=0,st=X.length,R=st-1,Dt=K+1;K<st;K++,R++,Dt++)R===st&&(R=0),Dt===st&&(Dt=0),ht[K]=H(X[K],X[R],X[Dt]);const Mt=[];let At,Ht=ht.concat();for(let K=0,st=L.length;K<st;K++){const R=L[K];At=[];for(let Dt=0,et=R.length,bt=et-1,lt=Dt+1;Dt<et;Dt++,bt++,lt++)bt===et&&(bt=0),lt===et&&(lt=0),At[Dt]=H(R[Dt],R[bt],R[lt]);Mt.push(At),Ht=Ht.concat(At)}for(let K=0;K<p;K++){const st=K/p,R=d*Math.cos(st*Math.PI/2),Dt=g*Math.sin(st*Math.PI/2)+x;for(let et=0,bt=X.length;et<bt;et++){const lt=J(X[et],ht[et],Dt);ct(lt.x,lt.y,-R)}for(let et=0,bt=L.length;et<bt;et++){const lt=L[et];At=Mt[et];for(let Nt=0,yt=lt.length;Nt<yt;Nt++){const w=J(lt[Nt],At[Nt],Dt);ct(w.x,w.y,-R)}}}const ee=g+x;for(let K=0;K<j;K++){const st=u?J(M[K],Ht[K],ee):M[K];v?(C.copy(A.normals[0]).multiplyScalar(st.x),T.copy(A.binormals[0]).multiplyScalar(st.y),P.copy(_[0]).add(C).add(T),ct(P.x,P.y,P.z)):ct(st.x,st.y,0)}for(let K=1;K<=h;K++)for(let st=0;st<j;st++){const R=u?J(M[st],Ht[st],ee):M[st];v?(C.copy(A.normals[K]).multiplyScalar(R.x),T.copy(A.binormals[K]).multiplyScalar(R.y),P.copy(_[K]).add(C).add(T),ct(P.x,P.y,P.z)):ct(R.x,R.y,f/h*K)}for(let K=p-1;K>=0;K--){const st=K/p,R=d*Math.cos(st*Math.PI/2),Dt=g*Math.sin(st*Math.PI/2)+x;for(let et=0,bt=X.length;et<bt;et++){const lt=J(X[et],ht[et],Dt);ct(lt.x,lt.y,f+R)}for(let et=0,bt=L.length;et<bt;et++){const lt=L[et];At=Mt[et];for(let Nt=0,yt=lt.length;Nt<yt;Nt++){const w=J(lt[Nt],At[Nt],Dt);v?ct(w.x,w.y+_[h-1].y,_[h-1].x+R):ct(w.x,w.y,f+R)}}}Y(),rt();function Y(){const K=s.length/3;if(u){let st=0,R=j*st;for(let Dt=0;Dt<Q;Dt++){const et=F[Dt];Ut(et[2]+R,et[1]+R,et[0]+R)}st=h+p*2,R=j*st;for(let Dt=0;Dt<Q;Dt++){const et=F[Dt];Ut(et[0]+R,et[1]+R,et[2]+R)}}else{for(let st=0;st<Q;st++){const R=F[st];Ut(R[2],R[1],R[0])}for(let st=0;st<Q;st++){const R=F[st];Ut(R[0]+j*h,R[1]+j*h,R[2]+j*h)}}n.addGroup(K,s.length/3-K,0)}function rt(){const K=s.length/3;let st=0;wt(X,st),st+=X.length;for(let R=0,Dt=L.length;R<Dt;R++){const et=L[R];wt(et,st),st+=et.length}n.addGroup(K,s.length/3-K,1)}function wt(K,st){let R=K.length;for(;--R>=0;){const Dt=R;let et=R-1;et<0&&(et=K.length-1);for(let bt=0,lt=h+p*2;bt<lt;bt++){const Nt=j*bt,yt=j*(bt+1),w=st+Dt+Nt,S=st+et+Nt,z=st+et+yt,q=st+Dt+yt;Vt(w,S,z,q)}}}function ct(K,st,R){c.push(K),c.push(st),c.push(R)}function Ut(K,st,R){Ft(K),Ft(st),Ft(R);const Dt=s.length/3,et=y.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Qt(et[0]),Qt(et[1]),Qt(et[2])}function Vt(K,st,R,Dt){Ft(K),Ft(st),Ft(Dt),Ft(st),Ft(R),Ft(Dt);const et=s.length/3,bt=y.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Qt(bt[0]),Qt(bt[1]),Qt(bt[3]),Qt(bt[1]),Qt(bt[2]),Qt(bt[3])}function Ft(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Qt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ro[s.type]().fromJSON(s)),new Ko(n,t.options)}}const Og={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new it(a,1-c),new it(l,1-f),new it(u,1-g),new it(x,1-m)]:[new it(o,1-c),new it(h,1-f),new it(d,1-g),new it(p,1-m)]}};function Bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class We extends rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new We(t.radius,t.detail)}}class xn extends rs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xn(t.radius,t.detail)}}class Kn extends oe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new D,g=new it;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const y=m+p,_=y,v=y+n+1,A=y+n+2,T=y+1;o.push(_,v,T),o.push(v,A,T)}}this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pn extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new D,u=new D,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let v=0;m===0&&a===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const T=A/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(T+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=h[m][y+1],v=h[m][y],A=h[m+1][y],T=h[m+1][y+1];(m!==0||a>0)&&d.push(_,v,T),(m!==n-1||c<Math.PI)&&d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jr extends rs{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jr(t.radius,t.detail)}}class Ge extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new D,f=new D,u=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(x,p,y),a.push(p,m,y)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vg extends Ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class He extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qo extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ua=new Zt,Al=new D,wl=new D;class zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Al.setFromMatrixPosition(t.matrixWorld),e.position.copy(Al),wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wl),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cl=new Zt,xs=new D,Na=new D;class Gg extends zh{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),Na.copy(n.position),Na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Na),n.updateMatrixWorld(),s.makeTranslation(-xs.x,-xs.y,-xs.z),Cl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl)}}class Hg extends Qo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kg extends zh{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wg extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new kg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jg extends Qo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Xg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rl(){return performance.now()}class qg extends wh{constructor(t=10,e=10,n=4473924,s=8947848){n=new vt(n),s=new vt(s);const r=e/2,a=t/e,o=t/2,c=[],l=[];for(let u=0,d=0,g=-o;u<=e;u++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const x=u===r?n:s;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}const h=new oe;h.setAttribute("position",new Kt(c,3)),h.setAttribute("color",new Kt(l,3));const f=new $o({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);const Fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $g=new jo(-1,1,1,-1,0,1);class Yg extends oe{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const Jg=new Yg;class tc{constructor(t){this._mesh=new pt(Jg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$g)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Zg extends as{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ws.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new tc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pl extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kg extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Qg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zg(Fh),this.copyPass.material.blending=Ln,this.clock=new Xg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pl!==void 0&&(a instanceof Pl?n=!0:a instanceof Kg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends as{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Zi extends as{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new hn(r,a,{type:Dn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new hn(r,a,{type:Dn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=ex;this.highPassUniforms=ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new it(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Fh;this.copyUniforms=ws.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new de,this.fsQuad=new tc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Zi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Zi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Zi.BlurDirectionX=new it(1,0);Zi.BlurDirectionY=new it(0,1);const nx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ix extends as{constructor(){super();const t=nx;this.uniforms=ws.clone(t.uniforms),this.material=new Vg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new tc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===No?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xe=Math.PI,Yn=(i,t=1)=>new vt(i).multiplyScalar(t),sx=(i,t=1,e={})=>new de({color:Yn(i,t),toneMapped:!1,...e});function Oh(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Bh(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);const n=new ag(e);return n.wrapS=n.wrapT=Dr,n.anisotropy=4,n.colorSpace=$e,n}const rx=()=>Bh(256,(i,t)=>{i.fillStyle="#2c3644",i.fillRect(0,0,t,t);for(const[e,n]of[[0,0],[t/2,0],[0,t/2],[t/2,t/2]]){i.fillStyle=(e+n)%t===0?"#3a4658":"#334052",i.fillRect(e+3,n+3,t/2-6,t/2-6),i.fillStyle="#566880";for(const[s,r]of[[10,10],[t/2-14,10],[10,t/2-14],[t/2-14,t/2-14]])i.fillRect(e+s,n+r,4,4)}i.strokeStyle="#121820",i.lineWidth=3,i.strokeRect(1,1,t-2,t-2),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke()}),ax=()=>Bh(256,(i,t)=>{i.fillStyle="#1c0e1a",i.fillRect(0,0,t,t),i.strokeStyle="#6a2448",i.lineWidth=3;const e=32,n=Math.sqrt(3)*e;for(let s=-1;s<t/(1.5*e)+1;s++)for(let r=-1;r<t/n+1;r++){const a=r*n+(s%2?n/2:0),o=s*1.5*e;i.beginPath();for(let c=0;c<6;c++){const l=xe/6+c*xe/3;i.lineTo(a+Math.cos(l)*e,o+Math.sin(l)*e)}i.closePath(),i.stroke()}});function Xr(i,t){const e=i.visual,n=i.radio,s=t.mat(new He({color:e.suelo,roughness:.85,metalness:.1,flatShading:i.id==="obsidiana"})),r=new pt(t.geo(new Zo(n+.5,i.id==="obsidiana"?18:96)),s);r.rotation.x=-xe/2,t.grupo.add(r);const a=new pt(t.geo(new Kn(n+.4,160,96)),t.mat(new de({color:e.fondo})));a.rotation.x=-xe/2,a.position.y=.05,t.grupo.add(a);const o=new pt(t.geo(new Ge(n+.4,.2,8,160)),t.mat(sx(e.borde,.4)));return o.rotation.x=xe/2,o.position.y=.3,t.grupo.add(o),t.borde=o,t.colorBorde=e.borde,t.colorBordeJefe=e.bordeJefe,r}function Ie(i,t,e,n,s){const r=new Nr(i.geo(t),i.mat(e),n.length);return n.forEach((a,o)=>{r.setMatrixAt(o,a),s&&r.setColorAt(o,s[o])}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.frustumCulled=!1,i.grupo.add(r),r}const ye=(i,t,e,n,s,r,a=0,o=0,c=0)=>new Zt().compose(new D(i,t,e),new xi().setFromEuler(new en(o,a,c)),new D(n,s,r));function Vh(i,t){const e=i.visual,n=i.radio;Xr(i,t);const[s,r,a]=e.rejilla,o=new qg(n*2,Math.round(n),s,r);t.geo(o.geometry),t.mat(o.material),o.position.y=.02,o.material.transparent=!0,o.material.opacity=a,t.grupo.add(o);const c=28,l=[],h=[];for(let u=0;u<c;u++){const d=u/c*xe*2;l.push(ye(Math.cos(d)*(n+.4),2,Math.sin(d)*(n+.4),1,1,1)),h.push(Yn(e.pilares[u%2],.35))}const f=Ie(t,new ke(.5,4,.5),new de({color:16777215,toneMapped:!1}),l,h);return{actualizar(u){for(let d=0;d<c;d++){const g=d/c*xe*2,x=.8+.3*Math.sin(u*2+d);f.setMatrixAt(d,ye(Math.cos(g)*(n+.4),2*x,Math.sin(g)*(n+.4),1,x,1))}f.instanceMatrix.needsUpdate=!0}}}function ox(i,t){const e=i.visual,n=i.radio,s=Oh(7);Xr(i,t);const r=[],a=[];for(const g of i.obstaculos)r.push(ye(g.x,g.r*.34,g.z,g.r*(.95+s()*.1),g.r*.72,g.r*(.95+s()*.1),s()*6.28,s()*.3,s()*.3)),a.push(ye(g.x,.06,g.z,g.r,g.r,1,0,-xe/2));Ie(t,new We(1,0),new He({color:e.roca,flatShading:!0,roughness:.9,metalness:.1,emissive:4209244,emissiveIntensity:.6}),r),Ie(t,new Kn(1.02,1.2,28),new de({color:Yn(9071816,.32),transparent:!0,opacity:.7,side:Ce,toneMapped:!1,depthWrite:!1}),a);const o=[];for(let g=0;g<46;g++){const x=s()*6.28,p=n+10+s()*70,m=2+s()*9;o.push(ye(Math.cos(x)*p,-3+s()*16,Math.sin(x)*p,m,m*(.6+s()*.5),m,s()*6.28,s()*6,s()*6))}const c=Ie(t,new Br(1,0),new He({color:e.rocaFondo,flatShading:!0,roughness:1,metalness:0}),o),l=320,h=new Float32Array(l*3);for(let g=0;g<l;g++){const x=s()*6.28,p=Math.sqrt(s())*(n+14);h.set([Math.cos(x)*p,.5+s()*9,Math.sin(x)*p],g*3)}const f=t.geo(new oe);f.setAttribute("position",new ve(h,3));const u=new Co(f,t.mat(new Or({color:9075384,size:.16,transparent:!0,opacity:.35,depthWrite:!1,fog:!1})));t.grupo.add(u);const d=[];for(let g=0;g<40;g++){const x=g/40*xe*2,p=.8+s()*.5;d.push(ye(Math.cos(x)*(n+.9),.4,Math.sin(x)*(n+.9),p,p*.6,p,s()*6))}return Ie(t,new Br(1,0),new He({color:4867424,flatShading:!0,roughness:1}),d),{actualizar(g,x){c.rotation.y+=x*.004,u.rotation.y+=x*.01}}}function cx(i,t){const e=i.visual,n=i.radio,s=Oh(11),r=Xr(i,t),a=t.tex(rx());a.repeat.set(n*2/6.5,n*2/6.5),r.material.map=a,r.material.color.set(16777215),r.material.needsUpdate=!0;const o=i.obstaculos.filter(A=>A.tipo==="modulo"),c=i.obstaculos.filter(A=>A.tipo==="soporte"),l=[],h=[],f=[];for(const A of o)l.push(ye(A.x,1.3,A.z,A.r,1,A.r)),h.push(ye(A.x,2.62,A.z,A.r*1.02,1,A.r*1.02));for(const A of c)l.push(ye(A.x,1.7,A.z,A.r,1.3,A.r)),h.push(ye(A.x,3.42,A.z,A.r*1.02,1,A.r*1.02)),f.push(ye(A.x,.07,A.z,A.r*1.4,A.r*1.4,1,0,-xe/2));Ie(t,new pe(1,1,2.6,10),new He({color:6978194,flatShading:!0,roughness:.7,metalness:.3,emissive:2766408,emissiveIntensity:1}),l),Ie(t,new Kn(.72,.9,10),new de({color:Yn(e.luces[1],.55),side:Ce,toneMapped:!1}),h.map(A=>{const T=new Zt().makeRotationX(-xe/2);return A.clone().multiply(T)})),f.length&&Ie(t,new Kn(.75,1,24),new de({color:Yn(e.luces[0],.4),side:Ce,toneMapped:!1}),f);const u=30,d=[],g=[];for(let A=0;A<u;A++){const T=A/u*xe*2;d.push(ye(Math.cos(T)*(n+.6),.5,Math.sin(T)*(n+.6),.5,.5,.5,T)),g.push(Yn(e.luces[A%2],.4))}const x=Ie(t,new ke(1,1,1),new de({color:16777215,toneMapped:!1}),d,g),p=Array.from({length:u},()=>s()*6.28),m=Array.from({length:u},()=>.6+s()*1.4),y=new vt,_=[];for(let A=0;A<12;A++){const T=A/12*xe*2+.13;_.push(ye(Math.cos(T)*(n+5),3,Math.sin(T)*(n+5),1.2,6,1.2,T))}Ie(t,new ke(1,1,1),new He({color:1844014,flatShading:!0,roughness:.8,metalness:.4}),_);let v=0;return{actualizar(A,T){if(v+=T,!(v<.12)){v=0;for(let C=0;C<u;C++){const P=.25+.75*Math.max(0,Math.sin(A*m[C]+p[C]))**3;x.setColorAt(C,y.copy(Yn(e.luces[C%2],.45*P)))}x.instanceColor.needsUpdate=!0}}}}function lx(i,t){const e=i.visual,n=i.radio,s=Xr(i,t),r=t.tex(ax());r.repeat.set(n*2/9,n*2/9),s.material.map=r,s.material.color.set(16777215),s.material.needsUpdate=!0;const a=i.obstaculos.filter(u=>u.tipo==="hex"),o=i.obstaculos.filter(u=>u.tipo==="nodo"),c=new He({color:e.hex,flatShading:!0,roughness:.7,metalness:.2,emissive:4858944,emissiveIntensity:1});Ie(t,new pe(1,1.06,2.8,6),c,a.map(u=>ye(u.x,1.4,u.z,u.r,1,u.r,xe/6))),Ie(t,new pe(1,1.08,3.4,6),c,o.map(u=>ye(u.x,1.7,u.z,u.r,1,u.r,xe/6)));const l=new de({color:Yn(e.energia,.5),toneMapped:!1,side:Ce});Ie(t,new Kn(.62,.86,6),l,[...a.map(u=>ye(u.x,2.85,u.z,u.r,u.r,1,0,-xe/2,xe/6)),...o.map(u=>ye(u.x,3.45,u.z,u.r,u.r,1,0,-xe/2,xe/6))]),Ie(t,new xn(1,0),l,o.map(u=>ye(u.x,3.9,u.z,1,.7,1)));const h=[];for(const u of o){const d=Math.hypot(u.x,u.z),g=Math.atan2(u.z,u.x),x=(d+20)/2,p=d-20-u.r;h.push(ye(Math.cos(g)*(x+u.r/2),.06,Math.sin(g)*(x+u.r/2),.5,.05,p,-g+xe/2))}Ie(t,new ke(1,1,1),l,h);const f=[];for(let u=0;u<24;u++){const d=u/24*xe*2;f.push(ye(Math.cos(d)*(n+.9),1.1,Math.sin(d)*(n+.9),.8,1,.8,xe/6))}return Ie(t,new pe(1,1.1,2.2,6),c,f),{actualizar(u){const d=.38+.22*(.5+.5*Math.sin(u*.8));l.color.set(e.energia).multiplyScalar(d)}}}const hx={nexo:Vh,obsidiana:ox,estacion:cx,enjambre:lx};function ux(i){const t={geos:[],mats:[],texs:[]},e={grupo:new Se,borde:null,colorBorde:0,colorBordeJefe:0,geo:r=>(t.geos.push(r),r),mat:r=>(t.mats.push(r),r),tex:r=>(t.texs.push(r),r)},n=(hx[i.id]||Vh)(i,e),s=i.id==="nexo"?.4:.45;return{grupo:e.grupo,actualizar(r,a,o){n.actualizar(r,a),e.borde.material.color.set(o?e.colorBordeJefe:e.colorBorde).multiplyScalar(o?.6:s)},liberar(){e.grupo.removeFromParent(),t.geos.forEach(r=>r.dispose()),t.mats.forEach(r=>{r.map&&(r.map=null),r.dispose()}),t.texs.forEach(r=>r.dispose()),e.grupo.clear()}}}function fx(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new oe;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Ll(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);const g=Ll(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ll(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ve(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);o.setComponent(u+f,g,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const be={global:{brillo:1,velAnim:1,autoluz:.5},dron:{armadura:11550808},enjambre:{armadura:12614208},asteroide:{armadura:8671440},interceptor:{armadura:7104728},fragmentador:{armadura:8018600},fragmento:{armadura:6966424},perforador:{armadura:9081768,taladro:14721056,luzB:16747034},medusa:{armadura:8014536,tentaculo:5913248,luzB:12095743},centinelaM:{armadura:6966424,torre:8949924},gusano:{armadura:6965900,luzB:16726562},gusanoSeg:{armadura:6177410},sembrador:{armadura:13936668,gris:8028820,luzB:16722474,luzC:16773312},mina:{armadura:6054516,luzB:16722474},coloso:{cuerpo:3811424,placaA:8017072,placaB:5913746,fragmento:7096992,nucleo:16747034,grieta:16752688,calido:16773328},mantenimiento:{armadura:9082538,franja:14725152,luzB:16756768},soldador:{armadura:8753316,franja:14725152,luzB:16747050,luzC:12579071},torretaS:{armadura:8029336,oxido:9067066,canon:4870756},carguero:{armadura:8029334,franja:14725152,oscuro:4870756,luzB:16726576},arana:{armadura:9082024,cable:3817550,luzB:16726576},escudero:{armadura:8753316,franja:14725152,luzB:16756768,luzC:4901119},guardian:{acero:8029336,acero2:6581890,franja:14725152,nucleo:2793727,alarma:16724016,canon:4870756},larva:{armadura:14182560,luzB:16726586},zangano:{armadura:10494032,ala:13656232,luzB:16724048},escupidor:{armadura:10494032,hueso:14207152,luzB:16726672},acorazado:{armadura:10100816,hueso:14207152,luzB:16734848,luzC:16726586},tejedor:{armadura:10100816,hueso:14207152,luzB:16734880},incubadora:{armadura:10100816,hueso:14207152,luzB:16730768},reina:{cuerpo:10496612,hueso:14207152,apendice:9058960,nucleo:16726648,huevo:16730768,cristal:16738976},matriz:{cuerpo:4855856,placaA:11548e3,placaB:8003648,canon:9189976,ojo:16722517,aro:16722797,punta:16747034}};function Ki(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * ${be.global.autoluz.toFixed(2)};`)},i}const Dl=D,ot=Math.PI,Il=new vt(16777215);function k(i){const t=i.map(([e,n={}])=>{const s=e.index?e.toNonIndexed():e.clone();return s.applyMatrix4(new Zt().compose(new Dl(...n.p||[0,0,0]),new xi().setFromEuler(new en(...n.r||[0,0,0])),new Dl(...n.s||[1,1,1]))),s.deleteAttribute("uv"),s});return fx(t)}const G=(i,t,e,n,s,r)=>[new ke(i,t,e),{p:n,r:s,s:r}],Ot=(i,t,e,n)=>[new xn(1,0),{p:n,s:[i,t,e]}];function Qi(i,t,e,n,s,r=.05){const a=ot/6-n,o=ot/6-n*2.2,c=new Dh;c.moveTo(t*Math.cos(i-o),t*Math.sin(i-o)),c.lineTo(e*Math.cos(i-a),e*Math.sin(i-a)),c.lineTo(e*Math.cos(i+a),e*Math.sin(i+a)),c.lineTo(t*Math.cos(i+o),t*Math.sin(i+o)),c.closePath();const l=new Ko(c,{depth:s,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:1});return l.rotateX(-ot/2),l.translate(0,-s/2,0),l}const Ul={dron:1,enjambre:1.2,asteroide:.3,interceptor:.7,fragmentador:.4,fragmento:1,mantenimiento:.7,soldador:.9,torretaS:.2,carguero:.3,arana:.9,escudero:.5,larva:1,zangano:1.1,escupidor:.6,acorazado:.3,tejedor:.6,incubadora:.3,perforador:.6,medusa:.3,centinelaM:.2,gusano:.4,gusanoSeg:.4,sembrador:.3,mina:0},dx=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/e));function px(){return[{tipo:"a",geo:()=>k([G(.62,.5,.62,[0,-.06,0])])},{tipo:"a",geo:()=>k([[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].slice(1).map(([t,e])=>[new ke(.9,.5,.9),{p:[t*.56,0,e*.56],r:[.1*e,0,-.1*t]}])),anim:t=>{const e=1-.13*t.a;return{sx:e,sy:1,sz:e}}},{tipo:"b",luz:t=>1.1+1.4*t.a,geo:()=>k([Ot(.32,.2,.32,[0,.34,0]),G(1.9,.05,.07,[0,.27,0]),G(.07,.05,1.9,[0,.27,0]),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,e])=>G(.16,.12,.16,[t*1.02,-.1,e*1.02]))])}]}function mx(){const i=s=>{const r=new oe,a=s;return r.setAttribute("position",new ve(new Float32Array([a*.22,0,.2,a*1.25,0,-.95,a*.3,0,-.7]),3)),r.computeVertexNormals(),r},t=()=>k([[i(1)],[i(-1)]]),e=()=>k([G(.06,.05,1.54,[.735,.03,-.375],[0,2.41,0]),G(.06,.05,1.54,[-.735,.03,-.375],[0,-2.41,0]),G(.14,.1,.3,[1.18,0,-.88]),G(.14,.1,.3,[-1.18,0,-.88])]),n=s=>({sx:1-.45*s.a,sy:1,sz:1});return[{tipo:"a",geo:()=>k([[new un(.5,2,3),{r:[ot/2,0,0],s:[1,1,.7]}]])},{tipo:"a",dobleCara:!0,geo:t,anim:n},{tipo:"b",luz:s=>1.1+1.6*s.a,geo:()=>k([Ot(.2,.14,.3,[0,.2,.35]),G(.14,.12,.22,[.22,0,-.95]),G(.14,.12,.22,[-.22,0,-.95])])},{tipo:"b",luz:s=>1+1*s.a,geo:e,anim:n}]}function gx(){return[{tipo:"a",geo:()=>k(Array.from({length:6},(e,n)=>[Qi(n*ot/3,.34,1,.06,.5)]))},{tipo:"b",luz:()=>1.5,geo:()=>k([[new pe(.3,.3,.12,6),{p:[0,.02,0]}],Ot(.28,.2,.28,[0,.3,0])])},{tipo:"b",luz:e=>.7+1.8*e.dmg,geo:()=>k(Array.from({length:6},(e,n)=>{const s=n*ot/3+ot/6,r=Math.cos(s)*.68,a=-Math.sin(s)*.68;return G(.08,.06,.62,[r,.14,a],[0,Math.atan2(r,a),0])}))}]}function xx(){const i=t=>[new pn(.97,8,6,0,1.15,.5,2.1),{r:[.35*(t-1),t*2*ot/3,.2*(t-1)]}];return[{tipo:"a",geo:()=>k([[new We(.58,1)]])},{tipo:"a",dobleCara:!0,geo:()=>k([i(0),i(1),i(2)]),anim:t=>({ry:t.t*(1.5+3.6*t.a)*be.global.velAnim+t.id,sx:1,sy:1,sz:1})},{tipo:"b",luz:t=>1.3+1.6*t.a,geo:()=>k([Ot(.3,.2,.46,[0,.5,.18])])}]}function vx(){return[{tipo:"a",geo:()=>k([[new We(1,0),{s:[1,.72,.92],r:[.3,.5,.1]}]])},{tipo:"a",geo:()=>k([[.4,1.35,.4],[2.5,1.3,.34],[4.4,1.4,.3]].map(([e,n,s])=>Ot(s,s*.8,s,[Math.sin(e)*n,.1,Math.cos(e)*n]))),anim:e=>({ry:Math.sin(e.t*1.1+e.id)*.25})},{tipo:"b",luz:e=>.9+1.5*e.a,geo:()=>k([[0,.5],[1.05,.5],[2.1,.5],[3.15,.5],[4.2,.5]].map(([e,n],s)=>G(.09,.07,1.25,[Math.sin(e)*.55,.52,Math.cos(e)*.55],[0,e+(s%2?.25:-.2),0])))}]}function _x(){return[{tipo:"a",geo:()=>k([[new jr(1,0),{s:[1,.8,1]}]])},{tipo:"b",luz:i=>1.2+1.2*i.a,geo:()=>k([Ot(.28,.2,.28,[0,.35,0])])}]}function Mx(){return[{tipo:"a",geo:()=>k([G(.85,.5,1.7,[0,0,-.1]),G(.55,.4,.5,[0,.3,-.35]),G(.28,.5,.9,[.6,-.02,-.55],[0,-.2,0]),G(.28,.5,.9,[-.6,-.02,-.55],[0,.2,0])])},{tipo:"a",c:"taladro",geo:()=>k([[new pe(.46,.52,.22,6),{p:[0,0,.8],r:[ot/2,0,0]}]])},{tipo:"a",c:"taladro",geo:()=>k([[new un(.4,1.25,5),{p:[0,0,1.35],r:[ot/2,0,0]}],G(1,.07,.3,[0,0,1]),G(.07,1,.3,[0,0,1])]),anim:t=>({rz:t.t*(7+26*t.a)})},{tipo:"b",g:"luzB",luz:t=>.9+2.2*t.a,geo:()=>k([G(.2,.2,.3,[.6,0,-1.02]),G(.2,.2,.3,[-.6,0,-1.02]),Ot(.16,.16,.2,[0,0,2])])}]}function yx(){const e=(r,a)=>{const o=r*2*ot/7+a*.3,c=.7+a*.36;return[Math.sin(o)*c,-.05-a*.03,Math.cos(o)*c,o]};return[{tipo:"a",dobleCara:!0,geo:()=>k([[new pn(1,8,4,0,ot*2,0,ot/2),{s:[.95,.5,.95],p:[0,0,0]}]]),anim:r=>({sx:1+.05*Math.sin(r.t*2.2+r.id),sy:1+.08*Math.sin(r.t*2.2+r.id+1),sz:1+.05*Math.sin(r.t*2.2+r.id)})},{tipo:"a",c:"tentaculo",geo:()=>k(Array.from({length:7},(r,a)=>Array.from({length:5},(o,c)=>{const[l,h,f,u]=e(a,c);return G(.3-c*.04,.14,.55,[l,h,f],[0,u+ot/2-.15,0])})).flat()),anim:r=>({ry:Math.sin(r.t*.9+r.id)*.22})},{tipo:"b",luz:r=>1+1.4*r.a,geo:()=>k(Array.from({length:7},(r,a)=>{const[o,c,l]=e(a,4);return Ot(.12,.12,.16,[o*1.12,c,l*1.12])})),anim:r=>({ry:Math.sin(r.t*.9+r.id)*.22})},{tipo:"b",g:"luzB",luz:r=>1.6+1.4*r.a+.5*Math.sin(r.t*3+r.id),geo:()=>k([Ot(.4,.34,.4,[0,.62,0])])}]}function Sx(){const i=()=>k([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>[new ke(.2,.2,1.2),{p:[e*.85,-.05,n*.85],r:[0,Math.atan2(e,n),0]}]).concat([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>G(.42,.14,.42,[e*1.3,-.28,n*1.3])))),t=e=>({ry:e.ang});return[{tipo:"a",geo:()=>k([[new We(.95,0),{s:[1,.55,1],p:[0,-.1,0]}]])},{tipo:"a",c:"torre",geo:i},{tipo:"a",c:"torre",geo:()=>k([G(.85,.4,.85,[0,.4,0]),G(.5,.2,.5,[0,.66,-.1]),G(.36,.34,.9,[0,.42,.75])]),anim:t},{tipo:"b",luz:e=>.9+2.4*e.a,geo:()=>k([G(.26,.26,.3,[0,.42,1.26]),Ot(.2,.12,.2,[0,.8,-.1])]),anim:t}]}function bx(){return[{tipo:"a",geo:()=>k([[new xn(1,0),{s:[.95,.62,1.2]}],G(.18,.2,.6,[.55,.05,.85],[0,.4,0]),G(.18,.2,.6,[-.55,.05,.85],[0,-.4,0])])},{tipo:"b",g:"luzB",luz:i=>1.4+1.2*i.a+.4*Math.sin(i.t*5+i.id),geo:()=>k([Ot(.3,.2,.34,[0,.45,.1])])},{tipo:"b",luz:i=>.8+.8*i.a,geo:()=>k([G(.07,.06,1,[.3,.56,.25],[0,.2,0]),G(.07,.06,1,[-.3,.56,.25],[0,-.2,0])])}]}function Ex(){return[{tipo:"a",geo:()=>k([[new xn(1,0),{s:[1,.66,.95]}]])},{tipo:"b",luz:i=>.8+.7*Math.sin(i.t*4+i.id),geo:()=>k([G(1.3,.06,.08,[0,.52,0],[0,.3,0])])}]}function Tx(){const i=t=>[new pe(.34,.34,1.3,6),{p:[t,0,-.1],r:[ot/2,0,0]}];return[{tipo:"a",geo:()=>k([[new pe(1,1.1,.5,6),{r:[0,ot/6,0]}],G(.5,.4,.5,[0,.1,1]),G(1,.3,.2,[0,0,-1])])},{tipo:"a",c:"gris",geo:()=>k([i(1.25),i(-1.25),[new pe(.46,.5,.45,6),{p:[0,.4,0]}],G(.5,.18,.18,[.7,.05,0]),G(.5,.18,.18,[-.7,.05,0])])},{tipo:"b",g:"luzB",luz:t=>.7+2.2*t.a,geo:()=>k([Ot(.13,.13,.13,[1.25,.34,.45]),Ot(.13,.13,.13,[-1.25,.34,.45]),Ot(.13,.13,.13,[0,.12,1.3]),Ot(.1,.1,.1,[.6,.3,-.9]),Ot(.1,.1,.1,[-.6,.3,-.9])])},{tipo:"b",g:"luzC",luz:t=>1+.8*t.a,geo:()=>k([Ot(.2,.14,.2,[0,.72,0])])}]}function Ax(){const i=()=>[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].map(([t,e])=>[new un(.16,.5,4),{p:[t*.75,0,e*.75],r:[e*ot/2,0,-t*ot/2]}]);return[{tipo:"a",geo:()=>k([[new We(.6,0)],...i()])},{tipo:"b",g:"luzB",luz:t=>t.a,geo:()=>k([Ot(.2,.2,.2,[0,.62,0])])}]}function wx(){const i=e=>[G(.5,.18,.2,[e*.78,0,.05]),G(.18,.18,.62,[e*.98,0,.38]),[new pe(.13,.13,.24,6),{p:[e*.7,0,.05],r:[ot/2,0,0]}]],t=e=>[G(.1,.14,.4,[e*.84,0,.88],[0,e*.35,0]),G(.1,.14,.4,[e*1.12,0,.88],[0,-e*.35,0])];return[{tipo:"a",geo:()=>k([[new pe(.55,.6,.6,8),{p:[0,0,0]}],G(.5,.12,.3,[0,.34,-.1]),...i(1),...i(-1)])},{tipo:"a",c:"franja",geo:()=>k([[new pe(.62,.62,.12,8),{p:[0,-.12,0]}],...t(1),...t(-1)]),anim:e=>({sx:1+.12*Math.sin(e.t*6+e.id)})},{tipo:"b",g:"luzB",luz:e=>1.1+1.3*Math.sin(e.t*5+e.id)*.5+.7*e.a,geo:()=>k([Ot(.2,.12,.3,[0,.4,.15])])}]}function Cx(){return[{tipo:"a",geo:()=>k([G(.6,.34,.95,[0,.08,.05]),G(.28,.3,.45,[0,.12,.7]),G(.3,.1,.4,[0,.28,-.1])])},{tipo:"a",geo:()=>k([G(.4,.18,1.8,[0,0,0],[0,ot/4,0]),G(.4,.18,1.8,[0,0,0],[0,-ot/4,0])])},{tipo:"a",c:"franja",geo:()=>k([[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>G(.46,.2,.34,[e*.64,.01,n*.64],[0,Math.atan2(e,n),0])))},{tipo:"b",g:"luzC",luz:e=>1.1+2.2*e.a,geo:()=>k([Ot(.14,.14,.3,[0,.1,1.12])])},{tipo:"b",g:"luzB",luz:e=>.4+2*e.a*(.6+.4*Math.sin(e.t*40+e.id)),geo:()=>k([Ot(.07,.07,.07,[.15,.1,1.4]),Ot(.06,.06,.06,[-.18,.1,1.5]),Ot(.05,.05,.05,[.02,.1,1.65])])}]}function Rx(){const i=e=>({ry:e.ang});return[{tipo:"a",geo:()=>k([G(1.9,.3,1.9,[0,-.2,0]),G(1,.25,.7,[-1,-.12,.6],[0,.5,.1]),G(.8,.22,.9,[1,-.1,-.7],[.1,-.4,0]),G(.5,.2,.5,[.9,-.1,1],[0,.8,0])])},{tipo:"a",c:"oxido",geo:()=>k([G(.7,.14,.5,[-.7,.02,-.7],[0,.4,0]),G(.5,.12,.4,[.8,0,.9],[0,-.6,0]),G(.12,.5,.12,[-.95,.15,.3],[.5,0,.3])])},{tipo:"a",geo:()=>k([G(1,.5,1,[0,.3,0]),G(.6,.2,.6,[0,.62,-.05])]),anim:i},{tipo:"a",c:"canon",geo:()=>k([G(.2,.2,1.2,[.24,.32,1.05]),G(.2,.2,1.2,[-.24,.32,1.05])]),anim:i},{tipo:"b",luz:e=>1+2.2*e.a,geo:()=>k([Ot(.2,.14,.2,[0,.72,.1]),G(.12,.12,.2,[.24,.32,1.7]),G(.12,.12,.2,[-.24,.32,1.7])]),anim:i}]}function Px(){return[{tipo:"a",geo:()=>k([G(1.05,.62,2.3,[0,0,.05]),G(.7,.5,.35,[0,.02,1.38]),G(1.2,.2,.2,[0,.38,-.5]),G(1.2,.2,.2,[0,.38,.5])])},{tipo:"a",c:"oscuro",geo:()=>k([G(.8,.5,.55,[0,0,-1.4]),G(.3,.4,.5,[.45,0,-1.4]),G(.3,.4,.5,[-.45,0,-1.4]),G(.14,.7,2.4,[.56,0,.05]),G(.14,.7,2.4,[-.56,0,.05])])},{tipo:"a",c:"franja",geo:()=>k([-.8,-.1,.6].map(i=>G(.85,.08,.38,[0,.34,i])).concat([G(.85,.08,.38,[0,.34,1.2])]))},{tipo:"b",g:"luzB",luz:i=>.9+1.2*i.a,geo:()=>k([G(.12,.14,.14,[.3,.12,1.58]),G(.12,.14,.14,[-.3,.12,1.58])])},{tipo:"b",g:"luzC",luz:i=>1.2+.5*Math.sin(i.t*8+i.id),geo:()=>k([G(.5,.3,.12,[0,0,-1.7]),G(.3,.2,.1,[.45,0,-1.72]),G(.3,.2,.1,[-.45,0,-1.72])])}]}function Lx(){const i=[.7,-.7,1.57,-1.57,2.45,-2.45],t=(n,s)=>{const r=n>0?1:-1,a=n+r*.55;return[G(.12,.12,.7,[Math.sin(n)*.62,0,Math.cos(n)*.62],[0,n,0]),G(.1,.1,.7,[Math.sin(n)*1.05+Math.sin(a)*.3,-.04,Math.cos(n)*1.05+Math.cos(a)*.3],[0,a,0])]},e=n=>{const s=n>0?1:-1,r=n+s*.55;return Ot(.1,.1,.1,[Math.sin(n)*1.05+Math.sin(r)*.68,-.04,Math.cos(n)*1.05+Math.cos(r)*.68])};return[{tipo:"a",geo:()=>k([[new pe(.4,.45,.4,6)],G(.3,.12,.3,[0,.26,-.1])])},{tipo:"a",c:"cable",geo:()=>k(i.flatMap((n,s)=>t(n))),anim:n=>({ry:Math.sin(n.t*10+n.id)*.1})},{tipo:"b",luz:n=>.8+1.8*(.5+.5*Math.sin(n.t*22+n.id*3))+n.a,geo:()=>k(i.map(e)),anim:n=>({ry:Math.sin(n.t*10+n.id)*.1})},{tipo:"b",g:"luzB",luz:()=>1.2,geo:()=>k([G(.26,.08,.12,[0,.3,.28])])}]}function Dx(){return[{tipo:"a",geo:()=>k([G(.7,.4,1,[0,0,-.1]),G(.28,.3,.6,[.55,-.03,-.1],[0,.18,0]),G(.28,.3,.6,[-.55,-.03,-.1],[0,-.18,0]),G(.06,.5,.06,[.25,.3,-.6]),G(.06,.5,.06,[-.25,.3,-.6])])},{tipo:"a",c:"franja",geo:()=>k([G(.3,.32,.3,[.58,0,-.18],[0,.18,0]),G(.3,.32,.3,[-.58,0,-.18],[0,-.18,0])])},{tipo:"b",g:"luzB",luz:i=>1.3+.4*Math.sin(i.t*4+i.id),geo:()=>k([Ot(.22,.16,.22,[0,.28,-.1])])},{tipo:"b",g:"luzC",luz:i=>.55+.6*i.h,geo:()=>k([[new pe(.72,.72,.05,6),{p:[0,.05,.95]}],[new pe(.28,.28,.07,6),{p:[0,.07,.95]}]])}]}function Ix(){const i=(t,e)=>Ot(e,e*.8,e*.8,[0,0,t]);return[{tipo:"a",geo:()=>k([i(.45,.5),i(.1,.58)])},{tipo:"a",geo:()=>k([i(-.3,.5),i(-.65,.36)]),anim:t=>({ry:Math.sin(t.t*7+t.id)*.35})},{tipo:"b",g:"luzB",luz:t=>1.3+1.2*t.a,geo:()=>k([Ot(.14,.12,.14,[0,.12,.82])])}]}function Ux(){const i=(t,e)=>{const n=new oe;return n.setAttribute("position",new ve(new Float32Array([t*.18,0,e,t*1.25,0,e-.25,t*.3,0,e-.85]),3)),n.computeVertexNormals(),n};return[{tipo:"a",geo:()=>k([Ot(.18,.14,.62,[0,0,-.1]),Ot(.22,.18,.3,[0,.02,.3]),G(.08,.1,.36,[.16,0,.62],[0,.4,0]),G(.08,.1,.36,[-.16,0,.62],[0,-.4,0])])},{tipo:"a",c:"ala",dobleCara:!0,geo:()=>k([[i(1,.3)],[i(-1,.3)],[i(1,-.1)],[i(-1,-.1)]]),anim:t=>({sx:.7+.3*Math.sin(t.t*38+t.id),sy:1,sz:1})},{tipo:"b",g:"luzB",luz:t=>1.2+1.2*t.a,geo:()=>k([[new un(.07,.55,4),{p:[0,0,1.05],r:[ot/2,0,0]}]])}]}function Nx(){return[{tipo:"a",geo:()=>k([Ot(.38,.3,.55,[0,0,.45]),G(.3,.14,.5,[.5,0,.2],[0,.5,0]),G(.3,.14,.5,[-.5,0,.2],[0,-.5,0]),G(.16,.16,.5,[.55,0,.55],[0,.3,0]),G(.16,.16,.5,[-.55,0,.55],[0,-.3,0])])},{tipo:"a",c:"hueso",geo:()=>k([[new pe(.16,.2,.9,6),{p:[0,0,1.15],r:[ot/2,0,0]}],[new Ge(.78,.09,4,8),{p:[0,.02,-.35],r:[ot/2,0,0]}],G(.1,.12,.5,[.5,.05,.9],[0,-.5,0]),G(.1,.12,.5,[-.5,.05,.9],[0,.5,0])])},{tipo:"b",g:"luzB",luz:i=>1+1.6*i.a+.2*Math.sin(i.t*3+i.id),geo:()=>k([[new We(.66,1),{p:[0,.05,-.35],s:[1,.8,1]}]]),anim:i=>({sx:1+.06*Math.sin(i.t*3+i.id),sy:1,sz:1+.06*i.a})}]}function zx(){const i=(t,e)=>G(.42,.22,.9,[t*.95,-.08,e*.7],[0,Math.atan2(t,e)*.8,0]);return[{tipo:"a",geo:()=>k([i(1,1),i(-1,1),i(1,-1),i(-1,-1),G(.7,.3,.5,[0,0,.95]),G(.3,.2,.4,[.35,.1,1.22],[0,.4,0]),G(.3,.2,.4,[-.35,.1,1.22],[0,-.4,0])])},{tipo:"a",c:"hueso",geo:()=>k([[new pe(.95,1,.5,6),{p:[0,.1,-.05],r:[0,ot/6,0]}],Ot(.4,.3,.4,[0,.5,-.05])])},{tipo:"b",g:"luzB",luz:t=>.7+1*t.dmg+.4*t.a,geo:()=>k([0,1,2].map(t=>G(.07,.06,.8,[Math.sin(t*ot/3)*0,.38,0],[0,t*ot/3,0])))},{tipo:"b",g:"luzC",luz:()=>1.4,geo:()=>k([Ot(.07,.07,.07,[.2,.2,1.2]),Ot(.07,.07,.07,[-.2,.2,1.2])])}]}function Fx(){const t=a=>-ot+(a+.5)*(2*ot/8),e=a=>[Math.sin(a)*.95,.1,Math.cos(a)*.95],n=a=>{const o=a+(Math.sin(a)>0?.25:-.25);return[Math.sin(o)*1.75,-.05,Math.cos(o)*1.75,o]};return[{tipo:"a",geo:()=>k([Ot(.3,.26,.75,[0,.05,-.1]),Ot(.32,.26,.42,[0,.05,.55])])},{tipo:"a",c:"hueso",geo:()=>k([[new un(.16,.8,4),{p:[0,.22,-.05],r:[ot/2,0,0]}],G(.08,.1,.4,[.18,.05,.9],[0,.4,0]),G(.08,.1,.4,[-.18,.05,.9],[0,-.4,0])])},{tipo:"a",c:"hueso",geo:()=>k(Array.from({length:8},(a,o)=>{const c=t(o),[l,h,f]=e(c),[u,d,g]=n(c);return[G(.1,.1,.8,[l*.5,.05,f*.5],[0,c,0]),G(.08,.08,.95,[(l+u)/2,.03,(f+g)/2],[0,Math.atan2(u-l,g-f),0])]}).flat())},{tipo:"b",luz:a=>.8+.8*Math.sin(a.t*3+a.id)*.5+.8*a.a,geo:()=>k(Array.from({length:8},(a,o)=>{const[c,,l]=n(t(o)),[h,,f]=n(t((o+1)%8));return G(.045,.04,Math.hypot(h-c,f-l),[(c+h)/2,0,(l+f)/2],[0,Math.atan2(h-c,f-l),0])}))},{tipo:"b",g:"luzB",luz:()=>1.5,geo:()=>k([Ot(.14,.1,.2,[0,.3,.1])])}]}function Ox(){const i=[[0,-.15],[.5,-.5],[-.5,-.5],[.52,.2],[-.52,.2],[0,.35]];return[{tipo:"a",geo:()=>k([Ot(1.1,.5,1,[0,-.05,-.1]),...[[1,1],[-1,1],[1,-1],[-1,-1]].map(([t,e])=>G(.36,.2,.85,[t*.95,-.15,e*.6],[0,t*e*.5,0]))])},{tipo:"a",c:"hueso",geo:()=>k([Ot(.5,.2,.3,[0,.12,1]),G(.12,.2,.6,[.4,.05,1.15],[0,.5,0]),G(.12,.2,.6,[-.4,.05,1.15],[0,-.5,0]),...i.map(([t,e])=>[new Ge(.31,.06,4,6),{p:[t,.38,e],r:[ot/2,0,0]}])])},{tipo:"b",g:"luzB",luz:t=>.9+.5*Math.sin(t.t*3+t.id)+1.8*t.a,geo:()=>k(i.map(([t,e])=>[new We(.28,0),{p:[t,.42,e],s:[1,.85,1]}]))},{tipo:"b",g:"luzB",luz:()=>1.4,geo:()=>k([Ot(.07,.07,.07,[.2,.15,1.2]),Ot(.07,.07,.07,[-.2,.15,1.2])])}]}const za={dron:px,enjambre:mx,asteroide:gx,interceptor:xx,fragmentador:vx,fragmento:_x,perforador:Mx,medusa:yx,centinelaM:Sx,gusano:bx,gusanoSeg:Ex,sembrador:Tx,mina:Ax,mantenimiento:wx,soldador:Cx,torretaS:Rx,carguero:Px,arana:Lx,escudero:Dx,larva:Ix,zangano:Ux,escupidor:Nx,acorazado:zx,tejedor:Fx,incubadora:Ox},Bx={dron:1,enjambre:1,asteroide:.9,interceptor:1.2,fragmentador:1,fragmento:.8,perforador:1,medusa:1.5,centinelaM:.9,gusano:.9,gusanoSeg:.8,sembrador:1.1,mina:.5,mantenimiento:1,soldador:1,torretaS:.9,carguero:1,arana:.9,escudero:1.1,larva:.6,zangano:1.2,escupidor:1,acorazado:.9,tejedor:1,incubadora:1},Vx={enjambre:1.35,asteroide:.95,zangano:1.4,larva:1.1},Gx=(i,t)=>t?be[i][t]:Ye[i]?Ye[i].color:16722474;class Hx{constructor(t,e){this.cap=e,this.mallas={},this.col={};const n=new He({color:16777215,flatShading:!0,roughness:.7,metalness:.05});Ki(n);const s=n.clone();Ki(s),s.side=Ce;const r=new de({color:16777215,toneMapped:!1});for(const a of Object.keys(za))this.col[a]={},this.mallas[a]=za[a]().map(o=>{o.col=new vt(o.tipo==="a"?be[a][o.c||"armadura"]:Gx(a,o.g));const c=new Nr(o.geo(),o.tipo==="a"?o.dobleCara?s:n:r,e[a]);return c.count=0,c.frustumCulled=!1,c.setColorAt(0,Il),t.add(c),{def:o,malla:c}});this.base=new Zt,this.local=new Zt,this.o=new _e,this.o2=new _e,this.c=new vt,this.p={}}actualizar(t,e,n,s,r=[]){const a={};for(const x in za)a[x]=0;const{o,o2:c,c:l,base:h,local:f,p:u}=this,d=be.global,g=(x,p,m,y,_,v,A=0)=>{const T=a[x]++;if(T>=this.cap[x])return;const C=Bx[x]+(x==="mina"?0:Math.sin(n*2.2*d.velAnim+u.id)*.1);o.position.set(p,C,m),o.rotation.order="YXZ",o.rotation.set(0,y,A),o.rotation.y+=Math.sin(n*60+u.id)*.1*u.h*Ul[x],o.scale.setScalar(_*(1+.16*u.h*Ul[x])),o.updateMatrix(),h.copy(o.matrix);for(const{def:P,malla:E}of this.mallas[x]){if(P.anim){const M=P.anim(u);c.position.set(0,0,0),c.rotation.set(0,M.ry||0,M.rz||0),c.scale.set(M.sx??1,M.sy??1,M.sz??1),c.updateMatrix(),f.multiplyMatrices(h,c.matrix),E.setMatrixAt(T,f)}else E.setMatrixAt(T,h);P.tipo==="a"?l.copy(P.col).lerp(Il,u.h*.4).multiplyScalar(v?.75:1):l.copy(P.col).multiplyScalar((P.luz?P.luz(u):1.2)*d.brillo*(1+u.h*.9)*(v?.35:1)),E.setColorAt(T,l)}};for(const x of t){const p=x.tipo;if(!a.hasOwnProperty(p)||x.def.jefe)continue;const m=e.x-x.x,y=e.z-x.z,_=Math.hypot(m,y),v=Math.atan2(m,y),A=x.def;p==="interceptor"?u.a=x.t1<.8&&_<26?1-x.t1/.8:0:p==="centinelaM"||p==="torretaS"?u.a=x.t1<.7&&_<A.dispara.alcance?1-x.t1/.7:0:p==="escupidor"?u.a=x.t1<.8&&_<26?1-x.t1/.8:0:p==="incubadora"?u.a=x.t1<.9?1-x.t1/.9:0:p==="tejedor"?u.a=_<A.red.radio?1-_/A.red.radio:0:p==="sembrador"?u.a=x.t1<.8?1-x.t1/.8:0:p==="perforador"||p==="soldador"?u.a=x.pf.fase==="aviso"?1-x.pf.t/A.embiste.aviso:x.pf.fase==="embiste"?1:0:p==="medusa"?u.a=_<A.gravedad.radio?1-_/A.gravedad.radio:0:u.a=dx(A.radio+.9+4.5,_,4.5),u.dmg=1-Math.max(0,x.hp)/x.hpMax,u.h=Math.min(1,(s.get(x.id)||0)/.12),u.t=n,u.id=x.id,u.ang=v;const T=x.automata.estado==="Aturdido";let C=v;p==="asteroide"?C=n*.22+x.id+(T?Math.sin(n*30)*.06:0):p==="fragmentador"?C=n*.35+x.id:p==="medusa"?C=n*.25+x.id:p==="centinelaM"||p==="torretaS"?C=x.id:(p==="perforador"||p==="soldador")&&x.pf.fase==="embiste"&&(C=Math.atan2(x.pf.dx,x.pf.dz));const P=p==="enjambre"?Math.sin(n*7+x.id)*.18:T?Math.sin(n*30)*(p==="asteroide"?.06:.08):0;if((p==="centinelaM"||p==="torretaS")&&(u.ang-=C),g(p,x.x,x.z,C,A.radio*(Vx[p]||1),T,P),p==="gusano"){let E=x.x,M=x.z;for(const L of x.seg){const V=Math.atan2(E-L.x,M-L.z);u.a=0,g("gusanoSeg",L.x,L.z,V,A.cuerpo.radio,T),E=L.x,M=L.z}}}u.h=0,u.dmg=0,u.ang=0;for(const x of r)u.id=x.id,u.t=n,u.a=x.arma>0?Math.sin(n*4+x.id)>.3?.5:.1:Math.sin(n*14)>0?1.4:.35,x.vida<2.5&&Math.sin(n*20)>0&&(u.a=0),g("mina",x.x,x.z,n*.5+x.id,x.radio*.65,!1);for(const x in this.mallas)for(const{malla:p}of this.mallas[x])p.count=Math.min(a[x],this.cap[x]),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}let vr=null;function kx(){if(vr)return vr;const i=k([0,2,4].map(u=>[Qi(u*ot/3,1.05,3.15,.05,.9,.08)])),t=k([1,3,5].map(u=>[Qi(u*ot/3,1.05,3.15,.05,.9,.08)])),e=k([[new We(2.4,0),{s:[1,.55,1]}]]),n=k([[new pe(1.15,1.25,.3,6),{p:[0,.55,0]}]]),s=k([Ot(.78,.5,.78,[0,.95,0])]),r=k(Array.from({length:6},(u,d)=>{const g=d*ot/3+ot/6,x=Math.cos(g)*2.1,p=-Math.sin(g)*2.1;return G(.12,.08,1.8,[x,.55,p],[0,Math.atan2(x,p),0])})),a=k([[new pe(.62,.74,.8,6),{p:[0,0,1.95]}],G(.46,.44,.9,[0,0,2.35])]),o=k([G(.34,.34,.26,[0,0,2.6])]),c=k([G(.9,.5,1,[0,0,0])]),l=k([G(.5,.12,.5,[0,.27,0])]),h=new Ge(4.9,.12,6,12,.85),f=k(Array.from({length:6},(u,d)=>[h,{r:[0,0,d*ot/3]}]));return vr={placasA:i,placasB:t,cuerpo:e,lecho:n,ojo:s,costuras:r,carcasa:a,punta:o,puertoC:c,puertoL:l,aro:f},vr}function Wx(i){const t=be.matriz,e=kx(),n=[],s=T=>{const C=Ki(new He({color:T,flatShading:!0,roughness:.7,metalness:.05,emissive:0}));return n.push(C),C},r=T=>{const C=new de({color:T,toneMapped:!1});return n.push(C),C},a=new Se,o=new Se,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.placaA),f=s(t.placaB),u=s(t.canon),d=r(t.ojo),g=r(t.aro),x=r(t.aro);o.add(new pt(e.cuerpo,l),new pt(e.lecho,u),new pt(e.placasA,h),new pt(e.placasB,f),new pt(e.costuras,g),new pt(e.ojo,d));const p=i.def.canones,m=[],y=[],_=[],v=[];for(let T=0;T<p.n;T++){const C=p.fase+T*2*ot/p.n,P=new Se;P.position.y=.55,P.rotation.y=Math.atan2(Math.cos(C),Math.sin(C)),P.add(new pt(e.carcasa,u));const E=r(t.punta);m.push(E);const M=new pt(e.punta,E);P.add(M),o.add(P),_.push({g:P,th:P.rotation.y}),v.push(M)}for(const T of[-1,1]){const C=new Se;C.position.set(T*3,.3,0),C.rotation.y=T>0?ot/2:-ot/2,C.add(new pt(e.puertoC,u));const P=r(t.punta);y.push(P),C.add(new pt(e.puertoL,P)),o.add(C)}const A=new pt(e.aro,x);return A.rotation.x=ot/2,A.position.y=.3,a.add(o,A),a.scale.setScalar(c),a.userData={retro:0,cans:_,tips:v,mats:n,mCuerpo:l,mA:h,mB:f,mOjo:d,mAro:x,mCost:g,puntas:m,puertos:y,aro:A,cuerpoG:o,c0:new vt(t.ojo),cA:new vt(t.punta)},a}const jx=new vt;function Xx(i,t,e,n,s){const r=i.userData,a=t.hp<t.hpMax*.4,o=be.global.velAnim,c=be.global.brillo;i.position.y=1.5+Math.sin(e*1.4*o)*.15,r.aro.rotation.z+=n*(a?.9:.45)*o;const l=.5+.5*Math.sin(e*(a?7:3)*o);r.mOjo.color.copy(r.c0).multiplyScalar((1.1+l*.8+(a?.6:0))*c).lerp(jx.set(16777215),s*.6),r.mAro.color.set(be.matriz.aro).multiplyScalar((a?1.5:.9)*c),r.mCost.color.set(be.matriz.aro).multiplyScalar((a?1.2:.7)*c),r.cuerpoG.scale.setScalar(a?1.03+l*.01:1);const h=t.t2<.9?1-t.t2/.9:0,f=t.t1<.8?1-t.t1/.8:0;for(const d of r.puntas)d.color.copy(r.cA).multiplyScalar((.55+h*2.2)*c);for(const d of r.puertos)d.color.copy(r.cA).multiplyScalar((.2+f*2)*c);const u=s*.3;r.mCuerpo.emissive.setScalar(u*.5),r.mA.emissive.setScalar(u),r.mB.emissive.setScalar(u),r.retro=Math.max(0,r.retro-n*4),r.cans.forEach((d,g)=>{const x=-r.retro*.45;d.g.position.set(Math.sin(d.th)*x,.55,Math.cos(d.th)*x),r.tips[g].scale.setScalar(1+r.retro*.9)})}function Nl(i){i.userData.mats.forEach(t=>t.dispose())}let _r=null;function qx(){if(_r)return _r;const i=k([0,2,4].map(c=>[Qi(c*ot/3,1.7,4,.07,1.1,.1)])),t=k([1,3,5].map(c=>[Qi(c*ot/3,1.7,4,.07,.8,.1)])),e=k([[new We(2,0),{s:[1,.55,1]}]]),n=k([Ot(1,.8,1,[0,.7,0])]),s=k(Array.from({length:6},(c,l)=>{const h=l*ot/3,f=Math.cos(h)*1.6,u=-Math.sin(h)*1.6;return G(.14,.08,1.7,[f,.62,u],[0,Math.atan2(f,u),0])})),r=k([G(.9,.3,.9,[0,0,0])]),a=k(Array.from({length:6},(c,l)=>[new Ge(2.5,.09,5,12,.7),{r:[0,0,l*ot/3+.15]}])),o=[[1,1],[.7,1.3],[.55,.9],[.8,1.1],[.6,.8],[.9,1.2],[.5,1]].map(([c],l)=>k([Ot(c*.9,c*.6,c*.8,[0,0,0])]));return _r={plA:i,plB:t,cuerpo:e,nucleo:n,grietas:s,puerto:r,aro:a,frag:o},_r}function $x(i){const t=be.coloso,e=qx(),n=[],s=v=>{const A=Ki(new He({color:v,flatShading:!0,roughness:.75,metalness:.05,emissive:0}));return n.push(A),A},r=v=>{const A=new de({color:v,toneMapped:!1});return n.push(A),A},a=new Se,o=new Se,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.placaA),f=s(t.placaB),u=s(t.fragmento),d=r(t.nucleo),g=r(t.grieta);r(t.grieta);const x=new pt(e.aro,g);x.position.y=.3,o.add(new pt(e.cuerpo,l),new pt(e.nucleo,d),new pt(e.grietas,g),x),new pt(e.plA,h),new pt(e.plB,f);const p=[];for(let v=0;v<6;v++){const A=new pt(Qi(v*ot/3,1.7,4,.07,v%2?.8:1.1,.1),v%2?f:h);A.userData.dir=[Math.cos(v*ot/3),-Math.sin(v*ot/3)],o.add(A),p.push(A)}const m=i.def.canones,y=[];for(let v=0;v<m.n;v++){const A=m.fase+v*2*ot/m.n,T=new Se;T.position.set(Math.cos(A)*3,.45,Math.sin(A)*3),T.rotation.y=Math.atan2(Math.cos(A),Math.sin(A));const C=r(t.grieta);y.push(C),T.add(new pt(e.puerto,C)),o.add(T)}const _=e.frag.map((v,A)=>{const T=new pt(v,u);return T.userData={a:A*2*ot/e.frag.length,r:5+A%3*.5,v:.35+A%2*.2,h:1.3+A%3*.5},o.add(T),T});return a.add(o),a.scale.setScalar(c),a.userData={retro:0,mats:n,mCuerpo:l,mA:h,mB:f,mNuc:d,mGr:g,placas:p,frags:_,aro:x,cuerpoG:o,cN:new vt(t.nucleo),cG:new vt(t.grieta),cW:new vt(t.calido),puertos:y},a}function Yx(i,t,e,n,s){const r=i.userData,a=t.hp<t.hpMax*.4,o=be.global.velAnim,c=be.global.brillo;i.position.y=1.4+Math.sin(e*1.2*o)*.15;const l=.5+.5*Math.sin(e*(a?6:2.5)*o);r.mNuc.color.copy(r.cN).lerp(r.cW,.25+.35*l+s*.4).multiplyScalar((1.1+l*.7+(a?.6:0))*c),r.mGr.color.copy(r.cG).multiplyScalar((a?1.5:.8+.3*l)*c);const h=t.t2<.9?1-t.t2/.9:0,f=t.t1<.8?1-t.t1/.8:0;for(const d of r.puertos)d.color.copy(r.cG).multiplyScalar((.5+h*2.4+f*.8)*c);r.aro.rotation.y+=n*(a?.8:.35)*o,r.retro=Math.max(0,r.retro-n*3.5);for(const d of r.placas){const g=.9*h-.35*r.retro+(a?Math.sin(e*25+d.userData.dir[0]*7)*.04:0);d.position.set(d.userData.dir[0]*g,0,d.userData.dir[1]*g)}for(const d of r.frags){const g=d.userData,x=g.a+e*g.v*o;d.position.set(Math.cos(x)*g.r,g.h+Math.sin(e*1.5+g.a)*.3,Math.sin(x)*g.r),d.rotation.set(e*.8+g.a,e*.6,0)}const u=s*.3;r.mCuerpo.emissive.setScalar(u*.5),r.mA.emissive.setScalar(u),r.mB.emissive.setScalar(u)}let Mr=null;function Jx(){if(Mr)return Mr;const i=(h,f=0)=>(h.rotateX(ot/2),h.translate(0,f,0),h),t=k([[i(new Ge(3,.55,5,16)),{s:[1,.7,1]}]]),e=k([[i(new Ge(1.75,.28,4,12))],...[0,1,2,3].map(h=>G(.5,.3,1.45,[Math.sin(h*ot/2)*2.35,0,Math.cos(h*ot/2)*2.35],[0,h*ot/2,0])),...[0,1,2,3].map(h=>G(.32,.22,1.45,[Math.sin(h*ot/2+ot/4)*2.35,0,Math.cos(h*ot/2+ot/4)*2.35],[0,h*ot/2+ot/4,0]))]),n=k([0,1,2,3].map(h=>G(.95,.12,.55,[Math.sin(h*ot/2+ot/4)*3,.4,Math.cos(h*ot/2+ot/4)*3],[0,h*ot/2+ot/4+ot/2,0]))),s=k([Ot(1,.7,1,[0,.35,0])]),r=k([[i(new Ge(1.3,.07,4,12),.3)]]),a=k(Array.from({length:8},(h,f)=>{const u=ot/8+f*ot/4;return G(.3,.14,.2,[Math.sin(u)*3.02,.46,Math.cos(u)*3.02],[0,u+ot/2,0])})),o=k([G(1.05,.6,1.3,[0,0,0]),G(.6,.3,.5,[0,.4,-.2])]),c=k([G(.22,.22,1.4,[.3,.05,1.1]),G(.22,.22,1.4,[-.3,.05,1.1])]),l=k([G(.16,.16,.2,[.3,.05,1.85]),G(.16,.16,.2,[-.3,.05,1.85])]);return Mr={anillo:t,interior:e,franjas:n,nucleo:s,aroN:r,alarmas:a,bloque:o,canones:c,puntas:l},Mr}function Zx(i){const t=be.guardian,e=Jx(),n=[],s=A=>{const T=Ki(new He({color:A,flatShading:!0,roughness:.75,metalness:.1,emissive:0}));return n.push(T),T},r=A=>{const T=new de({color:A,toneMapped:!1});return n.push(T),T},a=new Se,o=new Se,c=i.mini?.8:1,l=s(t.acero),h=s(t.acero2),f=s(t.franja),u=s(t.canon),d=r(t.nucleo),g=r(t.nucleo),x=r(t.alarma),p=new pt(e.interior,h);o.add(new pt(e.anillo,l),p,new pt(e.franjas,f),new pt(e.nucleo,d),new pt(e.alarmas,x));const m=new pt(e.aroN,g);o.add(m);const y=i.def.canones,_=[],v=[];for(let A=0;A<y.n;A++){const T=y.fase+A*2*ot/y.n,C=new Se,P=3.15;C.position.set(Math.cos(T)*P,.15,Math.sin(T)*P),C.rotation.y=Math.atan2(Math.cos(T),Math.sin(T));const E=r(t.alarma);v.push(E),C.add(new pt(e.bloque,u),new pt(e.canones,u),new pt(e.puntas,E)),o.add(C),_.push({g:C,x0:C.position.x,z0:C.position.z,ac:T})}return a.add(o),a.scale.setScalar(c),a.userData={retro:0,mats:n,mAn:l,mIn:h,mFr:f,mCa:u,mNuc:d,mAro:g,mAl:x,puntas:v,brazos:_,aro:m,interior:p,cuerpoG:o,cN:new vt(t.nucleo),cA:new vt(t.alarma),cW:new vt(12577023)},a}function Kx(i,t,e,n,s){const r=i.userData,a=t.hp<t.hpMax*.4,o=be.global.velAnim,c=be.global.brillo;i.position.y=1.3+Math.sin(e*1.1*o)*.12;const l=.5+.5*Math.sin(e*(a?6:2.5)*o);r.mNuc.color.copy(r.cN).lerp(r.cW,.15+.3*l+s*.5).multiplyScalar((1.2+l*.7+(a?.5:0))*c),r.mAro.color.copy(r.cN).multiplyScalar((.9+.5*l)*c),r.interior.rotation.y+=n*(a?.5:.2)*o,r.aro.rotation.y-=n*.6*o,r.mAl.color.copy(r.cA).multiplyScalar((Math.sin(e*(a?14:4)*o)>0?1.6:.35)*c);const h=t.t2<.9?1-t.t2/.9:0,f=t.t1<.8?1-t.t1/.8:0;for(const d of r.puntas)d.color.copy(r.cA).multiplyScalar((.5+h*2.4)*c);r.retro=Math.max(0,r.retro-n*4),r.brazos.forEach(d=>{const g=-r.retro*.55-h*.12+f*0;d.g.position.set(d.x0+Math.cos(d.ac)*g,.15,d.z0+Math.sin(d.ac)*g)});const u=s*.3;r.mAn.emissive.setScalar(u),r.mIn.emissive.setScalar(u),r.mCa.emissive.setScalar(u*.7)}let yr=null;function Qx(){if(yr)return yr;const i=(u,d,g,x=0)=>(u.rotateX(ot/2),u.rotateY(d),u.translate(Math.sin(d)*g,x,Math.cos(d)*g),u),t=k([[new We(2.3,0),{s:[1,.5,1]}]]),e=k(Array.from({length:8},(u,d)=>[i(new un(.3,1.5,4),d*ot/4+ot/8,1.45,.65)])),n=k([0,1,2,3].map(u=>G(.5,.25,1.3,[Math.sin(u*ot/2+ot/4)*.95,.55,Math.cos(u*ot/2+ot/4)*.95],[0,u*ot/2+ot/4,0]))),s=k([Ot(1.15,.9,1.15,[0,.8,0])]),r=u=>[new Ge(.8,.13,4,6),{p:[Math.sin(u)*2.5,.3,Math.cos(u)*2.5],r:[ot/2,0,0]}],a=k([0,1,2,3].map(u=>r(u*ot/2))),o=k([[new We(.68,1),{s:[1,.8,1]}]]),c=k([G(.7,.45,1.5,[0,0,1]),G(.18,.3,.9,[.4,.1,.8],[0,.3,0]),G(.18,.3,.9,[-.4,.1,.8],[0,-.3,0])]),l=k([G(.5,.36,1.4,[.3,.05,2.35],[0,-.28,0]),G(.4,.3,1.2,[.2,.05,3.25],[0,.18,0])]),h=k([G(.16,.22,.9,[.4,.3,1.3],[0,.2,0]),G(.16,.22,.9,[-.4,.3,1.3],[0,-.2,0])]),f=k([[new un(.3,1,4),{p:[.25,.05,4],r:[ot/2,0,0]}]]);return yr={cuerpo:t,corona:e,marco:n,cristal:s,aros:a,huevo:o,seg1:c,seg2:l,hueso:h,punta:f},yr}function tv(i){const t=be.reina,e=Qx(),n=[],s=y=>{const _=Ki(new He({color:y,flatShading:!0,roughness:.7,metalness:.02,emissive:0}));return n.push(_),_},r=y=>{const _=new de({color:y,toneMapped:!1});return n.push(_),_},a=new Se,o=new Se,c=i.mini?.8:1,l=s(t.cuerpo),h=s(t.hueso),f=s(t.apendice),u=r(t.nucleo),d=r(t.huevo);o.add(new pt(e.cuerpo,l),new pt(e.corona,h),new pt(e.marco,h),new pt(e.cristal,u),new pt(e.aros,h));const g=[];for(let y=0;y<4;y++){const _=y*ot/2,v=new pt(e.huevo,d);v.position.set(Math.sin(_)*2.5,.55,Math.cos(_)*2.5),v.userData.a=_,o.add(v),g.push(v)}const x=i.def.canones,p=[],m=[];for(let y=0;y<x.n;y++){const _=x.fase+y*2*ot/x.n,v=new Se;v.position.set(0,.25,0),v.rotation.y=Math.atan2(Math.cos(_),Math.sin(_));const A=r(t.cristal);m.push(A),v.add(new pt(e.seg1,f),new pt(e.seg2,f),new pt(e.hueso,h),new pt(e.punta,A)),o.add(v),p.push({g:v,k:y,ac:_})}return a.add(o),a.scale.setScalar(c),a.userData={retro:0,mats:n,mCu:l,mHu:h,mAp:f,mNuc:u,mHv:d,puntas:m,brazos:p,huevos:g,cuerpoG:o,cN:new vt(t.nucleo),cH:new vt(t.huevo),cC:new vt(t.cristal),cW:new vt(16763100)},a}function ev(i,t,e,n,s){const r=i.userData,a=t.hp<t.hpMax*.4,o=be.global.velAnim,c=be.global.brillo;i.position.y=1.3+Math.sin(e*1.3*o)*.14;const l=.5+.5*Math.sin(e*(a?6.5:2.6)*o),h=t.t2<.9?1-t.t2/.9:0,f=t.t1<.8?1-t.t1/.8:0;r.mNuc.color.copy(r.cN).lerp(r.cW,.15+.25*l+s*.5).multiplyScalar((1.2+l*.8+(a?.5:0))*c),r.mHv.color.copy(r.cH).multiplyScalar((.55+.3*l+f*1.4)*c),r.huevos.forEach(d=>d.scale.setScalar(1+.05*Math.sin(e*3*o+d.userData.a)+f*.18));for(const d of r.puntas)d.color.copy(r.cC).multiplyScalar((.6+h*2.3)*c);r.retro=Math.max(0,r.retro-n*3.5),r.brazos.forEach((d,g)=>{const x=Math.sin(e*1.4*o+g*1.7)*.06;d.g.rotation.y=Math.atan2(Math.cos(d.ac),Math.sin(d.ac))+x+h*.04*(g%2?1:-1);const p=-r.retro*.6;d.g.position.set(Math.cos(d.ac)*p,.25,Math.sin(d.ac)*p)}),r.cuerpoG.scale.setScalar(a?1.03+l*.012:1);const u=s*.3;r.mCu.emissive.setScalar(u*.5),r.mHu.emissive.setScalar(u*.6),r.mAp.emissive.setScalar(u*.6)}const we={cian:61695,magenta:16722902,lima:13041408,rojo:16726832,amarillo:16765952},zl=197389,Fi=300,Fl=450,Ol=120,Bl={centella:{w:1,l:1,ax:1,az:1},vanguardia:{w:1.5,l:.9,ax:.75,az:.8},espectro:{w:.62,l:1.3,ax:1.1,az:1.3},colmena:{w:1.2,l:.95,ax:.9,az:.9}},Sr={nodriza:[Wx,Xx],coloso:[$x,Yx],guardian:[Zx,Kx],reina:[tv,ev]},nv={dron:Fi,enjambre:Fi,asteroide:80,interceptor:80,fragmentador:60,fragmento:Fi,mantenimiento:60,soldador:60,torretaS:30,carguero:30,arana:Fi,escudero:60,larva:Fi,zangano:Fi,escupidor:60,acorazado:60,tejedor:30,incubadora:30,perforador:60,medusa:40,centinelaM:30,gusano:30,gusanoSeg:220,sembrador:40,mina:80},Bi={luzNave:5,brilloNave:.3,escudo:.05,extras:.45},fe=new _e,Oi=new vt,Ms=(i,t={})=>new de({color:i,toneMapped:!1,...t}),wn=(i,t={})=>Ms(new vt(i).multiplyScalar(Bi.extras),t),iv=(i,t,e=1)=>new wh(new Mg(i),new $o({color:t,transparent:e<1,opacity:e,toneMapped:!1}));class sv{constructor(t,e,n={}){this.cont=t,this.cb=n,this.t=0,this.sacudida=0,this.zoom=1,this.efimeros=[],this.jefes=new Map,this.orbs=[],this.renderer=new eg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1:1.5)),this.renderer.toneMapping=No,this.renderer.setClearColor(zl),this.cont.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.scene=new ng,this.scene.fog=new qo(zl,.0105),this.camera=new Je(52,1,.1,700),this.camPos=new D(0,26,17),this.camera.position.copy(this.camPos),this.compositor=new Qg(this.renderer),this.compositor.addPass(new tx(this.scene,this.camera)),this.bloom=new Zi(new it(256,256),.2,.4,.78),this.compositor.addPass(this.bloom),this.compositor.addPass(new ix),this.bloomActivo=!0,this.mapa=null,this.glowNave=we.cian,this.retro=0,this.casco=0,this.mundo(),this.nave(),this.instancias(),this.particulas(),this.efectos(),this.renderer.domElement.addEventListener("wheel",s=>{this.zoom=Math.min(1.5,Math.max(.7,this.zoom+Math.sign(s.deltaY)*.06))},{passive:!0}),window.addEventListener("resize",()=>this.redimensionar()),this.vincular(e),this.redimensionar()}mundo(){const t=this.scene;this.luzAmb=new jg(3820186,1.1),t.add(this.luzAmb),this.sol=new Wg(7129599,.7),this.sol.position.set(10,30,10),t.add(this.sol);const e=2600,n=new Float32Array(e*3),s=new Float32Array(e*3),r=[16777215,6744319,16743408,12034559].map(c=>new vt(c));for(let c=0;c<e;c++){const l=Math.random()*2-1,h=Math.random()*6.283,f=190+Math.random()*120,u=Math.sqrt(1-l*l);n.set([f*u*Math.cos(h),Math.abs(f*l)*.8+6,f*u*Math.sin(h)],c*3);const d=r[Math.floor(Math.random()*4)];s.set([d.r,d.g,d.b],c*3)}const a=new oe;a.setAttribute("position",new ve(n,3)),a.setAttribute("color",new ve(s,3)),this.estrellas=new Co(a,new Or({size:1.3,vertexColors:!0,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1})),t.add(this.estrellas);const o=new pt(new pn(55,48,32),new Ue({uniforms:{c1:{value:new vt(1182266)},c2:{value:new vt(16722902)}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 c1; uniform vec3 c2; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.6); gl_FragColor = vec4(mix(c1, c2, f), 1.0); }",fog:!1}));o.position.set(-170,30,-260),t.add(o),this.planeta=o}cargarMapa(t){this.mapa&&this.mapa.liberar();const e=t.visual;this.mapa=ux(t),this.scene.add(this.mapa.grupo),this.renderer.setClearColor(e.fondo),this.scene.fog.color.setHex(e.fondo),this.scene.fog.density=e.niebla,this.luzAmb.color.setHex(e.ambiente[0]),this.luzAmb.intensity=e.ambiente[1],this.sol.color.setHex(e.sol[0]),this.sol.intensity=e.sol[1],this.cfgMapa=t}nave(){const t=new Se;this.cuerpoMat=new He({color:659504,emissive:we.cian,emissiveIntensity:Bi.brilloNave,roughness:.4,metalness:.5});const e=new pt(new un(.55,2.4,6),this.cuerpoMat);this.cuerpoM=e,e.rotation.x=Math.PI/2,t.add(e),e.add(iv(new un(.55,2.4,6),12582143));const n=new oe;n.setAttribute("position",new ve(new Float32Array([0,0,.6,1.9,0,-1.1,.35,0,-.9,0,0,.6,-.35,0,-.9,-1.9,0,-1.1]),3)),n.computeVertexNormals(),this.alas=new pt(n,new de({color:we.magenta,side:Ce,toneMapped:!1,transparent:!0,opacity:.65})),t.add(this.alas),this.motor=new pt(new pn(.3,12,12),wn(12578559)),this.motor.position.z=-1.25,t.add(this.motor),this.escudo=new pt(new pn(2,20,14),new de({color:we.cian,transparent:!0,opacity:0,blending:Xn,depthWrite:!1,toneMapped:!1,color:2792102})),t.add(this.escudo),this.luzNave=new Hg(we.cian,Bi.luzNave,16,1.8),this.luzNave.position.y=3,t.add(this.luzNave),this.extras=new Se,t.add(this.extras),this.evoClave="",this.pop=0,this.halo=null,this.corona=[],t.scale.setScalar(1.3),this.scene.add(t),this.naveG=t;for(let s=0;s<8;s++){const r=new pt(new We(.55,1),wn(we.lima));r.visible=!1,this.scene.add(r),this.orbs.push(r)}}instancias(){const t=(e,n,s)=>{const r=new Nr(e,n,s);return r.count=0,r.frustumCulled=!1,this.scene.add(r),r};this.enemigos=new Hx(this.scene,nv),this.golpes=new Map,this.iG=t(new xn(.42,0),Ms(we.lima),Fl),this.iB=t(new ke(.28,.28,1.8),Ms(we.cian),Ol),this.iBE=t(new xn(.62,0),Ms(16719693),400),this.iBEn=t(new pn(.26,8,6),Ms(16777215),400)}particulas(){this.NP=1400;const t=new oe;this.pPos=new Float32Array(this.NP*3).fill(1e4),this.pCol=new Float32Array(this.NP*3),this.pVel=new Float32Array(this.NP*3),this.pVida=new Float32Array(this.NP),t.setAttribute("position",new ve(this.pPos,3)),t.setAttribute("color",new ve(this.pCol,3)),this.parts=new Co(t,new Or({size:.5,vertexColors:!0,transparent:!0,blending:Xn,depthWrite:!1,toneMapped:!1})),this.parts.frustumCulled=!1,this.scene.add(this.parts),this.pIdx=0}efectos(){this.NF=16,this.flashes=[],this.fi=0;const t=new pn(1,8,6);for(let e=0;e<this.NF;e++){const n=new pt(t,new de({color:16777215,transparent:!0,opacity:0,blending:Xn,depthWrite:!1,toneMapped:!1}));n.visible=!1,this.scene.add(n),this.flashes.push({m:n,vida:0,max:1,esc:1})}this.NG=64,this.gi=0,this.frag=new Nr(new jr(.3,0),new de({color:16777215,toneMapped:!1}),this.NG),this.frag.frustumCulled=!1,this.frag.count=this.NG,this.scene.add(this.frag),this.gPos=new Float32Array(this.NG*3),this.gVel=new Float32Array(this.NG*3),this.gVida=new Float32Array(this.NG),this.gMax=new Float32Array(this.NG).fill(1);for(let e=0;e<this.NG;e++)fe.position.set(0,-50,0),fe.scale.setScalar(0),fe.updateMatrix(),this.frag.setMatrixAt(e,fe.matrix),this.frag.setColorAt(e,Oi.set(16777215))}get reducido(){return!this.bloomActivo}destello(t,e,n,s,r=1,a=.12){const o=this.flashes[this.fi++%this.NF];o.m.position.set(t,e,n),o.m.material.color.set(s),o.m.visible=!0,o.vida=o.max=a,o.esc=r*(this.reducido?.7:1),o.m.scale.setScalar(o.esc*.6)}fragmentos(t,e,n,s,r=7){this.reducido&&(s=Math.ceil(s/3));for(let a=0;a<s;a++){const o=this.gi++%this.NG,c=Math.random()*6.283,l=r*(.5+Math.random()*.7);this.gPos.set([t,1,e],o*3),this.gVel.set([Math.cos(c)*l,2+Math.random()*4,Math.sin(c)*l],o*3),this.gVida[o]=this.gMax[o]=.35+Math.random()*.25,this.frag.setColorAt(o,Oi.set(n).multiplyScalar(.85))}this.frag.instanceColor&&(this.frag.instanceColor.needsUpdate=!0)}sacude(t){this.reducido||(this.sacudida=Math.max(this.sacudida,Math.min(t,.9)))}emitir(t,e,n,s,r=20,a=6,o=.7){this.reducido&&(r=Math.ceil(r*.4));const c=Oi.set(s);for(let l=0;l<r;l++){const h=this.pIdx++%this.NP,f=Math.random()*6.283,u=a*(.3+Math.random()*.9),d=(Math.random()-.3)*u*.7;this.pPos.set([t,e,n],h*3),this.pVel.set([Math.cos(f)*u,d,Math.sin(f)*u],h*3),this.pCol.set([c.r,c.g,c.b],h*3),this.pVida[h]=o*(.5+Math.random()*.7)}}anillo(t,e,n,s,r){const a=new pt(new Kn(.92,1,72),new de({color:s,transparent:!0,opacity:.9,side:Ce,blending:Xn,depthWrite:!1,toneMapped:!1}));a.rotation.x=-Math.PI/2,a.position.set(t,.5,e),a.scale.setScalar(.3),this.scene.add(a),this.efimeros.push({obj:a,vida:r,max:r,radio:n,tipo:"anillo"})}rayo(t,e,n,s,r){const a=new D().subVectors(e,t),o=a.length(),c=new pt(new pe(1,1,1,8,1,!0),new de({color:n,transparent:!0,opacity:1,blending:Xn,depthWrite:!1,toneMapped:!1}));c.position.copy(t).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),a.normalize()),c.scale.set(s,o,s),this.scene.add(c),this.efimeros.push({obj:c,vida:r,max:r,radio:s,tipo:"rayo"})}fx(t){const e=(r,a)=>this.cb.sonido&&this.cb.sonido(r,a),n=this.sim.jugador,s=(r,a)=>[n.x+Math.cos(r)*a,n.z+Math.sin(r)*a];switch(t.tipo){case"disparo":{const[r,a]=s(t.a??n.dir,1.9);this.destello(r,1.1,a,11532543,.5,.08),this.retro=Math.max(this.retro,.45),e("laser");break}case"repulsor":{this.anillo(t.x,t.z,t.radio,5105919,.45),this.destello(t.x,1,t.z,12057343,1.2,.14),e("pulso");break}case"pulso":{this.anillo(t.x,t.z,t.radio,12593840,.45),this.anillo(t.x,t.z,t.radio*.7,7346792,.6),this.destello(n.x,1,n.z,16740584,1.4,.14),this.retro=Math.max(this.retro,.3),e("pulso");break}case"riel":{this.rayo(new D(t.x,1,t.z),new D(t.x2,1,t.z2),12098048,.12,.28);const[r,a]=s(t.a??n.dir,2.1);this.destello(r,1.1,a,16769882,.9,.12),this.retro=1,e("riel");break}case"impacto":{if(t.id==null)break;(this.golpes.get(t.id)||0)<.03&&(this.emitir(t.x,1,t.z,Ye[t.enemigo]?Ye[t.enemigo].color:16777215,t.enemigo==="nodriza"?2:3,4,.25),this.golpes.set(t.id,.12));break}case"explosion":{const r=Ye[t.enemigo].color,a=!!Ye[t.enemigo].jefe,o=["asteroide","fragmentador","medusa","sembrador","centinelaM","gusano","carguero","torretaS","escudero","acorazado","incubadora","tejedor","escupidor"].includes(t.enemigo),c=a&&t.mini?.7:1;a?(this.destello(t.x,2,t.z,new vt(r).lerp(new vt(16777215),.6).getHex(),4.5*c,.3),this.anillo(t.x,t.z,13*c,r,.7),this.emitir(t.x,1.5,t.z,r,70*c,15,.9),this.fragmentos(t.x,t.z,r,14,11),this.sacude(.9)):o?(this.destello(t.x,1.2,t.z,14725375,2.6,.18),this.anillo(t.x,t.z,3.4,r,.25),this.emitir(t.x,1,t.z,r,18,7,.45),this.fragmentos(t.x,t.z,r,7,8),this.sacude(.15)):(this.destello(t.x,1,t.z,16777215,1,.1),this.emitir(t.x,1,t.z,r,8,6,.4),this.fragmentos(t.x,t.z,r,3,6)),e("explosion",t.enemigo);break}case"golpe":{if(this.casco=1,this.sacude(.4),t.a!=null){const[r,a]=s(t.a,1.5);this.destello(r,1.2,a,16728144,1.1,.14)}else this.destello(n.x,1.2,n.z,16728144,1.4,.14);this.emitir(t.x,1,t.z,we.rojo,12,6,.4),e("golpe"),this.cb.alGolpe&&this.cb.alGolpe();break}case"absorbido":{if(this.escudoPulso=1,this.anillo(n.x,n.z,3.2,2799816,.3),t.a!=null){const[r,a]=s(t.a,1.9);this.destello(r,1.1,a,8055032,.9,.16)}break}case"esquive":this.emitir(t.x,1,t.z,we.cian,20,5,.45),e("esquive");break;case"nivel":this.anillo(this.sim.jugador.x,this.sim.jugador.z,9,we.lima,.7),e("nivel");break;case"evolucion":{this.pop=1,this.anillo(n.x,n.z,7,we.cian,.6),this.emitir(n.x,1,n.z,16777215,26,8,.7);break}case"mejora":{const r=["laser","pulso","orbitas","repulsor","riel"],a=new vt(t.css).getHex();t.cat==="VIDA"?(this.anillo(n.x,n.z,5,65436,.6),this.emitir(n.x,.8,n.z,65436,24,3,.9)):r.includes(t.icono)?(this.anillo(n.x,n.z,4.5,a,.5),this.destello(n.x+Math.sin(n.dir)*1.9,1.1,n.z+Math.cos(n.dir)*1.9,a,1.1,.2),this.retro=.6):t.icono==="vel"||t.icono==="esquive"?(this.emitir(n.x-Math.sin(n.dir)*1.3,.9,n.z-Math.cos(n.dir)*1.3,we.cian,30,9,.5),this.destello(n.x-Math.sin(n.dir)*1.5,1,n.z-Math.cos(n.dir)*1.5,11532543,1.2,.2)):this.anillo(n.x,n.z,4.5,a,.5);break}case"recoger":e("recoger");break;case"carga":e("carga");break;case"oleada":e("oleada");break;case"jefe":this.sacude(.8),e("jefe");break;case"invoca":this.anillo(t.x,t.z,7,this.sim.jefe&&this.sim.jefe.def.color?this.sim.jefe.def.color:11545208,.6);break;case"rafaga":{const r=this.sim.jefe;if(r){const a=r.def.canones,o=r.mini?.8:1;for(let c=0;c<a.n;c++){const l=a.fase+c*2*Math.PI/a.n;this.destello(r.x+Math.cos(l)*a.radio*o,2.1,r.z+Math.sin(l)*a.radio*o,16743080,1.5*o,.16)}}for(const a of this.jefes.values())a.userData.retro=1;this.anillo(t.x,t.z,6,this.sim.jefe?this.sim.jefe.def.color:16722797,.4),e("emp");break}case"mina":this.destello(t.x,.6,t.z,16726576,.8,.12);break;case"incuba":this.anillo(t.x,t.z,3.4,16730768,.4),this.emitir(t.x,1,t.z,16730768,8,4,.4);break;case"escudoE":this.destello(t.x,1.1,t.z,8052991,.7,.1);break;case"minaFin":t.boom?(this.destello(t.x,1,t.z,16752736,2.2,.16),this.anillo(t.x,t.z,3.6,16734768,.28),this.emitir(t.x,1,t.z,16742960,14,7,.4),this.sacude(.2),e("explosion","asteroide")):this.emitir(t.x,.6,t.z,16734768,6,4,.3);break;case"disparoE":this.destello(t.x,1.2,t.z,16734842,.8,.1),e("emp");break;case"victoria":e("victoria");break;case"derrota":{this.emitir(n.x,1,n.z,we.cian,90,14,1.1),this.sacude(.9),e("derrota");break}}}vincular(t){this.sim=t;for(const[,e]of this.jefes)this.scene.remove(e);for(const[,e]of this.jefes)Nl(e);this.jefes.clear(),t.on("fx",e=>this.fx(e)),t.on("cambio",e=>{e.tipo==="escenario"&&this.cargarMapa(e.escenario)}),this.cargarMapa(t.escenario),this.camPos.set(0,26*this.zoom,17*this.zoom)}pantalla(t,e,n=2){const s=new D(t,n,e).project(this.camera),r=this.cont.clientWidth||window.innerWidth,a=this.cont.clientHeight||window.innerHeight;return{x:(s.x*.5+.5)*r,y:(-s.y*.5+.5)*a}}setBloom(t){this.bloomActivo=t}redimensionar(){const t=this.cont.clientWidth||window.innerWidth,e=this.cont.clientHeight||window.innerHeight;this.renderer.setSize(t,e),this.compositor.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}crearJefe(t){const e=(Sr[t.tipo]||Sr.nodriza)[0](t);return this.scene.add(e),this.jefes.set(t.id,e),e}evolucionar(){const t=this.sim.jugador,e=this.sim.stats.mejoras.length,n=t.armas,s=this.sim.nave,r=s.paleta,a=Bl[s.id]||Bl.centella,o=`${s.id}|${e}|${n.laser||0}|${n.pulso||0}|${n.riel||0}|${n.orbitas||0}|${t.hpMax}|${this.sim.cargasMax}`;if(o===this.evoClave)return;this.evoClave=o;for(const g of[...this.extras.children])this.extras.remove(g),g.traverse(x=>{x.geometry&&x.geometry.dispose()});this.halo=null,this.corona=[];const c=this.extras,l=Math.min(1,e/16);this.glowNave=r.glow,this.cuerpoM.scale.set(a.w,a.l,a.w),this.alas.scale.set(a.ax,1,a.az),this.cuerpoMat.color.setHex(r.cuerpo),this.luzNave.color.setHex(r.glow),this.iB.material.color.setHex(r.glow),this.motor.position.z=-1.25*a.l,this.escudo.material.color.setHex(new vt(r.glow).multiplyScalar(.6).getHex());const h=Oi.clone().set(r.ala).lerp(new vt(r.acento),l).getHex();this.alas.material.color.setHex(h),this.cuerpoMat.emissive.setHex(new vt(r.glow).lerp(new vt(16777215),l*.1).getHex()),this.cuerpoMat.emissiveIntensity=Bi.brilloNave+l*.12;const f=(g,x,p,m,y,_,v)=>{const A=new pt(new ke(g,x,p),wn(m));return A.position.set(y,_,v),c.add(A),A},u=(g,x,p)=>{const m=new oe;m.setAttribute("position",new ve(new Float32Array([0,0,.2,1.3*g,0,-1.3,.3,0,-.9,0,0,.2,-.3,0,-.9,-1.3*g,0,-1.3]),3));const y=new pt(m,new de({color:p,side:Ce,toneMapped:!1,transparent:!0,opacity:.6}));y.position.set(0,.12,x),c.add(y)};if(s.id==="vanguardia"){for(const g of[-1,1])f(.5,.34,1.7,r.ala,g*.95,0,-.1),f(.34,.2,.5,r.acento,g*.95,.12,.85);f(1.1,.22,.45,r.acento,0,0,1.15)}else if(s.id==="espectro")for(const g of[-1,1])f(.07,.7,1.1,r.glow,g*.32,.32,-.9),f(.06,.06,2,r.acento,g*.5,0,.5);else if(s.id==="colmena"){const g=new pt(new Ge(1.35,.07,6,6),wn(r.glow));g.rotation.x=Math.PI/2,c.add(g),this.halo=g;for(let x=0;x<3;x++){const p=x/3*Math.PI*2+.5,m=new pt(new xn(.25,0),wn(r.ala));m.position.set(Math.cos(p)*.85,.15,Math.sin(p)*.85-.2),c.add(m)}}if(e>=2&&u(1.2,-.2,h),e>=4)for(const g of[-1,1]){const x=new pt(new pe(.2,.28,1.5,8),new He({color:r.cuerpo,emissive:r.glow,emissiveIntensity:.4}));x.rotation.x=Math.PI/2,x.position.set(g*1.1,0,-.6),c.add(x);const p=new pt(new pn(.2,8,8),wn(16777215));p.position.set(g*1.1,0,-1.4),c.add(p)}if(e>=6&&(u(1.7,-.5,r.glow),f(.15,.5,1.6,r.glow,0,.5,-.2)),e>=9){const g=new pt(new Ge(1.9,.06,6,56),wn(r.glow));g.rotation.x=Math.PI/2,c.add(g),this.halo=g}if(e>=12)for(const g of[-1,1])f(.12,.12,2.4,r.acento,g*2.1,0,-.7);if(e>=16)for(let g=0;g<4;g++){const x=new pt(new xn(.28,0),wn(r.acento));c.add(x),this.corona.push(x)}if((n.laser||0)>=2)for(const g of[-.45,.45])f(.12,.12,1.1+.15*n.laser,r.glow,g,.05,1.1);if(n.riel&&f(.2,.2,2.6,we.amarillo,0,.45,.9),n.pulso){const g=new pt(new Ge(1.15+.08*n.pulso,.07,6,40),wn(we.magenta));g.rotation.x=Math.PI/2,g.position.y=-.25,c.add(g)}const d=Math.min(4,Math.floor((t.hpMax-s.hp)/25));for(let g=0;g<d;g++){const x=g/4*Math.PI*2+.8;f(.55,.12,.8,65436,Math.cos(x)*.75,.38,Math.sin(x)*.7)}}sincronizar(t){const e=this.sim,n=e.jugador;this.evolucionar();const s=e.stats.mejoras.length;this.pop=Math.max(0,this.pop-t*2.2),this.naveG.scale.setScalar(Math.min(1.9,1.3*(1+.04*s))*(1+this.pop*.35)),this.halo&&(this.halo.rotation.z+=t*2),this.corona.forEach((f,u)=>{const d=this.t*1.6+u*Math.PI/2;f.position.set(Math.cos(d)*1.7,.9+Math.sin(this.t*3+u)*.15,Math.sin(d)*1.7),f.rotation.y+=t*3}),this.naveG.position.set(n.x,1,n.z);let r=n.dir-this.naveG.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.naveG.rotation.y+=r*Math.min(1,t*14);const a=(n.vx||0)*Math.cos(n.dir)-(n.vz||0)*Math.sin(n.dir);this.naveG.rotation.z+=(-a*.05-this.naveG.rotation.z)*Math.min(1,t*8);const o=Math.hypot(n.vx||0,n.vz||0);this.motor.scale.setScalar(.8+Math.sin(this.t*40)*.2+Math.min(1,o/12)*.6),this.escudo.material.opacity=(n.inv>0?Bi.escudo+Math.sin(this.t*40)*.03:0)+(this.escudoPulso||0)*.12,this.naveG.visible=e.fase!=="derrota",o>2&&Math.random()<.7&&this.emitir(n.x-Math.sin(n.dir)*1.3,.9,n.z-Math.cos(n.dir)*1.3,n.dash.t>0?16777215:this.glowNave,1,1.2,.35),n.dash.t>0&&this.emitir(n.x,1,n.z,this.glowNave,3,2,.4);const c=e.orbitasPos();this.orbs.forEach((f,u)=>{const d=c[u];f.visible=!!d,d&&(f.position.set(d.x,1,d.z),f.rotation.y+=t*4)});const l=new Set;for(const[f,u]of this.golpes)u-t<=0?this.golpes.delete(f):this.golpes.set(f,u-t);for(const f of e.enemigos){if(!f.def.jefe)continue;l.add(f.id);const u=this.jefes.get(f.id)||this.crearJefe(f);u.position.x=f.x,u.position.z=f.z,(Sr[f.tipo]||Sr.nodriza)[1](u,f,this.t,t,Math.min(1,(this.golpes.get(f.id)||0)/.12))}this.enemigos.actualizar(e.enemigos,n,this.t,this.golpes,e.minas);for(const[f,u]of[...this.jefes])l.has(f)||(this.scene.remove(u),Nl(u),this.jefes.delete(f));let h=0;for(const f of e.gemas){if(h>=Fl)break;fe.position.set(f.x,.8+Math.sin(this.t*3+f.x)*.15,f.z),fe.rotation.set(0,this.t*2+f.z,0),fe.scale.setScalar(f.v>3?1.6:1),fe.updateMatrix(),this.iG.setMatrixAt(h,fe.matrix),this.iG.setColorAt(h,Oi.set(f.v>3?we.amarillo:we.lima)),h++}this.iG.count=h,this.iG.instanceMatrix.needsUpdate=!0,this.iG.instanceColor&&(this.iG.instanceColor.needsUpdate=!0),h=0;for(const f of e.balas){if(h>=Ol)break;fe.position.set(f.x,1,f.z),fe.rotation.set(0,Math.atan2(f.vx,f.vz),0),fe.scale.setScalar(1),fe.updateMatrix(),this.iB.setMatrixAt(h++,fe.matrix)}this.iB.count=h,this.iB.instanceMatrix.needsUpdate=!0,h=0;for(const f of e.balasE){if(h>=400)break;fe.position.set(f.x,1,f.z),fe.rotation.set(0,this.t*6+h,0),fe.scale.setScalar(1),fe.updateMatrix(),this.iBE.setMatrixAt(h,fe.matrix),this.iBEn.setMatrixAt(h,fe.matrix),h++}this.iBE.count=h,this.iBEn.count=h,this.iBE.instanceMatrix.needsUpdate=!0,this.iBEn.instanceMatrix.needsUpdate=!0}actualizar(t){t=Math.min(t,.1),this.t+=t;const e=this.sim,n=e.jugador;this.sincronizar(t);const s=new D(n.x*.92,26*this.zoom,n.z*.92+17*this.zoom);this.camPos.lerp(s,Math.min(1,t*5)),this.camera.position.copy(this.camPos),this.sacudida>.01&&(this.sacudida=Math.max(0,this.sacudida-t*2.8),this.camera.position.x+=(Math.random()-.5)*this.sacudida*.8,this.camera.position.y+=(Math.random()-.5)*this.sacudida*.8),this.camera.lookAt(n.x*.92,0,n.z*.92),this.luzNave.intensity=Bi.luzNave+Math.sin(this.t*6)*1,this.mapa.actualizar(this.t,t,!!e.jefe),this.estrellas.rotation.y+=t*.004;for(const r of this.efimeros){r.vida-=t;const a=Math.max(0,r.vida/r.max);r.tipo==="rayo"?(r.obj.material.opacity=a,r.obj.scale.x=r.obj.scale.z=r.radio*(.3+a*.7)):(r.obj.scale.setScalar(.3+(1-a)*r.radio),r.obj.material.opacity=a*.9)}this.efimeros=this.efimeros.filter(r=>r.vida>0?!0:(this.scene.remove(r.obj),r.obj.geometry.dispose(),r.obj.material.dispose(),!1));for(const r of this.flashes){if(r.vida<=0)continue;r.vida-=t;const a=Math.max(0,r.vida/r.max);r.m.material.opacity=a*.9,r.m.scale.setScalar(r.esc*(.6+(1-a)*.7)),r.vida<=0&&(r.m.visible=!1)}for(let r=0;r<this.NG;r++){if(this.gVida[r]<=0)continue;this.gVida[r]-=t;const a=Math.max(0,this.gVida[r]/this.gMax[r]),o=r*3;this.gPos[o]+=this.gVel[o]*t,this.gPos[o+1]+=this.gVel[o+1]*t,this.gPos[o+2]+=this.gVel[o+2]*t,this.gVel[o+1]-=14*t,fe.position.set(this.gPos[o],Math.max(.1,this.gPos[o+1]),this.gPos[o+2]),fe.rotation.set(this.t*8+r,this.t*6,0),fe.scale.setScalar(a>0?a:0),fe.updateMatrix(),this.frag.setMatrixAt(r,fe.matrix),this.frag.instanceMatrix.needsUpdate=!0}this.retro=Math.max(0,this.retro-t*7),this.casco=Math.max(0,this.casco-t*5),this.escudoPulso=Math.max(0,(this.escudoPulso||0)-t*4),this.cuerpoM.position.z=-this.retro*.28,this.extras.position.z=-this.retro*.28,this.alas.position.z=-this.retro*.1,this.cuerpoMat.emissive.setHex(this.glowNave).lerp(Oi.set(16724032),this.casco*.8);for(let r=0;r<this.NP;r++){if(this.pVida[r]<=0){this.pPos[r*3]=1e4;continue}this.pVida[r]-=t,this.pPos[r*3]+=this.pVel[r*3]*t,this.pPos[r*3+1]+=this.pVel[r*3+1]*t,this.pPos[r*3+2]+=this.pVel[r*3+2]*t,this.pVel[r*3+1]-=6*t,this.pCol[r*3]*=.97,this.pCol[r*3+1]*=.97,this.pCol[r*3+2]*=.97}this.parts.geometry.attributes.position.needsUpdate=!0,this.parts.geometry.attributes.color.needsUpdate=!0,this.bloomActivo?this.compositor.render():this.renderer.render(this.scene,this.camera)}}const rv="http://www.w3.org/2000/svg",Cn=(i,t={},e)=>{const n=document.createElementNS(rv,i);for(const s in t)n.setAttribute(s,t[s]);return e&&(n.textContent=e),n},Do=70,Io=26;function Vl(i,t){const e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Do/2/Math.abs(e||1e-9),Io/2/Math.abs(n||1e-9));return[i[0]+e*s,i[1]+n*s]}class av{constructor(t,e,n,s){this.svg=t,this.modelo=e,this.nodos={},this.arcos=[];const r=Cn("defs");for(const[o,c]of[["f","#4a5fb0"],["fc","#00c8d8"],["fa","#ffffff"]]){const l=Cn("marker",{id:`ar-${o}`,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:6,markerHeight:6,orient:"auto-start-reverse"});l.appendChild(Cn("path",{d:"M0,0 L8,4 L0,8 z",fill:c})),r.appendChild(l)}t.appendChild(r);const a=o=>e.eventos.find(c=>c.id===o).controlable;for(const[o,c,l]of e.transiciones){const h=n[o],f=n[l],u=Vl(h,f),d=Vl(f,h),g=(u[0]+d[0])/2,x=(u[1]+d[1])/2,p=-(d[1]-u[1]),m=d[0]-u[0],y=Math.hypot(p,m)||1,_=g+p/y*24,v=x+m/y*24,A=a(c),T=Cn("path",{d:`M${u[0]},${u[1]} Q${_},${v} ${d[0]},${d[1]}`,class:`arco ${A?"con":"unc"}`,"marker-end":`url(#ar-${A?"fc":"f"})`}),C=Cn("text",{x:(u[0]+2*_+d[0])/4,y:(u[1]+2*v+d[1])/4-3,class:`etq ${A?"con":""}`},c+(A?"*":""));t.appendChild(T),t.appendChild(C),this.arcos.push({de:o,ev:c,path:T,txt:C,ctrl:A})}for(const o of e.estados){const c=Cn("g",{class:"nodo"});c.style.setProperty("--cn",s[o]),c.appendChild(Cn("rect",{x:n[o][0]-Do/2,y:n[o][1]-Io/2,width:Do,height:Io,rx:7})),c.appendChild(Cn("text",{x:n[o][0],y:n[o][1]},o)),t.appendChild(c),this.nodos[o]=c}t.appendChild(Cn("text",{x:4,y:184,class:"etq",style:"text-anchor:start"},"* evento controlable (Σc)"))}actualizar(t){for(const e in this.nodos)this.nodos[e].classList.toggle("actual",e===t);for(const e of this.arcos){const n=e.de===t;e.path.setAttribute("class",`arco ${e.ctrl?"con":"unc"}${n?" activo":""}`),e.path.setAttribute("marker-end",`url(#ar-${n?"fa":e.ctrl?"fc":"f"})`)}}}function br(i,t,e,n,s=6){const r=n/2,a=r-s,o=a/e;let c=i*o,l=t*o;const h=Math.hypot(c,l);return h>a&&(c*=a/h,l*=a/h),{x:r+c,y:r+l}}const ov=i=>Math.PI-i,cv=i=>`#${i.toString(16).padStart(6,"0")}`,Er={fps:20,borde:"rgba(255,43,214,.55)",fondo:"rgba(3,3,13,.62)",jugador:"#00f0ff"};class lv{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.sim=e,this.acum=0,this.t=0,this.tam=0,this.ajustar(),window.addEventListener("resize",()=>this.ajustar())}vincular(t){this.sim=t}ajustar(){const t=this.cv.clientWidth||150,e=Math.min(window.devicePixelRatio||1,2);this.cv.width=this.cv.height=Math.round(t*e),this.tam=t,this.dpr=e}actualizar(t){this.t+=t,this.acum+=t,this.acum>=1/Er.fps&&(this.acum=0,this.dibujar())}dibujar(){const t=this.ctx,e=this.tam,n=this.sim,s=n.escenario,r=s?s.radio:tu.radio,a=e/2;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,e,e);const o=a-6;if(t.fillStyle=Er.fondo,t.beginPath(),t.arc(a,a,a-1,0,7),t.fill(),t.strokeStyle="rgba(0,240,255,.12)",t.lineWidth=1,t.beginPath(),t.arc(a,a,o*.5,0,7),t.stroke(),t.strokeStyle=n.jefe?"rgba(255,60,60,.9)":Er.borde,t.lineWidth=2,t.beginPath(),t.arc(a,a,o,0,7),t.stroke(),s){t.fillStyle="rgba(150,150,175,.28)",t.strokeStyle="rgba(190,190,210,.35)",t.lineWidth=1;for(const u of s.obstaculos){const d=br(u.x,u.z,r,e),g=Math.max(1.5,u.r/r*(a-6));t.beginPath(),t.arc(d.x,d.y,g,0,7),t.fill(),t.stroke()}}const c=Math.max(1.6,e/70);for(const u of n.enemigos){if(u.def.jefe)continue;const d=br(u.x,u.z,r,e),g=u.tipo==="asteroide"?c*1.5:u.tipo==="enjambre"?c*.85:c;t.fillStyle=cv(Ye[u.tipo].color),t.beginPath(),t.arc(d.x,d.y,g,0,7),t.fill()}for(const u of n.enemigos){if(!u.def.jefe)continue;const d=br(u.x,u.z,r,e),g=c*3.4*(1+.08*Math.sin(this.t*5));t.save(),t.translate(d.x,d.y),t.fillStyle="#1d0a13";const x="#"+(u.def.color||16722797).toString(16).padStart(6,"0");t.strokeStyle=x,t.lineWidth=2,t.beginPath();for(let p=0;p<6;p++){const m=p*Math.PI/3;t.lineTo(Math.cos(m)*g,Math.sin(m)*g)}t.closePath(),t.fill(),t.stroke(),t.fillStyle=x,t.beginPath(),t.arc(0,0,g*.35,0,7),t.fill(),t.restore()}const l=n.jugador,h=br(l.x,l.z,r,e),f=c*3;t.save(),t.translate(h.x,h.y),t.rotate(ov(l.dir)),t.fillStyle=Er.jugador,t.strokeStyle="#03030d",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-f),t.lineTo(f*.75,f*.8),t.lineTo(0,f*.35),t.lineTo(-f*.75,f*.8),t.closePath(),t.stroke(),t.fill(),t.restore()}}const Gl={laser:'<polygon points="13,2 4,14 11,14 9,22 20,9 13,9"/>',pulso:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/>',orbitas:'<circle cx="12" cy="12" r="3" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-25 12 12)"/><circle cx="20" cy="7.4" r="2.2"/>',repulsor:'<circle cx="12" cy="12" r="3"/><path d="M12 8V2m-3 3 3-3 3 3M12 16v6m-3-3 3 3 3-3M8 12H2m3-3-3 3 3 3M16 12h6m-3-3 3 3-3 3" fill="none" stroke="currentColor" stroke-width="2"/>',riel:'<rect x="2" y="10.5" width="14" height="3"/><polygon points="14,5 23,12 14,19"/>',vel:'<polygon points="3,5 11,12 3,19 3,15 7,12 3,9"/><polygon points="12,5 20,12 12,19 12,15 16,12 12,9"/>',dano:'<path d="M3 12 L11 6 H20 L22 12 L20 18 H11 Z"/><rect x="1" y="9" width="4" height="1.6"/><rect x="1" y="13.4" width="4" height="1.6"/>',cadencia:'<path d="M12 4a8 8 0 1 0 8 8" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="12,0 18,4 12,8"/>',iman:'<path d="M5 3v9a7 7 0 0 0 14 0V3h-4v9a3 3 0 0 1-6 0V3z"/>',vida:'<path d="M12 21 C3 14 2 8.5 6 6 C8.6 4.5 11 6 12 8 C13 6 15.4 4.5 18 6 C22 8.5 21 14 12 21z"/>',regen:'<rect x="10" y="4" width="4" height="16"/><rect x="4" y="10" width="16" height="4"/><circle cx="19" cy="5" r="2.2"/>',curar:'<rect x="9.5" y="3" width="5" height="18"/><rect x="3" y="9.5" width="18" height="5"/>',esquive:'<polygon points="12,5 22,12 12,19 12,14 6,14 6,10 12,10"/><rect x="1" y="9" width="3" height="1.6"/><rect x="1" y="13.4" width="3" height="1.6"/>'},hv=i=>`<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true">${Gl[i]||Gl.laser}</svg>`,xt=i=>document.getElementById(i),uv={Intacta:[50,60],Danada:[180,60],Critica:[310,60],Destruida:[310,150]},Hl={Intacta:"#00f0ff",Danada:"#ffd400",Critica:"#ff7a1a",Destruida:"#ff1f3d"},kl=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,fv=i=>Object.keys(i).filter(t=>!["dron","enjambre","asteroide","interceptor","nodriza"].includes(t)).reduce((t,e)=>t+(i[e]||0),0);class dv{constructor(t,e,n){this.sim=t,this.escena=e,this.sonido=n,this.acum=0,this.teclas=new Set,this.joy=null,this.toastT=null,this.pistaT=null,this.grafo=new av(xt("grafo"),Fa,uv,Hl),this.mapa=new lv(xt("minimapa"),t),this.armar(),this.vincular(t)}get movil(){return document.documentElement.dataset.modo==="celular"}vincular(t){this.limpiarEntrada(),this.sim=t,this.mapa&&this.mapa.vincular(t),this.armasHtml="",this.cartasHtml="",xt("hud").classList.remove("en-pausa"),xt("log").innerHTML="",this.bloqueo=!1,clearTimeout(this.trBandeja),this.cerrarBandeja(!0);for(const e of["fundido","escenario-titulo","cuenta"])xt(e).classList.remove("on");t.on("log",e=>this.linea(e)),t.on("cambio",e=>this.alCambio(e)),this.movil||this.pista("WASD para moverte · ESPACIO para esquivar · tus armas disparan solas",7e3),this.dibujar()}armar(){xt("b-lab").onclick=()=>this.lab(),xt("b-pausa").onclick=()=>this.pausa(),xt("b-sonido").onclick=()=>{xt("b-sonido").textContent=this.sonido.alternar()?"🔇":"🔊"},xt("b-bloom").onclick=()=>this.brillo(),xt("b-ayuda").onclick=()=>this.ayuda(!0),xt("b-cerrar-ayuda").onclick=()=>this.ayuda(!1),xt("b-esq-tactil").onpointerdown=h=>{h.preventDefault(),!this.sim.pausado&&this.sim.activa&&this.sim.pedirEsquive()};const t={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]},e=()=>{if(this.joy)return;let h=0,f=0;for(const d of this.teclas)t[d]&&(h+=t[d][0],f+=t[d][1]);const u=Math.hypot(h,f)||1;this.sim.entrada={x:h/u,z:f/u}};window.addEventListener("keydown",h=>{if(!xt("titulo").classList.contains("oculto"))return;const f=h.key.toLowerCase();if((t[f]||f===" ")&&h.preventDefault(),!h.repeat)if(t[f])this.teclas.add(f),e();else if(f===" ")this.sim.pedirEsquive();else if(["1","2","3"].includes(f)&&this.sim.eligiendo){const u=this.sim.opciones[Number(f)-1];u&&this.elegir(u.id)}else f==="p"||f==="escape"?this.pausa():f==="l"?this.lab():f==="m"?xt("b-sonido").click():f==="q"?this.brillo():f==="h"&&this.ayuda(xt("ayuda").classList.contains("oculto"))}),window.addEventListener("keyup",h=>{this.teclas.delete(h.key.toLowerCase()),e()});const n=xt("joy"),s=xt("joy-base"),r=xt("joy-punta");n.addEventListener("pointerdown",h=>{if(this.joy||!this.movil||this.sim.pausado||!this.sim.activa)return;h.preventDefault(),n.setPointerCapture(h.pointerId);const f=n.getBoundingClientRect();this.joy={id:h.pointerId,x:h.clientX,y:h.clientY},s.style.left=`${h.clientX-f.left}px`,s.style.top=`${h.clientY-f.top}px`,n.classList.add("activo")}),n.addEventListener("pointermove",h=>{var x;if(h.pointerId!==((x=this.joy)==null?void 0:x.id))return;const f=h.clientX-this.joy.x,u=h.clientY-this.joy.y,d=Math.hypot(f,u),g=1/Math.max(29,d);this.sim.entrada=d<4?{x:0,z:0}:{x:f*g,z:u*g},r.style.transform=`translate(${f*g*22}px, ${u*g*22}px)`});for(const h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,f=>{var u;f.pointerId===((u=this.joy)==null?void 0:u.id)&&this.limpiarEntrada()});const a=this.escena.renderer.domElement;let o=null;const c=h=>{const f=h.targetTouches;if(!this.movil||f.length!==2||xt("hud").classList.contains("oculto")){o=null;return}const[u,d]=f,g=Math.max(1,Math.hypot(u.clientX-d.clientX,u.clientY-d.clientY));if(!o||h.type!=="touchmove"){o={distancia:g,zoom:this.escena.zoom};return}this.escena.zoom=Math.max(1,Math.min(1.4,o.zoom*o.distancia/g))};for(const h of["touchstart","touchmove","touchend","touchcancel"])a.addEventListener(h,c,{passive:!0});const l=()=>{this.limpiarEntrada(),this.movil&&!xt("hud").classList.contains("oculto")&&!this.sim.pausado&&this.pausa()};window.addEventListener("blur",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),matchMedia("(orientation: portrait)").addEventListener("change",h=>{h.matches&&this.movil&&l()})}limpiarEntrada(){var n;const t=(n=this.joy)==null?void 0:n.id,e=xt("joy");this.joy=null,t!=null&&e.hasPointerCapture(t)&&e.releasePointerCapture(t),e.classList.remove("activo"),xt("joy-base").style.left=xt("joy-base").style.top=xt("joy-punta").style.transform="",this.teclas.clear(),this.sim.entrada={x:0,z:0}}pausa(){!this.sim.activa&&this.sim.fase!=="transicion"&&!this.sim.pausado||(this.limpiarEntrada(),this.sim.pausado=!this.sim.pausado,xt("hud").classList.toggle("en-pausa",this.sim.pausado),!this.sim.pausado&&this.movil&&xt("lab").classList.add("oculto"),xt("b-pausa").textContent=this.sim.pausado?"▶":"⏸",this.pista(this.sim.pausado?this.movil?"Pausa · toca ▶ para continuar":"PAUSA — P para continuar":""))}lab(){xt("lab").classList.toggle("oculto")}brillo(){this.escena.setBloom(!this.escena.bloomActivo),xt("b-bloom").style.opacity=this.escena.bloomActivo?1:.45}ayuda(t){xt("ayuda").classList.toggle("oculto",!t)}linea(t){const e=document.createElement("div");e.className=t.tipo,e.textContent=t.texto;const n=xt("log");for(n.appendChild(e);n.children.length>4;)n.removeChild(n.firstChild);setTimeout(()=>e.remove(),7e3)}pista(t,e=0){const n=xt("pista");n.style.display=t?"block":"none",n.textContent=t||"",clearTimeout(this.pistaT),t&&e&&(this.pistaT=setTimeout(()=>{n.style.display="none"},e))}destello(){const t=xt("flash");t.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.remove("on")))}alCambio(t){const e=t.tipo;if(["derrota","victoria","transicion","escenario"].includes(e)&&this.limpiarEntrada(),e==="opciones")clearTimeout(this.trBandeja),this.trBandeja=setTimeout(()=>this.mostrarMejoras(),this.bloqueo?280:0);else if(e==="mejora")this.marcar(t.id),this.avisar(t.opcion),this.bloqueo=!0;else if(e==="sigue")clearTimeout(this.trBandeja),this.trBandeja=setTimeout(()=>this.cerrarBandeja(),this.bloqueo?280:0);else if(e==="victoria"||e==="derrota")clearTimeout(this.trBandeja),this.cerrarBandeja(!0),xt("fundido").classList.remove("on"),setTimeout(()=>this.fin(),e==="victoria"?1500:1100);else if(e==="transicion")xt("fundido").classList.add("on"),this.pista("¡Escenario superado!",2500);else if(e==="escenario"){const n=t.escenario,s=xt("escenario-titulo");s.querySelector("b").textContent=n.nombre,s.style.setProperty("--ac",n.visual.acento),s.classList.add("on");const r=t.nave;xt("nave-linea").innerHTML=r?`NAVE: <b>${r.nombre.toUpperCase()}</b> · ${r.rol}<br><span>${r.nota}</span><br><em>Elige ${Oa.elecciones} mejoras de tu nave anterior para llevarte</em>`:"",xt("fundido").classList.remove("on")}else if(e==="cuenta"){const n=xt("cuenta");t.n>0?(n.textContent=t.n,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")):(n.classList.remove("on"),xt("escenario-titulo").classList.remove("on"))}}elegir(t){this.sim.pausado||this.bloqueo||!this.sim.eligiendo||!this.movil&&performance.now()-(this.abiertaT||0)<Ba.guardia*1e3||this.sim.elegirMejora(t)}marcar(t){document.querySelectorAll("#m-cartas .carta").forEach(e=>e.classList.add(e.dataset.id===t?"elegida":"otra"))}avisar(t){if(!t)return;const e=this.sim.jugador,n=this.escena.pantalla(e.x,e.z,3.2),s=xt("aviso-mejora");s.textContent=t.beneficio,s.style.color=t.css,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,s.classList.remove("on"),s.offsetWidth,s.classList.add("on")}cerrarBandeja(t=!1){const e=xt("bandeja");if(this.cartasHtml="",this.bloqueo=!1,t||e.classList.contains("oculto")){e.classList.add("oculto"),e.classList.remove("sale");return}e.classList.add("sale"),clearTimeout(this.trSale),this.trSale=setTimeout(()=>{e.classList.add("oculto"),e.classList.remove("sale")},220)}mostrarMejoras(){const t=this.sim;if(!t.eligiendo)return;clearTimeout(this.trSale),this.sonido.tocar("nivel"),this.pista("");const e=xt("m-cartas"),n=r=>String(r).replace(/</g,"&lt;");e.innerHTML=t.opciones.map((r,a)=>`
      <button type="button" class="carta" data-id="${r.id}" style="--c:${r.css}">
        <span class="cabecera"><span class="ico">${hv(r.icono)}</span><kbd>${a+1}</kbd></span>
        <strong class="nombre">${n(this.movil&&r.id.startsWith("p:")?r.beneficio:r.titulo)}</strong>
        <span class="ben">${n(r.beneficio)}</span>
        ${r.nota?`<span class="nota">${n(r.nota)}</span>`:""}
        <span class="det">${n(r.detalle||r.desc||"")}</span>
      </button>`).join(""),e.querySelectorAll(".carta").forEach(r=>{let a=null;r.onpointerdown=o=>{this.movil&&o.pointerType==="touch"&&a===null&&(a=o.pointerId,r.setPointerCapture(a))},r.onpointerup=o=>{o.pointerId===a&&(a=null,r.contains(document.elementFromPoint(o.clientX,o.clientY))&&this.elegir(r.dataset.id))},r.onpointercancel=r.onlostpointercapture=o=>{o.pointerId===a&&(a=null)},r.onclick=o=>{var c;this.movil&&(o.pointerType==="touch"||(c=o.sourceCapabilities)!=null&&c.firesTouchEvents)||this.elegir(r.dataset.id)}});const s=xt("bandeja");s.classList.remove("oculto","sale"),s.style.animation="none",s.offsetWidth,s.style.animation="",this.bloqueo=!1,this.abiertaT=performance.now()}fin(){const t=this.sim.informe(),e=t.resultado==="victoria";let n=0;try{n=Number(localStorage.getItem("orbita9-mejor")||0),t.puntos>n&&(n=t.puntos,localStorage.setItem("orbita9-mejor",String(n)),t.record=!0)}catch{}const s=t.porOleada.map(o=>`<tr><td>${o.n}</td><td>${o.bajas}</td><td>${o.dano}</td></tr>`).join(""),r=Object.entries(t.armas).map(([o,c])=>`${ui[o].nombre} ${c}`).join(" · "),a=xt("fin");a.className=`pantalla ${e?"victoria":"derrota"}`,a.innerHTML=`<div class="caja-titulo" style="max-width:820px">
      <div class="sub">${e?"MISIÓN CUMPLIDA":"FIN DEL VIAJE"}</div>
      <h2>${e?"VICTORIA · LA MATRIZ CAYÓ":`DERROTA · LLEGASTE A LA OLEADA ${t.oleada}`}</h2>
      <div class="fin-grid">
        <div><b>${t.puntos}</b><span>PUNTOS${t.record?" · ¡RÉCORD!":""}</span></div><div><b>${t.totalBajas}</b><span>ENEMIGOS DESTRUIDOS</span></div>
        <div><b>${kl(t.tiempo)}</b><span>TIEMPO</span></div><div><b>${t.nivel}</b><span>NIVEL</span></div>
        <div><b>${t.oleada}/${Ss}</b><span>OLEADA</span></div><div><b>${t.esquives}</b><span>ESQUIVES</span></div>
        <div><b>${t.danoRecibido}</b><span>DAÑO RECIBIDO</span></div><div><b>${n}</b><span>MEJOR PUNTAJE</span></div>
      </div>
      <p class="fin-armas">Armas: ${r}</p>
      <p class="nota">Escenarios superados: ${t.escenarios} · Bajas: ${t.bajas.dron} centinelas · ${t.bajas.enjambre} avispas · ${t.bajas.asteroide} bastiones · ${t.bajas.interceptor} orbes · ${t.bajas.nodriza} matrices · ${fv(t.bajas)} otros (minas, jefes y criaturas de otros mapas)</p>
      <table class="fin-tabla"><tr><th>Oleada</th><th>Bajas</th><th>Daño recibido</th></tr>${s}</table>
      <div class="fin-botones"><button id="f-jugar" class="b-gran">↻ JUGAR DE NUEVO</button><button id="f-json">⬇ Informe (JSON)</button></div></div>`,xt("f-jugar").onclick=()=>this.alReiniciar&&this.alReiniciar(),xt("f-json").onclick=()=>{const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),o.download="informe-orbita9.json",o.click()}}actualizar(t){this.sim.eligiendo&&xt("bandeja").classList.contains("oculto")&&!this.bloqueo&&this.mostrarMejoras(),this.mapa.actualizar(t),this.acum+=t,this.acum>=.08&&(this.acum=0,this.dibujar())}dibujar(){const t=this.sim,e=t.jugador,n=Math.max(0,e.hp)/e.hpMax,s=xt("h-vida");s.style.width=`${n*100}%`,s.style.background=n>.66?"#00f0ff":n>.33?"#ffd400":"#ff3b5c",xt("h-hp").textContent=Math.ceil(e.hp),xt("h-nivel").textContent=`${t.nave.nombre.toUpperCase()} · NIVEL ${e.nivel} · ETAPA ${t.etapa()}`,xt("h-xp").style.width=`${e.xp/e.xpSig*100}%`,xt("h-escenario").textContent=t.escenario.nombre,xt("h-oleada").textContent=`OLEADA ${t.oleada}/${Ss}`,xt("h-tiempo").textContent=kl(t.tiempo);const r=xt("jefe-caja");if(r.classList.toggle("oculto",!t.jefe),t.jefe){const l=r.firstElementChild,h=(t.jefe.def.nombre||"JEFE").toUpperCase();l.textContent!==h&&(l.textContent=h)}t.jefe&&(xt("h-jefe").style.width=`${Math.max(0,t.jefe.hp/t.jefe.hpMax*100)}%`);const a=Object.entries(e.armas).map(([l,h])=>`<div class="arma" style="--c:${ui[l].css}"><b>${ui[l].icono}</b><small>${ui[l].nombre} ${h}</small></div>`).join("");a!==this.armasHtml&&(xt("armas").innerHTML=a,this.armasHtml=a);const o=t.energia(),c=Array.from({length:o.maximo},(l,h)=>`<i class="${h<o.cargas?"on":"rec"}"></i>`).join("");xt("cargas").dataset.h!==c&&(xt("cargas").innerHTML=c,xt("cargas").dataset.h=c),xt("lab").classList.contains("oculto")||this.pintarLab(o)}pintarLab(t){const e=this.sim,n=e.jugador;this.grafo.actualizar(n.automata.estado);const s=n.automata.eventosActivos();xt("sel-info").innerHTML=`Estado: <b style="color:${Hl[n.automata.estado]}">${n.automata.estado}</b> · vida <b>${Math.ceil(n.hp)}</b>/${n.hpMax}<br>Eventos habilitados: ${s.join(", ")||"—"}`;const r=Array.from({length:t.maximo},(c,l)=>`<i class="${l<t.cargas?"libre":"riel"}"></i>`).join("");xt("fichas").dataset.h!==r&&(xt("fichas").innerHTML=r,xt("fichas").dataset.h=r),xt("marcado").innerHTML=`M = (Carga <b>${t.cargas}</b>, Recargando <b>${t.recargando}</b>)<br>Carga + Recargando = ${t.cargas} + ${t.recargando} = <b class="${t.invariante?"lima":"mag"}">${t.cargas+t.recargando}</b> = C ${t.invariante?"✔":"✘"}`;const a=c=>`<span class="${e.red.habilitada(c)?"si":"no"}">${c} ${e.red.habilitada(c)?"✔":"✘"}</span>`;xt("trans").innerHTML=a("t_esquivar")+a("t_recargar");const o={};for(const c of e.enemigos){const l=`${c.def.nombre}: ${c.automata.estado}`;o[l]=(o[l]||0)+1}xt("enem").innerHTML=Object.entries(o).map(([c,l])=>`${c} × <b>${l}</b>`).join("<br>")||"—"}}class pv{constructor(){this.ctx=null,this.silencio=!1,this.ultimo={}}iniciar(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.maestro=this.ctx.createGain(),this.maestro.gain.value=.28,this.maestro.connect(this.ctx.destination);const t=this.ctx.sampleRate;this.ruido=this.ctx.createBuffer(1,t,t);const e=this.ruido.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1;this.zumbido()}catch{this.ctx=null}}alternar(){return this.silencio=!this.silencio,this.maestro&&(this.maestro.gain.value=this.silencio?0:.28),this.silencio}zumbido(){const t=this.ctx.createOscillator(),e=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.value=55,e.type="sine",e.frequency.value=55.7,n.gain.value=.06,t.connect(n),e.connect(n),n.connect(this.maestro),t.start(),e.start()}nota(t,e,n,s="sine",r=.3,a=0){const o=this.ctx,c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();l.type=s,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),h.gain.setValueAtTime(r,c),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h),h.connect(this.maestro),l.start(c),l.stop(c+n+.02)}soplo(t,e=.3,n=800){const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.ruido;const o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(80,r+t);const c=s.createGain();c.gain.setValueAtTime(e,r),c.gain.exponentialRampToValueAtTime(.001,r+t),a.connect(o),o.connect(c),c.connect(this.maestro),a.start(r),a.stop(r+t)}tocar(t,e){if(!this.ctx||this.silencio)return;const n=performance.now();if(!(n-(this.ultimo[t]||0)<45))switch(this.ultimo[t]=n,t){case"laser":this.nota(1500,500,.1,"square",.07);break;case"pulso":this.nota(300,70,.4,"sawtooth",.2),this.soplo(.25,.12,2500);break;case"riel":this.nota(120,40,.5,"sawtooth",.35),this.nota(2400,300,.25,"square",.1),this.soplo(.4,.25,4e3);break;case"explosion":e==="nodriza"||e==="coloso"?(this.soplo(1.8,.7,1200),this.nota(90,25,1.6,"sawtooth",.4)):this.soplo(e==="asteroide"?.5:.28,.35,1800);break;case"emp":this.nota(900,200,.3,"triangle",.18);break;case"falla":this.nota(400,60,.7,"sawtooth",.3),this.soplo(.5,.25,3e3);break;case"construir":this.nota(440,880,.12,"triangle",.25),this.nota(880,1320,.14,"triangle",.2,.1);break;case"vender":this.nota(660,330,.18,"triangle",.22);break;case"oleada":this.nota(110,220,.9,"sawtooth",.28),this.nota(165,330,.9,"sawtooth",.2,.15);break;case"ok":this.nota(520,780,.16,"triangle",.22),this.nota(780,1040,.2,"triangle",.2,.12);break;case"onda":this.nota(80,400,.6,"sawtooth",.35),this.soplo(.7,.4,3e3);break;case"esquive":this.nota(300,1200,.18,"sawtooth",.18),this.soplo(.15,.15,5e3);break;case"nivel":[440,660,880].forEach((s,r)=>this.nota(s,s*1.5,.25,"triangle",.22,r*.09));break;case"recoger":this.nota(900+Math.random()*300,1400,.06,"sine",.08);break;case"carga":this.nota(500,900,.1,"triangle",.12);break;case"jefe":this.nota(70,40,1.4,"sawtooth",.4),this.nota(75,45,1.4,"square",.15);break;case"error":this.nota(200,120,.2,"square",.15);break;case"golpe":this.nota(140,50,.3,"sawtooth",.35);break;case"victoria":[523,659,784,1046].forEach((s,r)=>this.nota(s,s,.35,"triangle",.25,r*.15));break;case"derrota":[392,330,262,196].forEach((s,r)=>this.nota(s,s*.9,.5,"sawtooth",.25,r*.22));break}}}const Fe=i=>document.getElementById(i),Gh=document.querySelectorAll('input[name="modo"]'),Hh=matchMedia("(orientation: portrait)");function ec(i){document.documentElement.dataset.modo=i;for(const t of Gh)t.checked=t.value===i;Fe("b-jugar").disabled=i==="celular"&&Hh.matches}ec(matchMedia("(pointer: coarse)").matches?"celular":"computador");for(const i of Gh)i.onchange=()=>ec(i.value);Hh.addEventListener("change",()=>ec(document.documentElement.dataset.modo));const qr=new pv;let pi=new jl({semilla:Date.now()%1e5+1}),nn;const ts=new sv(Fe("escena"),pi,{sonido:(i,t)=>qr.tocar(i,t),alGolpe:()=>nn&&nn.destello()});nn=new dv(pi,ts,qr);window.__orbita={sim:pi,escena:ts,hud:nn};function mv(){pi=new jl({semilla:Date.now()%1e5+1}),ts.vincular(pi),nn.vincular(pi),Fe("b-pausa").textContent="⏸",Fe("fin").className="pantalla oculto",window.__orbita={sim:pi,escena:ts,hud:nn}}nn.alReiniciar=mv;try{const i=Number(localStorage.getItem("orbita9-mejor")||0);i&&(Fe("mejor").textContent=`Tu mejor puntaje: ${i}`)}catch{}let kh=!1;const Wh=document.documentElement,jh=document.fullscreenEnabled&&typeof Wh.requestFullscreen=="function";Fe("opcion-pantalla").hidden=Fe("b-pantalla").hidden=!jh;async function Xh(){try{document.fullscreenElement?await document.exitFullscreen():await Wh.requestFullscreen()}catch{nn.pista("El navegador no permitió la pantalla completa.",3e3)}}Fe("b-pantalla").onclick=Xh;document.addEventListener("fullscreenchange",()=>{const i=document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa";Fe("b-pantalla").setAttribute("aria-label",i),Fe("b-pantalla").title=i});Fe("b-jugar").onclick=()=>{nn.pista(""),nn.movil&&(jh&&Fe("pedir-pantalla").checked&&!document.fullscreenElement&&Xh(),ts.setBloom(!1),Fe("b-bloom").style.opacity=.45),qr.iniciar(),Fe("titulo").classList.add("oculto"),Fe("hud").classList.remove("oculto"),kh=!0};window.addEventListener("pointerdown",()=>qr.iniciar(),{once:!0});let Wl=performance.now();function qh(i){const t=Math.min(.1,(i-Wl)/1e3);Wl=i,kh&&(nn.sim.avanzar(t),nn.actualizar(t)),ts.actualizar(t),requestAnimationFrame(qh)}requestAnimationFrame(qh);
