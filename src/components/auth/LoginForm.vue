<template>
  <form @submit.prevent="handleSubmit" class="login-form">
    <h2>Welcome Back</h2>

    <div class="form-group">
      <label>Email</label>
      <input
        v-model="email"
        type="email"
        placeholder="Masukkan email"
        required
      />
    </div>

    <div class="form-group">
      <label>Password</label>
      <input
        v-model="password"
        type="password"
        placeholder="Masukkan password"
        required
      />
    </div>

    <button
      type="submit"
      :disabled="loading"
      class="btn-login"
    >
      Login
    </button>

    <div class="auth-switch">
      Belum punya akun?
      <RouterLink to="/register">
        Daftar sekarang
      </RouterLink>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['login'])

const email = ref('')
const password = ref('')
const loading = ref(false)

const handleSubmit = () => {
  emit('login', {
    email: email.value,
    password: password.value
  })
}
</script>

<style scoped>
.login-form {
  width: 100%;
  max-width: 420px;
  margin: auto;
  padding: 40px;
  background: rgba(30, 30, 30, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow:
    0 20px 40px rgba(0,0,0,0.4),
    0 0 30px rgba(29,185,84,0.15);
  color: white;
}

.login-form h2 {
  margin: 0;
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
}

.subtitle {
  text-align: center;
  color: #b3b3b3;
  margin-top: 8px;
  margin-bottom: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

.form-group label {
  margin-bottom: 8px;
  font-size: 0.95rem;
  color: #d1d1d1;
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
  box-shadow: 0 0 15px rgba(29,185,84,0.4);
}

.btn-login {
  width: 100%;
  padding: 15px;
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

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(29,185,84,0.35);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>