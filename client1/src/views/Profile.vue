<template>
  <div class="profile-container mt-5">
    <nav class="navbar"></nav>
    <div class="profile-content">
      <div class="profile-header">
        <img :src="require('../assets/profile.png')" alt="Profile Picture" class="profile-image">
        <button @click="changePicture" class="change-picture-btn">Change Picture</button>
      </div>
      <form @submit.prevent="updateProfile">
        <div class="form-group">
          <label for="firstName" class="form-label">First Name</label>
          <input type="text" v-model="user.firstName" id="firstName" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="lastName" class="form-label">Last Name</label>
          <input type="text" v-model="user.lastName" id="lastName" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="age" class="form-label">Age</label>
          <input type="number" v-model="user.age" id="age" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="email" class="form-label">Email</label>
          <input type="email" v-model="user.email" id="email" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="phone" class="form-label">Phone Number</label>
          <input type="tel" v-model="user.phone" id="phone" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="password" class="form-label">Password</label>
          <input type="password" v-model="user.password" id="password" class="form-input" required>
        </div>

        <div class="form-group row">
          <div class="col-md-6">
            <AddressForm :address="this.address" buttonText="Update Address" @update-address="updateAddress" />
          </div>
          <div class="col-md-6">
            <CreditCardForm :creditCard="this.creditCard" buttonText="Update Credit Card"
              @update-credit-card="updateCreditCard" />
          </div>
        </div>
        <button type="submit" class="update-btn mt-2">Update Profile</button>
      </form>
      <div class="d-grid col-4 mx-auto mt-2">
          <button type="button" class="btn btn-danger rounded-pill mt-2" @click="deleteUser">Delete User</button>
        </div>
    </div>

    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 11; right: 0;">
      <div id="liveToast" :class="['toast', toastType]" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
          <strong class="me-auto">{{ toastTitle }}</strong>
          <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
          {{ toastMessage }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ApiService from '@/services/api';
import AddressForm from '@/components/Address.vue';
import CreditCardForm from '@/components/CreditCard.vue';

export default {
  components: {
    AddressForm,
    CreditCardForm
  },
  data() {
    return {
      profileImage: '../assets/profile.png',
      toastTitle: '',
      toastMessage: '',
      toastType: ''
    };
  },
  computed: {
    ...mapGetters(['user', 'address', 'creditCard']),
  },
  methods: {
    ...mapActions(['setUser']),
    changePicture() {
      this.showToast('Info', 'Change picture functionality not implemented yet.', 'bg-info');
    },
    async updateProfile() {
      try {
        const updatedUser = (await ApiService.Users.updateUserById(this.user.id, this.user)).data;
        this.setUser(updatedUser);
        this.showToast('Success', 'Profile updated successfully!', 'bg-success');
      } catch (error) {
        this.showToast('Error', 'Error updating profile', 'bg-danger');
      }
    },
    async updateAddress(updatedAddress) {
      try {
        await ApiService.Addresses.updateAddress(this.user.id, updatedAddress.id, updatedAddress);
        this.setUser({ ...this.user, address: updatedAddress });
        this.showToast('Success', 'Address updated successfully!', 'bg-success');
      } catch (error) {
        this.showToast('Error', 'Error updating address', 'bg-danger');
      }
    },
    async updateCreditCard(updatedCreditCard) {
      try {
        await ApiService.CreditCards.updateCreditCard(this.user.id, updatedCreditCard.id, updatedCreditCard);
        this.setUser({ ...this.user, creditCard: updatedCreditCard });
        this.showToast('Success', 'Credit card updated successfully!', 'bg-success');
      } catch (error) {
        this.showToast('Error', 'Error updating credit card', 'bg-danger');
      }
    },
    async deleteUser() {
      try {
        await ApiService.Users.deleteUser(this.user.id);
        this.setUser(null);
        this.showToast('Success', 'User deleted successfully!', 'bg-success');
        this.$router.push('/'); 
      } catch (error) {
        this.showToast('Error', 'Error deleting user', 'bg-danger');
      }
    },
    showToast(title, message, type) {
      this.toastTitle = title;
      this.toastMessage = message;
      this.toastType = type;
      const toastElement = new bootstrap.Toast(document.getElementById('liveToast'));
      toastElement.show();
    }
  }
};
</script>

<style scoped>
.navbar {
  background-color: #C4DFDF;
  padding: 10px;
  text-align: center;
  font-weight: bold;
  font-size: 1.5em;
  color: #537188;
  border-radius: 10px;
}

.profile-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.profile-content {
  padding: 20px;
}

.profile-header {
  text-align: center;
  margin-bottom: 20px;
}

.profile-image {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
}

.change-picture-btn {
  display: block;
  margin: 10px auto;
  padding: 10px 20px;
  background-color: #537188;
  color: #fff;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.change-picture-btn:hover {
  background-color: #435a6f;
}

.form-label {
  display: block;
  margin: 15px;
  font-weight: bold;
  color: #537188;
  text-align: left;
  font-size: 18px;
}

.form-input {
  width: calc(100% - 20px);
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 20px;
  outline: none;
}

.form-input:focus {
  border-color: #537188;
}

.update-btn {
  width: 100%;
  padding: 10px;
  background-color: #537188;
  color: #fff;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
}

.update-btn:hover {
  background-color: #435a6f;
}

.forms-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.toast-container {
  top: 0;
  right: 0;
}
</style>
