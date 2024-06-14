<template>
    <section class="h-100 h-custom min-h-content">
        <div class="container py-5 h-100 mt-3">
            <div class="row d-flex justify-content-center align-items-center h-100">
                <div class="col-lg-10">
                    <div class="card border-0">
                        <div class="card-body p-4">
                            <div class="row">
                                <router-link to="/products" class="text-left text-body">
                                    <font-awesome-icon icon="long-arrow-alt-left" class="me-2" /> Continue shopping
                                </router-link>
                                <div class="col-md-6">
                                    <img :src="productImageUrl" class="img-fluid rounded" alt="Product Image">
                                </div>
                                <div class="col-md-6">
                                    <h1 class="mytitle">{{ product.name }}</h1>
                                    <div class="text-left mt-4">
                                        <p><strong>Category:</strong> {{ product.categoryName }}</p>
                                        <p><strong>Price:</strong> ₪{{ product.price }}</p>
                                        <p><strong>Size:</strong> {{ product.size }}</p>
                                        <p><strong>Stock:</strong> {{ product.stock }}</p>
                                        <p><strong>Description:</strong> {{ product.description }}</p>
                                    </div>
                                    <button :disabled="product.stock === 0" class="mybtn btn-lg w-100 mt-4 rounded-pill"
                                        :class="product.stock > 0 ? '' : 'btn-danger'" @click="addToCartHandler">
                                        {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
                                    </button>
                                </div>
                            </div>
                            <div class="d-flex justify-content-between align-items-center mt-4">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ApiService from '@/services/api';
import Swal from 'sweetalert2';

export default {
    name: 'ProductDetails',
    data() {
        return {
            product: {},
            productImageUrl: ''
        };
    },
    created() {
        this.fetchProduct();
    },
    computed: {
        ...mapGetters(['user']),
    },
    methods: {
        ...mapActions(['addToCart']),
        async fetchProduct() {
            try {
                const productId = this.$route.params.id;
                this.product = (await ApiService.Products.getProductById(productId)).data;
                this.productImageUrl = require(`@/assets/${this.product.imageUrl}`);
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        },
        addToCartHandler() {
            if (this.product.stock >= 1) {
                this.product.stock--;
                this.addToCart(this.product);
                Swal.fire({
                    icon: 'success',
                    title: 'Added to Cart',
                    text: `Product "${this.product.name}" added to cart successfully!`,
                    timer: 2000,
                    showConfirmButton: false,
                    position: 'bottom-end',
                    toast: true
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Out of Stock',
                    text: `Sorry, the product "${this.product.name}" is out of stock.`,
                    timer: 2000,
                    showConfirmButton: false,
                    position: 'bottom-end',
                    toast: true
                });
            }
        },
    }
};
</script>

<style scoped>
.container {
    max-width: 1200px;
    margin: 0 auto;
}

.card {
    border: 1px solid #e3e3e3;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.card-body {
    padding: 2rem;
}

.mytitle {
    color: #4d687e;
    font-weight: bold;
    text-shadow: 1px 1px 2px #4d687e;
}

.text-body {
    color: #4d687e !important;
}

.min-h-content {
    min-height: calc(100vh - 200px);
}

.btn-danger:disabled {
    background-color: #ff4d4d;
    border-color: #ff4d4d;
}

</style>