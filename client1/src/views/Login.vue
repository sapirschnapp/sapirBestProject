<template>
  <div class="login-page">
  <div class="login-container">
    <h1 class="mytitle mb-4">Login</h1>
    <form @submit.prevent="checkLogin" class="needs-validation" novalidate>
      <div class="form-group">
        <label for="email" class="form-label rounded-label">Email</label>
        <input type="email" id="email" v-model="email" class="form-control"
          :class="{ 'is-invalid': emailError, 'is-valid': emailValid }" required>
        <div class="invalid-tooltip">
          {{ emailError }}
        </div>
        <div class="valid-tooltip">
          Looks good!
        </div>
      </div>
      <div class="form-group">
        <label for="password" class="form-label rounded-label">Password</label>
        <input type="password" id="password" v-model="password" class="form-control "
          :class="{ 'is-invalid': passwordError, 'is-valid': passwordValid }" required>
        <div class="invalid-tooltip">
          {{ passwordError }}
        </div>
        <div class="valid-tooltip">
          Looks good!
        </div>
      </div>
      <button type="submit" class="mybtn mt-3" style="width: 100%;">Login</button>
    </form>
    <div class="sign-up mt-3">
      <router-link to="/register" class="text-body">
        <font-awesome-icon icon="long-arrow-alt-left" class="me-2" />Not Register? Sign Up
      </router-link>
    </div>
  </div>
  </div>
</template>

<script>
import ApiService from '@/services/api';
import { mapActions } from 'vuex';
import Swal from 'sweetalert2';

export default {
  data() {
    return {
      email: '',
      password: '',
      emailError: '',
      passwordError: '',
      emailValid: false,
      passwordValid: false,
    };
  },
  watch: {
    email(value) {
      this.validateEmail(value);
    },
    // password(value) {
    //   this.validatePassword(value);
    // },
  },
  methods: {
    ...mapActions(['setUser', 'setWishlist']),
    validateEmail(email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        this.emailError = 'Invalid email address';
        this.emailValid = false;
      } else {
        this.emailError = '';
        this.emailValid = true;
      }
    },
    validatePassword(password) {
      if (password.length < 6) {
        this.passwordError = 'Password must be at least 6 characters';
        this.passwordValid = false;
      } else {
        this.passwordError = '';
        this.passwordValid = true;
      }
    },
    async checkLogin() {
      this.validateEmail(this.email);
      // this.validatePassword(this.password);

      if (this.emailError || this.passwordError) {
        return;
      }

      try {
        const { token, user } = (await ApiService.Users.login({ email: this.email, password: this.password })).data;
        localStorage.setItem('token', token);

        const address = (await ApiService.Addresses.getAddresses(user.id)).data;
        const creditCard = (await ApiService.CreditCards.getCreditCards(user.id)).data;
        const wishlist = (await ApiService.Wishlist.getWishlist(user.id)).data;

        this.setUser({ ...user, address, creditCard });
        this.setWishlist(wishlist);

        Swal.fire({
          icon: 'success',
          title: 'Login successful',
          text: 'You have successfully logged in!',
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });

        this.$router.push('/');
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Login failed',
          text: 'Error logging in, please check your login details (incorrect password or email)',
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
      }
    },
  },
};
</script>

<style>
.sign-up {
  text-align: left;
}
.register-link {
  color: #537188;
  font-weight: bold;
  text-decoration: none;
}

.register-link:hover {
  text-decoration: underline;
}
.form-label {
  color: #537188;
}

.form-label.rounded-label {
  padding: 5px 15px;
  background-color: #f8f9fa;
  display: inline-block;
}

.login-container {
  background-color: #C4DFDF;
  padding: 40px;
  max-width: 500px;
  margin: 50px auto;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
}

.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #537188;
  font-size: 2em;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

.is-valid {
  border-color: #28a745 !important;
}

.is-invalid {
  border-color: #dc3545 !important;
}

.valid-tooltip,
.invalid-tooltip {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 5;
  display: none;
  max-width: 100%;
  padding: 0.5rem;
  margin-top: 0.1rem;
  font-size: 0.875rem;
  line-height: 1;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.75);
  border-radius: 0.2rem;
}

.is-valid~.valid-tooltip {
  display: block;
}

.is-invalid~.invalid-tooltip {
  display: block;
}

.btn-primary {
  background-color: #537188;
  border-color: #537188;
  width: 100%;
  padding: 15px;
  font-size: 1.2em;
  border-radius: 5px;
}
</style>
