<template>
  <div class="bg-zinc-800 text-white p-4 rounded-lg">
    <h3 class="font-bold">
      {{ playlist.name }}
    </h3>

    <p>
      {{ playlist.totalSongs || 0 }} Lagu
    </p>
  </div>
</template>

<script setup>
defineProps({
  playlist: Object
})
</script>