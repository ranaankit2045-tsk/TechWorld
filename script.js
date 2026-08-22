// Product Data
const products = [
    // Phones
    { id: 1, name: "iPhone 15 Pro", brand: "Apple", price: 79999, category: "phones", specs: "6.1-inch, A17 Pro, 256GB", rating: 4.9, image: "https://dummyimage.com/300x300/1e3a5f/ffffff&text=iPhone+15+Pro" },
    { id: 2, name: "Samsung Galaxy S24", brand: "Samsung", price: 71999, category: "phones", specs: "6.2-inch AMOLED, Snapdragon", rating: 4.8, image: "https://dummyimage.com/300x300/2e5a8c/ffffff&text=Galaxy+S24" },
    { id: 3, name: "Google Pixel 8", brand: "Google", price: 63999, category: "phones", specs: "6.2-inch, Tensor G3", rating: 4.7, image: "https://dummyimage.com/300x300/0088cc/ffffff&text=Pixel+8" },
    { id: 4, name: "OnePlus 12", brand: "OnePlus", price: 59999, category: "phones", specs: "6.7-inch, Snapdragon 8 Gen 3", rating: 4.6, image: "https://dummyimage.com/300x300/1e3a5f/ffffff&text=OnePlus+12" },
    
    // Laptops
    { id: 5, name: "MacBook Pro 16", brand: "Apple", price: 199999, category: "laptops", specs: "M3 Max, 36GB, 1TB", rating: 4.9, image: "https://dummyimage.com/300x300/2e5a8c/ffffff&text=MacBook+Pro+16" },
    { id: 6, name: "Dell XPS 15", brand: "Dell", price: 151999, category: "laptops", specs: "Intel i9, RTX 4070, 32GB", rating: 4.8, image: "https://dummyimage.com/300x300/0088cc/ffffff&text=Dell+XPS+15" },
    { id: 7, name: "HP Spectre x360", brand: "HP", price: 119999, category: "laptops", specs: "Intel i7, 16GB, 512GB SSD", rating: 4.7, image: "https://dummyimage.com/300x300/1e3a5f/ffffff&text=HP+Spectre" },
    { id: 8, name: "Lenovo ThinkPad", brand: "Lenovo", price: 103999, category: "laptops", specs: "Intel i7, 16GB, Business Grade", rating: 4.6, image: "https://dummyimage.com/300x300/2e5a8c/ffffff&text=ThinkPad" },
    
    // Audio & Wearables
    { id: 9, name: "Sony WH-1000XM5", brand: "Sony", price: 31999, category: "audio", specs: "Wireless, Noise Cancelling, 30hrs", rating: 4.9, image: "https://dummyimage.com/300x300/0088cc/ffffff&text=Sony+Headphones" },
    { id: 10, name: "Apple AirPods Pro", brand: "Apple", price: 19999, category: "audio", specs: "Wireless Earbuds, ANC", rating: 4.8, image: "https://dummyimage.com/300x300/1e3a5f/ffffff&text=AirPods+Pro" },
    { id: 11, name: "Samsung Galaxy Watch 6", brand: "Samsung", price: 27999, category: "audio", specs: "Smartwatch, AMOLED, 40mm", rating: 4.7, image: "https://dummyimage.com/300x300/2e5a8c/ffffff&text=Galaxy+Watch" },
    { id: 12, name: "Fitbit Charge 6", brand: "Fitbit", price: 15999, category: "audio", specs: "Fitness Tracker, Sleep Monitor", rating: 4.6, image: "https://dummyimage.com/300x300/0088cc/ffffff&text=Fitbit+Charge" },
];

// Initialize Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Display Products on Page Load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updateCartCount();
    checkLoginStatus();
});

// Display Products by Category
function displayProducts() {
    const phones = products.filter(p => p.category === 'phones');
    const laptops = products.filter(p => p.category === 'laptops');
    const audio = products.filter(p => p.category === 'audio');

    renderProducts('phonesGrid', phones);
    renderProducts('laptopsGrid', laptops);
    renderProducts('audioGrid', audio);
}

// Render Products to Grid
function renderProducts(gridId, productsToRender) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x300?text=${product.brand}'" />
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-specs">${product.specs}</div>
                <div class="product-rating">⭐ ${product.rating}</div>
                <div class="product-price">₹${product.price}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist" onclick="toggleWishlist(${product.id})">♥</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
        }
    }
}

// Update Cart Display
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const clearCartBtn = document.querySelector('.btn-secondary');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        if (clearCartBtn) {
            clearCartBtn.disabled = true;
            clearCartBtn.style.opacity = '0.5';
            clearCartBtn.style.cursor = 'not-allowed';
        }
        updateCartSummary();
        return;
    }

    if (clearCartBtn) {
        clearCartBtn.disabled = false;
        clearCartBtn.style.opacity = '1';
        clearCartBtn.style.cursor = 'pointer';
    }

    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x80?text=${item.brand}'" />
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-remove" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Update Cart Count in Navigation
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) {
        alert('Your cart is already empty!');
        return;
    }

    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
        showNotification('Cart cleared');
    }
}

// Checkout
function checkout() {
    if (!currentUser) {
        alert('Please login first to proceed with checkout!');
        showLoginModal();
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = document.getElementById('total').textContent;
    alert(`Order placed successfully!\nTotal: ₹${total}\n\nThank you for your purchase, ${currentUser.username}!`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Search Products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        displayProducts();
        return;
    }

    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    if (filtered.length === 0) {
        document.getElementById('phonesGrid').innerHTML = '<div class="cart-empty">No products found</div>';
        document.getElementById('laptopsGrid').innerHTML = '';
        document.getElementById('audioGrid').innerHTML = '';
        return;
    }

    renderProducts('phonesGrid', filtered);
    document.getElementById('laptopsGrid').innerHTML = '';
    document.getElementById('audioGrid').innerHTML = '';
}

// Search on Enter Key
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && event.target.id === 'searchInput') {
        searchProducts();
    }
});

// Toggle Wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27AE60;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        z-index: 1000;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Login Functions
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username.trim() === '' || password.trim() === '') {
        alert('Please enter both username and password!');
        return;
    }

    // Simple login (no real authentication)
    currentUser = {
        username: username,
        loginTime: new Date()
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    hideLoginModal();
    showNotification(`Welcome, ${username}!`);
    updateLogoutButton();
}

function hideLoginModal() {
    const loginModal = document.getElementById('loginModal');
    loginModal.classList.add('hidden');
}

function showLoginModal() {
    const loginModal = document.getElementById('loginModal');
    loginModal.classList.remove('hidden');
    loginModal.scrollIntoView({ behavior: 'smooth' });
}

function checkLoginStatus() {
    if (currentUser) {
        hideLoginModal();
        updateLogoutButton();
    }
}

function updateLogoutButton() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (currentUser) {
        logoutBtn.style.display = 'block';
    } else {
        logoutBtn.style.display = 'none';
    }
}

function handleLogout(event) {
    if (event) event.preventDefault();
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateLogoutButton();
    showLoginModal();
    showNotification('You have been logged out!');
}

// Add animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
