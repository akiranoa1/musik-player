<template>
  <div class="bg-zinc-800 text-white p-4 rounded-lg">
    <img
      :src="album.cover"
      class="rounded-lg mb-3"
    >

    <h3>{{ album.name }}</h3>
  </div>
</template>

<script setup>
defineProps({
  album: Object
})
</script>