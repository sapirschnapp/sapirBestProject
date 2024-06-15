<template>
  <div>
    <button @click="showModal = true" class="mybtn mt-3">{{ buttonText }}</button>
    <div v-if="showModal" class="modal show">
      <div class="modal-content" style="width: 50%;">
        <div class="modal-header">
          <h3 class="modal-title">Credit Card Details</h3>
          <span @click="showModal = false" class="close">&times;</span>
        </div>
        <div class="form-group">
          <label for="cardNumber" class="form-label mt-3">Card Number</label>
          <input type="text" v-model="creditCard.cardNumber" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="cardHolderName" class="form-label">Card Holder Name</label>
          <input type="text" v-model="creditCard.cardHolderName" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="expiryDate" class="form-label">Expiry Date</label>
          <input type="month" v-model="creditCard.expiryDate" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="cvv" class="form-label">CVV</label>
          <input type="text" v-model="creditCard.cvv" class="form-control" required>
        </div>
        <div class="d-flex justify-content-center align-items-center mt-3">
          <button @click="submitForm" class="mybtn">{{ buttonText }}</button>
        </div>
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
  },
  data() {
    return {
      showModal: false,
      creditCard: {
        cardNumber: '',
        cardHolderName: '',
        expiryDate: '',
        cvv: ''
      }
    };
  },
  methods: {
    submitForm() {
      this.showModal = false;
      if (this.creditCard.cardNumber && this.creditCard.cardHolderName && this.creditCard.expiryDate && this.creditCard.cvv) {
        this.$emit('saveCreditCard', this.creditCard);
      }
    }
  }
};
</script>
