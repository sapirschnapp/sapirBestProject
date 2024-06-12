<template>
  <div class="container mt-5">
    <h2 class="text-center mb-4" style="color: #537188;">Order History</h2>
    <div v-if="orders.length" class="row row-cols-1 g-4">
      <div class="col" v-for="order in orders" :key="order.id">
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center" :class="statusClass(order.status)">
            <span><strong>Order ID:</strong> {{ order.id }}</span>
            <span><strong>Status:</strong> {{ order.status }}</span>
          </div>
          <div class="card-body">
            <h5 class="card-title">Order Date: {{ formatDate(order.orderDate) }}</h5>
            <p class="card-text"><strong>Total Price:</strong> ${{ order.totalPrice }}</p>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="alert alert-info text-center">
      No orders found.
    </div>
  </div>
</template>

<script>
import ApiService from '@/services/api';

export default {
  name: 'OrderHistory',
  data() {
    return {
      orders: []
    };
  },
  created() {
    this.fetchOrders();
  },
  methods: {
    async fetchOrders() {
      try {
        const userId = 2; // Replace with dynamic user ID if necessary
        const response = await ApiService.Users.getOrders(userId);
        this.orders = response.data.orders;
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    },
    formatDate(date) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(date).toLocaleDateString(undefined, options);
    },
    statusClass(status) {
      switch (status) {
        case 'Pending':
          return 'bg-warning text-dark';
        case 'Shipped':
          return 'bg-info text-white';
        case 'Delivered':
          return 'bg-success text-white';
        case 'Cancelled':
          return 'bg-danger text-white';
        default:
          return 'bg-secondary text-white';
      }
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
}

.card {
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
}

.card:hover {
  transform: translateY(-5px);
}

.card-header {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.card-title {
  color: #4d687e;
}

.card-text {
  color: #6c757d;
}
</style>
