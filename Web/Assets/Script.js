const header = document.querySelector('.header');
const hero = document.querySelector('.hero');

function checkScroll() {
    if (window.scrollY > 20) {
        if (header) header.classList.add('scrolled');
        if (hero) hero.classList.add('hero-scrolled');
    } else {
        if (header) header.classList.remove('scrolled');
        if (hero) hero.classList.remove('hero-scrolled');
    }
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('DOMContentLoaded', checkScroll);

// Gestion du Panier d'achat - Boutons commander rapides
window.addEventListener('DOMContentLoaded', () => {
    const orderButtons = document.querySelectorAll('.btn-order:not(.disabled)');
    
    orderButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Récupérer les infos du plat depuis la carte
            const card = btn.closest('.card');
            if (!card) return;
            
            const nameEl = card.querySelector('h1');
            const priceEl = card.querySelector('.price');
            const imgEl = card.querySelector('img');
            
            const name = nameEl ? nameEl.textContent.trim() : 'Plat';
            const price = priceEl ? priceEl.textContent.trim() : '0 frs';
            let image = imgEl ? imgEl.getAttribute('src') : '';
            
            // Détecter si on est à la racine ou dans un sous-dossier
            const isRoot = !window.location.pathname.includes('/pages/');
            
            const cartItem = {
                name: name,
                price: price,
                qty: 1,
                image: image,
                side: 'aucun'
            };
            
            let cart = JSON.parse(localStorage.getItem('pte_cart')) || [];
            
            // Vérifier s'il est déjà présent
            const existingItemIndex = cart.findIndex(item => item.name === name && item.side === 'aucun');
            if (existingItemIndex > -1) {
                cart[existingItemIndex].qty += 1;
            } else {
                cart.push(cartItem);
            }
            
            localStorage.setItem('pte_cart', JSON.stringify(cart));
            
            // Redirection
            if (isRoot) {
                window.location.href = 'pages/panier.html';
            } else {
                window.location.href = 'panier.html';
            }
        });
    });
});
