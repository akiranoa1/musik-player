<script setup>
import LoginForm from '@/components/auth/LoginForm.vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const login = async (credentials) => {
  try {
    await authStore.login(
      credentials.email,
      credentials.password
    )

    router.push('/')
  } catch (error) {
    console.error(error)
    alert(error.message)
  }
}
</script>

<template>
  <div class="login-page">
    <LoginForm @login="login" />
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
      rgba(29,185,84,0.25),
      transparent 35%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(0,153,255,0.15),
      transparent 35%
    ),
    #121212;
    
  padding: 20px;
}
</style><style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background:
    radial-gradient(
      circle at top left,
      rgba(29,185,84,0.25),
      transparent 35%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(0,153,255,0.15),
      transparent 35%
    ),
    #121212;
    
  padding: 20px;
}
</style>