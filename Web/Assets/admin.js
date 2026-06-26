// ttoggle du menu sur mobile
const sidebar = document.getElementById('admin-sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

// Ouverture et fermeture pour ajout produit
const modalOverlay = document.getElementById('modal-overlay');
const btnOpenModal = document.getElementById('btn-open-modal');
const btnCloseModal = document.getElementById('btn-close-modal');

if (btnOpenModal) btnOpenModal.addEventListener('click', () => modalOverlay.classList.add('open'));
if (btnCloseModal) btnCloseModal.addEventListener('click', () => modalOverlay.classList.remove('open'));
if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('open');
    });
}

// petit message en bas
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

const addProductForm = document.getElementById('add-product-form');
const productsTbody = document.querySelector('#products-table tbody');

// Ajout d'un produit 
if (addProductForm) {
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('new-name').value;
        const price = document.getElementById('new-price').value;
        const stock = document.getElementById('new-stock').value;
        const dispo = document.getElementById('new-dispo').value === '1';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="../Assets/image/téléchargement (2).jpg" alt="${name}" class="table-img"></td>
            <td>${name}</td>
            <td>${price}</td>
            <td>${stock}</td>
            <td><span class="badge ${dispo ? '' : 'unavailable'}">${dispo ? 'Disponible' : 'Non disponible'}</span></td>
            <td class="actions-cell">
                <button class="action-btn edit"><i class="fas fa-pen"></i></button>
                <button class="action-btn delete"><i class="fas fa-trash"></i></button>
            </td>
        `;
        productsTbody.appendChild(row);

        addProductForm.reset();
        modalOverlay.classList.remove('open');
        showToast('Produit ajouté (démo, non sauvegardé)');
    });
}

// pour la gestion des lignes dynamiques en soit pas important 
if (productsTbody) {
    productsTbody.addEventListener('click', (e) => {
        if (e.target.closest('.action-btn.delete')) {
            e.target.closest('tr').remove();
            showToast('Produit supprimé (démo, non sauvegardé)');
        }
        if (e.target.closest('.action-btn.edit')) {
            showToast('Modification non disponible dans cette démo');
        }
    });
}

// Réservations
const reservationList = document.querySelector('.reservation-list');
if (reservationList) {
    reservationList.addEventListener('click', (e) => {
        const card = e.target.closest('.reservation-card');
        if (!card) return;

        if (e.target.closest('.action-btn.confirm')) {
            const badge = card.querySelector('.badge');
            badge.textContent = 'Confirmée';
            badge.classList.remove('pending');
            showToast('Réservation confirmée (démo)');
        }

        if (e.target.closest('.action-btn.delete')) {
            card.remove();
            showToast('Réservation refusée (démo)');
        }
    });
}