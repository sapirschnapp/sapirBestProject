<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Navbar</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavDropdown">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/features">Features</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/pricing">Pricing</router-link>
            </li>
          </ul>
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0" v-if="isLoggedIn">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Subscribers
              </a>
              <ul class="dropdown-menu">
                <li><router-link class="dropdown-item" to="/history-orders">History Orders</router-link></li>
                <li><router-link class="dropdown-item" to="/profile">Profile</router-link></li>
                <li><router-link class="dropdown-item" to="/wishlist">Wishlist</router-link></li>
              </ul>
            </li>
          </ul>
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            <li class="nav-item" v-if="!isLoggedIn">
              <router-link class="nav-link" to="/login">Login</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </template>
  
  <script>
  import { mapGetters } from 'vuex';
  
  export default {
    computed: {
      ...mapGetters(['user']),
      isLoggedIn() {
        return this.user !== null;
      }
    }
  };
  </script>
  
  <style>
  /* הוסף את הסגנונות המותאמים שלך כאן */
  .bg-body-tertiary {
    background-color: #BED7DC !important;
  }
  </style>
  