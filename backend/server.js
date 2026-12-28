/* ===== Backend SSanta Store -> Stone / Pagar.me v5 =====
   Sem dependências externas (Node.js 18+).
   A chave secreta da Stone fica SOMENTE aqui, via variável de ambiente.
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Carrega .env local (simples, sem dependências)
function loadEnv() {
  const file = path.join(__dirname, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '');
  }
}
loadEnv();

const PORT = Number(process.env.PORT || 3000);
const SECRET_KEY = process.env.STONE_SECRET_KEY || '';
const AMBIENTE = process.env.STONE_ENV === 'production' ? 'production' : 'sandbox';
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || '';
const BASE_URL = AMBIENTE === 'production'
  ? 'https://api.pagar.me/core/v5'
  : 'https://sdx-api.pagar.me/core/v5';
const LOG_FILE = path.join(__dirname, 'orders.jsonl');
const ALLOWED_ORIGINS = [
  'https://sexasasd.github.io',
  'https://santastore.com.br',
  'https://www.santastore.com.br',
  'https://santastore.netlify.app',
  'http://localhost:5500',
  'http://127.0.0.1:5500'
];

function cors(req, res) {
  const origin = req.headers.origin || '';
  if (!origin || ALLOWED_ORIGINS.includes(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Hub-Signature, X-PagarMe-Signature');
}

function send(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) reject(new Error('Corpo muito grande'));
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

function appendLog(entry) {
  try { fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + '\n'); } catch (e) { console.error('log err', e.message); }
}

async function criarCheckout(payload) {
  if (!SECRET_KEY) throw new Error('STONE_SECRET_KEY não configurada no backend');
  const items = (payload.items || []).map(i => ({
    name: String(i.name || 'Produto').slice(0, 120),
    amount: Number(i.unit_amount_cents),
    description: String(i.name || 'Produto').slice(0, 120),
    default_quantity: Math.max(1, Number(i.qty) || 1)
  }));
  if (!items.length) throw new Error('Carrinho vazio');
  if (items.some(i => !Number.isInteger(i.amount) || i.amount < 100)) {
    throw new Error('Valor inválido (esperado em centavos)');
  }
  const total = items.reduce((s, i) => s + i.amount * i.default_quantity, 0);
  if (payload.total_centavos && Number(payload.total_centavos) !== total) {
    throw new Error('Divergência de valor entre carrinho e total');
  }

  const body = {
    type: 'order',
    max_paid_sessions: 1,
    payment_settings: {
      accepted_payment_methods: ['credit_card', 'pix', 'boleto']
    },
    cart_settings: { items },
    metadata: { loja: 'SSanta Store', origem: 'site' }
  };

  const auth = Buffer.from(SECRET_KEY + ':').toString('base64');
  const response = await fetch(BASE_URL + '/paymentlinks', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + auth,
      'Content-Type': 'application/json',
      'User-Agent': 'pagarme-skill-generated/1.0'
    },
    body: JSON.stringify(body)
  });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text }; }
  if (!response.ok) {
    console.error('Stone API erro', response.status, text.slice(0, 500));
    throw new Error('Stone: ' + (data.message || response.status));
  }
  const checkoutUrl = data.url || data.checkout_url || (data.checkout && data.checkout.url);
  if (!checkoutUrl) throw new Error('Stone não retornou URL de checkout');
  appendLog({ kind: 'checkout_created', ambiente: AMBIENTE, orderId: data.id, total_centavos: total, items });
  return { checkoutUrl, orderId: data.id, ambiente: AMBIENTE };
}

function validaWebhook(req, raw) {
  if (!WEBHOOK_SECRET) return true;
  const sig = req.headers['x-hub-signature'] || req.headers['x-pagarme-signature'] || '';
  const expected256 = 'sha256=' + crypto.createHmac('sha256', WEBHOOK_SECRET).update(raw).digest('hex');
  const expected1 = 'sha1=' + crypto.createHmac('sha1', WEBHOOK_SECRET).update(raw).digest('hex');
  return sig === expected256 || sig === expected1;
}

const server = http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  try {
    if (req.method === 'GET' && req.url === '/health') {
      return send(res, 200, {
        ok: true,
        ambiente: AMBIENTE,
        baseUrl: BASE_URL,
        configurado: Boolean(SECRET_KEY)
      });
    }

    if (req.method === 'POST' && req.url === '/api/checkout') {
      const raw = await readBody(req);
      const payload = JSON.parse(raw || '{}');
      const result = await criarCheckout(payload);
      return send(res, 200, result);
    }

    if (req.method === 'POST' && req.url === '/webhook/stone') {
      const raw = await readBody(req);
      if (!validaWebhook(req, raw)) return send(res, 401, { error: 'Assinatura inválida' });
      let event;
      try { event = JSON.parse(raw); } catch { event = { raw }; }
      appendLog({ kind: 'webhook', evento: event.type || event.event, data: event, recebido_em: new Date().toISOString() });
      console.log('Webhook Stone:', event.type || event.event || 'desconhecido');
      return send(res, 200, { received: true });
    }

    if (req.method === 'GET' && req.url === '/orders') {
      if (!fs.existsSync(LOG_FILE)) return send(res, 200, { orders: [] });
      const lines = fs.readFileSync(LOG_FILE, 'utf8').trim().split('\n').filter(Boolean);
      return send(res, 200, { orders: lines.slice(-50).map(l => { try { return JSON.parse(l); } catch { return l; } }) });
    }

    return send(res, 404, { error: 'Rota não encontrada' });
  } catch (err) {
    console.error(err);
    return send(res, 400, { error: err.message || 'Erro interno' });
  }
});

server.listen(PORT, () => {
  console.log(`SSanta Store backend na porta ${PORT} | ambiente: ${AMBIENTE} | chave: ${SECRET_KEY ? 'OK' : 'AUSENTE'}`);
});
