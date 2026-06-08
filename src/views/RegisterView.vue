<script setup>
import RegisterForm from '@/components/auth/RegisterForm.vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const register = async (data) => {
  try {
    await authStore.register(
      data.email,
      data.password,
      data.username
    )

    alert(
      'Registrasi berhasil. Silakan cek email untuk verifikasi.'
    )

    router.push('/login')
  } catch (error) {
    alert(error.message)
  }
}
</script>

<template>
  <div class="login-page">
    <RegisterForm @register="register" />
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background:
    radial-gradient(
      circle at top left,
      rgba(29, 185, 84, 0.25),
      transparent 35%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(0, 153, 255, 0.15),
      transparent 35%
    ),
    #121212;

  padding: 20px;
}
</style>