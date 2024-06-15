<template>
  <div class="profile-container mt-5">
    <nav class="navbar"></nav>
    <div class="profile-content">
      <div class="profile-header">
        <img :src="require('../assets/ACCESSORIES/2.png')" alt="Profile Picture" class="profile-image">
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

      <div class="row">
        <div class="col-md-6">
          <AddressForm buttonText="Update Address" />
        </div>

        <div class="col-md-6">
          <CreditCardForm buttonText="Update Credit Card" />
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
import AddressForm from '@/components/AddressForm.vue';
import CreditCardForm from '@/components/CreditCardForm.vue';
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
    ...mapGetters(['user', 'creditCard', 'address']),
  },
  created() {
    this.copyUser = { ...this.user };
  },
  methods: {
    ...mapActions(['setUser', 'logoutUser']),
    async changePicture() {
      Swal.fire({
        icon: 'info',
        title: 'Change Picture',
        text: 'Change picture functionality not implemented yet.',
        showConfirmButton: true,
      });
    },
    async updateProfile() {
      try {
        if (this.hasChanges(this.copyUser, this.user)) {
          const updatedUser = (await ApiService.Users.updateUserById(this.user.id, this.copyUser)).data;
          this.setUser(updatedUser);
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'Profile updated successfully!',
            showConfirmButton: true,
          });
        } else {
          Swal.fire({
            icon: 'info',
            title: 'Info',
            text: 'No changes detected in profile.',
            showConfirmButton: true,
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error updating profile',
          showConfirmButton: true,
        });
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
      });

      if (result.isConfirmed) {
        try {
          if (this.creditCard) {
            await ApiService.CreditCards.deleteCreditCard(this.creditCard.id);
          }
          if (this.address) {
            await ApiService.Addresses.deleteAddress(this.user.id, this.address.id);
          }
          
          await ApiService.Users.deleteUserById(this.user.id);

          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'User deleted successfully!',
            showConfirmButton: true,
          }).then(() => {
            this.logoutUser();
            this.$router.push('/register');
          });
        } catch (error) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Error deleting user',
            showConfirmButton: true,
          });
        }
      }
    },
    hasChanges(newObject, oldObject) {
      return JSON.stringify(newObject) !== JSON.stringify(oldObject);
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
  width: 130px;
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
  border-radius: 5px;
}

.form-input:focus {
  border-color: #537188;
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
