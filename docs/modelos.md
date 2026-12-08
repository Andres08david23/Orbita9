# Modelos formales de ORBITA-9

## Nave (autómata)
Q = {Intacta, Danada, Critica, Destruida}, q0 = Intacta, Qm = {Intacta}. Σc = {curar}; Σuc = {golpe}.
Transiciones: Intacta-golpe→Danada; Danada-golpe→Critica; Critica-golpe→Destruida; Danada-curar→Intacta; Critica-curar→Danada.
El estado se sincroniza con la vida (66 % y 33 %).

## Enemigo (autómata)
Q = {Persiguiendo, Aturdido, Destruido}; eventos aturdir, recuperar, destruir (todos no controlables). Destruido es absorbente.

## Esquive (red de Petri)
Lugares: Carga (m0 = C), Recargando (m0 = 0), capacidad estricta C. Transiciones: t_esquivar (Pre = Carga), t_recargar (Pre = Recargando, disparada por un evento temporizado).
P-invariante: Carga + Recargando = C. La mejora "Esquive extra" crea una red nueva con C + 1.
Propiedades (grafoAlcanzabilidad): acotada, sin deadlock, reversible.

## Simulación de eventos discretos
Calendario (`Reloj`, cola de prioridad): aparición de enemigos con tiempo entre llegadas exponencial (media según la oleada), recarga del esquive, fin de aturdimiento. Movimiento y combate con paso fijo de 1/60 s. Generador con semilla (mulberry32).

## Nota v5
El rediseño visual (enemigos, minimapa, arena de radio 53) no cambia los modelos: los ids internos (`dron`, `enjambre`, `asteroide`, `interceptor`, `nodriza`) y los autómatas/redes de Petri son los mismos; solo cambian nombres y dibujo.

## Nota v6
Los escenarios y obstáculos no cambian los autómatas ni la red de Petri. Lo único nuevo en la lógica: fase `transicion` (cambio de escenario) y la fase `mejora` ahora es cámara lenta (escala de tiempo 0,2) en lugar de pausa.
