# Backend de pagamento — SSanta Store → Stone (Pagar.me v5)

Sem dependências externas. A chave secreta fica **apenas** em variável de ambiente (`STONE_SECRET_KEY`), nunca no site público.

## Rotas
| Rota | Uso |
|---|---|
| `GET /health` | Verifica se está no ar e qual ambiente (sandbox/produção) |
| `POST /api/checkout` | Recebe o carrinho (centavos), chama `POST /core/v5/paymentlinks` e devolve `{ checkoutUrl, orderId }` |
| `POST /webhook/stone` | Recebe eventos (`order.paid`, `order.payment_failed`, etc.) e registra em `orders.jsonl` |
| `GET /orders` | Consulta os últimos 50 eventos registrados (para conferir a venda teste) |

## Rodar localmente para teste
1. Copie `.env.example` para `.env` e preencha `STONE_SECRET_KEY=sk_test_...`.
2. Execute `node server.js` (porta 3000).
3. Para o site público (HTTPS) chamar o backend local, abra um túnel HTTPS, ex.:
   `cloudflared tunnel --url http://localhost:3000`
4. Cole a URL HTTPS do túnel em `checkout-config.js` → `checkoutEndpoint` e faça `git push`.

## Publicar de graça (Render / Railway / Koyeb)
1. Crie conta e **New Web Service** apontando para o repositório `sexasasd/santastore`.
2. **Root Directory:** `backend`
3. **Build Command:** *(vazio)* · **Start Command:** `npm start`
4. Em **Environment Variables**, configure:
   - `STONE_SECRET_KEY` = chave da Stone (`sk_test_...` no teste, `sk_live_...` na produção)
   - `STONE_ENV` = `sandbox` ou `production`
   - `WEBHOOK_SECRET` = segredo cadastrado no painel Stone (opcional, recomendado)
5. Copie a URL HTTPS gerada e coloque em `checkout-config.js` → `checkoutEndpoint`.
6. No painel Stone, cadastre o webhook: `https://SEU-BACKEND/webhook/stone` (eventos `order.paid`, `order.payment_failed`, `charge.refunded`).

> Ao passar para produção, troque `STONE_ENV=production` e `STONE_SECRET_KEY=sk_live_...` **no painel da hospedagem** (nunca no GitHub).
