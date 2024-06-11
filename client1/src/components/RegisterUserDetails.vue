<template>
  <div>
    <h3>User Details</h3>
    <div class="form-group">
      <label for="firstName">First Name</label>
      <input type="text" id="firstName" :value="user.firstName" @input="updateField('firstName', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="lastName">Last Name</label>
      <input type="text" id="lastName" :value="user.lastName" @input="updateField('lastName', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="age">Age</label>
      <input type="number" id="age" :value="user.age" @input="updateField('age', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" :value="user.email" @input="updateField('email', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="phone">Phone</label>
      <input type="text" id="phone" :value="user.phone" @input="updateField('phone', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="password">Password</label>
      <input type="password" id="password" :value="user.password" @input="updateField('password', $event.target.value)" class="form-control" required>
    </div>
    <div class="form-group">
      <label for="confirmPassword">Confirm Password</label>
      <input type="password" id="confirmPassword" :value="confirmPassword" @input="$emit('update:confirmPassword', $event.target.value)" class="form-control" required>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    user: {
      type: Object,
      required: true
    },
    confirmPassword: {
      type: String,
      required: true
    }
  },
  methods: {
    updateField(field, value) {
      this.$emit('update:user', { ...this.user, [field]: value });
    }
  }
};
</script>