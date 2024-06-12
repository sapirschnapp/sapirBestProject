<template>
  <div>
    <button @click="showModal = true" class="btn btn-info rounded-pill mt-3">{{ buttonText }}</button>
    <div v-if="showModal" class="modal show">
      <div class="modal-content" style="width: 50%;'">
        <div class="modal-header">
          <h3 class="modal-title text-center">Address Details</h3>
          <span @click="showModal = false" class="close">&times;</span>
        </div>
        <form @submit.prevent="submitForm">
          <div class="form-group row">
            <div class="col-md-6">
              <label for="street" class="form-label rounded-label">Street</label>
              <input type="text" v-model="address.street" class="form-control rounded-pill" required>
            </div>
            <div class="col-md-6">
              <label for="city" class="form-label rounded-label">City</label>
              <input type="text" v-model="address.city" class="form-control rounded-pill" required>
            </div>
          </div>
          <div class="form-group row">
            <div class="col-md-6">
              <label for="country" class="form-label rounded-label">Country</label>
              <input type="text" v-model="address.country" class="form-control rounded-pill" required>
            </div>
            <div class="col-md-6">
              <label for="postcode" class="form-label rounded-label">Postcode</label>
              <input type="text" v-model="address.postCode" class="form-control rounded-pill" required>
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
      default: 'Add Address'
    },
    address: {
      type: Object,
      default: () => ({ street: '', city: '', country: '', postcode: '' })
    }
  },
  data() {
    return {
      showModal: false
    };
  },
  methods: {
    submitForm() {
      this.$emit('saveAddress', this.address);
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
  background-color: rgba(0,0,0,0.4);
}

.modal.show {
  display: block;
}

.modal-content {
  background-color: #fefefe;
  margin: 15% auto;
  padding: 20px;
  border: 1px solid #888;
  width: 50%;
  border-radius: 15px;
}

.modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
}

.close {
  cursor: pointer;
  font-size: 1.5em;
  margin-left: auto;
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
