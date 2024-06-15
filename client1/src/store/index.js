import { createStore } from 'vuex';

const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
const savedUser = JSON.parse(localStorage.getItem('user')) || {};
const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

export default createStore({
  state: {
    cart: savedCart,
    user: savedUser,
    wishlist: savedWishlist,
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
    ADD_TO_WISHLIST(state, product) {
      state.wishlist.push(product);
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    REMOVE_FROM_WISHLIST(state, productId) {
      state.wishlist = state.wishlist.filter(product => product.id !== productId);
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    SET_WISHLIST(state, wishlist) {
      state.wishlist = wishlist;
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));

    },
    SET_USER(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    LOGOUT_USER(state) {
      state.user = {};
      state.wishlist = [];
      state.cart = [];
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      localStorage.removeItem('token');
      localStorage.removeItem('wishlist');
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
    addToWishlist({ commit }, product) {
      commit('ADD_TO_WISHLIST', product);
    },
    removeFromWishlist({ commit }, productId) {
      commit('REMOVE_FROM_WISHLIST', productId);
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
    cart: state => state.cart,
    cartItemCount: state => state.cart.reduce((count, product) => count + product.quantity, 0),
    address: state => state.user.address,
    creditCard: state => state.user.creditCard,
    wishlist: state => state.wishlist,
  }
});
