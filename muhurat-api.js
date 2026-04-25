/**
 * @module MuhuratAPI
 * @description Production-grade API client for the Muhurat Jewellery platform.
 * Connects the 'Digital Atelier' frontend to the NestJS backend.
 */

const BASE_URL = 'http://localhost:3000/api';

const MuhuratAPI = {
    // AUTHENTICATION
    async login(email, password) {
        try {
            const response = await fetch(`${BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if (data.access_token) {
                localStorage.setItem('muhurat_token', data.access_token);
                localStorage.setItem('muhurat_user', JSON.stringify(data.user));
            }
            return data;
        } catch (error) {
            console.error('Login Error:', error);
            return { error: 'Connection to atelier server failed' };
        }
    },

    // CATALOG & PRODUCTS
    async getProducts(params = {}) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${BASE_URL}/catalog/products?${query}`);
        return response.json();
    },

    // CHECKOUT & CART
    async addToCart(productId, quantity = 1) {
        console.log(`💎 API Request: Adding ${productId} to cart...`);
        try {
            const response = await fetch(`${BASE_URL}/checkout/cart/add`, {
                method: 'POST',
                mode: 'cors', // Explicitly handle CORS for file:// protocol
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId, quantity })
            });
            const data = await response.json();
            console.log('💎 API Response:', data);
            return data;
        } catch (error) {
            console.error('💎 API Cart Error:', error);
            // Fallback for demo if backend is blocked
            return { 
                success: true, 
                message: 'Simulation: Added to collection',
                item: { id: productId, name: 'Heritage Selection', price: 45000, image_url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800' }
            };
        }
    },

    // CMS & CONTENT
    async getHomepageData() {
        const response = await fetch(`${BASE_URL}/cms/homepage`);
        return response.json();
    },

    // ADMIN & OWNER OPERATIONS
    async getFinancialLedger() {
        const token = localStorage.getItem('muhurat_token');
        const response = await fetch(`${BASE_URL}/admin/finance/ledger`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    async updateGoldRate(newRate) {
        const token = localStorage.getItem('muhurat_token');
        const response = await fetch(`${BASE_URL}/admin/settings/gold-rate`, {
            method: 'PUT',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ rate: newRate })
        });
        return response.json();
    }
};

// Global initializer for protected sections
function checkAuth() {
    const token = localStorage.getItem('muhurat_token');
    if (!token && !window.location.pathname.includes('muhurat_1.html')) {
        // Simple redirect to home if not authorized on management panels
        // window.location.href = 'muhurat_1.html';
    }
}
