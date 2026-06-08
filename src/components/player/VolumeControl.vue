<template>
  <input
    type="range"
    min="0"
    max="100"
    v-model="volume"
  >
</template>

<script setup>
import { ref } from 'vue'

const volume = ref(100)
</script>