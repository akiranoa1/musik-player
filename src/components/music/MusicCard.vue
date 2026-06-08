<template>
  <div
    class="bg-zinc-800 text-white rounded-lg p-4"
  >
    <img
      :src="music.cover_url"
      class="w-full rounded-lg"
    >

    <h3 class="font-semibold mt-3">
      {{ music.title }}
    </h3>

    <p class="text-gray-400">
      {{ music.artist }}
    </p>

    <button
      class="mt-3 bg-green-500 px-4 py-2 rounded"
      @click="play"
    >
      Play
    </button>
  </div>
  <div>
  {{ formatDuration(playerStore.currentTime) }}
  /
  {{ formatDuration(playerStore.duration) }}
  </div>
</template>

<script setup>
import { usePlayerStore } from '@/stores/player'
import { formatDuration } from '@/utils/formatDuration'

const props = defineProps({
  music: Object
})

const playerStore = usePlayerStore()

const play = () => {
  playerStore.play(props.music)
}
</script>