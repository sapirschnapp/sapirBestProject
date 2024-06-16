<template>
  <div class="register-container">
    <h1 class="mytitle mb-4">Register</h1>
    <form @submit.prevent="register" class="row g-3">
      <div class="col-md-4">
        <label for="firstName" class="form-label rounded-label">First Name</label>
        <input type="text" class="form-control" id="firstName" v-model="firstName"
          :class="{ 'is-invalid': validationErrors.firstNameError, 'is-valid': validationStates.firstNameValid }"
          required>
        <div class="invalid-feedback">
          {{ validationErrors.firstNameError }}
        </div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-4">
        <label for="lastName" class="form-label rounded-label">Last Name</label>
        <input type="text" class="form-control" id="lastName" v-model="lastName"
          :class="{ 'is-invalid': validationErrors.lastNameError, 'is-valid': validationStates.lastNameValid }"
          required>
        <div class="invalid-feedback">{{ validationErrors.lastNameError }}</div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-4">
        <label for="age" class="form-label rounded-label">Age</label>
        <input type="number" class="form-control" id="age" v-model="age"
          :class="{ 'is-invalid': validationErrors.ageError, 'is-valid': validationStates.ageValid }"
          required>
        <div class="invalid-feedback">{{ validationErrors.ageError }}</div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-4">
        <label for="email" class="form-label rounded-label">Email</label>
        <input type="email" class="form-control" id="email" v-model="email"
          :class="{ 'is-invalid': validationErrors.emailError, 'is-valid': validationStates.emailValid }"
          required>
        <div class="invalid-feedback">{{ validationErrors.emailError }}</div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-4">
        <label for="password" class="form-label rounded-label">Password</label>
        <input type="password" class="form-control" id="password" v-model="password"
          :class="{ 'is-invalid': validationErrors.passwordError, 'is-valid': validationStates.passwordValid }"
          required>
        <div class="invalid-feedback">{{ validationErrors.passwordError }}</div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-4">
        <label for="phone" class="form-label rounded-label">Phone</label>
        <input type="text" class="form-control" id="phone" v-model="phone"
          :class="{ 'is-invalid': validationErrors.phoneError, 'is-valid': validationStates.phoneValid }"
          required>
        <div class="invalid-feedback">{{ validationErrors.phoneError }}</div>
        <div class="valid-feedback">
          Looks good!
        </div>
      </div>
      <div class="col-md-6">
        <AddressForm buttonText="Add Address (Optional)" @saveAddress="handleAddressSave" />
      </div>
      <div class="col-md-6">
        <CreditCardForm buttonText="Add Credit Card (Optional)" @saveCreditCard="handleCreditCardSave" />
      </div>
      <div class="col-12">
        <button class="mybtn" type="submit">Register</button>
      </div>
    </form>
    <div class="sign-up mt-3">
      <router-link to="/login" class="text-body">
        <font-awesome-icon icon="long-arrow-alt-left" class="me-2" />Subscribe? Log In
      </router-link>
    </div>
  </div>
</template>

<script>
import ApiService from '@/services/api';
import AddressForm from '../components/Address.vue';
import CreditCardForm from '../components/CreditCard.vue';
import Swal from 'sweetalert2';

export default {
  components: {
    AddressForm,
    CreditCardForm
  },
  data() {
    return {
      firstName: '',
      lastName: '',
      age: '',
      email: '',
      password: '',
      phone: '',
      address: { street: '', city: '', country: '', postCode: '' },
      creditCard: { cardNumber: '', cardHolderName: '', expiryDate: '', cvv: '' },
      alertMessage: '',
      alertClass: '',
      validationErrors: {
        firstNameError: '',
        lastNameError: '',
        ageError: '',
        emailError: '',
        passwordError: '',
        phoneError: ''
      },
      validationStates: {
        firstNameValid: false,
        lastNameValid: false,
        ageValid: false,
        emailValid: false,
        passwordValid: false,
        phoneValid: false
      }
    };
  },
  watch: {
    firstName(newVal) {
      this.validateFirstName();
    },
    lastName(newVal) {
      this.validateLastName();
    },
    age(newVal) {
      this.validateAge();
    },
    email(newVal) {
      this.validateEmail();
    },
    password(newVal) {
      this.validatePassword();
    },
    phone(newVal) {
      this.validatePhone();
    }
  },
  methods: {
    validateFirstName() {
      const nameRegex = /^[A-Za-z]+$/;
      if (!this.firstName || !nameRegex.test(this.firstName)) {
        this.validationErrors.firstNameError = 'First name is required and First name cannot contain numbers';
        this.validationStates.firstNameValid = false;
      } else {
        this.validationErrors.firstNameError = '';
        this.validationStates.firstNameValid = true;
      }
    },
    validateLastName() {
      const nameRegex = /^[A-Za-z]+$/;
      if (!this.lastName || !nameRegex.test(this.lastName)) {
        this.validationErrors.lastNameError = 'Last name is required and Last name cannot contain numbers';
        this.validationStates.lastNameValid = false;
      } else {
        this.validationErrors.lastNameError = '';
        this.validationStates.lastNameValid = true;
      }
    },
    validateAge() {
      if (!this.age || isNaN(this.age) || this.age < 0 || this.age > 150) {
        this.validationErrors.ageError = 'Age is required and cannot be negative and above 150';
        this.validationStates.ageValid = false;
      } else {
        this.validationErrors.ageError = '';
        this.validationStates.ageValid = true;
      }
    },
    validateEmail() {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.email || !regex.test(this.email)) {
        this.validationErrors.emailError = 'Valid email is required';
        this.validationStates.emailValid = false;
      } else {
        this.validationErrors.emailError = '';
        this.validationStates.emailValid = true;
      }
    },
    validatePassword() {
      if (!this.password || this.password.length < 6) {
        this.validationErrors.passwordError = 'Password is required and must be at least 6 characters';
        this.validationStates.passwordValid = false;
      } else {
        this.validationErrors.passwordError = '';
        this.validationStates.passwordValid = true;
      }
    },
    validatePhone() {
      const phoneRegex = /^[0-9]{10}$/;
      if (!this.phone || !phoneRegex.test(this.phone)) {
        this.validationErrors.phoneError = 'Phone number must be exactly 10 digits';
        this.validationStates.phoneValid = false;
      } else {
        this.validationErrors.phoneError = '';
        this.validationStates.phoneValid = true;
      }
    },
    handleAddressSave(address) {
      this.address = address;
    },
    handleCreditCardSave(creditCard) {
      this.creditCard = creditCard;
    },
    async register() {
      this.validateFirstName();
      this.validateLastName();
      this.validateAge();
      this.validateEmail();
      this.validatePassword();
      this.validatePhone();

      if (!Object.values(this.validationStates).every(Boolean)) {
        return;
      }

      try {
        const response = await ApiService.Users.register({
          firstName: this.firstName,
          lastName: this.lastName,
          age: this.age,
          email: this.email,
          password: this.password,
          phone: this.phone,
        });

        const { id } = response.data;

        if (Object.values(this.address).every(field => field)) {
          await ApiService.Addresses.addAddress(id, this.address);
        }
        if (Object.values(this.creditCard).every(field => field)) {
          await ApiService.CreditCards.addCreditCard(id, this.creditCard);
        }

        Swal.fire({
          icon: 'success',
          title: 'Registration successful',
          text: 'You have successfully registered!',
          timer: 2000,
          showConfirmButton: false,
          position: 'bottom-end',
          toast: true
        });
        this.$router.push('/login');
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Registration failed',
          text: 'Error in Registration, please check your Registration details (incorrect password or email)',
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
.register-container {
  background-color: #C4DFDF;
  padding: 40px;
  max-width: 800px;
  margin: 50px auto;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
}

.register-title {
  text-align: center;
  margin-bottom: 30px;
  color: #537188;
  font-size: 2em;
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

.is-valid ~ .valid-tooltip {
  display: block;
}

.is-invalid ~ .invalid-tooltip {
  display: block;
}
</style>