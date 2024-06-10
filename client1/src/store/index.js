import { createStore } from 'vuex';

const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
const savedUser = JSON.parse(localStorage.getItem('user')) || null;

export default createStore({
  state: {
    cart: savedCart,
    wishlist: [],
    user: savedUser
  },
  mutations: {
    ADD_TO_CART(state, product) {
      state.cart.push(product);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    SET_USER(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    LOGOUT_USER(state) {
      state.user = null;
      localStorage.removeItem('user');
    },
    ADD_TO_WISHLIST(state, product) {
      state.wishlist.push(product);
    },
    REMOVE_FROM_WISHLIST(state, productId) {
      state.wishlist = state.wishlist.filter(item => item.id !== productId);
    }
  },
  actions: {
    addToCart({ commit }, product) {
      commit('ADD_TO_CART', product);
    },
    removeFromCart({ commit }, productId) {
      commit('REMOVE_FROM_CART', productId);
    },
    setUser({ commit }, user) {
      commit('SET_USER', user);
    },
    logoutUser({ commit }) {
      commit('LOGOUT_USER');
    },
    addToWishlist({ commit }, product) {
      commit('ADD_TO_WISHLIST', product);
    },
    removeFromWishlist({ commit }, productId) {
      commit('REMOVE_FROM_WISHLIST', productId);
    }
  },
  getters: {
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce((total, item) => total + item.price, 0),
    wishlistItems: state => state.wishlist,
    user: state => state.user,
    isAuthenticated: state => !!state.user
  }
});
