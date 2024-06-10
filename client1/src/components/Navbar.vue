<template>
  <nav class="navbar navbar-expand-lg" style="background-color: #C4DFDF;">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">
        <img src="../assets/image-Photoroom.png" alt="Bootstrap" width="15" height="35"
          class="d-inline-block align-text-top">
        <a class="navbar-brand"
          href="https://www.amazon.com/Owala-FreeSip-Insulated-Stainless-BPA-Free/dp/B0C59CZHH1?th=1"
          style="color: #537188; font-weight: bold; text-shadow: 1px 1px 2px #4d687e;">
          Owala
        </a>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li v-for="route in publicRoutes" :key="route.name" class="nav-item">
            <router-link class="nav-link" :to="route.path" :class="{ 'active-link': isActive(route.path) }" active-class="active">{{ route.name }}</router-link>
          </li>
          <li v-if="!isLoggedIn" class="nav-item">
            <router-link class="nav-link" to="/login" active-class="active">Login</router-link>
          </li>
          <li v-if="isLoggedIn" class="nav-item dropdown" :class="{ 'active-link': isActive(subscriberRoutes) }">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Subscribers
            </a>
            <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
              <li v-for="route in subscriberRoutes" :key="route.name">
                <router-link class="dropdown-item" :to="route.path" active-class="active">{{ route.name }}</router-link>
              </li>
              <li>
                <hr class="dropdown-divider">
              </li>
              <li>
                <button class="btn btn-link dropdown-item" @click="logout">Logout</button>
              </li>
            </ul>
          </li>
        </ul>
        <div class="cart-container ms-auto">
          <router-link to="/cart" class="nav-link">
            <span class="cart-count">{{ cartItemCount }}</span>
            <font-awesome-icon icon="shopping-cart" />
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';

library.add(faShoppingCart);

export default {
  components: {
    FontAwesomeIcon
  },
  computed: {
    ...mapGetters(['user', 'cartItemCount']),
    isLoggedIn() {
      return this.user !== null;
    },
    publicRoutes() {
      return [
        { path: '/', name: 'Home' },
        { path: '/products', name: 'Products' },
        { path: '/register', name: 'Register' }
      ];
    },
    subscriberRoutes() {
      return [
        { path: '/history-orders', name: 'HistoryOrders' },
        { path: '/profile', name: 'Profile' },
        { path: '/wishlist', name: 'Wishlist' }
      ];
    }
  },
  methods: {
    ...mapActions(['logoutUser']),
    logout() {
      this.logoutUser();
      this.$router.push('/');
    },
    isActive(path) {
      return this.$route.path === path;
    }
  }
};
</script>

<style>
.navbar {
  height: 70px; 
}

.navbar-nav .nav-link {
  color: #537188;
  font-weight: bold;
}

.navbar-nav .nav-link.active {
  font-weight: bold;
  color: #fff !important;
  background-color: #537188; 
  border-radius: 10px; 
}

.navbar-nav .nav-link.active::after {
  content: '';
  display: block;
  width: 100%;
  height: 2px;
}

.cart-container {
  display: flex;
  align-items: center;
  position: absolute;
  margin-right: 35px;
  right: 15px;
}

.cart-container .cart-count {
  margin-left: 5px;
  color: white;
  border-radius: 50%;
  padding: 0 9px;
  font-weight: bold;
}

.navbar-brand {
  color: #537188;
  font-weight: bold;
  text-shadow: 1px 1px 2px #4d687e;
}

.cart-container .nav-link {
  font-size: 1.5em; 
}

</style>
