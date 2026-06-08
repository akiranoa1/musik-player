import { defineStore } from 'pinia'

export const usePlayerStore = defineStore('player', {
  state: () => ({
    currentSong: null,
    queue: [],
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 100,
    repeat: false,
    shuffle: false
  }),

  getters: {
    progressPercent(state) {
      if (!state.duration) return 0

      return (
        (state.currentTime / state.duration) * 100
      )
    }
  },

  actions: {
    play(song) {
      this.currentSong = song
      this.isPlaying = true
    },

    pause() {
      this.isPlaying = false
    },

    resume() {
      this.isPlaying = true
    },

    stop() {
      this.currentSong = null
      this.isPlaying = false
    },

    setTime(time) {
      this.currentTime = time
    },

    setDuration(duration) {
      this.duration = duration
    },

    setVolume(volume) {
      this.volume = volume
    },

    addToQueue(song) {
      this.queue.push(song)
    },

    clearQueue() {
      this.queue = []
    },

    nextSong() {
      if (!this.queue.length) return

      this.currentSong = this.queue.shift()
    }
  }
})