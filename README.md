## Publicar el ranking en el proyecto existente de Vercel
1. En el Marketplace de Vercel, conecta Upstash for Redis a tu proyecto orbita9 y selecciona Production. El servidor acepta KV_REST_API_URL y KV_REST_API_TOKEN, o UPSTASH_REDIS_REST_URL y UPSTASH_REDIS_REST_TOKEN. Usa el token de escritura.
2. Sube el contenido de esta carpeta al repositorio conectado al proyecto. La raíz de compilación debe contener api, backend, package.json y vercel.json. Si publicas desde la terminal, vincula esta carpeta al proyecto existente con vercel link y publica con vercel --prod.
3. Tras desplegar, abre /api/ranking: debe mostrar [] si la tabla está vacía. /api/pilotos devuelve el total. Termina una partida para que aparezca el primer puntaje.

# Órbita 9 · La última señal

## Jugar en clase
Con Python 3, abre INICIAR_WINDOWS.bat o ejecuta python servidor.py. Abre http://localhost:8000. Los demás dispositivos de la misma red deben usar la IPv4 del computador anfitrión en lugar de localhost. Conserva puntajes.sqlite3 al actualizar para mantener el ranking.

## Actualizar en Netlify
Usa ORBITA9 como raíz del proyecto. Incluye la carpeta netlify, netlify.toml, src y los archivos de npm. Conecta el proyecto al sitio existente por Git o, con Netlify CLI instalada, ejecuta desde ORBITA9:

    npm ci
    netlify link
    netlify deploy --build --prod

Elige tu sitio existente al vincularlo. El build instala las dependencias de las funciones. Las rutas /api/pilotos y /api/ranking usan Netlify Blobs del sitio. Arrastrar solo dist publica la parte visual. El contador y el ranking compartidos necesitan las funciones. El servidor local y Netlify tienen bases independientes.

## Cómo cuenta los ingresos
El contador suma apodos distintos que han iniciado una partida. Reintentar o repetir el apodo con otras mayúsculas conserva el total. Se actualiza al jugar y cada minuto mientras la página está visible.

# ORBITA-9 · Sobrevive en el espacio

Juego 3D de supervivencia estilo arcade (Three.js + Vite). Pilotas una nave neón, tus armas disparan solas, recoges cristales para subir de nivel y eliges mejoras. Sobrevive 8 oleadas y derrota a La Matriz (la nave nodriza).

## Cómo correrlo
```
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/ para publicar (Netlify/Vercel)
npm test           # 20 pruebas de la lógica
```

## Controles
WASD o flechas: mover · ESPACIO: esquivar · P: pausa · L: laboratorio · M: sonido · Q: brillo · H: ayuda. En celular: arrastra el dedo izquierdo y usa el botón ESQUIVAR.

## La teoría (modelos del curso)
Está dentro del juego y se ve en el panel 🔬 Laboratorio (tecla L):
- **Autómata de la nave** (Intacta → Danada → Critica → Destruida; golpe no controlable, curar controlable).
- **Autómata de cada enemigo** (Persiguiendo, Aturdido, Destruido).
- **Red de Petri del esquive**: Carga + Recargando = C (P-invariante), acotada, sin deadlock y reversible.
- **Simulación de eventos discretos**: calendario de eventos (apariciones con tiempos exponenciales, recarga del esquive, recuperación de enemigos aturdidos), semilla fija reproducible.

## Estructura
`src/sed` (modelos y motor formal, sin gráficos) · `src/juego` (reglas y balance) · `src/escena` (3D) · `src/ui` (HUD, entrada, grafo) · `src/audio` (sonido sintetizado) · `test`.
Ver `docs/modelos.md`.

## Rediseño "El enjambre del vacío" (v5)
- Enemigos: **Centinela** (rojo, cuadrado), **Avispa** (naranja, triángulo), **Bastión** (violeta, hexágono), **Orbe** (violeta, esfera; es el que dispara) y **La Matriz** (nodriza, 4 cañones). Todo el aspecto se ajusta en `src/escena/DisenoEnemigos.js` (objeto `DISENO`: colores, brillo, velocidad de animación). Las reglas (vida, velocidad, daño, oleadas) no cambiaron.
- Minimapa (esquina inferior derecha): arena completa, flecha cian = tú, puntos = enemigos, icono grande = La Matriz. Código en `src/ui/minimapa.js`.
- Arena 15 % más grande (radio 46 → 53), definida en `ARENA.radio`.
- Brillo de nave, rejilla y borde reducidos: constantes `AMBIENTE` al inicio de `src/escena/Escena.js`.

## Escenarios, selector de mejoras y animaciones (v6)
- **4 escenarios** (`src/juego/escenarios.js`, dibujo en `src/escena/Mapas.js`): Nexo Digital, Cinturón de Obsidiana, Estación Abandonada y Núcleo del Enjambre. Cada uno define radio, obstáculos (círculos: lo que se ve es lo que choca), punto de inicio, aparición y estilo. Solo hay un mapa construido a la vez; al cambiar se libera el anterior.
- **Progresión:** las 8 oleadas son combates dentro del escenario. Al vencer a La Matriz final, se limpian los enemigos restantes, se recogen los cristales, hay un fundido suave, aparece el nombre del nuevo escenario y una cuenta atrás de 3 s. Se conservan vida, armas, mejoras y nivel. Tras el cuarto escenario se vuelve al primero. La dificultad sigue la progresión existente (oleadas 1-8 de cada escenario).
- **Obstáculos:** bloquean a la nave y a los enemigos (los enemigos los rodean). Bloquean los **proyectiles** (láser y balas de La Matriz); riel, pulso y órbitas son energía y los atraviesan. No hacen daño.
- **Selector de mejoras:** bandeja inferior con 3 tarjetas (categoría, icono, beneficio exacto). El juego sigue a velocidad normal (`SELECTOR.lentitud = 1` en `config.js`). Teclas 1-3 o clic; ignora pulsaciones en los primeros 0,45 s.
- **Animaciones:** destellos y retroceso al disparar, ondulación del escudo vs. golpe real, explosiones por tamaño, cañones de La Matriz con carga/retroceso. Con el botón de brillo apagado se reducen partículas y sacudidas.

## Cinturón de Obsidiana y dificultad progresiva (v7)
- **Dificultad que sube por mapa** (`DIFICULTAD` en `src/juego/config.js`): cada mapa completado multiplica vida (+80 %), frecuencia de aparición (+90 %), vida del jefe (+200 %) y daño (+20 %), adelanta el tipo de enemigos (como si ya fueran 3 oleadas más) y el mapa nuevo **arranca con una ráfaga de enemigos** (`rafaga`, 10 por mapa completado) en vez de vacío. Para suavizar o endurecer, cambiar esos números.
- **Enemigos del Cinturón** (reemplazan a Bastión y Orbe solo en ese mapa): Fragmentador (se parte en 3 fragmentos), Perforador (avisa y embiste en línea recta), Medusa gravitacional (atrae suavemente a la nave), Centinela minero (torreta fija que dispara), Gusano de obsidiana (cuerpo de segmentos que también golpea) y Sembrador de minas (minas que se arman, explotan al contacto, caducan y se destruyen a tiros). Jefe del mapa: **Coloso de obsidiana** (placas que se abren antes de la ráfaga e invoca fragmentos). Aspecto en `src/escena/DisenoEnemigos.js` (`DISENO`), reglas en `ENEMIGOS` y `tiposOleada`.
- Límites por tipo (`LIMITE_TIPO`) evitan que haya demasiados enemigos especiales a la vez.

## Estación Abandonada y Núcleo del Enjambre (v8)
- **Estación Abandonada** (jefe: Guardián de la Estación): Dron de mantenimiento (repara a los demás enemigos, no a los jefes), Soldador (avisa y embiste), Torreta de seguridad (fija, dispara doble), Carguero blindado (al morir suelta Centinelas), Araña de cables (rápida, en zigzag) y Escudero (el escudo frontal reduce el daño de los disparos que llegan de frente; hay que rodearlo o usar pulso/órbitas). Sustituyen a Bastión y Orbe en este mapa.
- **Núcleo del Enjambre** (jefe: Reina del Enjambre): Larva (aparece en grupos de 4), Zángano (rápido, en zigzag), Escupidor (mantiene distancia y dispara ácido), Acorazado (pesado; al morir suelta 2 larvas), Tejedor (sus hilos ralentizan a la nave) e Incubadora (pone larvas). Sustituyen a todos los enemigos del Nexo en este mapa.
- Reglas en `ENEMIGOS` y `tiposOleada` (`src/juego/config.js`); aspecto en `DISENO` y las funciones `piezas*` de `src/escena/DisenoEnemigos.js`.

## Una nave por mapa (v9)
- Cada mapa tiene su nave (`NAVES` en `src/juego/config.js`): **Centella** (Nexo, equilibrada), **Vanguardia** (Obsidiana, tanque con Pulso y reparación), **Espectro** (Estación, veloz, 3 esquives, Riel) y **Colmena** (Enjambre, aros orbitales e imán grande). Cada una tiene su silueta y sus colores en pantalla.
- Al cambiar de mapa se **reinician nivel, XP y mejoras** y empiezas con el arsenal de la nave nueva. A cambio eliges **2 mejoras de herencia** (`HERENCIA.elecciones`) de la nave anterior: sus armas más usadas (hasta nivel 3) o mejoras generales. La transición espera mientras eliges.
- El XP necesario por nivel sube un 60 % por cada mapa completado (`xpSiguiente`), para que más enemigos no signifiquen más poder automáticamente.
- Los números de dificultad (`DIFICULTAD`) y de las naves se ajustan en `config.js`.


## v10 — Arreglo de las cartas y ritmo de mejoras
- **Fallo corregido:** si subías de nivel justo mientras se cerraba la bandeja anterior, un temporizador escondía las cartas nuevas aunque el juego las estuviera esperando (la barra se llenaba y no se podía elegir). Ahora la bandeja nunca se oculta mientras hay una elección pendiente (con red de seguridad en el HUD).
- **Ritmo:** el XP por nivel ahora sube con la oleada y con cada mapa, `xpSiguiente(nivel, mapa, oleada)`. Antes se llegaba a ~30 cartas en el mapa 1 (casi todas en las últimas oleadas); ahora son ~13–20, repartidas (≈2 por oleada).
- Pruebas nuevas: `test/cartas.test.js`.
