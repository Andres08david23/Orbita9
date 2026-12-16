export function contador() {
  const etiqueta = document.getElementById('pilotos-total');
  let pendiente = '', ocupado = false;
  async function actualizar() {
    if (ocupado || document.hidden) return;
    ocupado = true;
    const nombre = pendiente;
    try {
      const opciones = {cache:'no-store', signal:AbortSignal.timeout(8000)};
      if (nombre) Object.assign(opciones, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({nombre})});
      const respuesta = await fetch('/api/pilotos', opciones);
      if (!respuesta.ok) throw Error();
      const {total} = await respuesta.json();
      if (!Number.isSafeInteger(total) || total < 0) throw Error();
      etiqueta.textContent = 'Pilotos · ' + total.toLocaleString('es-CO');
      if (nombre === pendiente) pendiente = '';
    } catch { etiqueta.textContent = 'Pilotos · sin conexión'; }
    finally { ocupado = false; }
    if (!nombre && pendiente) actualizar();
  }
  actualizar();
  setInterval(actualizar,60000);
  window.addEventListener('online',actualizar);
  document.addEventListener('visibilitychange',actualizar);
  return nombre => { pendiente = nombre; actualizar(); };
}
