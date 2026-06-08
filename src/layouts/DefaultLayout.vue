<template>
  <div class="h-screen flex flex-col">

    <Navbar />

    <div class="flex flex-1 overflow-hidden">

      <Sidebar />

      <main
        class="flex-1 overflow-y-auto bg-zinc-100"
      >
        <router-view />
      </main>

    </div>

    <MusicPlayer />

  </div>
</template>

<script setup>
import Navbar from '@/components/common/Navbar.vue'
import Sidebar from '@/components/common/Sidebar.vue'
import MusicPlayer from '@/components/player/MusicPlayer.vue'
</script>