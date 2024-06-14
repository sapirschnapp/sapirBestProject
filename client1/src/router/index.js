// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Products from "../views/Products.vue";
import Cart from "../views/Cart.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import HistoryOrders from "../views/HistoryOrders.vue";
import Profile from "../views/Profile.vue";
import Wishlist from "../views/Wishlist.vue";
import Contact from "../views/Contact.vue";
import ProductDetails from "../views/ProductDetails.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/products", name: "Products", component: Products },
  { path: "/cart", name: "Cart", component: Cart },
  { path: "/login", name: "Login", component: Login },
  { path: "/register", name: "Register", component: Register },
  { path: "/history-orders", name: "HistoryOrders", component: HistoryOrders },
  { path: "/profile", name: "Profile", component: Profile },
  { path: "/wishlist", name: "Wishlist", component: Wishlist },
  { path: "/contact", name: "Contact", component: Contact },
  {
    path: "/product-details/:id",
    name: "ProductDetails",
    component: ProductDetails,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
