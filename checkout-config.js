/* ===== Configuração de pagamento / integração Stone (Pagar.me v5) =====

  IMPORTANTE: Nunca coloque sua chave secreta (sk_live_...) neste arquivo!
  Este arquivo é público (fica no GitHub Pages). A chave secreta deve ficar
  somente no BACKEND (servidor), que chamará a API da Stone.

  Quando o site estiver no ar, existem 2 caminhos para integrar:

  1) CHECKOUT HOSPEDADO via backend (recomendado):
     - Crie um endpoint HTTPS no seu backend, ex: https://seu-backend.com/api/checkout
     - Esse endpoint recebe o carrinho (itens, quantidades, total em centavos),
       chama a API Stone/Pagar.me v5 (POST /core/v5/paymentlinks) usando sk_live_...
       e devolve JSON: { "checkoutUrl": "https://..." }
     - Preencha checkoutEndpoint abaixo. O botão "Finalizar compra" redirecionará
       o cliente automaticamente para o checkout Stone.

  2) LINK DE PAGAMENTO MANUAL (app Stone):
     - Crie um link no app Stone e cole a URL em linkDireto abaixo.
     - Útil para testar rápido, mas não separa produtos automaticamente.

  Webhook: configure no painel Stone a URL do seu backend
  (ex.: https://seu-backend.com/webhook/stone) para confirmar order.paid.
*/

window.LOJA_CONFIG = {
  lojaNome: 'SSanta Store',
  moeda: 'BRL',

  // Ambiente para o backend (sandbox para testes, production para vendas reais)
  stoneAmbiente: 'sandbox',

  // URL do seu endpoint de checkout (backend com a chave secreta).
  // Deixe vazio até o backend estar pronto.
  checkoutEndpoint: '',

  // Link de pagamento gerado manualmente no app Stone (opcional).
  linkDireto: '',

  // URL de retorno após pagamento aprovado
  successUrl: '',

  // Contato para suporte exibido no checkout
  contato: 'contato@ssantastore.com.br'
};
