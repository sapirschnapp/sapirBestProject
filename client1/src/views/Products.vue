<template>
  <div class="container mt-5">
    <div class="row mb-3">
      <div class="col-md-3">
        <input
          type="text"
          class="form-control"
          v-model="searchQuery"
          placeholder="Search products by name"
          @input="filterProducts"
        />
      </div>
      <div class="col-md-3">
        <select class="form-select" v-model="sortOption" @change="sortProducts">
          <option value="">Sort by</option>
          <option value="priceLowToHigh">Price: Low to High</option>
          <option value="priceHighToLow">Price: High to Low</option>
          <option value="popular">Most Popular</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
      <div class="col-md-3">
        <select class="form-select" v-model="selectedCategory" @change="filterProducts">
          <option value="">All Categories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
    </div>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col" v-for="product in filteredProducts" :key="product.id">
        <ProductCard :product="product" @add-to-cart="addToCart" @toggle-wishlist="toggleWishlist" />
      </div>
    </div>
  </div>
</template>

<script>
import ApiService from '@/services/api';
import ProductCard from '@/components/ProductCard.vue';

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
      wishlist: [],
      categories: []
    };
  },
  created() {
    this.fetchProducts();
  },
  methods: {
    async fetchProducts() {
      try {
        this.products = (await ApiService.Products.getProducts()).data;
        this.filteredProducts = this.products;
        this.categories = [...new Set(this.products.map(product => product.category))];
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    },
    filterProducts() {
      this.filteredProducts = this.products
        .filter(product =>
          product.title.toLowerCase().includes(this.searchQuery.toLowerCase())
        )
        .filter(product =>
          this.selectedCategory ? product.category === this.selectedCategory : true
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
        case 'popular':
          this.filteredProducts.sort((a, b) => b.sales - a.sales);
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
    addToCart(product) {
      console.log('Product added to cart:', product);
    },
    toggleWishlist(product) {
      const index = this.wishlist.findIndex(item => item.id === product.id);
      if (index === -1) {
        this.wishlist.push(product);
      } else {
        this.wishlist.splice(index, 1);
      }
      console.log('Wishlist:', this.wishlist);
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
</style>
