<template>
  <div class="p-6">
    <div class="flex items-center gap-4">
      <img
        src="https://placehold.co/150"
        class="w-24 h-24 rounded-full"
      />

      <div>
        <h2 class="text-2xl font-bold">
          Username
        </h2>

        <p class="text-gray-500">
          user@email.com
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>