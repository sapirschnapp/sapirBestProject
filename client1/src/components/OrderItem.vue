<template>
    <div class="order-item d-flex align-items-center mb-3">
      <div class="product-image">
        <img v-if="product.imageUrl" :src="require(`@/assets/${product.imageUrl}`)" alt="Product Image" class="img-fluid rounded">
        <img v-else src="../assets/blueOwala.png" alt="Product Image" class="img-fluid rounded">
      </div>
      <div class="ms-3 product-details flex-grow-1">
        <h6 class="product-name">{{ product.name }}</h6>
        <p><strong>Price:</strong> ₪{{ item.price }}</p>
        <p><strong>Quantity:</strong> {{ item.quantity }}</p>
      </div>
      <div class="mr-5">
        <button class="mybtn btn-sm rounded-pill" @click="buyAgain(item.id)">Buy Again</button>
      </div>
    </div>
  </template>
  
  <script>
  import ApiService from '@/services/api';
  
  export default {
    name: 'OrderItem',
    props: {
      item: {
        type: Object,
        required: true
      }
    },
    data() {
      return {
        product: {},
      };
    },
    async created() {
      try {
        this.product = (await ApiService.Products.getProductById(this.item.id)).data;
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    },
    methods: {
      buyAgain(productId) {
        // פונקציה לקניית המוצר שוב
        console.log(`Buying product ${productId} again`);
      }
    }
  };
  </script>
  
  <style scoped>
  .order-item {
    padding: 10px;
    border: 1px solid #e3e3e3;
    border-radius: 10px;
    background-color: #fff;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .order-item:not(:last-child) {
    margin-bottom: 15px;
  }
  
  .product-image img {
    max-width: 100px;
  }
  
  .product-details {
    flex-grow: 1;
  }
  
  .product-name {
    font-size: 1.25rem;
    font-weight: bold;
    color: #4d687e; 
    margin-bottom: 0.5rem;
  }
  
  .order-item p {
    margin-bottom: 0.5rem;
  }

  </style>
  