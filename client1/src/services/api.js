import axiosInstance from "@/services/axiosInstance.js";

const ApiService = {
  Users: {
    login(loginDetails) {
      return axiosInstance.post("/users/login", loginDetails);
    },
    register(user) {
      return axiosInstance.post("/users/register", user);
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
  },

  Orders: {
    createOrder(order) {
      return axiosInstance.post("/orders", order);
    },
    updateOrder(orderId, order) {
      return axiosInstance.put(`/orders/${orderId}`, order);
    },
    deleteOrder(orderId) {
      return axiosInstance.delete(`/orders/${orderId}`);
    },
    getOrdersByUserId(userId) {
      return axiosInstance.get(`/orders/by/${userId}`);
    },
  },

  Products: {
    getProducts() {
      return axiosInstance.get("/products");
    },
    getProductById(id) {
      return axiosInstance.get(`/products/${id}`);
    },
    addProduct(product) {
      return axiosInstance.post("/products", product);
    },
    updateProduct(id, product) {
      return axiosInstance.put(`/products/${id}`, product);
    },
    deleteProduct(id) {
      return axiosInstance.delete(`/products/${id}`);
    },
    getProductsCategory() {
      return axiosInstance.get("/products/categories");
    },
  },

  Wishlist: {
    getWishlist(userId) {
      return axiosInstance.get(`/users/${userId}/wishlist`);
    },
    addToWishlist(userId, productId) {
      return axiosInstance.post(`/users/${userId}/wishlist`, productId);
    },
    removeFromWishlist(userId, productId) {
      return axiosInstance.delete(`/users/${userId}/wishlist/${productId}`);
    },
  },

  CreditCards: {
    getCreditCards(userId) {
      return axiosInstance.get(`/users/${userId}/credit-cards`);
    },
    addCreditCard(userId, creditCard) {
      return axiosInstance.post(`/users/${userId}/credit-cards`, creditCard);
    },
    deleteCreditCard(creditCardId) {
      return axiosInstance.delete(`/users/${creditCardId}/credit-cards`);
    },
    updateCreditCard(userId, creditCardId, creditCard) {
      return axiosInstance.put(`/users/${userId}/credit-cards/${creditCardId}`, creditCard);
    },
  },
  Addresses: {
    getAddresses(userId) {
      return axiosInstance.get(`/users/${userId}/addresses`);
    },
    addAddress(userId, address) {
      return axiosInstance.post(`/users/${userId}/addresses`, address);
    },
    updateAddress(userId, addressId, address) {
      return axiosInstance.put(`/users/${userId}/addresses/${addressId}`, address);
    },
    deleteAddress(userId, addressId) {
      return axiosInstance.delete(`/users/${userId}/addresses/${addressId}`);
    },
  },
};

export default ApiService;
