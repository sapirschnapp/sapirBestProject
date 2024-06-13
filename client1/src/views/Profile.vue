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
          <input type="text" v-model="copyUser.firstName" id="firstName" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="lastName" class="form-label">Last Name</label>
          <input type="text" v-model="copyUser.lastName" id="lastName" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="age" class="form-label">Age</label>
          <input type="number" v-model="copyUser.age" id="age" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="email" class="form-label">Email</label>
          <input type="email" v-model="copyUser.email" id="email" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="phone" class="form-label">Phone Number</label>
          <input type="tel" v-model="copyUser.phone" id="phone" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="password" class="form-label">Password</label>
          <input type="password" v-model="copyUser.password" id="password" class="form-input" required>
        </div>
        <button type="submit" class="mybtn mt-2">Update Profile</button>
      </form>

      <div class="form-group row">
        <div class="col-md-6">
          <AddressForm :address="address" buttonText="Update Address" @save-address="updateUserAddress" />
        </div>
        <div class="col-md-6">
          <CreditCardForm :creditCard="creditCard" buttonText="Update Credit Card"
            @save-credit-card="updateUserCreditCard" />
        </div>
      </div>

      <div class="d-grid col-4 mx-auto mt-2">
        <button type="button" class="btn btn-danger rounded-pill mt-2" @click="confirmDeleteUser">Delete User</button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ApiService from '@/services/api';
import AddressForm from '@/components/Address.vue';
import CreditCardForm from '@/components/CreditCard.vue';
import Swal from 'sweetalert2';

export default {
  components: {
    AddressForm,
    CreditCardForm
  },
  data() {
    return {
      profileImage: '../assets/profile.png',
      copyUser: {}
    };
  },
  computed: {
    ...mapGetters(['user', 'address', 'creditCard']),
  },
  created() {
    this.copyUser = { ...this.user };
  },
  methods: {
    ...mapActions(['setUser']),
    showToast(icon, title, text) {
      Swal.fire({
        icon: icon,
        title: title,
        text: text,
        position: 'bottom-end',
        timer: 2000,
        showConfirmButton: false,
        toast: true
      });
    },
    hasChanges(newObject, oldObject) {
      return JSON.stringify(newObject) !== JSON.stringify(oldObject);
    },
    changePicture() {
      this.showToast('info', 'Change Picture', 'Change picture functionality not implemented yet.');
    },
    async updateProfile() {
      try {
        if (this.hasChanges(this.copyUser, this.user)) {
          const updatedUser = (await ApiService.Users.updateUserById(this.user.id, this.user)).data;
          this.setUser(updatedUser);
          this.showToast('success', 'Success', 'Profile updated successfully!');
        } else {
          this.showToast('info', 'Info', 'No changes detected in profile.');
        }
      } catch (error) {
        this.showToast('error', 'Error', 'Error updating profile');
      }
    },
    async updateUserAddress(updatedAddress) {
      try {
        if (this.hasChanges(updatedAddress, this.address)) {
          await ApiService.Addresses.updateAddress(this.user.id, updatedAddress.id, updatedAddress);
          this.setUser({ ...this.user, address: updatedAddress });
          this.showToast('success', 'Success', 'Address updated successfully!');
        } else {
          this.showToast('info', 'Info', 'No changes detected in address.');
        }
      } catch (error) {
        this.showToast('error', 'Error', 'Error updating address');
      }
    },
    async updateUserCreditCard(updatedCreditCard) {
      try {
        if (this.hasChanges(updatedCreditCard, this.creditCard)) {
          await ApiService.CreditCards.updateCreditCard(this.user.id, updatedCreditCard.id, updatedCreditCard);
          this.setUser({ ...this.user, creditCard: updatedCreditCard });
          this.showToast('success', 'Success', 'Credit card updated successfully!');
        } else {
          this.showToast('info', 'Info', 'No changes detected in credit card.');
        }
      } catch (error) {
        this.showToast('error', 'Error', 'Error updating credit card');
      }
    },
    async confirmDeleteUser() {
      const result = await Swal.fire({
        title: 'Are you sure you want to delete the user?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
        toast: true,
        showConfirmButton: true,
      });

      if (result.isConfirmed) {
        this.deleteUser();
      }
    },
    async deleteUser() {
      try {
        await ApiService.Users.deleteUser(this.user.id);
        this.setUser(null);
        this.showToast('success', 'Success', 'User deleted successfully!');
        this.$router.push('/');
      } catch (error) {
        this.showToast('error', 'Error', 'Error deleting user');
      }
    },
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

.mybtn {
  background-color: #4d687e;
  border-color: #4d687e;
  color: #fff;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.mybtn:hover {
  background-color: #3b5261;
  transform: scale(1.05);
}

.mybtn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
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
