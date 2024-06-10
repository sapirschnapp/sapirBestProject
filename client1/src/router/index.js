import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Features from '../views/Features.vue';
import Pricing from '../views/Pricing.vue';
import HistoryOrders from '../views/HistoryOrders.vue';
import Profile from '../views/Profile.vue';
import Wishlist from '../views/Wishlist.vue';
import Login from '../views/Login.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/features', name: 'Features', component: Features },
  { path: '/pricing', name: 'Pricing', component: Pricing },
  { path: '/history-orders', name: 'HistoryOrders', component: HistoryOrders },
  { path: '/profile', name: 'Profile', component: Profile },
  { path: '/wishlist', name: 'Wishlist', component: Wishlist },
  { path: '/login', name: 'Login', component: Login }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

export default router;
