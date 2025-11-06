// server.js
const express = require('express');
const fetch = require('node-fetch');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const ZAP_BASE = process.env.ZAP_BASE || 'http://127.0.0.1:8080';

app.all('/zap/*', async (req, res) => {
  try {
    const zapPath = req.params[0] || '';
    const url = new URL(`${ZAP_BASE}/${zapPath}`);
    Object.keys(req.query || {}).forEach(k => url.searchParams.append(k, req.query[k]));
    const method = req.method.toUpperCase();
    const opts = { method, headers: { 'Content-Type': req.get('Content-Type') || 'application/json' }, redirect: 'follow' };
    if (method !== 'GET' && req.body) opts.body = JSON.stringify(req.body);
    const zapRes = await fetch(url.toString(), opts);
    const contentType = zapRes.headers.get('content-type') || '';
    const body = contentType.includes('application/json') ? await zapRes.json() : await zapRes.text();
    if (contentType.includes('application/json')) res.status(zapRes.status).json(body); else res.status(zapRes.status).send(body);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy error', details: String(err) });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`ZAP proxy listening on http://localhost:${port}`);
  console.log(`Forwarding to ZAP at ${ZAP_BASE}`);
});
