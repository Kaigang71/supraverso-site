// arquivo: epagri-proxy.js
// instalar: npm init -y && npm i express axios node-cache
const express = require('express');
const axios = require('axios');
const NodeCache = require('node-cache');

const app = express();
const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 }); // cache 10 minutos

// Ajuste aqui os candidatos de endpoint caso descubra outro padrão real
const candidateEndpoints = id => ([
  `https://ciram.epagri.sc.gov.br/api/station/${id}`,
  `https://ciram.epagri.sc.gov.br/agroconnect/station?id=${id}`,
  `https://ciram.epagri.sc.gov.br/agroconnect/estacao/${id}`
]);

function normalize(raw) {
  // Normaliza formatos comuns para o shape que o frontend espera.
  // Adapte conforme a resposta real da API que você encontrar.
  const r = raw.station || raw.data || raw;
  return {
    id: r.id || r.codigo || r.code || r.cd_estacao || null,
    city: r.municipio || r.city || r.stationCity || r.nome_municipio || null,
    name: r.nome || r.name || r.stationName || null,
    owner: r.proprietario || r.owner || null,
    altitude: r.altitude || r.alt || null,
    temp: (r.temperatura || r.temp || r.t || r.temperature) !== undefined ? Number(r.temperatura || r.temp || r.t || r.temperature) : null,
    datetime: r.data || r.date || r.timestamp || r.dt_registro || null,
    raw: r
  };
}

app.get('/clima/api/estacao/:id', async (req, res) => {
  const id = req.params.id;
  const cacheKey = `estacao:${id}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json({ ok: true, cached: true, station: cached });

  const endpoints = candidateEndpoints(id);
  let lastErr = null;
  for (const url of endpoints) {
    try {
      const resp = await axios.get(url, { timeout: 8000, headers: { 'User-Agent': 'supraverso-clima-proxy/1.0' }});
      if (resp.status === 200 && resp.data) {
        const norm = normalize(resp.data);
        cache.set(cacheKey, norm);
        return res.json({ ok: true, cached: false, station: norm });
      }
    } catch (err) {
      lastErr = err;
    }
  }

  // Se nenhum endpoint padrão funcionou, responder erro com detalhe mínimo
  return res.status(502).json({ ok: false, message: 'Não foi possível obter dados da Epagri/CIRAM', error: (lastErr && lastErr.message) || 'unknown' });
});

// rota de saúde
app.get('/clima/api/health', (req, res) => res.json({ ok: true, now: Date.now() }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Epagri proxy rodando na porta ${port}`));
