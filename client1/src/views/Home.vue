<template>
  <div class="container mt-5">
    <header class="text-center mb-5">
      <h1 class="mytitle">Welcome to Our Shop</h1>
      <p class="lead">Explore our wide range of products and find what you love</p>
    </header>
    <div class="row mb-3">
      <div class="col-lg-3 col-md-6 mb-4" v-for="(image, index) in images" :key="index">
        <div class="card h-100" @click="goToCategory(image.category)">
          <img :src="image.src" class="card-img-top" :alt="image.alt">
          <div class="card-body text-center">
            <h5 class="card-title">{{ image.title }}</h5>
            <p class="card-text">{{ image.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      images: [
        {
          src: require('@/assets/freesip.png'),
          alt: 'Freesip',
          title: 'Freesip',
          description: 'Explore our range of Freesip bottles.',
          category: 'FREESIP'
        },
        {
          src: require('@/assets/freesiptwist.png'),
          alt: 'Freesip Twist',
          title: 'Freesip Twist Smoothsip',
          description: 'Discover the innovative Freesip Twist bottles.',
          category: 'SMOOTHSIP'
        },
        {
          src: require('@/assets/pic3.png'),
          alt: 'Tumbler',
          title: 'Tumbler',
          description: 'Check out our durable Tumblers.',
          category: 'TUMBLER'
        },
        {
          src: require('@/assets/kids.png'),
          alt: 'Kids Freesip',
          title: 'Kids Freesip',
          description: 'Fun and functional bottles for kids.',
          category: 'KIDS'
        },
      ],
    };
  },
  methods: {
    goToCategory(category) {
      this.$router.push({ name: 'Products', query: { category } });
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.mytitle {
  color: #537188;
  font-weight: bold;
  text-shadow: 1px 1px 2px #4d687e;
}

.card {
  border: 1px solid #e3e3e3;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
  background-color: #fff;
}

.card:hover {
  transform: translateY(-10px);
  cursor: pointer;
}

.card-img-top {
  height: 200px;
  width: 100%;
  object-fit: contain;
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

@media (max-width: 768px) {
  .card-img-top {
    height: 150px;
  }
}
</style>
