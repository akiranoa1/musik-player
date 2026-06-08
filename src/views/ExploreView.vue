<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-5">
      Explore
    </h1>

    <div class="grid md:grid-cols-4 gap-4">
      <AlbumCard
        v-for="album in albums"
        :key="album.id"
        :album="album"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AlbumCard from '@/components/music/AlbumCard.vue'

const albums = ref([])
</script>