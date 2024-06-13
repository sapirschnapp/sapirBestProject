import { createStore } from 'vuex';

const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
const savedUser = JSON.parse(localStorage.getItem('user') || '{}');

export default createStore({
  state: {
    cart: savedCart,
    user: savedUser,
    wishlist: [],
  },
  mutations: {
    ADD_TO_CART(state, product) {
      const productInCart = state.cart.find(p => p.id === product.id);
      if (productInCart) {
        productInCart.quantity += 1;
      } else {
        state.cart.push({ ...product, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(product => product.id !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    DECREASE_QUANTITY(state, productId) {
      const productInCart = state.cart.find(product => product.id === productId);
      if (productInCart) {
        if (productInCart.quantity > 1) {
          productInCart.quantity -= 1;
        } else {
          state.cart = state.cart.filter(product => product.id !== productId);
        }
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    SET_WISHLIST(state, wishlist) {
      state.wishlist = wishlist;
    },
    SET_USER(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    LOGOUT_USER(state) {
      state.user = {};
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
    CLEAR_CART(state) {
      state.cart = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
  },
  actions: {
    addToCart({ commit }, product) {
      commit('ADD_TO_CART', product);
    },
    removeFromCart({ commit }, productId) {
      commit('REMOVE_FROM_CART', productId);
    },
    decreaseQuantity({ commit }, productId) {
      commit('DECREASE_QUANTITY', productId);
    },
    setWishlist({ commit }, wishlist) {
      commit('SET_WISHLIST', wishlist);
    },
    setUser({ commit }, user) {
      commit('SET_USER', user);
    },
    logoutUser({ commit }) {
      commit('LOGOUT_USER');
    },
    clearCart({ commit }) {
      commit('CLEAR_CART');
    },
  },
  getters: {
    cartTotal: state => state.cart.reduce((total, product) => total + product.price * product.quantity, 0),
    user: state => state.user,
    cartItemCount: state => state.cart.length,
    wishlist: state => state.wishlist,
    
  }
});
