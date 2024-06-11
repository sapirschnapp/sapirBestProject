<template>
  <div class="credit-card">
    <h3>Credit Card</h3>
    <button @click="$emit('remove')" class="btn btn-danger remove-button">Remove</button>
    <div class="form-group">
      <label for="cardNumber">Card Number</label>
      <input type="text" id="cardNumber" v-model="card.cardNumber" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="cardHolderName">Card Holder Name</label>
      <input type="text" id="cardHolderName" v-model="card.cardHolderName" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="expiryDate">Expiry Date</label>
      <input type="text" id="expiryDate" v-model="card.expiryDate" class="form-control" required>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    value: Object
  },
  computed: {
    card: {
      get() {
        return this.value;
      },
      set(value) {
        this.$emit('input', value);
      }
    }
  }
};
</script>

<style>
.remove-button {
  background-color: #ff5c5c;
  border-color: #ff5c5c;
  margin-bottom: 20px;
  float: right;
}
</style>
