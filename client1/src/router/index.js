import { createRouter, createWebHistory } from "vue-router";
import Products from "@/views/Products.vue";
import Cart from "@/views/Cart.vue";
import HistoryOrders from "@/views/HistoryOrders.vue";
import Login from "@/views/Login.vue";
import Register from "@/views/Register.vue";
import Wishlist from "@/views/Wishlist.vue";

const routes = [
  { path: "/", name: "Products", component: Products },
  { path: "/cart", name: "Cart", component: Cart },
  { path: "/history-orders", name: "HistoryOrders", component: HistoryOrders },
  { path: "/login", name: "Login", component: Login },
  { path: "/register", name: "Register", component: Register },
  { path: "/wishlist", name: "Wishlist", component: Wishlist },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
