/* ===== SSanta Store — Interação da loja ===== */
(() => {
  const $ = (sel) => document.querySelector(sel);
  const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const cfg = window.LOJA_CONFIG || {};

  const STORAGE_CART = 'ssanta_cart_v1';
  const STORAGE_WISH = 'ssanta_wish_v1';

  let cart = loadJSON(STORAGE_CART, []);
  let wishlist = loadJSON(STORAGE_WISH, []);
  let activeCategory = 'todos';
  let searchTerm = '';
  let sortBy = 'destaque';

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---------- Hero (3 banners rotativos) ---------- */
  const HERO_SLIDES = [
    {
      tag: 'SEMANA SSANTA · OFERTAS DE R$ 1.300 A R$ 2.100',
      title: 'Tecnologia, casa e estilo<br /><strong>com preço de verdade</strong>',
      text: 'Mais de 90 produtos selecionados de todos os nichos. Parcele em até 12x sem juros ou pague no Pix.'
    },
    {
      tag: 'ELETRÔNICOS EM DESTAQUE',
      title: 'Smartphones, notebooks e TVs<br /><strong>prontos para o seu dia</strong>',
      text: 'Galaxy, Motorola, Xiaomi, Lenovo, LG e Samsung com condições especiais de R$ 1.300 a R$ 2.100.'
    },
    {
      tag: 'PAGAMENTO SEGURO STONE',
      title: 'Compre com <strong>Pix ou cartão</strong><br />e receba em casa',
      text: 'Checkout seguro processado pela Stone, frete grátis a partir de R$ 1.300 e até 12x sem juros.'
    }
  ];
  const heroEl = $('.hero-slide');
  const dotsEl = $('#heroDots');
  let slideIdx = 0;
  function renderSlide(i) {
    const s = HERO_SLIDES[i];
    heroEl.innerHTML = `
      <div class="hero-content">
        <span class="hero-tag">${s.tag}</span>
        <h1>${s.title}</h1>
        <p>${s.text}</p>
        <div class="hero-btns">
          <button class="btn btn-primary" onclick="document.getElementById('ofertas').scrollIntoView({behavior:'smooth'})">Ver ofertas</button>
          <button class="btn btn-outline" onclick="document.getElementById('departamentos').scrollIntoView({behavior:'smooth'})">Explorar departamentos</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-art-card c1"><img src="assets/P001.jpg" alt="" /></div>
        <div class="hero-art-card c2"><img src="assets/P006.jpg" alt="" /></div>
        <div class="hero-art-card c3"><img src="assets/P016.jpg" alt="" /></div>
        <div class="hero-art-card c4"><img src="assets/P011.jpg" alt="" /></div>
        <div class="hero-art-card c5"><img src="assets/P046.jpg" alt="" /></div>
      </div>`;
    [...dotsEl.children].forEach((d, n) => d.classList.toggle('active', n === i));
  }
  HERO_SLIDES.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Banner ${i + 1}`);
    d.onclick = () => { slideIdx = i; renderSlide(i); };
    dotsEl.appendChild(d);
  });
  setInterval(() => { slideIdx = (slideIdx + 1) % HERO_SLIDES.length; renderSlide(slideIdx); }, 6500);

  /* ---------- Contagem regressiva ---------- */
  const deadline = Date.now() + 8 * 3600 * 1000;
  setInterval(() => {
    let s = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const h = String(Math.floor(s / 3600)).padStart(2, '0'); s %= 3600;
    const m = String(Math.floor(s / 60)).padStart(2, '0'); s %= 60;
    $('#timer').textContent = `${h}:${m}:${String(s).padStart(2, '0')}`;
  }, 1000);

  /* ---------- Menus de departamentos ---------- */
  function renderNavigation() {
    $('#deptNav').innerHTML =
      `<button class="dept-link active" data-dept="todos">🏠 Início</button>` +
      CATEGORIES.map(c => `<button class="dept-link" data-dept="${c.id}">${c.icon} ${c.name}</button>`).join('');
    $('#deptGrid').innerHTML = CATEGORIES.map(c => `
      <button class="dept-tile" data-dept="${c.id}">
        <div class="dept-icon" style="background:${c.color}">${c.icon}</div>
        <strong>${c.name}</strong>
        <span>${c.tag}</span>
      </button>`).join('');
    $('#footerDepts').innerHTML = CATEGORIES.slice(0, 9).map(c =>
      `<li><a href="#ofertas" data-dept="${c.id}">${c.name}</a></li>`).join('');
    document.querySelectorAll('[data-dept]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const dept = el.dataset.dept;
        selectCategory(dept);
        if (dept === 'todos') window.scrollTo({ top: 0, behavior: 'smooth' });
        else $('#ofertas').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function selectCategory(id) {
    activeCategory = id;
    $('#filterChips').querySelectorAll('.chip').forEach(ch => ch.classList.toggle('active', ch.dataset.cat === id));
    $('#deptNav').querySelectorAll('.dept-link').forEach(ch => ch.classList.toggle('active', ch.dataset.dept === id));
    renderCatalog();
  }

  /* ---------- Filtros ---------- */
  function renderFilterChips() {
    $('#filterChips').innerHTML =
      `<button class="chip active" data-cat="todos">Todos os produtos (${PRODUCTS.length})</button>` +
      CATEGORIES.map(c => `<button class="chip" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');
    $('#filterChips').querySelectorAll('.chip').forEach(ch => {
      ch.onclick = () => selectCategory(ch.dataset.cat);
    });
  }

  function getFilteredProducts() {
    let list = PRODUCTS.slice();
    if (activeCategory !== 'todos') list = list.filter(p => p.category === activeCategory);
    if (searchTerm) {
      const t = searchTerm.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      list = list.filter(p => {
        const hay = `${p.name} ${p.categoryName} ${p.description} ${p.specs.join(' ')}`
          .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return hay.includes(t);
      });
    }
    switch (sortBy) {
      case 'menor': list.sort((a, b) => a.price - b.price); break;
      case 'maior': list.sort((a, b) => b.price - a.price); break;
      case 'avaliacao': list.sort((a, b) => Number(b.rating) - Number(a.rating)); break;
      case 'nome': list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')); break;
    }
    return list;
  }

  /* ---------- Card de produto ---------- */
  function cardHTML(p) {
    const parc = (p.price / 10).toFixed(2).replace('.', ',');
    const liked = wishlist.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-art" data-open="${p.id}">
          <span class="card-badge ${p.badge.cls}">${p.badge.label}</span>
          <button class="wish-btn ${liked ? 'active' : ''}" data-wish="${p.id}" aria-label="Favoritar">${liked ? '♥' : '♡'}</button>
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22><text y=%22.9em%22 font-size=%2290%22>${p.icon}</text></svg>'" />
        </div>
        <div class="card-body">
          <span class="card-dept">${p.categoryIcon} ${p.categoryName}</span>
          <h3 class="card-title" data-open="${p.id}">${p.name}</h3>
          <div class="card-rating">★ <b>${p.rating}</b> · ${p.reviews} avaliações</div>
          <div class="card-price">
            <div class="price-old">${fmt(p.oldPrice)}</div>
            <div class="price-now">${fmt(p.price)}</div>
            <div class="installments">ou 10x de R$ ${parc} sem juros</div>
          </div>
          <div class="card-actions">
            <button class="btn add-btn" data-add="${p.id}">+ Carrinho</button>
            <button class="btn btn-primary" data-buy="${p.id}">Comprar</button>
          </div>
        </div>
      </article>`;
  }

  function bindCardEvents(root) {
    root.querySelectorAll('[data-open]').forEach(el => el.onclick = () => openProduct(el.dataset.open));
    root.querySelectorAll('[data-add]').forEach(el => el.onclick = () => addToCart(el.dataset.add, false));
    root.querySelectorAll('[data-buy]').forEach(el => el.onclick = () => addToCart(el.dataset.buy, true));
    root.querySelectorAll('[data-wish]').forEach(el => el.onclick = (e) => {
      e.stopPropagation();
      toggleWish(el.dataset.wish);
    });
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    $('#catalogGrid').innerHTML = list.map(cardHTML).join('');
    bindCardEvents($('#catalogGrid'));
    $('#resultCount').textContent = `${list.length} produto${list.length === 1 ? '' : 's'}`;
    $('#emptyState').hidden = list.length > 0;
    $('#catalogGrid').hidden = list.length === 0;
  }

  /* ---------- Vitrines separadas por nicho (estilo magazine) ---------- */
  function renderCategorySections() {
    $('#categorySections').innerHTML = CATEGORIES.map(c => {
      const items = PRODUCTS.filter(p => p.category === c.id);
      return `
        <section class="container category-showcase" id="vitrine-${c.id}">
          <div class="showcase-head">
            <div class="showcase-title">
              <div class="dept-icon" style="background:${c.color}">${c.icon}</div>
              <div>
                <h2>Mais vendidos em ${c.name}</h2>
                <span>${c.tag} · ${items.length} produtos de R$ 1.300 a R$ 2.100</span>
              </div>
            </div>
            <button class="showcase-link" data-dept="${c.id}">Ver todos →</button>
          </div>
          <div class="showcase-grid">${items.slice(0, 5).map(cardHTML).join('')}</div>
        </section>`;
    }).join('');
    bindCardEvents($('#categorySections'));
    $('#categorySections').querySelectorAll('[data-dept]').forEach(el => {
      el.onclick = () => { selectCategory(el.dataset.dept); $('#ofertas').scrollIntoView({ behavior: 'smooth' }); };
    });
  }

  /* ---------- Modal de produto ---------- */
  function openProduct(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const parc = (p.price / 10).toFixed(2).replace('.', ',');
    $('#productModalBody').innerHTML = `
      <div class="product-modal-art"><img src="${p.image}" alt="${p.name}" /></div>
      <div>
        <span class="pm-dept">${p.categoryIcon} ${p.categoryName}</span>
        <h2 class="pm-title">${p.name}</h2>
        <div class="card-rating">★ <b>${p.rating}</b> · ${p.reviews} avaliações</div>
        <p class="pm-desc">${p.description}</p>
        <div class="pm-specs">${p.specs.map(s => `<span>${s}</span>`).join('')}</div>
        <div class="price-old">${fmt(p.oldPrice)}</div>
        <div class="pm-price">${fmt(p.price)}</div>
        <div class="installments">ou 10x de R$ ${parc} sem juros no cartão · ⚡ ${fmt(p.price * 0.95)} no Pix</div>
        <div class="pm-buy">
          <button class="btn add-btn" id="pmAdd">+ Adicionar ao carrinho</button>
          <button class="btn btn-primary" id="pmBuy">Comprar agora</button>
        </div>
        <p class="pm-security">🔒 Compra protegida · Pagamento processado pela Stone · Frete grátis</p>
      </div>`;
    $('#pmAdd').onclick = () => { addToCart(id, false); closeModal('productModal'); };
    $('#pmBuy').onclick = () => { addToCart(id, true); closeModal('productModal'); };
    $('#productModal').hidden = false;
  }

  function closeModal(id) { $('#' + id).hidden = true; }

  /* ---------- Favoritos ---------- */
  function toggleWish(id) {
    if (wishlist.includes(id)) wishlist = wishlist.filter(x => x !== id);
    else wishlist.push(id);
    saveJSON(STORAGE_WISH, wishlist);
    $('#wishCount').textContent = wishlist.length;
    renderCatalog();
    renderCategorySections();
    toast(wishlist.includes(id) ? '♥ Adicionado aos favoritos' : 'Removido dos favoritos');
  }

  /* ---------- Carrinho ---------- */
  function addToCart(id, goCheckout) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const item = cart.find(x => x.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });
    saveJSON(STORAGE_CART, cart);
    renderCart();
    if (goCheckout) openCart();
    else toast(`${p.name.slice(0, 38)}... adicionado ao carrinho`);
  }
  function changeQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
    saveJSON(STORAGE_CART, cart);
    renderCart();
  }
  function cartSubtotal() {
    return cart.reduce((sum, x) => {
      const p = PRODUCTS.find(y => y.id === x.id);
      return sum + (p ? p.price * x.qty : 0);
    }, 0);
  }
  function renderCart() {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    $('#cartCount').textContent = count;
    $('#drawerCount').textContent = `(${count})`;
    $('#cartSubtotal').textContent = fmt(cartSubtotal());
    if (!cart.length) {
      $('#cartItems').innerHTML = `<div class="cart-empty"><div>🛒</div><h3>Seu carrinho está vazio</h3><p>Escolha um produto e adicione aqui.</p></div>`;
      return;
    }
    $('#cartItems').innerHTML = cart.map(x => {
      const p = PRODUCTS.find(y => y.id === x.id);
      if (!p) return '';
      return `<div class="cart-item">
        <div class="cart-item-art"><img src="${p.image}" alt="${p.name}" /></div>
        <div>
          <h4>${p.name}</h4>
          <div class="cart-item-price">${fmt(p.price * x.qty)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" data-dec="${p.id}">−</button>
            <b>${x.qty}</b>
            <button class="qty-btn" data-inc="${p.id}">+</button>
            <button class="remove-btn" data-rm="${p.id}">Remover</button>
          </div>
        </div>
      </div>`;
    }).join('');
    $('#cartItems').querySelectorAll('[data-dec]').forEach(b => b.onclick = () => changeQty(b.dataset.dec, -1));
    $('#cartItems').querySelectorAll('[data-inc]').forEach(b => b.onclick = () => changeQty(b.dataset.inc, 1));
    $('#cartItems').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
      cart = cart.filter(x => x.id !== b.dataset.rm);
      saveJSON(STORAGE_CART, cart);
      renderCart();
    });
  }
  function openCart() { $('#cartDrawer').hidden = false; $('#cartBackdrop').hidden = false; }
  function closeCart() { $('#cartDrawer').hidden = true; $('#cartBackdrop').hidden = true; }

  /* ---------- Checkout (preparado para Stone) ---------- */
  async function startCheckout() {
    if (!cart.length) { toast('Adicione produtos antes de finalizar'); return; }
    const items = cart.map(x => {
      const p = PRODUCTS.find(y => y.id === x.id);
      return { id: p.id, name: p.name, qty: x.qty, unit_amount_cents: Math.round(p.price * 100) };
    });
    const totalCents = Math.round(cartSubtotal() * 100);
    const order = {
      loja: cfg.lojaNome || 'SSanta Store',
      ambiente: cfg.stoneAmbiente || 'sandbox',
      items,
      total_centavos: totalCents,
      total: cartSubtotal(),
      moeda: 'BRL'
    };

    // 1) Se já existe endpoint de backend configurado, redireciona para o checkout Stone
    if (cfg.checkoutEndpoint) {
      try {
        const res = await fetch(cfg.checkoutEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order)
        });
        const data = await res.json();
        if (data.checkoutUrl) { window.location.href = data.checkoutUrl; return; }
        throw new Error(data.error || 'URL de checkout não retornada');
      } catch (err) {
        toast('Erro ao gerar checkout Stone: ' + err.message);
        return;
      }
    }

    // 2) Se há link manual do app Stone configurado
    if (cfg.linkDireto) {
      window.location.href = cfg.linkDireto;
      return;
    }

    // 3) Ainda não integrado: mostra resumo do pedido + passo a passo
    closeCart();
    $('#checkoutModalBody').innerHTML = `
      <h2 style="font-size:20px;margin-bottom:6px">Finalizar compra</h2>
      <p style="font-size:13px;color:var(--muted)">Resumo do pedido gerado para integração com a conta Stone.</p>
      <div class="checkout-summary">
        <h4>📦 Itens do pedido</h4>
        ${items.map(i => `<div class="line"><span>${i.qty}x ${i.name}</span><strong>${fmt(i.unit_amount_cents / 100 * i.qty)}</strong></div>`).join('')}
        <div class="line" style="border-top:1px solid var(--border);margin-top:8px;padding-top:8px">
          <span><strong>Total</strong></span><strong style="font-size:17px;color:var(--blue-dark)">${fmt(order.total)}</strong>
        </div>
        <div class="line"><span>Valor em centavos (API Stone)</span><span>${totalCents}</span></div>
      </div>
      <div class="checkout-status">
        <strong>⏳ Integração Stone pendente</strong><br />
        O site está pronto: para cobrar de verdade, configure <code>checkoutEndpoint</code> em
        <code>checkout-config.js</code> com o backend que chama a API Stone/Pagar.me v5,
        ou cole um link de pagamento em <code>linkDireto</code> para testar agora mesmo.
        O payload JSON acima já está no formato em centavos exigido pela Stone.
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
        <button class="btn btn-blue" id="copyOrderBtn">Copiar pedido (JSON)</button>
        <button class="btn add-btn" data-close="checkoutModal">Voltar à loja</button>
      </div>`;
    $('#copyOrderBtn').onclick = () => {
      navigator.clipboard?.writeText(JSON.stringify(order, null, 2));
      toast('Pedido copiado (JSON)');
    };
    bindCloseButtons();
    $('#checkoutModal').hidden = false;
  }

  function bindCloseButtons() {
    document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeModal(b.dataset.close));
  }

  /* ---------- Eventos gerais ---------- */
  $('#searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value.trim();
    renderCatalog();
  });
  $('#searchBtn').onclick = () => $('#ofertas').scrollIntoView({ behavior: 'smooth' });
  $('#sortSelect').addEventListener('change', (e) => { sortBy = e.target.value; renderCatalog(); });
  $('#clearFiltersBtn').onclick = () => {
    searchTerm = ''; $('#searchInput').value = ''; sortBy = 'destaque'; $('#sortSelect').value = 'destaque';
    selectCategory('todos');
  };
  $('#cartBtn').onclick = openCart;
  $('#closeCartBtn').onclick = closeCart;
  $('#cartBackdrop').onclick = closeCart;
  $('#checkoutBtn').onclick = startCheckout;
  $('#wishlistBtn').onclick = () => {
    if (!wishlist.length) { toast('Você ainda não favoritou produtos'); return; }
    activeCategory = 'todos'; searchTerm = ''; $('#searchInput').value = '';
    sortBy = 'destaque';
    const list = PRODUCTS.filter(p => wishlist.includes(p.id));
    $('#catalogGrid').innerHTML = list.map(cardHTML).join('');
    bindCardEvents($('#catalogGrid'));
    $('#resultCount').textContent = `${list.length} favorito(s)`;
    $('#ofertas').scrollIntoView({ behavior: 'smooth' });
  };
  $('#logoLink').onclick = (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault(); e.target.reset(); toast('✅ Cadastro recebido! Obrigado por assinar.');
  });
  bindCloseButtons();
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal('productModal'); closeModal('checkoutModal'); closeCart(); }
  });

  /* ---------- Init ---------- */
  renderNavigation();
  renderFilterChips();
  renderSlide(0);
  renderCatalog();
  renderCategorySections();
  renderCart();
  $('#wishCount').textContent = wishlist.length;
})();
