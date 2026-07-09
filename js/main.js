// State
let cart = JSON.parse(localStorage.getItem('jewelleryCart')) || [];

// Constants
const WHATSAPP_NUMBER = "1234567890"; // Placeholder

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupNavigation();
    setupScrollAnimations();
    
    // Page specific initializations
    if (document.getElementById('product-grid')) {
        renderProducts(window.jewelleryProducts);
        setupFilters();
    }
    
    if (document.getElementById('product-details-container')) {
        renderProductDetails();
    }
    
    if (document.getElementById('cart-container')) {
        renderCart();
    }
});

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
    }
}

function addToCart(productId) {
    const product = window.jewelleryProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('jewelleryCart', JSON.stringify(cart));
    updateCartCount();
    
    // Simple visual feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = "Added!";
    btn.style.backgroundColor = "var(--primary-gold)";
    btn.style.color = "#000";
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = "transparent";
        btn.style.color = "var(--text-main)";
    }, 1000);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('jewelleryCart', JSON.stringify(cart));
    updateCartCount();
    renderCart(); // Re-render if on cart page
}

// Render Products for Shop Page
function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        grid.innerHTML = '<p class="empty-cart-msg">No products found matching your criteria.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card fade-up';
        card.innerHTML = `
            <a href="product.html?id=${product.id}" class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="product-info">
                <div>
                    <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });

    setup3DEffects();
    setupScrollAnimations(); // Re-observe new elements
}

function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const categoryBtns = document.querySelectorAll('.cat-btn');
    
    let currentCategory = 'all';
    let searchQuery = '';
    
    const filterProducts = () => {
        let filtered = window.jewelleryProducts;
        
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory);
        }
        
        if (searchQuery) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }
        
        renderProducts(filtered);
    };
    
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            filterProducts();
        });
    }
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-cat');
            filterProducts();
        });
    });
}

// Product Details Page Logic
function renderProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const container = document.getElementById('product-details-container');
    
    const product = window.jewelleryProducts.find(p => p.id === id);
    
    if (!product) {
        container.innerHTML = '<p class="empty-cart-msg">Product not found.</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="product-view-image fade-up" id="main-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-view-info fade-up">
            <h1>${product.name}</h1>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p>${product.description}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;

    // 3D effect for main image
    const imgContainer = document.getElementById('main-product-image');
    const img = imgContainer.querySelector('img');
    
    imgContainer.addEventListener('mousemove', (e) => {
        const rect = imgContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -15; 
        const rotateY = ((x - centerX) / centerX) * 15;
        
        img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    imgContainer.addEventListener('mouseleave', () => {
        img.style.transform = `rotateX(0) rotateY(0) scale(1)`;
        img.style.transition = 'transform 0.5s ease';
    });
    
    imgContainer.addEventListener('mouseenter', () => {
        img.style.transition = 'transform 0.1s ease-out';
    });
    
    setupScrollAnimations();
}

// Cart Page Logic
function renderCart() {
    const container = document.getElementById('cart-container');
    const tbody = document.getElementById('cart-tbody');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="section-title fade-up">Your Cart is Empty</div>
            <p class="empty-cart-msg fade-up">Looks like you haven't added anything yet.</p>
            <div style="text-align: center; margin-top: 30px;" class="fade-up">
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        setupScrollAnimations();
        return;
    }
    
    tbody.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const tr = document.createElement('tr');
        tr.className = 'cart-item-row';
        tr.innerHTML = `
            <td>
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                ${item.name}
            </td>
            <td>$${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td><button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button></td>
        `;
        tbody.appendChild(tr);
    });
    
    totalEl.textContent = `$${total.toFixed(2)}`;
}

function orderViaWhatsApp() {
    if (cart.length === 0) return;
    
    let message = "Hello! I would like to place an order for the following items:\n\n";
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `${index + 1}. ${item.name} - Qty: ${item.quantity} - $${itemTotal.toFixed(2)}\n`;
    });
    
    message += `\n*Total: $${total.toFixed(2)}*\n\nPlease confirm my order.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// 3D hover effects for product cards in shop
function setup3DEffects() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
        });
    });
}

function setupNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}
