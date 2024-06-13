<template>
  <div class="container mt-5">
    <div class="row mb-3 justify-content-center">
      <div class="col-md-8 d-flex align-items-center">
        <input
          type="text"
          class="form-control search-bar"
          v-model="searchQuery"
          placeholder="Search products by name"
          @input="filterProducts"
        />
        <font-awesome-icon icon="search" class="ms-2 search-icon" />
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-md-3">
        <select class="form-select form-select-sm mb-2" v-model="sortOption" @change="sortProducts">
          <option value="">Sort by</option>
          <option value="priceLowToHigh">Price: Low to High</option>
          <option value="priceHighToLow">Price: High to Low</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
        <select class="form-select form-select-sm" v-model="selectedCategory" @change="filterProducts">
          <option value="">All Categories</option>
          <option v-for="category in categories" :key="category.id" :value="category.name">
            {{ category.name }}
          </option>
        </select>
      </div>
    </div>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col" v-for="product in filteredProducts" :key="product.id">
        <ProductCard :product="product" :wishlist="wishlist" @add-to-cart="addToCartHandler" @toggle-wishlist="toggleWishlistHandler" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ApiService from '@/services/api';
import ProductCard from '@/components/ProductCard.vue';
import Swal from 'sweetalert2';

export default {
  name: 'Products',
  components: {
    ProductCard
  },
  data() {
    return {
      products: [],
      searchQuery: '',
      sortOption: '',
      selectedCategory: '',
      filteredProducts: [],
      categories: []
    };
  },
  created() {
    this.fetchProducts();
    this.fetchCategories();
  },
  computed: {
    ...mapGetters(['user', 'wishlist']),
  },
  methods: {
    ...mapActions(['addToCart', 'addToWishlist', 'removeFromWishlist']),
    async fetchProducts() {
      try {
        this.products = (await ApiService.Products.getProducts()).data;
        this.filteredProducts = this.products;
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    },
    async fetchCategories() {
      try {
        this.categories = (await ApiService.Products.getProductsCategory()).data;
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    },
    filterProducts() {
      this.filteredProducts = this.products
        .filter(product =>
          product.name.toLowerCase().includes(this.searchQuery.toLowerCase())
        )
        .filter(product =>
          this.selectedCategory ? product.categoryName === this.selectedCategory : true
        );
      this.sortProducts();
    },
    sortProducts() {
      switch (this.sortOption) {
        case 'priceLowToHigh':
          this.filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'priceHighToLow':
          this.filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          this.filteredProducts.sort((a, b) => new Date(b.addedAgo) - new Date(a.addedAgo));
          break;
        case 'oldest':
          this.filteredProducts.sort((a, b) => new Date(a.addedAgo) - new Date(b.addedAgo));
          break;
        default:
          break;
      }
    },
    addToCartHandler(product) {
      this.addToCart(product);
      if(product.stock >= 1){
        product.stock--;
      }
      Swal.fire({
        icon: 'success',
        title: 'Added to Cart',
        text: `Product "${product.name}" added to cart successfully!`,
        timer: 2000,
        showConfirmButton: false,
        position: 'bottom-end',
        toast: true
      });
    },
    async toggleWishlistHandler(product) {
      const index = this.wishlist.findIndex(item => item.id === product.id);
      if (index === -1) {
        this.addToWishlist(product);
        await ApiService.Wishlist.addToWishlist(this.user.id, product.id);
        Swal.fire({
          icon: 'success',
          title: 'Added to Wishlist',
          text: `Product "${product.name}" added to wishlist!`,
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
      } else {
        this.removeFromWishlist(product.id);
        await ApiService.Wishlist.removeFromWishlist(this.user.id, product.id);
        Swal.fire({
          icon: 'info',
          title: 'Removed from Wishlist',
          text: `Product "${product.name}" removed from wishlist!`,
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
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

.mb-4 {
  margin-bottom: 1.5rem;
}

.row-cols-1 > .col, .row-cols-md-3 > .col {
  display: flex;
  align-items: stretch;
}

.search-bar {
  border-radius: 0;
  border: 1px solid #ccc;
  padding: 10px;
}

.search-bar:focus {
  border-color: #537188;
}

.search-icon {
  color: #537188;
  font-size: 1.2rem;
}

.form-select-sm {
  font-size: 0.875rem;
  padding: 0.25rem 0.5rem;
}

.wishlist-icon {
  font-size: 1.5rem;
  cursor: pointer;
  color: #ccc;
}

.wishlist-icon.in-wishlist {
  color: #ff4d4d;
}

.btn-primary {
  background-color: #4d687e;
  border-color: #4d687e;
}

.btn-danger:disabled {
  background-color: #ff4d4d;
  border-color: #ff4d4d;
}

@media (max-width: 768px) {
  .row-cols-md-3 {
    flex-direction: column;
  }
}
</style>
