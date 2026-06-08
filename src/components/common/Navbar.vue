<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()

const authStore = useAuthStore()

const logout = async () => {

  await authStore.logout()

  router.push('/login')
}
</script>

<template>
  <nav
    class="bg-black text-white px-6 py-4 flex justify-between"
  >
    <h1
      class="font-bold text-xl"
    >
      Music Player
    </h1>

    <div class="flex gap-4">

      <router-link to="/">
        Home
      </router-link>

      <router-link to="/search">
        Search
      </router-link>

      <router-link to="/library">
        Library
      </router-link>

      <button
        @click="logout"
      >
        Logout
      </button>

    </div>
  </nav>
</template>