<template>
    <div class="card h-100">
      <img :src="require(`@/assets/${product.imageUrl}`)" class="card-img-top">
      <div class="card-body">
        <h5 class="card-title">{{ product.name || 'No Name' }}</h5>
        <p class="card-text">{{ product.description || 'No Description' }}</p>
        <p class="card-text"><strong>Price: {{ product.price || 'N/A' }}</strong></p>
        <p class="card-text"><strong>Category: {{ product.categoryName || 'No Category' }}</strong></p>
        <p class="card-text"><strong>Color: {{ product.color || 'No Color' }}</strong></p>
        <p class="card-text"><strong>Size: {{ product.size || 'No Size' }}</strong></p>
        <p class="card-text"><strong>Stock: {{ product.stock || 0 }}</strong></p>
        <div class="d-flex justify-content-between align-items-center">
          <button
            :disabled="product.stock === 0"
            class="btn"
            :class="product.stock > 0 ? 'btn-primary' : 'btn-danger'"
            @click="$emit('add-to-cart', product)"
          >
            {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
          </button>
          <font-awesome-icon
            :icon="['fas', 'heart']"
            class="wishlist-icon"
            @click="$emit('toggle-wishlist', product)"
            :class="{ 'in-wishlist': isInWishlist(product.id) }"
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
      },
      wishlist: {
        type: Array,
        required: true
      }
    },
    methods: {
      isInWishlist(productId) {
        return this.wishlist.some(product => product.id === productId);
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
    height: 200px; /* גובה התמונה */
    width: 100%; /* רוחב התמונה */
    object-fit: contain; /* מתאים את התמונה לשטח הנתון */
    background-color: #f8f9fa; /* צבע רקע במידת הצורך */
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
  