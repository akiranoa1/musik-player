<template>
  <div class="flex gap-3">
    <button
      class="bg-white px-3 py-2 rounded"
    >
      ⏮
    </button>

    <button
      class="bg-green-500 px-4 py-2 rounded"
      @click="$emit('toggle')"
    >
      ▶
    </button>

    <button
      class="bg-white px-3 py-2 rounded"
    >
      ⏭
    </button>
  </div>
</template>