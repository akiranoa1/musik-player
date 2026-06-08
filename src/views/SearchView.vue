<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-5">
      Cari Lagu
    </h1>

    <input
      v-model="keyword"
      type="text"
      placeholder="Cari lagu..."
      class="w-full p-3 rounded-lg border"
    />

    <div class="mt-5">
      <MusicCard
        v-for="music in filteredMusic"
        :key="music.id"
        :music="music"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useMusicStore } from '@/stores/music'
import MusicCard from '@/components/music/MusicCard.vue'

const keyword = ref('')

const musicStore = useMusicStore()

onMounted(async () => {
  await musicStore.fetchMusics()
})

const filteredMusic = computed(() => {
  return musicStore.musics.filter(song =>
    song.title
      .toLowerCase()
      .includes(keyword.value.toLowerCase())
  )
})
</script>