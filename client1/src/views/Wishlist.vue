<template>
    <div>
      <h1>Wishlist</h1>
      <ul>
        <li v-for="product in wishlist" :key="product.id">
          {{ product.name }}
          <button @click="removeFromWishlist(product.id)">Remove</button>
        </li>
      </ul>
      <div v-if="!isLoggedIn">
        <p>Please log in to add items to your wishlist.</p>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  import { mapGetters } from 'vuex';
  
  export default {
    name: 'Wishlist',
    data() {
      return {
        wishlist: []
      };
    },
    computed: {
      ...mapGetters(['user', 'isAuthenticated']),
      isLoggedIn() {
        return this.isAuthenticated;
      }
    },
    methods: {
      async fetchWishlist() {
        try {
          if (this.isLoggedIn) {
            const response = await axios.get(`/api/users/${this.user.id}/wishlist`);
            this.wishlist = response.data;
          }
        } catch (error) {
          console.error('Error fetching wishlist:', error);
        }
      },
      async addToWishlist(product) {
        try {
          if (this.isLoggedIn) {
            await axios.post(`/api/users/${this.user.id}/wishlist`, { productId: product.id });
            this.fetchWishlist();  // רענון ה-wishlist
          } else {
            console.warn('User not logged in.');
          }
        } catch (error) {
          console.error('Error adding to wishlist:', error);
        }
      },
      async removeFromWishlist(productId) {
        try {
          if (this.isLoggedIn) {
            await axios.delete(`/api/users/${this.user.id}/wishlist/${productId}`);
            this.fetchWishlist();  // רענון ה-wishlist
          } else {
            console.warn('User not logged in.');
          }
        } catch (error) {
          console.error('Error removing from wishlist:', error);
        }
      }
    },
    created() {
      this.fetchWishlist();
    }
  }
  </script>
  
  <style scoped>
  /* הוסף CSS לפי הצורך */
  </style>
  