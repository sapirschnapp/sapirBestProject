import { createStore } from 'vuex';

const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
const savedUser = JSON.parse(localStorage.getItem('user')) || null;

export default createStore({
  state: {
    cart: savedCart,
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
    }
  },
  getters: {
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce((total, item) => total + item.price, 0),
    user: state => state.user,
    isAuthenticated: state => !!state.user
  }
});
