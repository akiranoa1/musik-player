<template>
  <input
    type="range"
    min="0"
    max="100"
    class="w-full"
    v-model="progress"
  >
</template>

<script setup>
import { ref } from 'vue'

const progress = ref(0)
</script>