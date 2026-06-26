// Logique de mon panier

document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    const checkoutBtn = document.getElementById('btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('Votre commande a été validée avec succès ! Merci de votre confiance.');
            localStorage.removeItem('pte_cart');
            renderCart();
        });
    }
});

function renderCart() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyMessage = document.getElementById('cart-empty-message');
    const summarySection = document.getElementById('cart-summary-section');
    const summaryCount = document.getElementById('summary-count');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');

    if (!cartItemsList) return;

    // Récupère le panier stocké dans le navigateur
    let cart = JSON.parse(localStorage.getItem('pte_cart')) || [];

    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        if (emptyMessage) emptyMessage.style.display = 'block';
        if (summarySection) summarySection.style.display = 'none';
        return;
    }

    if (emptyMessage) emptyMessage.style.display = 'none';
    if (summarySection) summarySection.style.display = 'block';

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
        // Convertit "2000 frs" en nombre (2000) pour pouvoir calculer
        const itemPriceNum = parseInt(item.price.replace(/[^\d]/g, '')) || 0;
        const itemTotal = itemPriceNum * item.qty;

        totalItems += item.qty;
        totalPrice += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item-card';

        // Corrige le chemin de l'image si on vient d'une autre page
        let imgSrc = item.image;
        if (imgSrc.startsWith('Assets/')) {
            imgSrc = '../' + imgSrc;
        }

        itemEl.innerHTML = `
            <div class="cart-item-img">
                <img src="${imgSrc}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-option">Accompagnement : <span>${item.side}</span></p>
                <h4 class="cart-item-price">${item.price}</h4>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-selector">
                    <button class="qty-btn minus-btn" data-index="${index}">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn plus-btn" data-index="${index}">+</button>
                </div>
                <button class="btn-remove-item" data-index="${index}">
                    <i class="fas fa-trash"></i> Supprimer
                </button>
            </div>
        `;

        cartItemsList.appendChild(itemEl);
    });

    if (summaryCount) summaryCount.textContent = totalItems;
    if (summarySubtotal) summarySubtotal.textContent = totalPrice + ' frs';
    if (summaryTotal) summaryTotal.textContent = totalPrice + ' frs';

    setupListeners();
}

function setupListeners() {
    let cart = JSON.parse(localStorage.getItem('pte_cart')) || [];

    const plusBtns = document.querySelectorAll('.plus-btn');
    plusBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.getAttribute('data-index');
            cart[index].qty = Math.min(10, cart[index].qty + 1);
            localStorage.setItem('pte_cart', JSON.stringify(cart));
            renderCart();
        });
    });

    const minusBtns = document.querySelectorAll('.minus-btn');
    minusBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.getAttribute('data-index');
            if (cart[index].qty > 1) {
                cart[index].qty--;
                localStorage.setItem('pte_cart', JSON.stringify(cart));
                renderCart();
            }
        });
    });

    const removeBtns = document.querySelectorAll('.btn-remove-item');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.getAttribute('data-index');
            cart.splice(index, 1);
            localStorage.setItem('pte_cart', JSON.stringify(cart));
            renderCart();
        });
    });
}