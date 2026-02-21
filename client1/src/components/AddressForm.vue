<template>
    <div>
      <button @click="openModal" class="mybtn mt-3">{{ buttonText }}</button>
      <div v-if="showModal" class="modal show">
        <div class="modal-content" style="width: 50%;">
          <div class="modal-header">
            <h3 class="modal-title">Address Details</h3>
            <span @click="showModal = false" class="close">&times;</span>
          </div>
          <form @submit.prevent="submitForm">
            <div class="form-group">
              <label for="street" class="form-label mt-3">Street</label>
              <input type="text" id="street" v-model="addressCopy.street" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="city" class="form-label">City</label>
              <input type="text" id="city" v-model="addressCopy.city" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="country" class="form-label">Country</label>
              <input type="text" id="country" v-model="addressCopy.country" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="postCode" class="form-label">Postcode</label>
              <input type="text" id="street" v-model="addressCopy.postCode" class="form-control" required>
            </div>
            <div class="d-flex justify-content-center align-items-center mt-3">
              <button type="submit" class="mybtn">{{ buttonText }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex';
  import ApiService from '@/services/api';
  import Swal from 'sweetalert2';
  
  export default {
    props: {
      buttonText: {
        type: String,
      },
    },
    data() {
      return {
        showModal: false,
        addressCopy: {
          street: '',
          city: '',
          country: '',
          postCode: ''
        }
      };
    },
    computed: {
      ...mapGetters(['user', 'address']),
      isAddress() {
      return !!this.address[0]
    }
    },
    methods: {
      ...mapActions(['setUser']),
      openModal() {
        this.addressCopy = { ...this.address[0] };
        this.showModal = true;
      },
      async submitForm() {
        this.showModal = false;

        try {
          if (!this.isAddress) {
          const newAddress = (await ApiService.Addresses.addAddress(this.user.id, this.addressCopy)).data;
          this.setUser({ ...this.user, address: [{...this.addressCopy, id: newAddress.id}] });
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'Address updated successfully!',
            showConfirmButton: true,
          });
          } else {
            if (this.hasChanges(this.addressCopy, this.address[0])) {
              await ApiService.Addresses.updateAddress(this.user.id, this.addressCopy.id, this.addressCopy);
              this.setUser({ ...this.user, address: [this.addressCopy] });
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Address updated successfully!',
                showConfirmButton: true,
              });
            } else {
              Swal.fire({
                icon: 'info',
                title: 'Info',
                text: 'No changes detected in address.',
                showConfirmButton: true,
              });
            }
          }
        } catch (error) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Error updating address',
            showConfirmButton: true,
          });
        }
      },
      hasChanges(newObject, oldObject) {
        return JSON.stringify(newObject) !== JSON.stringify(oldObject);
      }
    }
  };
  </script>
  
  <style>
  .modal {
    display: none;
    position: fixed;
    z-index: 1;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgba(0, 0, 0, 0.4);
  }
  
  .modal.show {
    display: block;
  }
  
  .modal-content {
    background-color: #fefefe;
    margin: 10% auto;
    padding: 20px;
    border: 1px solid #888;
    width: 50%;
    border-radius: 15px;
  }
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .close {
    color: #aaa;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
  }
  
  .close:hover,
  .close:focus {
    color: black;
    text-decoration: none;
  }
  
  .modal-title {
    flex: 1;
    text-align: center;
    color: #537188;
    font-weight: bold;
  }
  
  .form-group {
    margin-bottom: 15px;
  }
  
  .form-label {
    display: block;
    font-weight: bold;
    color: #537188;
    margin-bottom: 5px;
    text-align: left;
  }
  
  .form-control {
    width: 100%;
    padding: 10px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  .modal-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  </style>
  