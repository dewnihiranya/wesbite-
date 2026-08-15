// Grab DOM elements
const modal = document.getElementById('artModal');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const addToBagBtn = document.getElementById('addToBagBtn');
const cartCount = document.getElementById('cart-count');

let currentItemsInCart = 0;

// Setup click detection on each artwork card
document.querySelectorAll('.art-card').forEach(card => {
    card.addEventListener('click', () => {
        const name = card.getAttribute('data-name');
        const price = card.getAttribute('data-price');
        
        // Inject values dynamically inside the modal window
        modalTitle.textContent = name;
        modalPrice.textContent = `From £${price}`;
        
        // Show pop-up window
        modal.style.display = 'flex';
    });
});

// Close modal when user clicks 'x' or clicks backdrop background
closeModal.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => { if(e.target === modal) modal.style.display = 'none'; });

// Simulate adding products to the shopping bag
addToBagBtn.addEventListener('click', () => {
    currentItemsInCart++;
    cartCount.textContent = currentItemsInCart;
    modal.style.display = 'none';
    alert('Item successfully added to your shopping bag!');
});
