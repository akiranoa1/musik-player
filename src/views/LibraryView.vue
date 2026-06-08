<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-5">
      Perpustakaan Saya
    </h1>

    <div class="grid md:grid-cols-3 gap-4">
      <PlaylistCard
        v-for="playlist in playlists"
        :key="playlist.id"
        :playlist="playlist"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

import PlaylistCard from '@/components/music/PlaylistCard.vue'

import { useAuthStore } from '@/stores/auth'
import { usePlaylistStore } from '@/stores/playlist'

const authStore = useAuthStore()
const playlistStore = usePlaylistStore()

onMounted(async () => {
  if (!authStore.user) {
    await authStore.getCurrentUser()
  }

  if (authStore.user) {
    await playlistStore.fetchPlaylists(
      authStore.user.id
    )
  }
})
</script>