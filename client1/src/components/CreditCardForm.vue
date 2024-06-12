<template>
    <div class="form-container mt-5">
      <div class="form-header">
        <h3 class="form-title">Credit Card Information</h3>
      </div>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="cardNumber" class="form-label">Card Number</label>
          <input type="text" v-model="localCreditCard.cardNumber" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="cardHolderName" class="form-label">Card Holder Name</label>
          <input type="text" v-model="localCreditCard.cardHolderName" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="expiryDate" class="form-label">Expiry Date</label>
          <input type="month" v-model="localCreditCard.expiryDate" class="form-input" required>
        </div>
        <div class="form-group">
          <label for="cvv" class="form-label">CVV</label>
          <input type="text" v-model="localCreditCard.cvv" class="form-input" required>
        </div>
        <button type="submit" class="update-btn mt-3">{{ buttonText }}</button>
      </form>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      buttonText: {
        type: String,
        default: 'Update Credit Card'
      },
      creditCard: {
        type: Object,
        default: () => ({ cardNumber: '', cardHolderName: '', expiryDate: '', cvv: '' })
      }
    },
    data() {
      return {
        localCreditCard: { ...this.creditCard }
      };
    },
    watch: {
      creditCard: {
        handler(newVal) {
          this.localCreditCard = { ...newVal };
        },
        deep: true
      }
    },
    methods: {
      submitForm() {
        this.$emit('update-credit-card', this.localCreditCard);
      }
    }
  };
  </script>
  
  <style scoped>
  .form-container {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  }
  
  .form-header {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .form-title {
    color: #537188;
    font-weight: bold;
  }
  
  .form-label {
    display: block;
    margin: 15px 0 5px;
    font-weight: bold;
    color: #537188;
    font-size: 18px;
  }
  
  .form-input {
    width: 100%;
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
    margin-top: 10px;
  }
  
  .update-btn:hover {
    background-color: #435a6f;
  }
  </style>
  