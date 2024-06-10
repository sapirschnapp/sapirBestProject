import axiosInstance from '@/services/axiosInstance.js';

const ApiService = {
  Users: {
    login(credentials) {
      return axiosInstance.post('/users/login', credentials);
    },
    register(user) {
      return axiosInstance.post('/users/register', user);
    },
    getUserById(userId) {
      return axiosInstance.get(`/users/${userId}`);
    },
    updateUserById(userId, user) {
      return axiosInstance.put(`/users/${userId}`, user);
    },
    deleteUserById(userId) {
      return axiosInstance.delete(`/users/${userId}`);
    },
    getOrdersByUserId(userId) {
      return axiosInstance.get(`/users/${userId}/orders`);
    },
  },

  Orders: {
    createOrder(order) {
      return axiosInstance.post('/orders', order);
    },
    updateOrder(orderId, order) {
      return axiosInstance.put(`/orders/${orderId}`, order);
    },
    deleteOrder(orderId) {
      return axiosInstance.delete(`/orders/${orderId}`);
    }
  },

  Products: {
    getProducts() {
      return axiosInstance.get('/products');
    },
    getProduct(id) {
      return axiosInstance.get(`/products/${id}`);
    },
    addProduct(product) {
      return axiosInstance.post('/products', product);
    },
    updateProduct(id, product) {
      return axiosInstance.put(`/products/${id}`, product);
    },
    deleteProduct(id) {
      return axiosInstance.delete(`/products/${id}`);
    }
  },

  Wishlist: {
    getWishlist(userId) {
      return axiosInstance.get(`/users/${userId}/wishlist`);
    },
    addToWishlist(userId, product) {
      return axiosInstance.post(`/users/${userId}/wishlist`, product);
    },
    removeFromWishlist(userId, productId) {
      return axiosInstance.delete(`/users/${userId}/wishlist/${productId}`);
    }
  },

  CreditCards: {
    getCreditCards(userId) {
      return axiosInstance.get(`/users/${userId}/credit-cards`);
    },
    addCreditCard(userId, creditCard) {
      return axiosInstance.post(`/users/${userId}/credit-cards`, creditCard);
    },
    deleteCreditCard(userId, creditCardId) {
      return axiosInstance.delete(`/users/${userId}/credit-cards/${creditCardId}`);
    }
  }
};

export default ApiService;
