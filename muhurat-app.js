/**
 * Muhurat Core Application Engine
 * Version: 2.1.0
 * Purpose: Enterprise-grade orchestration for the Muhurat Jewellery Platform.
 */

class MuhuratApp {
    constructor() {
        this.state = {
            cart: JSON.parse(localStorage.getItem('muhurat_cart')) || [],
            wishlist: JSON.parse(localStorage.getItem('muhurat_wishlist')) || [],
            user: JSON.parse(localStorage.getItem('muhurat_user')) || null,
            products: [],
            activeDrawer: null
        };
        
        this.init();
    }

    async init() {
        console.log('🔱 Muhurat Core 2.1.0 Initialized');
        this.updateUI();
        
        // Initial fetch
        await this.syncProducts();
        
        // Attach Global Listeners
        this.attachEventListeners();

        // Page specific logic
        this.routePage();
    }

    routePage() {
        const path = window.location.pathname;
        if (path.includes('muhurat_account.html')) {
            this.renderAccount();
        } else if (path.includes('muhurat_checkout.html')) {
            this.renderCheckout();
        } else if (path.includes('muhurat_product.html')) {
            this.renderProductDetail();
        }
    }

    async renderProductDetail() {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        
        if (!productId) return;

        // Fetch product details if not already in state
        let product = this.state.products.find(p => p.id === productId);
        if (!product) {
            try {
                const all = await MuhuratAPI.getProducts();
                product = all.find(p => p.id === productId);
            } catch (e) {}
        }

        if (product) {
            // Update UI elements
            const title = document.querySelector('.product-meta h1');
            if (title) title.textContent = product.name;

            const price = document.querySelector('.product-meta .price');
            if (price) price.textContent = `₹${product.price.toLocaleString()}`;

            const desc = document.querySelector('.product-meta .desc');
            if (desc) desc.textContent = product.description;

            const mainImg = document.getElementById('mainImage');
            if (mainImg) mainImg.src = product.image_url;

            const buyBtn = document.querySelector('.pdp-actions .btn');
            if (buyBtn) {
                buyBtn.onclick = () => this.addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image_url
                });
            }

            // Update Specs
            const specRows = document.querySelectorAll('.spec-row span:last-child');
            if (specRows.length >= 2) {
                specRows[0].textContent = product.purity || '22K Gold';
                specRows[1].textContent = `${product.weight || '14.2'} Grams`;
            }
        }
    }

    renderAccount() {
        if (!this.state.user) {
            this.showNotification('Please sign in to view your heritage portal');
            // setTimeout(() => window.location.href = 'muhurat_1.html', 2000);
            return;
        }

        // Fill settings
        const nameInput = document.querySelector('#settings input[type="text"]');
        if (nameInput) nameInput.value = `${this.state.user.firstName} ${this.state.user.lastName}`;
    }

    renderCheckout() {
        const summaryContainer = document.querySelector('.order-summary');
        if (!summaryContainer) return;

        if (this.state.cart.length === 0) {
            summaryContainer.innerHTML = '<h3>Selection <em>Summary</em></h3><p style="opacity: 0.5;">Your bag is empty.</p>';
            return;
        }

        let total = 0;
        let html = '<h3>Selection <em>Summary</em></h3>';
        
        this.state.cart.forEach(item => {
            const sub = item.price * item.quantity;
            total += sub;
            html += `
                <div class="summary-item">
                    <span>${item.name} (x${item.quantity})</span>
                    <span>₹${sub.toLocaleString()}</span>
                </div>
            `;
        });

        const gst = total * 0.03;
        const shipping = total > 4999 ? 0 : 499;
        const grandTotal = total + gst + shipping;

        html += `
            <div class="summary-item">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Complimentary' : '₹' + shipping.toLocaleString()}</span>
            </div>
            <div class="summary-item">
                <span>GST (3%)</span>
                <span>₹${gst.toLocaleString()}</span>
            </div>
            <div class="total-row">
                <span>Total Payable</span>
                <span>₹${grandTotal.toLocaleString()}</span>
            </div>
            <p style="font-size: 10px; opacity: 0.5; margin-top: 20px; text-align: center; letter-spacing: 0.05em;">SECURE 256-BIT ENCRYPTED TRANSACTION</p>
        `;

        summaryContainer.innerHTML = html;
    }

    attachEventListeners() {
        // Search functionality
        window.toggleSearch = () => {
            const overlay = document.getElementById('search-overlay');
            if (overlay) overlay.classList.toggle('active');
        };

        // Login form
        const loginForm = document.querySelector('#account-drawer form');
        if (loginForm) {
            const loginBtn = loginForm.querySelector('button[type="button"]');
            if (loginBtn) {
                loginBtn.onclick = async () => {
                    const email = loginForm.querySelector('input[type="email"]').value;
                    const password = loginForm.querySelector('input[type="password"]').value;
                    await this.login(email, password);
                };
            }
        }
    }

    async syncProducts() {
        try {
            console.log('💎 Syncing with Digital Atelier Catalog...');
            const data = await MuhuratAPI.getProducts();
            this.state.products = data;
            this.renderProducts();
            console.log(`💎 ${data.length} Heritage pieces synced.`);
        } catch (e) {
            console.error('💎 Catalog sync failed:', e);
        }
    }

    renderProducts() {
        const containers = document.querySelectorAll('.product-grid');
        if (!containers.length) return;

        // We target the main featured grid (the first one)
        const mainGrid = containers[0];
        if (!mainGrid) return;

        mainGrid.innerHTML = '';
        this.state.products.forEach((p, index) => {
            const delay = (index % 4) * 0.1;
            const card = document.createElement('div');
            card.className = 'product-card reveal active'; // active to show immediately if already scrolled
            card.style.transitionDelay = `${delay}s`;
            card.innerHTML = `
                <div class="product-image-wrapper">
                    <a href="muhurat_product.html?id=${p.id}">
                        <img src="${p.image_url}" alt="${p.name}" class="hero-image">
                    </a>
                    <button class="wishlist-icon" onclick="app.toggleWishlist('${p.id}')">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    </button>
                    <button class="quick-add" onclick="app.addToCart({id: '${p.id}', name: '${p.name}', price: ${p.price}, image: '${p.image_url}'})">Add to Bag</button>
                </div>
                <span class="product-tag">${p.category}</span>
                <h4 class="product-name"><a href="muhurat_product.html?id=${p.id}">${p.name}</a></h4>
                <p class="product-price">₹${p.price.toLocaleString()}</p>
            `;
            mainGrid.appendChild(card);
        });
    }

    // --- CART LOGIC ---
    async addToCart(product) {
        const existing = this.state.cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.state.cart.push({ ...product, quantity: 1 });
        }
        
        this.saveState();
        this.showNotification(`Added ${product.name} to your Bag`);
        this.openDrawer('cart-drawer');
        this.updateUI();

        // Also sync with backend if logged in
        if (this.state.user) {
            await MuhuratAPI.addToCart(product.id, 1);
        }
    }

    removeFromCart(id) {
        this.state.cart = this.state.cart.filter(item => item.id !== id);
        this.saveState();
        this.updateUI();
    }

    // --- AUTH LOGIC ---
    async login(email, password) {
        const response = await MuhuratAPI.login(email, password);
        if (response.access_token) {
            this.state.user = response.user;
            this.saveState();
            this.showNotification(`Welcome, ${response.user.firstName}`);
            this.closeDrawers();
            this.updateUI();
        } else {
            this.showNotification(response.message || 'Authentication Failed');
        }
    }

    logout() {
        this.state.user = null;
        localStorage.removeItem('muhurat_token');
        localStorage.removeItem('muhurat_user');
        this.saveState();
        this.updateUI();
        window.location.reload();
    }

    // --- STATE PERSISTENCE ---
    saveState() {
        localStorage.setItem('muhurat_cart', JSON.stringify(this.state.cart));
        localStorage.setItem('muhurat_wishlist', JSON.stringify(this.state.wishlist));
        localStorage.setItem('muhurat_user', JSON.stringify(this.state.user));
    }

    // --- UI UPDATES ---
    updateUI() {
        // Update Cart Count
        const cartCounts = document.querySelectorAll('.cart-count');
        const totalItems = this.state.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCounts.forEach(el => el.textContent = totalItems);

        // Update Account Icon/Status
        const accountBtns = document.querySelectorAll('.account-status-toggle');
        accountBtns.forEach(btn => {
            if (this.state.user) {
                btn.innerHTML = `<span style="font-size: 10px;">${this.state.user.firstName}</span>`;
            }
        });

        this.renderCartDrawer();
    }

    renderCartDrawer() {
        const container = document.querySelector('#cart-drawer .drawer-content');
        if (!container) return;

        if (this.state.cart.length === 0) {
            container.innerHTML = `<div class="cart-item-empty">Your Bag is currently empty.</div>`;
            return;
        }

        let html = '<div class="cart-items-list" style="margin-top: 20px;">';
        let total = 0;
        this.state.cart.forEach(item => {
            total += item.price * item.quantity;
            html += `
                <div class="cart-item" style="display: flex; gap: 15px; margin-bottom: 25px; align-items: center;">
                    <img src="${item.image}" style="width: 60px; height: 80px; object-fit: cover; background: #f9f7f2;">
                    <div style="flex: 1;">
                        <h4 style="font-family: var(--ff-serif); font-size: 15px; margin-bottom: 5px;">${item.name}</h4>
                        <p style="font-size: 11px; opacity: 0.5; margin-bottom: 5px;">Qty: ${item.quantity}</p>
                        <p style="font-size: 13px; font-weight: 500;">₹${item.price.toLocaleString()}</p>
                    </div>
                    <button onclick="app.removeFromCart('${item.id}')" style="opacity: 0.3; font-size: 18px;">&times;</button>
                </div>
            `;
        });
        html += '</div>';
        
        container.innerHTML = html;
        
        // Update total in footer
        const footer = document.querySelector('#cart-drawer .drawer-footer');
        if (footer) {
            footer.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; font-weight: 500;">
                    <span>Subtotal</span>
                    <span>₹${total.toLocaleString()}</span>
                </div>
                <a href="muhurat_checkout.html" class="btn" style="width: 100%; text-align: center;">Proceed to Checkout</a>
            `;
        }
    }

    // --- DRAWER HELPERS ---
    openDrawer(id) {
        document.querySelectorAll('.drawer').forEach(d => d.classList.remove('active'));
        const drawer = document.getElementById(id);
        if (drawer) drawer.classList.add('active');
        this.state.activeDrawer = id;
    }

    closeDrawers() {
        document.querySelectorAll('.drawer').forEach(d => d.classList.remove('active'));
        this.state.activeDrawer = null;
    }

    showNotification(msg) {
        const toast = document.createElement('div');
        toast.className = 'muhurat-toast';
        toast.style = "position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); background: #1a1a1a; color: white; padding: 15px 30px; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; z-index: 9999; box-shadow: 0 10px 30px rgba(0,0,0,0.3);";
        toast.textContent = msg;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            toast.style.transition = '0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 2500);
    }
}

const app = new MuhuratApp();
window.app = app;

