<template>
  <div class="container mt-5">
    <h2 class="text-center mb-4" style="color: #537188;">Wishlist</h2>
    <div v-if="!isLoggedIn" class="alert alert-warning text-center">
      Please log in to add items to your wishlist.
    </div>
    <div v-else>
      <div v-if="wishlist.length" class="row row-cols-1 row-cols-md-3 g-4">
        <div class="col" v-for="item in wishlist" :key="item.id">
          <div class="card h-100">
            <img :src="item.image" class="card-img-top" :alt="item.title">
            <div class="card-body">
              <h5 class="card-title">{{ item.title }}</h5>
              <p class="card-text">{{ item.description }}</p>
              <p class="card-text"><strong>Price:</strong> ${{ item.price }}</p>
            </div>
            <div class="card-footer d-flex justify-content-between align-items-center">
              <button class="btn btn-danger" @click="removeFromWishlist(item.id)">Remove</button>
              <font-awesome-icon :icon="['fas', 'heart']" class="wishlist-icon" />
            </div>
          </div>
        </div>
      </div>
      <div v-else class="alert alert-info text-center">
        Your wishlist is empty.
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import ApiService from '@/services/api';

export default {
  name: 'Wishlist',
  components: {
    FontAwesomeIcon
  },
  data() {
    return {
      wishlist: []
    };
  },
  computed: {
    ...mapGetters(['user']),
    isLoggedIn() {
      return this.user && Object.keys(this.user).length !== 0;
    }
  },
  created() {
    this.fetchWishlist();
  },
  methods: {
    async fetchWishlist() {
      if (this.isLoggedIn) {
        try {
          const response = await ApiService.Users.getWishlist();
          this.wishlist = response.data.wishlist;
        } catch (error) {
          console.error('Error fetching wishlist:', error);
        }
      }
    },
    async removeFromWishlist(itemId) {
      try {
        await ApiService.Users.removeFromWishlist(itemId);
        this.wishlist = this.wishlist.filter(item => item.id !== itemId);
      } catch (error) {
        console.error('Error removing item from wishlist:', error);
      }
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 1200px;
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

.card-body {
  text-align: center;
}

.card-title {
  color: #4d687e;
}

.card-text {
  color: #6c757d;
}

.btn-danger {
  background-color: #dc3545;
  border-color: #dc3545;
  width: 100%;
  font-size: 1.1rem;
  font-weight: bold;
}

.btn-danger:hover {
  background-color: #c82333;
  border-color: #bd2130;
}

.alert-warning {
  background-color: #fff3cd;
  border-color: #ffeeba;
  color: #856404;
}

.alert-info {
  background-color: #d1ecf1;
  border-color: #bee5eb;
  color: #0c5460;
}

.wishlist-icon {
  color: #dc3545;
  font-size: 1.5rem;
}
</style>
