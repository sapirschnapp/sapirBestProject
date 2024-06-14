<template>
  <div class="container mt-5">
    <h1 class="mytitle mb-4">Order History</h1>
    <div v-if="orders.length" class="accordion order-history-accordion" id="orderHistoryAccordion">
      <div class="accordion-item mb-3" v-for="order in orders" :key="order.id">
        <h2 class="accordion-header" :id="`heading${order.id}`">
          <button
            class="accordion-button"
            type="button"
            data-bs-toggle="collapse"
            :data-bs-target="`#collapse${order.id}`"
            aria-expanded="true"
            :aria-controls="`collapse${order.id}`"
          >
            <span><strong>Order ID:</strong> {{ order.id }}</span>
            <span class="ms-auto"><strong>Status:</strong> {{ order.status }}</span>
          </button>
        </h2>
        <div
          :id="`collapse${order.id}`"
          class="accordion-collapse collapse"
          :aria-labelledby="`heading${order.id}`"
          data-bs-parent="#orderHistoryAccordion"
        >
          <div class="accordion-body">
            <h5 class="card-title"><strong>Order Date: {{ formatDate(order.orderDate) }}</strong></h5>
            <h5 class="m-1"><span :class="statusBadgeClass(order.status)">{{ order.status }}</span></h5>
            <h6 class="card-title m-1 mr-2 text-end"><strong>Total Price: ₪ {{ order.totalPrice }}</strong></h6>
            <div class="order-items">
              <OrderItem v-for="item in order.orderItems" :key="item.id" :item="item" />
            </div>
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
import { mapGetters } from 'vuex';
import OrderItem from '@/components/OrderItem.vue';

export default {
  name: 'OrderHistory',
  components: {
    OrderItem
  },
  data() {
    return {
      orders: []
    };
  },
  created() {
    this.fetchOrders();
  },
  computed: {
    ...mapGetters(['user']),
  },
  methods: {
    async fetchOrders() {
      try {
        this.orders = (await ApiService.Orders.getOrdersByUserId(this.user.id)).data;
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    },
    formatDate(date) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(date).toLocaleDateString(options);
    },
    statusBadgeClass(status) {
      switch (status) {
        case 'Pending':
          return 'badge bg-warning text-dark';
        case 'Shipped':
          return 'badge bg-info text-white';
        case 'Delivered':
          return 'badge bg-success text-white';
        case 'Cancelled':
          return 'badge bg-danger text-white';
        default:
          return 'badge bg-secondary text-white';
      }
    }
  }
};
</script>

<style scoped>
.mytitle {
  color: #537188;
  font-weight: bold;
  text-shadow: 1px 1px 2px #4d687e;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.accordion-button {
  background-color: #C4DFDF;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.accordion-button:not(.collapsed) {
  background-color: #92c7c7b6;
}

.accordion-button:focus {
  box-shadow: none;
}

.accordion-body {
  background-color: #f8f9fa;
  color: #6c757d;
}
.order-history-accordion {
  overflow-y: auto; 
}
</style>
