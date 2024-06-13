<template>
  <div class="container mt-5">
    <h2 class="text-center mb-4" style="color: #537188;">Shopping Bag</h2>
    <table class="table">
      <thead>
        <tr>
          <th scope="col"></th>
          <th scope="col">Product</th>
          <th scope="col">Quantity</th>
          <th scope="col">Price</th>
          <th scope="col"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in cart" :key="product.id">
          <td>
            <img :src="require(`@/assets/${product.imageUrl}`)" alt="product.name" class="img-thumbnail" style="width: 100px;">
          </td>
          <td>
            <div class="card-body">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text">{{ product.color }}</p>
            </div>
          </td>
          <td>
            <div class="d-flex align-items-center">
              <button class="btn btn-outline-secondary btn-sm" @click="decreaseQuantity(product.id)">-</button>
              <span class="mx-2">{{ product.quantity }}</span>
              <button class="btn btn-outline-secondary btn-sm" @click="addToCart(product)">+</button>
            </div>
          </td>
          <td><strong>${{ (product.price * product.quantity).toFixed(2) }}</strong></td>
          <td class="text-end">
            <button class="btn btn-outline-danger btn-sm" @click="removeFromCart(product.id)">
              <font-awesome-icon :icon="['fas', 'times']" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="text-end mt-4">
      <h4>Total: ${{ cartTotal.toFixed(2) }}</h4>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

export default {
  name: 'ShoppingCart',
  components: {
    FontAwesomeIcon
  },
  computed: {
    ...mapGetters(['user', 'cart', 'cartTotal']),
  },
  methods: {
    ...mapActions(['removeFromCart', 'addToCart', 'decreaseQuantity']),
  }
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.table {
  border-collapse: separate;
  border-spacing: 0 15px;
}

.table th, .table td {
  vertical-align: middle;
}

.table img {
  max-width: 100px;
  height: auto;
}

.card-body {
  padding: 0;
}

.btn {
  min-width: 36px;
  padding: 6px;
}

.btn-outline-secondary {
  border-color: #537188;
  color: #537188;
}

.btn-outline-secondary:hover {
  background-color: #537188;
  color: #fff;
}

.btn-outline-danger {
  border-color: #dc3545;
  color: #dc3545;
}

.btn-outline-danger:hover {
  background-color: #dc3545;
  color: #fff;
}
</style>
