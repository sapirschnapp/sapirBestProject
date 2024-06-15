<template>
    <div class="contact-container">
      <div class="form-container ">
        <div class="form-header">
          <h1 class="mytitle mb-4">Contact Us</h1>
        </div>
        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="name" class="form-label rounded-label">Name</label>
            <input
              type="text"
              class="form-control"
              id="name"
              v-model="formData.name"
              @input="validateName"
            />
            <small v-if="errors.name" class="text-danger">{{ errors.name }}</small>
          </div>
          <div class="mb-3">
            <label for="email" class="form-label rounded-label">Email</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="formData.email"
              @input="validateEmail"
            />
            <small v-if="errors.email" class="text-danger">{{ errors.email }}</small>
          </div>
          <div class="mb-3">
            <label for="message" class="form-label rounded-label">Message</label>
            <textarea
              class="form-control"
              id="message"
              rows="3"
              v-model="formData.message"
              @input="validateMessage"
            ></textarea>
            <small v-if="errors.message" class="text-danger">{{ errors.message }}</small>
          </div>
          <button type="submit" class="mybtn btn-lg w-100">Submit</button>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import Swal from 'sweetalert2';
  import { mapGetters } from 'vuex';
  
  export default {
    name: 'Contact',
    data() {
      return {
        formData: {
          name: '',
          email: '',
          message: '',
        },
        errors: {
          name: '',
          email: '',
          message: '',
        },
      };
    },
    computed: {
      ...mapGetters(['user']),
    },
    created() {
      if (this.user.email && this.user.firstName && this.user.lastName) {
        this.formData.email = this.user.email;
        this.formData.name =  `${this.user.firstName} ${this.user.lastName}`;
      }
    },
    methods: {
      validateName() {
        if (!this.formData.name) {
          this.errors.name = 'Name is required';
        } else {
          this.errors.name = '';
        }
      },
      validateEmail() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.formData.email) {
          this.errors.email = 'Email is required';
        } else if (!emailPattern.test(this.formData.email)) {
          this.errors.email = 'Invalid email format';
        } else {
          this.errors.email = '';
        }
      },
      validateMessage() {
        if (!this.formData.message) {
          this.errors.message = 'Message is required';
        } else if (this.formData.message.length > 256) {
          this.errors.message = 'Message must be less than 256 characters';
        } else {
          this.errors.message = '';
        }
      },
      handleSubmit() {
        this.validateName();
        this.validateEmail();
        this.validateMessage();
  
        if (!this.errors.name && !this.errors.email && !this.errors.message) {
          Swal.fire({
            icon: 'success',
            title: 'Form submitted successfully',
            text: 'Thank you for contacting us!',
            showConfirmButton: true,
            confirmButtonText: 'OK',
            confirmButtonColor: '#537188',
          }).then(() => {
            this.$router.push({ name: 'Products' });
          });
        }
      },
    },
  };
  </script>
  
  <style scoped>

  
  .form-header {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .contact-container {
  background-color: #C4DFDF;
  padding: 40px;
  max-width: 600px;
  margin: 100px auto;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
}

  .form-label {
    color: #4d687e;
    font-weight: bold;
  }
  
  .form-control {
    border: 1px solid #ccc;
    padding: 10px;
  }
  
  .form-control:focus {
    border-color: #537188;
    box-shadow: 0 0 5px rgba(83, 113, 136, 0.5);
  }
  </style>
  