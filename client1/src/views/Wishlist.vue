<template>
  <div class="container mt-5">
    <h1 class="wishlist-title mb-4"><B>My Wishlist</B></h1>
    <h4 class="wishlist-subtitle mb-4">Total: {{ wishlist.length }} items</h4>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col" v-for="product in wishlist" :key="product.id">
        <div class="card h-100">
          <button class="btn btn-link text-danger p-0 remove-btn" @click="removeFromWishlistHandler(product.id)">
            <font-awesome-icon icon="times" />
          </button>
          <img :src="require(`@/assets/${product.imageUrl}`)" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title mb-3">{{ product.name }}</h5>
            <p class="card-text"><strong>Price: <font-awesome-icon icon="shekel-sign" class="me-1" />{{ product.price }}</strong></p>
            <p class="card-text"><strong>Category: {{ product.categoryName || 'No Category' }}</strong></p>
            <button class="btn btn-primary w-100" @click="moveToBagHandler(product)">Move to Bag</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import Swal from 'sweetalert2';

export default {
  name: 'Wishlist',
  components: {
    FontAwesomeIcon
  },
  computed: {
    ...mapGetters(['wishlist']),
  },
  methods: {
    ...mapActions(['removeFromWishlist', 'addToCart']),
    removeFromWishlistHandler(productId) {
      this.removeFromWishlist(productId);
      Swal.fire({
        icon: 'info',
        title: 'Removed from Wishlist',
        text: `Product removed from wishlist!`,
        timer: 2000,
        showConfirmButton: false,
        position: 'bottom-end',
        toast: true
      });
    },
    moveToBagHandler(product) {
      this.addToCart(product);
      this.removeFromWishlistHandler(product.id);
      Swal.fire({
        icon: 'success',
        title: 'Moved to Bag',
        text: `Product moved to bag!`,
        timer: 2000,
        showConfirmButton: false,
        position: 'bottom-end',
        toast: true
      });
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.wishlist-title {
  color: #537188; 
  font-weight: bold;
  text-shadow: 1px 1px 2px #4d687e;
}

.wishlist-subtitle {
  color: #537188;
  text-shadow: 1px 1px 2px #4d687e;
}

.card {
  border: 1px solid #e3e3e3;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
  background-color: #fff;
  position: relative;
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

.btn-primary {
  background-color: #4d687e;
  border-color: #4d687e;
}

.btn-link.remove-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 1.5rem;
  color: #ff4d4d;
}

@media (max-width: 768px) {
  .row-cols-md-3 {
    flex-direction: column;
  }
}
</style>
