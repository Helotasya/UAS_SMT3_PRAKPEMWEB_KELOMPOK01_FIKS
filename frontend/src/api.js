import axios from 'axios';

// Configure API base URL - adjust this if your backend runs on a different URL
const API_BASE_URL = 'http://localhost/uas-kel-3/backend';
//const API_BASE_URL = 'http://localhost:8000';


// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // Important for cookie-based sessions
    headers: {
        'Content-Type': 'application/json',
    },
});

// ============================================
// AUTH ENDPOINTS
// ============================================

export const authAPI = {
    // Login user
    login: async (username, password) => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const response = await api.post('/auth/login.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Register new user
    register: async (username, password) => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const response = await api.post('/auth/register.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Get current user session
    getCurrentUser: async () => {
        const response = await api.get('/auth/me.php');
        return response.data;
    },

    // Logout
    logout: async () => {
        const response = await api.post('/auth/logout.php');
        return response.data;
    },
};

// ============================================
// CAKE ENDPOINTS
// ============================================

export const cakeAPI = {
    // Get all cakes
    getAll: async () => {
        const response = await api.get('/cake/read.php');
        return response.data;
    },

    // Get single cake by ID
    getById: async (cakeId) => {
        const response = await api.get(`/cake/read_one.php?cake_id=${cakeId}`);
        return response.data;
    },

    // Create new cake (admin only)
    create: async (name, price, imageFile) => {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        const response = await api.post('/cake/create.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Update cake (admin only)
    update: async (id, name, price, imageFile) => {
        const formData = new FormData();
        formData.append('id', id);
        formData.append('name', name);
        formData.append('price', price);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        const response = await api.post('/cake/update.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Delete cake (admin only)
    delete: async (id) => {
        const formData = new FormData();
        formData.append('id', id);

        const response = await api.post('/cake/delete.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Get image URL
    getImageUrl: (imageName) => {
        if (!imageName) return null;
        return `${API_BASE_URL}/uploads/${imageName}`;
    },
};

// ============================================
// CART ENDPOINTS
// ============================================

export const cartAPI = {
    // Get user's cart
    get: async () => {
        const response = await api.get('/cart/read.php');
        return response.data;
    },

    // Add item to cart
    add: async (cakeId, quantity = 1) => {
        const formData = new FormData();
        formData.append('cake_id', cakeId);
        formData.append('quantity', quantity);

        const response = await api.post('/cart/add.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Update cart item quantity
    update: async (cartItemId, quantity) => {
        const formData = new FormData();
        formData.append('cart_item_id', cartItemId);
        formData.append('quantity', quantity);

        const response = await api.post('/cart/update.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Delete item from cart
    delete: async (cartItemId) => {
        const formData = new FormData();
        formData.append('cart_item_id', cartItemId);

        const response = await api.post('/cart/delete.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Clear entire cart
    clear: async () => {
        const response = await api.post('/cart/clear.php');
        return response.data;
    },
};

// ============================================
// ORDER ENDPOINTS
// ============================================

export const orderAPI = {
    // Checkout (create order from cart)
    checkout: async () => {
        const response = await api.post('/order/checkout.php');
        return response.data;
    },

    // Get user's order history
    getHistory: async () => {
        const response = await api.get('/order/history.php');
        return response.data;
    },

    // Get order detail
    getDetail: async (orderId) => {
        const response = await api.get(`/order/detail.php?order_id=${orderId}`);
        return response.data;
    },

    // Get all orders (admin only)
    getAllOrders: async () => {
        const response = await api.get('/order/history_all.php');
        return response.data;
    },
};

// ============================================
// USER ENDPOINTS (Admin only)
// ============================================

export const userAPI = {
    // Get all users
    getAll: async () => {
        const response = await api.get('/user/read.php');
        return response.data;
    },

    // Create user
    create: async (username, password, role = 'user') => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);
        formData.append('role', role);

        const response = await api.post('/user/create.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Update user
    update: async (id, username, password, role) => {
        const formData = new FormData();
        formData.append('id', id);
        if (username) formData.append('username', username);
        if (password) formData.append('password', password);
        if (role) formData.append('role', role);

        const response = await api.post('/user/update.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Delete user
    delete: async (id) => {
        const formData = new FormData();
        formData.append('id', id);

        const response = await api.post('/user/delete.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
};

export default api;
