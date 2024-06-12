<template>
    <div>
      <button @click="showModal = true" class="btn btn-info rounded-pill mt-3">{{ buttonText }}</button>
      <div v-if="showModal" class="modal show">
        <div class="modal-content" style="width: 50%;'">
          <div class="modal-header">
            <h3 class="modal-title text-center">Credit Card Details</h3>
            <span @click="showModal = false" class="close">&times;</span>
          </div>
          <form @submit.prevent="submitForm">
            <div class="form-group row">
              <div class="col-md-6">
                <label for="cardNumber" class="form-label rounded-label">Card Number</label>
                <input type="text" v-model="creditCard.cardNumber" class="form-control rounded-pill" required>
              </div>
              <div class="col-md-6">
                <label for="cardHolderName" class="form-label rounded-label">Card Holder Name</label>
                <input type="text" v-model="creditCard.cardHolderName" class="form-control rounded-pill" required>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label for="expiryDate" class="form-label rounded-label">Expiry Date</label>
                <input type="month" v-model="creditCard.expiryDate" class="form-control rounded-pill" required>
              </div>
              <div class="col-md-6">
                <label for="cvv" class="form-label rounded-label">CVV</label>
                <input type="text" v-model="creditCard.cvv" class="form-control rounded-pill" required>
              </div>
            </div>
            <div class="d-flex justify-content-center align-items-center mt-3">
              <button type="submit" class="btn btn-info rounded-pill col-md-6">{{ buttonText }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      buttonText: {
        type: String,
        default: 'Add Credit Card'
      },
      creditCard: {
        type: Object,
        default: () => ({ cardNumber: '', cardHolderName: '', expiryDate: '', cvv: '' })
      }
    },
    data() {
      return {
        showModal: false
      };
    },
    methods: {
      submitForm() {
        this.$emit('saveCreditCard', this.creditCard);
        this.showModal = false;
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
    margin: 15% auto;
    padding: 20px;
    border: 1px solid #888;
    width: 25%; /* שינוי כאן ל-25% */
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
    color: #537188;
    font-weight: bold;
    text-align: center;
    margin-right: 10px; /* מרווח בין הכותרת לאייקון */
  }
  
  .form-group.row {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -15px;
  }
  
  .form-group.row .col-md-6 {
    padding: 15px;
  }
  
  .modal-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  </style>
  
  