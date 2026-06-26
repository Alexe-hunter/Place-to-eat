// Récupère les infos du plat depuis l'URL 
const params = new URLSearchParams(window.location.search);
const name = params.get('name') || "Plat Poulet";
const price = params.get('price') || "2000 frs";
const dispo = params.get('dispo') !== "0";  // true sauf si dispo=0 ce que enoch doit touché le gars en python
const image = params.get('image') || "../Assets/image/téléchargement (2).jpg";
const desc = params.get('desc') || "Très bon et épicé pour tous les amoureux du piment.";

const nameEl = document.getElementById('product-name');
const priceEl = document.getElementById('product-price');
const descEl = document.getElementById('product-desc');
const imgEl = document.getElementById('product-img');

if (nameEl) nameEl.textContent = name;
if (priceEl) priceEl.textContent = price;
if (descEl) descEl.textContent = desc;

if (imgEl) {
    // Corrige le chemin de l'image si on vient d'une autre page
    if (image.startsWith('Assets/')) {
        imgEl.src = "../" + image;
    } else {
        imgEl.src = image;
    }
}

const badgeEl = document.getElementById('product-badge');
const stockEl = document.getElementById('product-stock');
const orderBtn = document.getElementById('btn-order-now');

if (badgeEl && stockEl && orderBtn) {
    if (dispo) {
        badgeEl.textContent = "Disponible";
        badgeEl.className = "badge dispo-badge";
        stockEl.textContent = "Stock restant : 15 portions";
        stockEl.style.color = "#27ae60";
        orderBtn.className = "btn-order-large";
        orderBtn.style.pointerEvents = "auto";
        orderBtn.style.opacity = "1";
    } else {
        badgeEl.textContent = "Non disponible";
        badgeEl.className = "badge unavailable-badge";
        stockEl.textContent = "Rupture de stock";
        stockEl.style.color = "#c0392b";
        orderBtn.className = "btn-order-large disabled";
        orderBtn.style.pointerEvents = "none";
        orderBtn.style.opacity = "0.5";
    }
}

// Sélecteur de quantité
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');
const qtyVal = document.getElementById('qty-val');
let currentQty = 1;

if (qtyMinus && qtyPlus && qtyVal) {
    qtyMinus.addEventListener('click', () => {
        if (currentQty > 1) {
            currentQty--;
            qtyVal.textContent = currentQty;
        }
    });

    qtyPlus.addEventListener('click', () => {
        if (currentQty < 10) {
            currentQty++;
            qtyVal.textContent = currentQty;
        }
    });
}

if (orderBtn) {
    orderBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!dispo) return;

        const sideSelect = document.getElementById('side-select');
        const selectedSide = sideSelect ? sideSelect.value : 'aucun';

        const cartItem = {
            name: name,
            price: price,
            qty: currentQty,
            image: image,
            side: selectedSide
        };

        let cart = JSON.parse(localStorage.getItem('pte_cart')) || [];

        // Si le même plat avec le même accompagnement existe déjà, on additionne juste la quantité
        const existingItemIndex = cart.findIndex(item => item.name === name && item.side === selectedSide);

        if (existingItemIndex > -1) {
            cart[existingItemIndex].qty += currentQty;
        } else {
            cart.push(cartItem);
        }

        localStorage.setItem('pte_cart', JSON.stringify(cart));
        window.location.href = "panier.html";
    });
}