<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold">
      Playlist
    </h1>

    <div class="mt-5">
      <MusicList />
    </div>
  </div>

  <MusicList
  :musics="musicStore.musics"
  />
</template>

<script setup>
import { onMounted } from 'vue'

import MusicList from '@/components/music/MusicList.vue'

import { useMusicStore } from '@/stores/music'

const musicStore = useMusicStore()

onMounted(async () => {
  await musicStore.fetchMusics()
})
</script>