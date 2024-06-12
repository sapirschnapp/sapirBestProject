<template>
    <div class="card h-100">
      <img :src="product.image" class="card-img-top" :alt="product.title">
      <div class="card-body">
        <h5 class="card-title">{{ product.title }}</h5>
        <p class="card-text">{{ product.description }}</p>
        <p class="card-text"><strong>Price: {{ product.price }}</strong></p>
        <p class="card-text"><strong>Category: {{ product.category }}</strong></p>
        <p class="card-text"><strong>Added: {{ product.addedAgo }}</strong></p>
        <div class="d-flex justify-content-between align-items-center">
          <button
            :disabled="!product.inStock"
            class="btn"
            :class="product.inStock ? 'btn-primary' : 'btn-danger'"
            @click="$emit('add-to-cart', product)"
          >
            {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
          </button>
          <font-awesome-icon
            :icon="['fas', 'heart']"
            class="wishlist-icon"
            @click="toggleWishlist"
            :class="{ 'in-wishlist': isInWishlist }"
          />
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'ProductCard',
    props: {
      product: {
        type: Object,
        required: true
      }
    },
    data() {
      return {
        isInWishlist: false
      };
    },
    methods: {
      toggleWishlist() {
        this.isInWishlist = !this.isInWishlist;
        this.$emit('toggle-wishlist', this.product);
      }
    }
  };
  </script>
  
  <style scoped>
  .card {
    border: 1px solid #e3e3e3;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease-in-out;
  }
  
  .card:hover {
    transform: translateY(-10px);
  }
  
  .card-img-top {
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
  }
  
  .card-title {
    color: #4d687e;
    font-weight: bold;
  }
  
  .card-text {
    color: #6c757d;
  }
  
  .wishlist-icon {
    font-size: 1.5rem;
    cursor: pointer;
    color: #ccc;
  }
  
  .wishlist-icon.in-wishlist {
    color: #ff4d4d;
  }
  
  .btn-primary {
    background-color: #4d687e;
    border-color: #4d687e;
  }
  
  .btn-danger:disabled {
    background-color: #ff4d4d;
    border-color: #ff4d4d;
  }
  </style>
  