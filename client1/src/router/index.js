import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Products from '@/views/Products.vue';
import Cart from '@/views/Cart.vue';
import Wishlist from '@/views/Wishlist.vue';
import HistoryOrders from '@/views/HistoryOrders.vue';
import Profile from '@/views/Profile.vue';
import Login from '@/views/Login.vue';
import Register from '@/views/Register.vue';

const routes = [
  { path: '/', name: 'Home', component: Home, meta: { title: 'Home' } },
  { path: '/products', name: 'Products', component: Products, meta: { title: 'Products' } },
  { path: '/cart', name: 'Cart', component: Cart, meta: { title: 'Cart' } },
  { path: '/wishlist', name: 'Wishlist', component: Wishlist, meta: { title: 'Wishlist', requiresAuth: true } },
  { path: '/history-orders', name: 'HistoryOrders', component: HistoryOrders, meta: { title: 'History Orders', requiresAuth: true } },
  { path: '/profile', name: 'Profile', component: Profile, meta: { title: 'Profile', requiresAuth: true } },
  { path: '/login', name: 'Login', component: Login, meta: { title: 'Login' } },
  { path: '/register', name: 'Register', component: Register, meta: { title: 'Register' } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
