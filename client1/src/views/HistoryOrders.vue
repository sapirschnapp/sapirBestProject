<template>
  <div class="container mt-5">
    <h2 class="text-center mb-4" style="color: #537188;">Order History</h2>
    <div v-if="orders.length" class="accordion" id="orderHistoryAccordion">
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
          :class="{ show: orders[0].id === order.id }"
          :aria-labelledby="`heading${order.id}`"
          data-bs-parent="#orderHistoryAccordion"
        >
          <div class="accordion-body">
            <h5 class="card-title">Order Date: {{ formatDate(order.orderDate) }}</h5>
            <p class="card-text"><strong>Total Price:</strong> ₪{{ order.totalPrice }}</p>
            <div class="d-flex justify-content-end mb-3">
              <button class="btn btn-outline-primary me-2" @click="viewOrder(order.id)">View Order</button>
              <button class="btn btn-outline-secondary" @click="viewInvoice(order.id)">View Invoice</button>
            </div>
            <div class="order-items">
              <div class="order-item d-flex mb-3" v-for="item in order.orderItems" :key="item.productId">
                <div>
                  <img :src="item.imageUrl" alt="Product Image" class="img-fluid rounded" style="width: 100px;">
                </div>
                <div class="ms-3">
                  <h6>{{ item.name }}</h6>
                  <p>{{ item.description }}</p>
                  <p><strong>Price:</strong> ₪{{ item.price }}</p>
                  <p><strong>Quantity:</strong> {{ item.quantity }}</p>
                  <div>
                    <span class="badge bg-success me-2">Delivered</span>
                    <button class="btn btn-link p-0">View Product</button>
                    <button class="btn btn-link p-0">Buy Again</button>
                  </div>
                </div>
              </div>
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
import { mapGetters} from 'vuex';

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
    viewOrder(orderId) {
      // פונקציה לצפייה בהזמנה
      console.log(`Viewing order ${orderId}`);
    },
    viewInvoice(orderId) {
      // פונקציה לצפייה בחשבונית
      console.log(`Viewing invoice for order ${orderId}`);
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.accordion-button {
  background-color: #537188;
  color: white;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.accordion-button:not(.collapsed) {
  background-color: #435a6f;
}

.accordion-button:focus {
  box-shadow: none;
}

.accordion-body {
  background-color: #f8f9fa;
  color: #6c757d;
}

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

.btn-outline-primary {
  color: #537188;
  border-color: #537188;
}

.btn-outline-primary:hover {
  background-color: #537188;
  color: white;
}

.btn-outline-secondary {
  color: #76c7c0;
  border-color: #76c7c0;
}

.btn-outline-secondary:hover {
  background-color: #76c7c0;
  color: white;
}
</style>
