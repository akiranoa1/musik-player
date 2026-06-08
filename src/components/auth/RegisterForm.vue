<template>
  <form @submit.prevent="handleSubmit" class="login-form">
    <h2>Create Account</h2>

    <div class="form-group">
      <label>Username</label>
      <input
        v-model="username"
        type="text"
        required
      />
    </div>

    <div class="form-group">
      <label>Email</label>
      <input
        v-model="email"
        type="email"
        required
      />
    </div>

    <div class="form-group">
      <label>Password</label>
      <input
        v-model="password"
        type="password"
        required
      />
    </div>

    <button
      type="submit"
      class="btn-login"
    >
      Register
    </button>

    <div class="auth-switch">
      Sudah punya akun?
      <RouterLink to="/login">
        Login
      </RouterLink>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['register'])

const username = ref('')
const email = ref('')
const password = ref('')

const handleSubmit = () => {
  emit('register', {
    username: username.value,
    email: email.value,
    password: password.value
  })
}
</script>

<style scoped>
.login-form {
  width: 100%;
  max-width: 450px;
  margin: auto;
  padding: 40px;
  background: rgba(30, 30, 30, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.4),
    0 0 30px rgba(29, 185, 84, 0.15);
  color: white;
}

.login-form h2 {
  margin: 0 0 10px;
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
}

.subtitle {
  text-align: center;
  color: #b3b3b3;
  margin-bottom: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

.form-group label {
  margin-bottom: 8px;
  color: #d1d1d1;
  font-size: 0.95rem;
}

.form-group input {
  padding: 14px 16px;
  border: 1px solid #333;
  border-radius: 12px;
  background: #242424;
  color: white;
  font-size: 15px;
  transition: all 0.3s ease;
}

.form-group input::placeholder {
  color: #888;
}

.form-group input:focus {
  outline: none;
  border-color: #1db954;
  box-shadow: 0 0 15px rgba(29, 185, 84, 0.4);
}

.btn-login {
  width: 100%;
  padding: 15px;
  margin-top: 10px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    #1db954,
    #1ed760
  );
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(29, 185, 84, 0.35);
}

.btn-login:active {
  transform: translateY(0);
}

.auth-switch {
  margin-top: 20px;
  text-align: center;
  color: #b3b3b3;
}

.auth-switch a {
  color: #1db954;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.auth-switch a:hover {
  color: #1ed760;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .login-form {
    padding: 30px 24px;
    margin: 20px;
  }

  .login-form h2 {
    font-size: 1.75rem;
  }
}
</style>