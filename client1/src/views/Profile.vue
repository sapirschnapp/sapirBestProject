<template>
    <div>
      <h1>Profile</h1>
      <div v-if="user">
        <p>Name: {{ user.name }}</p>
        <p>Email: {{ user.email }}</p>
      </div>
      <div v-else>
        <p>Please log in to see your profile details.</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        user: null, 
      };
    },
    created() {
      this.loadUserProfile();
    },
    methods: {
      loadUserProfile() {
        this.user = { name: 'John Doe', email: 'john.doe@example.com' }; // דוגמה בלבד
      }
    }
  }
  </script>
  
  <style scoped>
  /* הוסף כאן את ה-CSS שלך */
  </style>
  