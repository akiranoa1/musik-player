<template>
  <div
    class="fixed bottom-0 left-0 right-0 bg-zinc-900 text-white p-4"
  >
    <div
      class="grid grid-cols-3 items-center gap-4"
    >
      <NowPlaying
        :song="playerStore.currentSong"
      />

      <div>
        <PlayerControls
          @toggle="toggle"
        />

        <ProgressBar />
      </div>

      <div class="flex justify-end">
        <VolumeControl />
      </div>
    </div>

    <audio
      ref="audio"
      :src="player.currentSong?.music_url"
    />

    <div>
      {{ formatDuration(playerStore.currentTime) }}

      /

      {{ formatDuration(playerStore.duration) }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

import { formatDuration } from '@/utils/formatDuration'
import { usePlayerStore } from '@/stores/player'

import NowPlaying from './NowPlaying.vue'
import PlayerControls from './PlayerControls.vue'
import ProgressBar from './ProgressBar.vue'
import VolumeControl from './VolumeControl.vue'

const playerStore = usePlayerStore()

const audio = ref(null)

watch(
  () => playerStore.currentSong,
  async (song) => {
    if (!song || !audio.value) return

    audio.value.src = song.music_url

    await audio.value.play()

    playerStore.isPlaying = true
  }
)

const toggle = () => {
  if (!audio.value) return

  if (playerStore.isPlaying) {
    audio.value.pause()
    playerStore.pause()
  } else {
    audio.value.play()
    playerStore.resume()
  }
}
</script>