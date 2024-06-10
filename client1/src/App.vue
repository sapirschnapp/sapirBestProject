<template>
  <div id="app">
    <nav>
      <router-link
        v-for="route in filteredRoutes"
        :key="route.name"
        :to="route.path"
        class="nav-link"
      >
        {{ route.meta?.title || route.name }}
      </router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'App',
  computed: {
    ...mapGetters(['isAuthenticated']),
    filteredRoutes() {
      return this.$router.options.routes.filter(route => {
        if (route.meta && route.meta.requiresAuth) {
          return this.isAuthenticated;
        }
        return true;
      });
    }
  }
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
  display: flex;
  justify-content: center;
  background-color: #f8f9fa;
}

nav .nav-link {
  font-weight: bold;
  color: #007bff;
  margin: 0 10px;
  text-decoration: none;
}

nav .nav-link.router-link-exact-active {
  color: #42b983;
}
</style>
