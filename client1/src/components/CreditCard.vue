<template>
    <div>
      <h1>Credit Cards</h1>
      <ul>
        <li v-for="card in creditCards" :key="card.id">
          {{ card.cardNumber }} - {{ card.cardHolderName }}
          <button @click="removeCreditCard(card.id)">Remove</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        creditCards: []
      };
    },
    methods: {
      fetchCreditCards() {
        const userId = this.$store.state.user.id;
        ApiService.CreditCards.getCreditCards(userId)
          .then(response => {
            this.creditCards = response.data;
          })
          .catch(error => {
            console.error('Error fetching credit cards:', error);
          });
      },
      addCreditCard(creditCard) {
        const userId = this.$store.state.user.id;
        ApiService.CreditCards.addCreditCard(userId, creditCard)
          .then(response => {
            this.creditCards.push(response.data);
          })
          .catch(error => {
            console.error('Error adding credit card:', error);
          });
      },
      removeCreditCard(cardId) {
        const userId = this.$store.state.user.id;
        ApiService.CreditCards.deleteCreditCard(userId, cardId)
          .then(() => {
            this.creditCards = this.creditCards.filter(card => card.id !== cardId);
          })
          .catch(error => {
            console.error('Error removing credit card:', error);
          });
      }
    },
    created() {
      this.fetchCreditCards();
    }
  };
  </script>
  
  <style>
  /* הוסף CSS אם צריך */
  </style>
  