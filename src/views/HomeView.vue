<script setup>
import { onMounted } from 'vue'
import { useMusicStore } from '@/stores/music'
import MusicCard from '@/components/music/MusicCard.vue'

const musicStore = useMusicStore()

onMounted(async () => {
  await musicStore.fetchMusics()
})
</script>

<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">
      Beranda
    </h1>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <MusicCard
        v-for="music in musicStore.musics"
        :key="music.id"
        :music="music"
      />
    </div>
  </div>
</template> 