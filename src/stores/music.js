import { defineStore } from 'pinia'
import { supabase } from '@/services/supabase'

export const useMusicStore = defineStore('music', {
  state: () => ({
    musics: [],
    loading: false
  }),

  getters: {
    totalSongs(state) {
      return state.musics.length
    }
  },

  actions: {
    async fetchMusics() {
      try {
        this.loading = true

        const { data, error } =
          await supabase
            .from('musics')
            .select('*')
            .order('created_at', {
              ascending: false
            })

        if (error) throw error

        this.musics = data
      } catch (error) {
        console.error(error.message)
      } finally {
        this.loading = false
      }
    },

    async fetchMusicById(id) {
      const { data, error } =
        await supabase
          .from('musics')
          .select('*')
          .eq('id', id)
          .single()

      if (error) throw error

      return data
    },

    async deleteMusic(id) {
      const { error } =
        await supabase
          .from('musics')
          .delete()
          .eq('id', id)

      if (error) throw error

      this.musics =
        this.musics.filter(
          item => item.id !== id
        )
    }
  }
})