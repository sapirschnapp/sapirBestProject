<template>
  <div>
    <button @click="openModal" class="mybtn mt-3">{{ buttonText }}</button>
    <div v-if="showModal" class="modal show">
      <div class="modal-content" style="width: 50%;">
        <div class="modal-header">
          <h3 class="modal-title">Credit Card Details</h3>
          <span @click="showModal = false" class="close">&times;</span>
        </div>
        <form @submit.prevent="submitForm">
          <div class="form-group">
            <label for="cardNumber" class="form-label mt-3">Card Number</label>
            <input type="text" v-model="creditCardCopy.cardNumber" class="form-control" required>
          </div>
          <div class="form-group">
            <label for="cardHolderName" class="form-label">Card Holder Name</label>
            <input type="text" v-model="creditCardCopy.cardHolderName" class="form-control" required>
          </div>
          <div class="form-group">
            <label for="expiryDate" class="form-label">Expiry Date</label>
            <input type="month" v-model="creditCardCopy.expiryDate" class="form-control" required>
          </div>
          <div class="form-group">
            <label for="cvv" class="form-label">CVV</label>
            <input type="text" v-model="creditCardCopy.cvv" class="form-control" required>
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
      creditCardCopy: {
        cardNumber: '',
        cardHolderName: '',
        expiryDate: '',
        cvv: ''
      },
    };
  },
  computed: {
    ...mapGetters(['user', 'creditCard']),
    isCreditCard() {
      return !!this.creditCard[0]
    }
  },
  methods: {
    ...mapActions(['setUser']),
    openModal() {
      this.creditCardCopy = { ...this.creditCard[0] };
      this.showModal = true;
    },
    async submitForm() {
      this.showModal = false;
      
      try {
        if (!this.isCreditCard) {
          const newCreditCard = (await ApiService.CreditCards.addCreditCard(this.user.id, this.creditCardCopy)).data;
          this.setUser({ ...this.user, creditCard: [{...this.creditCardCopy, id: newCreditCard.id}] });
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'Credit card updated successfully!',
            showConfirmButton: true,
          });
        } else {
          if (this.hasChanges(this.creditCardCopy, this.creditCard[0])) {
          await ApiService.CreditCards.updateCreditCard(this.user.id, this.creditCardCopy.id, this.creditCardCopy);
          this.setUser({ ...this.user, creditCard: [this.creditCardCopy] });
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'Credit card updated successfully!',
            showConfirmButton: true,
          });
        } else {
          Swal.fire({
            icon: 'info',
            title: 'Info',
            text: 'No changes detected in credit card.',
            showConfirmButton: true,
          });
        }
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error updating credit card',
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
