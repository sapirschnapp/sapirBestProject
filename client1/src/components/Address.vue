<template>
    <div class="address">
      <h3>Address</h3>
      <button @click="$emit('remove')" class="btn btn-danger remove-button">Remove</button>
      <div class="form-group">
        <label for="street">Street</label>
        <input type="text" id="street" v-model="address.street" class="form-control" required>
      </div>
      <div class="form-group">
        <label for="city">City</label>
        <input type="text" id="city" v-model="address.city" class="form-control" required>
      </div>
      <div class="form-group">
        <label for="country">Country</label>
        <input type="text" id="country" v-model="address.country" class="form-control" required>
      </div>
      <div class="form-group">
        <label for="postCode">Post Code</label>
        <input type="text" id="postCode" v-model="address.postCode" class="form-control" required>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      value: Object
    },
    computed: {
      address: {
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
  