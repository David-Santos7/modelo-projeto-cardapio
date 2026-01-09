// =========================================================
// 1. BANCO DE DADOS (CARDÁPIO COM IMAGENS ONLINE)
// =========================================================
const menu = [
  // --- CAFÉ DA MANHÃ (Itens 1-6) ---
  {
    id: 1,
    title: "pão na chapa premium",
    category: "cafe",
    price: 8.50,
    img: "./images/Pão_na_chapa.png",
    desc: `Pão francês fresquinho na chapa com uma generosa camada de requeijão cremoso.`,
  },
  {
    id: 2,
    title: "misto quente clássico",
    category: "cafe",
    price: 14.90,
    img: "./images/misto_quente.PNG",
    desc: `Pão de forma artesanal, presunto magro e queijo prato derretido, dourado na manteiga.`,
  },
  {
    id: 3,
    title: "tapioca caprese",
    category: "cafe",
    price: 18.00,
    img: "./images/tapioca.png",
    desc: `Goma fresca hidratada na hora, recheada com queijo, tomate cereja e manjericão.`,
  },
  {
    id: 4,
    title: "ovos beneditinos",
    category: "cafe",
    price: 26.50,
    img: "./images/ovos_benedect.png",
    desc: `Dois ovos poché servidos sobre torrada de brioche, presunto parma e molho holandês.`,
  },
  {
    id: 5,
    title: "waffle com frutas",
    category: "cafe",
    price: 24.00,
    img: "./images/Waffles_frutas.png",
    desc: `Waffle alto e macio por dentro. Acompanha mel, manteiga e frutas.`,
  },
  {
    id: 6,
    title: "pão de queijo",
    category: "cafe",
    price: 16.00,
    img: "./images/Pao_queijo.png",
    desc: `Porção com 6 unidades do nosso pão de queijo mineiro, feito com queijo meia cura.`,
  },

  // --- ALMOÇO (Itens 7-12) ---
  {
    id: 7,
    title: "filé à parmegiana",
    category: "almoco",
    price: 42.90,
    img: "./images/file_a_pamergiana.png",
    desc: `Filé mignon empanado crocante, coberto com molho de tomate rústico e gratinado.`,
  },
  {
    id: 8,
    title: "baião de dois",
    category: "almoco",
    price: 38.00,
    img: "./images/baiao_queijo.png",
    desc: `Mistura tradicional de arroz, feijão de corda, carne seca, bacon e queijo coalho.`,
  },
  {
    id: 9,
    title: "feijoada completa (ind)",
    category: "almoco",
    price: 45.00,
    img: "./images/feijoada.png",
    desc: `Tradicional feijoada com carnes nobres. Acompanha arroz, couve, bisteca e torresmo.`,
  },
  {
    id: 10,
    title: "bife a cavalo",
    category: "almoco",
    price: 35.90,
    img: "./images/bife_cavalo.png",
    desc: `Suculento contrafilé grelhado, coroado com dois ovos fritos. Acompanha arroz e salada.`,
  },
  {
    id: 11,
    title: "strogonoff",
    category: "almoco",
    price: 34.50,
    img: "./images/Strongnoffe.png",
    desc: `Iscas de carne ou frango temperadas e caramelizadas com molho cremoso. Acompanha arroz e batata palha.`,
  },
  {
    id: 12,
    title: "tilápia com legumes",
    category: "almoco",
    price: 38.00,
    img: "./images/tilapia_legumes.png",
    desc: `Filé de tilápia grelhado no azeite de ervas, acompanhado de purê e legumes.`,
  },

  // --- BEBIDAS (Itens 13-18) ---
  {
    id: 13,
    title: "café expresso",
    category: "bebidas",
    price: 6.00,
    img: "./images/café_expresso.png",
    desc: `Café tirado na hora, encorpado e aromático. Acompanha um mini biscoito.`,
  },
  {
    id: 14,
    title: "suco de laranja",
    category: "bebidas",
    price: 10.00,
    img: "./images/suco_laranja.jpeg",
    desc: `Suco natural da fruta, espremido na hora. Sem adição de açúcar (300ml).`,
  },
  {
    id: 15,
    title: "chá gelado",
    category: "bebidas",
    price: 9.50,
    img: "./images/Chá_gelado.png",
    desc: `Bebida refrescante com base de chá mate.`,
  },
  {
    id: 16,
    title: "água de coco",
    category: "bebidas",
    price: 8.00,
    img: "./images/agua_coco.png",
    desc: `Água de coco integral, servida bem gelada. Hidratante e 100% natural.`,
  },
  {
    id: 17,
    title: "refrigerante lata",
    category: "bebidas",
    price: 7.00,
    img: "./images/refrigerante.png",
    desc: `Coca-Cola, Guaraná Antarctica ou Sprite. Escolha sua opção preferida.`,
  },
  {
    id: 18,
    title: "água mineral",
    category: "bebidas",
    price: 5.00,
    img: "./images/agua_mineral.png",
    desc: `Água mineral (com ou sem gás). Refrescante e essencial (500ml).`,
  },
];

// =========================================================
// 2. SELEÇÃO DE ELEMENTOS DO DOM
// =========================================================

// Menu e Filtros
const sectionCenter = document.querySelector(".section-center");
const containerBtn = document.querySelector(".btn-container");

// Modal 1: Horários (Header)
const modalOverlay = document.querySelector(".modal-overlay");
const infoBtn = document.querySelector(".info-trigger-btn");
const closeBtn = document.querySelector(".close-modal-btn");

// Modal 2: Detalhes do Item
const modalItemOverlay = document.querySelector(".modal-item-overlay");
const closeItemBtn = document.querySelector(".close-item-btn");
const itemModalImg = document.querySelector(".item-modal-img");
const itemModalTitle = document.querySelector(".item-modal-title");
const itemModalPrice = document.querySelector(".item-modal-price");
const addToCartBtn = document.querySelector(".add-cart-btn"); // Botão adicionar

// Modal 3: Carrinho
const cartFloatingBtn = document.querySelector(".cart-floating-btn");
const cartCountSpan = document.querySelector(".cart-count");
const modalCartOverlay = document.querySelector(".modal-cart-overlay");
const closeCartBtn = document.querySelector(".close-cart-btn");
const cartItemsContainer = document.querySelector(".cart-items-container");
const cartFinalTotal = document.querySelector(".cart-final-total");
const finalizeBtn = document.querySelector(".finalize-btn");

// Controles Financeiros e de Quantidade
const modalSubtotal = document.querySelector(".modal-subtotal");
const modalTotal = document.querySelector(".modal-total");
const qtyMinusBtn = document.querySelector(".minus");
const qtyPlusBtn = document.querySelector(".plus");
const qtyValueSpan = document.querySelector(".qty-value");
const trashBtn = document.querySelector(".trash-btn");

// VARIÁVEIS GLOBAIS DE ESTADO
let currentItemPrice = 0;
let currentQty = 1;
let cart = []; // Array do Carrinho

// =========================================================
// 3. INICIALIZAÇÃO
// =========================================================
window.addEventListener("DOMContentLoaded", function () {
  displayMenuItems(menu);
  displayMenuButtons();
  
  // Opcional: Recuperar carrinho antigo se quiser manter os itens ao recarregar
  // const savedCart = JSON.parse(localStorage.getItem("meuCarrinho"));
  // if (savedCart) {
  //   cart = savedCart;
  //   updateCartCount();
  // }
});

// =========================================================
// 4. LÓGICA DO MENU
// =========================================================

function displayMenuItems(menuItems) {
  let displayMenu = menuItems.map(function (item) {
    // Clicar no CARD abre os detalhes
    return `<article class="menu-item" onclick="openItemModal(${item.id})">
          <div class="photo-container">
            <img src=${item.img} class="photo" alt=${item.title} />
          </div>
          <div class="item-info">
            <header>
              <h4>${item.title}</h4>
              <h4 class="price">R$ ${item.price.toFixed(2)}</h4>
            </header>
            <p class="item-text">
              ${item.desc}
            </p>
          </div>
        </article>`;
  });
  displayMenu = displayMenu.join("");
  sectionCenter.innerHTML = displayMenu;
}

function displayMenuButtons() {
  const categories = menu.reduce(
    function (values, item) {
      if (!values.includes(item.category)) {
        values.push(item.category);
      }
      return values;
    },
    ["todos"]
  );

  const categoryBtns = categories
    .map(function (category) {
      return `<button class="filter-btn" type="button" data-id=${category}>
          ${category}
        </button>`;
    })
    .join("");

  containerBtn.innerHTML = categoryBtns;

  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const category = e.currentTarget.dataset.id;
      const menuCategory = menu.filter(function (menuItem) {
        if (menuItem.category === category) {
          return menuItem;
        }
      });
      if (category === "todos") {
        displayMenuItems(menu);
      } else {
        displayMenuItems(menuCategory);
      }
    });
  });
}

// =========================================================
// 5. LÓGICA DO ITEM E CARRINHO
// =========================================================

// Abrir Modal do Item
function openItemModal(id) {
  const item = menu.find((product) => product.id === id);
  
  itemModalImg.src = item.img;
  itemModalTitle.textContent = item.title;
  itemModalPrice.textContent = `R$ ${item.price.toFixed(2)}`;
  
  currentItemPrice = item.price;
  currentQty = 1;
  updateModalValues();
  
  // Limpa observação anterior
  document.querySelector(".obs-input").value = "";
  
  modalItemOverlay.classList.add("open-modal");
}

function updateModalValues() {
  qtyValueSpan.textContent = currentQty;
  const total = (currentItemPrice * currentQty).toFixed(2);
  modalSubtotal.textContent = `R$ ${total}`;
  modalTotal.textContent = `R$ ${total}`;
}

// Botões Quantidade
qtyMinusBtn.addEventListener("click", () => {
  if (currentQty > 1) {
    currentQty--;
    updateModalValues();
  }
});

qtyPlusBtn.addEventListener("click", () => {
  currentQty++;
  updateModalValues();
});

// Adicionar ao Carrinho (ATUALIZADO PARA SALVAR A IMAGEM)
addToCartBtn.addEventListener("click", () => {
  const itemToAdd = {
    name: itemModalTitle.textContent,
    img: itemModalImg.src, // <--- AQUI ESTÁ A MUDANÇA (SALVANDO A FOTO)
    price: currentItemPrice,
    qty: currentQty,
    obs: document.querySelector(".obs-input").value,
    totalItem: currentItemPrice * currentQty
  };

  cart.push(itemToAdd);
  updateCartCount();
  closeItemModalLogic();
});

function updateCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  cartCountSpan.textContent = totalItems;
}

// Fechar Modal Item
function closeItemModalLogic() {
  modalItemOverlay.classList.remove("open-modal");
}
closeItemBtn.addEventListener("click", closeItemModalLogic);
trashBtn.addEventListener("click", closeItemModalLogic);
modalItemOverlay.addEventListener("click", (e) => {
  if (e.target === modalItemOverlay) closeItemModalLogic();
});


// =========================================================
// 6. LÓGICA DO MODAL CARRINHO
// =========================================================

// Abrir Carrinho
cartFloatingBtn.addEventListener("click", () => {
  renderCartItems();
  modalCartOverlay.classList.add("open-modal");
});

// Fechar Carrinho
closeCartBtn.addEventListener("click", () => {
  modalCartOverlay.classList.remove("open-modal");
});

// Renderizar Itens no Carrinho (Apenas resumo)
function renderCartItems() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Seu carrinho está vazio :(</p>`;
    cartFinalTotal.textContent = "R$ 0.00";
    return;
  }

  let totalCart = 0;
  let cartHTML = cart.map((item, index) => {
    totalCart += item.totalItem;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <span class="cart-item-title">${item.qty}x ${item.name}</span>
          ${item.obs ? `<span class="cart-item-obs">Obs: ${item.obs}</span>` : ""}
        </div>
        <div class="cart-item-price-actions">
           <span>R$ ${item.totalItem.toFixed(2)}</span>
           <i class="fas fa-trash-alt remove-btn" onclick="removeItemFromCart(${index})"></i>
        </div>
      </div>
    `;
  }).join("");

  cartItemsContainer.innerHTML = cartHTML;
  cartFinalTotal.textContent = `R$ ${totalCart.toFixed(2)}`;
}

// Remover Item do Carrinho
window.removeItemFromCart = function(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCartItems();
};

// =========================================================
// 7. FINALIZAR PEDIDO (REDIRECIONAMENTO PARA CHECKOUT)
// =========================================================

finalizeBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  // 1. Salvar o carrinho no navegador (LocalStorage)
  localStorage.setItem("meuCarrinho", JSON.stringify(cart));

  // 2. Redirecionar para a página de checkout
  window.location.href = "checkout.html";
});

// =========================================================
// 8. LÓGICA DA MODAL DE INFO (HORÁRIOS)
// =========================================================
infoBtn.addEventListener("click", () => {
  modalOverlay.classList.add("open-modal");
});
closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("open-modal");
});
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open-modal");
});