<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">
      Upload Lagu
    </h1>

    <form
      @submit.prevent="uploadMusic"
      class="space-y-4"
    >
      <input
        v-model="title"
        type="text"
        placeholder="Judul Lagu"
        class="w-full border p-3 rounded"
      />

      <input
        v-model="artist"
        type="text"
        placeholder="Nama Artist"
        class="w-full border p-3 rounded"
      />

      <input
        type="file"
        accept=".mp3"
        @change="handleMusic"
      />

      <input
        type="file"
        accept="image/*"
        @change="handleCover"
      />

      <button
        class="bg-green-500 text-white px-5 py-3 rounded"
      >
        Upload
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { uploadService }
from '@/services/uploadService'

import { musicService }
from '@/services/musicService'

const title = ref('')
const artist = ref('')

const musicFile = ref(null)
const coverFile = ref(null)

const handleMusic = (e) => {
  musicFile.value = e.target.files[0]
}

const handleCover = (e) => {
  coverFile.value = e.target.files[0]
}

const uploadMusic = async () => {

  const musicUrl =
    await uploadService.uploadMusic(
      musicFile.value
    )

  const coverUrl =
    await uploadService.uploadCover(
      coverFile.value
    )

  await musicService.createMusic({
    title: title.value,
    artist: artist.value,
    music_url: musicUrl,
    cover_url: coverUrl
  })

  alert('Upload berhasil')
}
</script>