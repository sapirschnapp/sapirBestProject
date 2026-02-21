<template>
  <section class="h-100 h-custom min-h-content">
    <div class="container py-5 h-100">
      <div class="row d-flex justify-content-center align-items-center h-100">
        <div class="col">
          <div class="card border-0">
            <div class="card-body p-4">
              <div class="row">
                <div class="col-lg-7">
                  <h5 class="mb-3">
                    <router-link to="/products" class="text-body">
                      <font-awesome-icon icon="long-arrow-alt-left" class="me-2" />Continue shopping
                    </router-link>
                  </h5>
                  <hr>
                  <div class="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <p class="mb-0">You have {{ cart.length }} items in your cart</p>
                    </div>
                  </div>
                  <div v-for="item in cart" :key="item.id" class="card mb-3 shadow-sm border-0">
                    <div class="card-body">
                      <div class="d-flex justify-content-between">
                        <div class="d-flex flex-row align-items-center">
                          <div>
                            <img :src="require(`@/assets/${item.imageUrl}`)" class="img-fluid rounded-3"
                              alt="Shopping item" style="width: 65px;">
                          </div>
                          <div class="ms-3">
                            <p class="fw-bold">{{ item.name }}</p>
                            <p class="text-muted">{{ item.color }}</p>
                            <p>Price per Item: <font-awesome-icon icon="shekel-sign" class="me-1" />{{ item.price }}</p>
                          </div>
                        </div>
                        <div class="d-flex flex-row align-items-center">
                          <button @click="decreaseQuantity(item.id)" class="btn btn-outline-secondary btn-sm">
                            <font-awesome-icon icon="minus" />
                          </button>
                          <span class="mx-2 align-middle">{{ item.quantity }}</span>
                          <button @click="addToCart(item)" class="btn btn-outline-secondary btn-sm">
                            <font-awesome-icon icon="plus" /></button>
                        </div>
                        <div class="d-flex flex-row align-items-center">
                          <div>
                            <h5 class="mb-0"><font-awesome-icon icon="shekel-sign" class="me-1" />{{ item.price *
                              item.quantity }}</h5>
                          </div>
                          <a role="button" @click="removeItem(item)" class="ms-4 text-danger"><font-awesome-icon
                              icon="trash" class="h4" /></a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-lg-5">
                  <div class="card bg-primary text-white rounded-0 border-0">
                    <div class="card-body">
                      <div class="d-flex justify-content-between align-items-center mb-4">
                        <h5 class="mb-0 text-bold">Cart details</h5>
                        <font-awesome-icon icon="shopping-cart" class="h1" />
                      </div>
                      <hr class="my-4">
                      <div class="d-flex justify-content-between mb-4">
                        <p class="mb-2">Total</p>
                        <p class="mb-2"><font-awesome-icon icon="shekel-sign" class="me-1" />{{ cartTotal }}</p>
                      </div>
                      <button type="button" class="btn btn-info btn-block btn-lg" @click="checkout">
                        Checkout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import ApiService from '@/services/api';

export default {
  name: 'ShoppingCart',
  components: {
    FontAwesomeIcon
  },
  computed: {
    ...mapGetters(['user', 'address', 'creditCard', 'cart', 'cartTotal']),
    orderItems() {
      return this.cart.map(product => ({
        productId: product.id,
        quantity: product.quantity,
        price: product.price
      }));
    },
    order() {
      return {
        userId: this.user.id,
        totalPrice: this.cartTotal,
        orderItems: this.orderItems
      }
    }
  },
  methods: {
    ...mapActions(['removeFromCart', 'addToCart', 'decreaseQuantity', 'clearCart']),
    removeItem(item) {
      this.removeFromCart(item.id);
      Swal.fire({
        icon: 'success',
        title: 'Item removed',
        text: `The item "${item.name}" has been removed from your cart.`,
        timer: 2000,
        showConfirmButton: false,
        position: 'bottom-end',
        toast: true,
      });
    },
    formatOrderDate(dateString) {
      return new Date(dateString).toLocaleString();
    },
    async checkout() {
      try {
        if (!this.address[0] || !this.creditCard[0]) {
          Swal.fire({
          icon: 'error',
          title: 'Checkout denied',
          text: `Both address and credit card must be filled in before checkout. Please update them in user profile and try again`,
          position: 'center',
          showCloseButton: true
        });
        } else {
          const orderDetails = (await ApiService.Orders.createOrder(this.order)).data;
        Swal.fire({
          icon: 'success',
          title: 'Checkout successful',
          html: `
         <p>Thank you for your purchase!</p>
         <div style="text-align: left;">
         <p><strong>Order ID:</strong> ${orderDetails.id}</p>
         <p><strong>Order Date:</strong> ${this.formatOrderDate(orderDetails.orderDate)}</p>
         <p><strong>Total Price:</strong> ₪${orderDetails.totalPrice}</p>
         <p><strong>Status:</strong> ${orderDetails.status}</p>
         </div>
        `,
          showConfirmButton: true,
          confirmButtonText: 'OK',
          position: 'center'
        }).then(() => {
          this.$router.push('/products');
        });
        this.clearCart();
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Checkout failed',
          text: `An error occurred during the checkout process. Please try again later.`,
          timer: 2000,
          showConfirmButton: false,
          position: 'center',
          toast: true
        });
      }
    },
    addToCartHandler(product) {
      if (product.stock >= 1) {
        product.stock--;
        this.addToCart(product);
        Swal.fire({
          icon: 'success',
          title: 'Added to Cart',
          text: `Product "${product.name}" added to cart successfully!`,
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Out of Stock',
          text: `Sorry, the product "${product.name}" is out of stock.`,
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
      }
    },
  },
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
  height: 200px;
  width: 100%;
  object-fit: contain;
  background-color: #f8f9fa;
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

.min-h-content {
  min-height: calc(100vh - 200px);
}

input-group {
  display: flex;
  align-items: center;
}

input-group button {
  border-radius: 0;
  padding: 6px 12px;
}

input-group span {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
}

.bg-primary {
  background-color: #4d687e !important;
}


.btn-info {
  background-color: #76c7c0;
  border-color: #76c7c0;
  color: white;
  font-weight: bold;
  padding: 10px 20px;
  width: 100%;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.btn-info:hover {
  transform: scale(1.025);
}

.btn-info:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.text-body {
  color: #4d687e !important;
}
</style>
