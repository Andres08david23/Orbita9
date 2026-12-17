export async function redis(path, commands) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error('Falta conectar Redis al proyecto de Vercel.');
  const response = await fetch(url.replace(/\/$/,'') + path, {
    method:'POST', headers:{Authorization:'Bearer ' + token,'Content-Type':'application/json'},
    body:JSON.stringify(commands), signal:AbortSignal.timeout(6000)
  });
  if (!response.ok) throw new Error('Redis no está disponible.');
  const data = await response.json();
  const items = Array.isArray(data) ? data : [data];
  if (items.some(item => item.error)) throw new Error('No se pudo consultar Redis.');
  return items.map(item => item.result);
}

export function endpoint(tipo) {
  return async function handler(req,res) {
    res.setHeader('Cache-Control','no-store');
    const contador = tipo === 'pilotos';
    const pilotos = 'orbita9:pilotos', ranking = 'orbita9:ranking', nombres = 'orbita9:nombres';
    try {
      if (req.method === 'GET') {
        if (contador) {
          const [total] = await redis('', ['SCARD',pilotos]);
          return res.status(200).json({total});
        }
        const [filas, etiquetas] = await redis('/multi-exec', [['ZREVRANGE',ranking,0,-1,'WITHSCORES'],['HGETALL',nombres]]);
        const alias = new Map();
        for (let i=0;i<etiquetas.length;i+=2) alias.set(etiquetas[i],etiquetas[i+1]);
        const tabla = [];
        for (let i=0;i<filas.length;i+=2) tabla.push({nombre:alias.get(filas[i]) || filas[i], puntos:Number(filas[i+1])});
        return res.status(200).json(tabla);
      }
      if (req.method !== 'POST') return res.status(405).json({});
      let data = req.body;
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch { return res.status(400).json({}); }
      }
      const nombre = typeof data?.nombre === 'string' ? data.nombre.trim().normalize('NFC') : '';
      if (!/^[\p{L}\p{N}_ .-]{1,20}$/u.test(nombre)) return res.status(400).json({});
      const clave = nombre.toLowerCase();
      if (contador) {
        const [,total] = await redis('/multi-exec',[['SADD',pilotos,clave],['SCARD',pilotos]]);
        return res.status(200).json({total});
      }
      if (!Number.isSafeInteger(data.puntos) || data.puntos<0 || data.puntos>2147483647) return res.status(400).json({});
      await redis('/multi-exec',[['HSETNX',nombres,clave,nombre],['ZADD',ranking,'GT',data.puntos,clave]]);
      return res.status(200).json({guardado:true});
    } catch { return res.status(503).json({error:'Almacenamiento del juego no disponible.'}); }
  };
}
