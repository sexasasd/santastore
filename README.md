# SSanta Store — Loja Online

Loja estática (HTML + CSS + JavaScript puro) pronta para publicar gratuitamente no **GitHub Pages**, com:

- **90 produtos** em **18 departamentos** (todos os nichos), todos na faixa de **R$ 1.300 a R$ 2.100**
- Departamentos separados em vitrines (estilo loja de departamentos), busca, filtros e ordenação
- Carrinho com favoritos e persistência local (`localStorage`)
- Layout responsivo (celular, tablet e desktop)
- Ponto de integração preparado para **Stone / Pagar.me v5** (`checkout-config.js`)

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da loja |
| `styles.css` | Visual e responsividade |
| `products.js` | Catálogo e departamentos |
| `app.js` | Busca, filtros, carrinho, modais e checkout |
| `checkout-config.js` | **Configuração da Stone** (endpoint de checkout / link direto) |
| `.nojekyll` | Garante publicação correta no GitHub Pages |

## Publicar no GitHub Pages (grátis)

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Clique em **New repository** → nome ex.: `ssanta-store` → **Public** → criar.
3. No repositório, clique em **uploading an existing file** e envie **todos** os arquivos desta pasta (`loja-online`), inclusive `.nojekyll`.
4. Vá em **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `(root)` → **Save**
5. Aguarde 1–2 minutos. O site ficará em:
   `https://SEU-USUARIO.github.io/ssanta-store/`

> Alternativa via terminal (Git instalado):
> ```bash
> cd loja-online
> git init
> git add .
> git commit -m "Loja SSanta Store"
> git branch -M main
> git remote add origin https://github.com/SEU-USUARIO/ssanta-store.git
> git push -u origin main
> ```

## Próxima etapa: integrar a conta Stone (e-commerce)

O site é estático (GitHub Pages não roda código de servidor), por isso a **chave secreta da Stone (`sk_live_...`) nunca fica no site**. O fluxo correto:

```
Site (GitHub Pages)
  → POST /api/checkout (seu backend, HTTPS)
  → API Stone/Pagar.me v5 (POST /core/v5/paymentlinks, com sk_live_...)
  → retorna URL do checkout Stone
  → cliente é redirecionado para pagar (Pix / cartão / boleto)
  → Stone envia webhook (order.paid) para o seu backend
  → pedido confirmado e dinheiro creditado na conta Stone
```

### Passo 1 — Teste rápido sem backend (opcional)
1. No **app Stone**, crie um **Link de Pagamento** de teste (ex.: R$ 1.499,00).
2. Abra `checkout-config.js` e cole a URL em `linkDireto: 'https://...'`.
3. Suba no GitHub e clique em **Finalizar compra** no site: o cliente será levado ao link Stone e o pagamento cairá na sua conta Stone.

### Passo 2 — Integração completa com o carrinho
1. No painel Stone/Pagar.me, gere as **chaves de API** (sandbox e produção).
2. Suba um pequeno backend HTTPS (ex.: Node/Express em Render, Railway, Vercel ou servidor próprio) com a chave secreta e o endpoint `POST /api/checkout` que cria o pedido na API v5 (`POST https://sdx-api.pagar.me/core/v5/paymentlinks` em teste; `https://api.pagar.me/core/v5` em produção) e devolve `{ "checkoutUrl": "..." }`.
3. Cadastre o **webhook** `order.paid` apontando para `https://SEU-BACKEND/webhook/stone`.
4. Em `checkout-config.js`, preencha `checkoutEndpoint: 'https://SEU-BACKEND/api/checkout'` e `stoneAmbiente: 'production'` após homologar.
5. Faça uma **venda teste em sandbox**, valide o webhook e depois uma venda real de baixo valor.

> ⚠️ Nunca exponha `sk_live_...` no `checkout-config.js` nem em qualquer arquivo do repositório público.
