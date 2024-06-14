<template>
  <div id="app">
    <Navbar />
    <router-view />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: {
    Navbar
  },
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

.mybtn {
  background-color: #3b5261;
  background-color: #537188;
  border-color: #537188;
  color: white;
  color: #fff;
  font-weight: bold;
  padding: 10px 20px;
  width: 100%;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.mybtn:hover {
  background-color: #76c7c0;
  border-color: #76c7c0;
  transform: scale(1.05);
}

.mybtn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.mytitle {
    color: #537188;
    font-weight: bold;
    text-shadow: 1px 1px 2px #4d687e;
    text-align: center;
  }
  
</style>
