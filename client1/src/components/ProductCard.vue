<template>
    <div class="card h-100" @click="viewProductDetails">
        <img :src="require(`@/assets/${product.imageUrl}`)" class="card-img-top">
        <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text"><strong>Price: <font-awesome-icon icon="shekel-sign" class="me-1" />{{ product.price
                    }}</strong></p>
            <p class="card-text"><strong>Category: {{ product.categoryName || 'No Category' }}</strong></p>
            <p class="card-text"><strong>Stock: {{ product.stock || 0 }}</strong></p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
                <button :disabled="product.stock === 0" class="mybtn rounded-pill"
                    :class="product.stock > 0 ? '' : 'btn-danger'" @click.stop="$emit('add-to-cart', product)">
                    {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
                </button>
                <font-awesome-icon :icon="['fas', 'heart']" class="wishlist-icon ms-3"
                    @click.stop="toggleWishlistHandler(product)" :class="{ 'in-wishlist': isInWishlist(product.id) }" />
            </div>
        </div>
    </div>
</template>

<script>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { mapGetters, mapActions } from 'vuex';
import ApiService from '@/services/api';
import Swal from 'sweetalert2';

export default {
    name: 'ProductCard',
    components: {
        FontAwesomeIcon
    },
    props: {
        product: {
            type: Object,
            required: true
        },
    },
    computed: {
        ...mapGetters(['wishlist', 'user']),
    },
    methods: {
        ...mapActions(['addToWishlist', 'removeFromWishlist']),
        viewProductDetails() {
            this.$router.push({ name: 'ProductDetails', params: { id: this.product.id } });
        },
        isInWishlist(productId) {
            return this.wishlist.some(product => product.id === productId);
        },
        isLoggedIn() {
            return this.user && Object.keys(this.user).length !== 0;
        },
        async toggleWishlistHandler(product) {
            if (!this.isLoggedIn()) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Not Logged In',
                    text: 'You need to be logged in to add items to your wishlist.',
                    showCancelButton: true,
                    confirmButtonText: 'Log In',
                    cancelButtonText: 'Cancel'
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.$router.push({ name: 'Login' });
                    }
                });
                return;
            }

            const index = this.wishlist.findIndex(item => item.id === product.id);
            if (index === -1) {
                this.addToWishlist(product);
                await ApiService.Wishlist.addToWishlist(this.user.id, { productId: product.id });
                Swal.fire({
                    icon: 'success',
                    title: 'Added to Wishlist',
                    text: `Product added to wishlist!`,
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
                    text: `Product removed from wishlist!`,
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
.card {
    border: 1px solid #e3e3e3;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease-in-out;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    width: 225px;
}

.card:hover {
    transform: translateY(-10px);
}

.card-img-top {
    height: 200px;
    width: 100%;
    object-fit: contain;
    background-color: #f8f9fa;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
}

.card-title {
    color: #4d687e;
    font-weight: bold;
}

.card-text {
    color: #6c757d;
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
</style>