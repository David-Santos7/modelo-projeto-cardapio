// ==========================================
// 1. RECUPERAR DADOS E SELECIONAR ELEMENTOS
// ==========================================

// Pega o carrinho salvo no LocalStorage. Se não tiver nada, cria um array vazio.
const cart = JSON.parse(localStorage.getItem("meuCarrinho")) || [];

// Seletores de Exibição do Pedido
const checkoutItemsContainer = document.getElementById("checkout-items");
const checkoutTotalDisplay = document.getElementById("checkout-total");
const sendOrderBtn = document.getElementById("send-order-btn");

// Seletores do Formulário de Endereço
const inputRua = document.getElementById("rua");
const inputNumero = document.getElementById("numero");
const inputBairro = document.getElementById("bairro");
const inputComplemento = document.getElementById("complemento");
const inputReferencia = document.getElementById("referencia");

// Seletores de Pagamento e Áreas Extras
const paymentRadios = document.getElementsByName("pagamento");
const trocoArea = document.getElementById("troco-area");
const pixArea = document.getElementById("pix-area");

// Seletores da Funcionalidade PIX
const pixKeyInput = document.getElementById("pix-key");
const copyPixBtn = document.getElementById("copy-pix-btn");
const copyMsg = document.getElementById("copy-msg");

// ==========================================
// 2. FUNÇÃO: DESENHAR O CARRINHO NA TELA
// ==========================================
function renderCheckout() {
  // Se o carrinho estiver vazio
  if (cart.length === 0) {
    checkoutItemsContainer.innerHTML = `<p style="text-align:center; padding: 1rem;">Seu carrinho está vazio.</p>`;
    checkoutTotalDisplay.textContent = "R$ 0.00";
    return;
  }

  let total = 0;
  let itemsHTML = "";

  // Percorre cada item do carrinho
  cart.forEach((item) => {
    total += item.totalItem;
    
    // Monta o HTML do item (Com a estrutura da FOTO)
    itemsHTML += `
      <div class="checkout-item">
        
        <div class="checkout-item-img-box">
            <img src="${item.img}" alt="${item.name}">
        </div>

        <div class="checkout-item-info">
          <strong>${item.qty}x</strong> ${item.name}
          ${item.obs ? `<span class="checkout-item-obs">Obs: ${item.obs}</span>` : ""}
        </div>

        <div class="checkout-item-price">
            R$ ${item.totalItem.toFixed(2)}
        </div>
      </div>
    `;
  });

  // Insere o HTML na página e atualiza o total
  checkoutItemsContainer.innerHTML = itemsHTML;
  checkoutTotalDisplay.textContent = `R$ ${total.toFixed(2)}`;
}

// ==========================================
// 3. LÓGICA DO PAGAMENTO (PIX E TROCO)
// ==========================================
paymentRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        
        // 1. Primeiro, esconde ambas as áreas
        trocoArea.style.display = 'none';
        pixArea.style.display = 'none';

        // 2. Verifica qual foi selecionado e mostra a área correta
        if (this.value === 'Dinheiro') {
            trocoArea.style.display = 'block';
        } 
        else if (this.value === 'PIX') {
            pixArea.style.display = 'block';
        }
    });
});

// ==========================================
// 4. FUNÇÃO COPIAR CHAVE PIX
// ==========================================
if(copyPixBtn) {
    copyPixBtn.addEventListener("click", () => {
        // Seleciona o texto do input (para mobile)
        pixKeyInput.select();
        pixKeyInput.setSelectionRange(0, 99999); 

        // Copia para a área de transferência do navegador
        navigator.clipboard.writeText(pixKeyInput.value).then(() => {
            // Mostra a mensagem "Copiado!"
            copyMsg.style.display = "block";
            // Esconde a mensagem depois de 2 segundos
            setTimeout(() => {
                copyMsg.style.display = "none";
            }, 2000);
        }).catch(err => {
            console.error('Erro ao copiar: ', err);
            alert("Não foi possível copiar automaticamente. Por favor, copie manualmente.");
        });
    });
}

// ==========================================
// 5. FINALIZAR E ENVIAR PARA WHATSAPP
// ==========================================
sendOrderBtn.addEventListener("click", () => {
  
  // A. Validações Básicas
  if (cart.length === 0) return alert("Seu carrinho está vazio!");
  
  if (!inputRua.value || !inputNumero.value || !inputBairro.value) {
    alert("Por favor, preencha os campos obrigatórios do endereço (Rua, Número e Bairro).");
    return;
  }

  // B. Identificar Método de Pagamento Selecionado
  let paymentMethod = "";
  paymentRadios.forEach(radio => {
    if (radio.checked) paymentMethod = radio.value;
  });

  // C. Detalhes do Pagamento (Troco ou Aviso de Pix)
  let paymentDetails = "";
  
  if(paymentMethod === 'Dinheiro') {
      const trocoVal = document.getElementById('troco').value;
      if(trocoVal) {
          paymentDetails = `(Troco para: ${trocoVal})`;
      } else {
          paymentDetails = `(Sem troco)`;
      }
  } else if (paymentMethod === 'PIX') {
      paymentDetails = `(Pagamento via PIX)`;
  }

  // D. Montar Texto do Endereço
  const addressFull = `
*Rua:* ${inputRua.value}, ${inputNumero.value}
*Bairro:* ${inputBairro.value}
${inputComplemento.value ? `*Comp:* ${inputComplemento.value}` : ""}
${inputReferencia.value ? `*Ref:* ${inputReferencia.value}` : ""}
  `;

  // E. Montar Lista de Itens para o Zap
  let itemsMsg = "";
  cart.forEach(item => {
    itemsMsg += `*${item.qty}x ${item.name}* - R$ ${item.totalItem.toFixed(2)}\n`;
    if(item.obs) itemsMsg += `_Obs: ${item.obs}_\n`;
  });

  // F. Calcular Total Final
  const totalCart = cart.reduce((acc, item) => acc + item.totalItem, 0);

  // G. MENSAGEM FINAL FORMATADA
  const message = `
*NOVO PEDIDO - SITE* 🍽️
---------------------------
${itemsMsg}
*Total: R$ ${totalCart.toFixed(2)}*
---------------------------
*📍 Endereço de Entrega:*
${addressFull}
---------------------------
*💳 Pagamento:*
${paymentMethod} ${paymentDetails}
  `;

  // H. Enviar (IMPORTANTE: SUBSTITUA PELO SEU NÚMERO)
  const phone = "5511999999999"; 
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
  
  // Abre o WhatsApp em nova aba
  window.open(whatsappUrl, "_blank");
});

// Inicializa a renderização quando a página carrega
renderCheckout();