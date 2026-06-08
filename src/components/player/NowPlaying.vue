<template>
  <div>
    <h4>
      {{ song?.title || 'Tidak ada lagu' }}
    </h4>

    <p>
      {{ song?.artist || '-' }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  song: Object
})
</script>