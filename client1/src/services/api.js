import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
});

export default {
  getProducts() {
    return apiClient.get('/products');
  },
  getProduct(id) {
    return apiClient.get(`/products/${id}`);
  },
  addProduct(product) {
    return apiClient.post('/products', product);
  },
  updateProduct(id, product) {
    return apiClient.put(`/products/${id}`, product);
  },
  deleteProduct(id) {
    return apiClient.delete(`/products/${id}`);
  },
  login(credentials) {
    return apiClient.post('/login', credentials);
  },
  register(user) {
    return apiClient.post('/register', user);
  },
  getWishlist(userId) {
    return apiClient.get(`/users/${userId}/wishlist`);
  },
  addToWishlist(userId, product) {
    return apiClient.post(`/users/${userId}/wishlist`, product);
  },
  removeFromWishlist(userId, productId) {
    return apiClient.delete(`/users/${userId}/wishlist/${productId}`);
  }
};
