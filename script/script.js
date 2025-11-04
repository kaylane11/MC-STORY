// script/script.js

document.addEventListener("DOMContentLoaded", () => {
  // Seleções principais
  const botoesCarrinho = document.querySelectorAll(".btn-carrinho");
  const listaCarrinho = document.getElementById("lista-carrinho"); // sessao fixa
  const totalElemento = document.getElementById("total"); // sessao fixa

  const cartButton = document.getElementById("cart-button");
  const cartCount = document.getElementById("cart-count");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const drawerList = document.getElementById("drawer-list");
  const drawerTotal = document.getElementById("drawer-total");
  const closeCartBtn = document.getElementById("close-cart");
  const clearCartBtn = document.getElementById("clear-cart");
  const checkoutBtn = document.getElementById("checkout");

  // Estrutura do carrinho: array de {nome, preco, qty}
  let carrinho = [];

  // Função para atualizar contagem do badge
  function atualizarBadge() {
    const totalQt = carrinho.reduce((acc, it) => acc + it.qty, 0);
    cartCount.textContent = totalQt;
  }

  // Atualiza a sessão fixa da página (#carrinho)
  function atualizarSessaoFixa() {
    listaCarrinho.innerHTML = "";
    if (carrinho.length === 0) {
      listaCarrinho.innerHTML = "<li>Nenhum item no carrinho.</li>";
      totalElemento.textContent = "Total: R$ 0,00";
      return;
    }

    let total = 0;
    carrinho.forEach((item, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${item.nome} x ${item.qty} - R$ ${(item.preco * item.qty).toFixed(2)}</span>
        <div>
          <button class="remover-item" data-index="${idx}">Remover</button>
        </div>
      `;
      listaCarrinho.appendChild(li);
      total += item.preco * item.qty;
    });

    totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;

    // eventos remover na sessao fixa
    listaCarrinho.querySelectorAll(".remover-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const i = parseInt(e.target.dataset.index, 10);
        carrinho.splice(i, 1);
        atualizarTudo();
      });
    });
  }

  // Atualiza o conteúdo do drawer (aba lateral)
  function atualizarDrawer() {
    drawerList.innerHTML = "";
    if (carrinho.length === 0) {
      drawerList.innerHTML = '<li class="empty">Nenhum item no carrinho.</li>';
      drawerTotal.textContent = "Total: R$ 0,00";
      return;
    }

    let total = 0;
    carrinho.forEach((item, idx) => {
      total += item.preco * item.qty;

      const li = document.createElement("li");
      li.innerHTML = `
        <div class="item-info">
          <strong>${item.nome}</strong>
          <small>R$ ${item.preco.toFixed(2)} cada</small>
        </div>

        <div class="item-controls">
          <div class="qty-controls">
            <button class="qty-decrease" data-index="${idx}">-</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-increase" data-index="${idx}">+</button>
          </div>
          <div style="margin-left:10px;">
            <button class="remove-from-drawer" data-index="${idx}">Remover</button>
          </div>
        </div>
      `;
      drawerList.appendChild(li);
    });

    drawerTotal.textContent = `Total: R$ ${total.toFixed(2)}`;

    // ligar eventos dos botões de qty e remover no drawer
    drawerList.querySelectorAll(".qty-increase").forEach((b) => {
      b.addEventListener("click", (e) => {
        const i = parseInt(e.target.dataset.index, 10);
        carrinho[i].qty += 1;
        atualizarTudo();
      });
    });
    drawerList.querySelectorAll(".qty-decrease").forEach((b) => {
      b.addEventListener("click", (e) => {
        const i = parseInt(e.target.dataset.index, 10);
        if (carrinho[i].qty > 1) {
          carrinho[i].qty -= 1;
        } else {
          // se for 1 e diminuir, remove
          carrinho.splice(i, 1);
        }
        atualizarTudo();
      });
    });
    drawerList.querySelectorAll(".remove-from-drawer").forEach((b) => {
      b.addEventListener("click", (e) => {
        const i = parseInt(e.target.dataset.index, 10);
        carrinho.splice(i, 1);
        atualizarTudo();
      });
    });
  }

  // Função geral para atualizar tudo de uma vez
  function atualizarTudo() {
    atualizarBadge();
    atualizarSessaoFixa();
    atualizarDrawer();
  }

  // Adiciona item ao carrinho (click no botão do produto)
  botoesCarrinho.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nome = btn.dataset.nome;
      const preco = parseFloat(btn.dataset.preco);

      // se já existir no carrinho, incrementa qty
      const idx = carrinho.findIndex((it) => it.nome === nome);
      if (idx > -1) {
        carrinho[idx].qty += 1;
      } else {
        carrinho.push({ nome, preco, qty: 1 });
      }

      // animação mínima: abrir drawer por 1s para feedback (opcional)
      abrirDrawer();
      setTimeout(() => {
        // não fecha automaticamente; mantém aberto — remover setTimeout se quiser
      }, 500);

      atualizarTudo();
    });
  });

  // Ações do drawer: abrir/fechar
  function abrirDrawer() {
    cartOverlay.classList.remove("hidden");
    cartDrawer.classList.remove("hidden");
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }
  function fecharDrawer() {
    cartOverlay.classList.add("hidden");
    cartDrawer.classList.add("hidden");
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  cartButton.addEventListener("click", () => {
    // toggle: se aberto, fecha; se fechado, abre
    if (!cartDrawer.classList.contains("open")) {
      abrirDrawer();
    } else {
      fecharDrawer();
    }
  });

  closeCartBtn.addEventListener("click", fecharDrawer);
  cartOverlay.addEventListener("click", fecharDrawer);

  // Esvaziar carrinho
  clearCartBtn.addEventListener("click", () => {
    carrinho = [];
    atualizarTudo();
  });

  // Checkout (apenas demonstração sem backend)
  checkoutBtn.addEventListener("click", () => {
    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }
    // demonstração: mensagem de confirmação
    const total = carrinho.reduce((acc, it) => acc + it.preco * it.qty, 0);
    alert(`Compra simulada!\nItens: ${carrinho.length}\nTotal: R$ ${total.toFixed(2)}`);
    // limpa carrinho
    carrinho = [];
    atualizarTudo();
    fecharDrawer();
  });

  // inicializa
  atualizarTudo();
});
