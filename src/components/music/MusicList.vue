<template>
  <div class="space-y-3">
    <div
      v-for="music in musics"
      :key="music.id"
      class="flex items-center justify-between border-b py-3"
    >
      <div>
        <h4>{{ music.title }}</h4>
        <p>{{ music.artist }}</p>
      </div>

      <button
        @click="play(music)"
        class="bg-green-500 text-white px-4 py-2 rounded"
      >
        Play
      </button>
    </div>
  </div>
</template>

<script setup>
import { usePlayerStore } from '@/stores/player'
import { formatDuration } from '@/utils/formatDuration'

const props = defineProps({
  musics: {
    type: Array,
    default: () => []
  }
})

const playerStore = usePlayerStore()

const play = (song) => {
  playerStore.play(song)
}
</script>