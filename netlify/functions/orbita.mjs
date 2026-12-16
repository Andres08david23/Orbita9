import { getStore } from '@netlify/blobs';

export const config = { path: ['/api/pilotos', '/api/ranking'] };
const json = (data, status = 200) => Response.json(data, {status, headers:{'Cache-Control':'no-store'}});

export default async function servicio(req) {
  const pilotos = new URL(req.url).pathname === '/api/pilotos';
  const store = getStore({name: pilotos ? 'orbita-pilotos' : 'orbita-ranking', consistency:'strong'});
  if (req.method === 'POST') {
    const data = await req.json().catch(() => null);
    const nombre = typeof data?.nombre === 'string' ? data.nombre.trim().normalize('NFC') : '';
    if (!/^[\p{L}\p{N}_ .-]{1,20}$/u.test(nombre)) return json({},400);
    const key = Buffer.from(nombre.toLowerCase()).toString('hex');
    if (pilotos) {
      await store.set(key, '1', {onlyIfNew:true});
    } else {
      const puntos = data.puntos;
      if (!Number.isSafeInteger(puntos) || puntos < 0 || puntos > 2147483647) return json({},400);
      for (let i = 0; i < 5; i++) {
        const prev = await store.getWithMetadata(key, {type:'json'});
        if (prev && prev.data.puntos >= puntos) return json({guardado:true});
        const result = await store.setJSON(key, {nombre:prev?.data.nombre ?? nombre, puntos}, prev ? {onlyIfMatch:prev.etag} : {onlyIfNew:true});
        if (result.modified) return json({guardado:true});
      }
      return json({},503);
    }
  } else if (req.method !== 'GET') return json({},405);
  const {blobs} = await store.list();
  if (pilotos) return json({total:blobs.length});
  const filas = await Promise.all(blobs.map(({key}) => store.get(key, {type:'json'})));
  return json(filas.filter(Boolean).sort((a,b)=>b.puntos-a.puntos || a.nombre.localeCompare(b.nombre,'es')));
}
