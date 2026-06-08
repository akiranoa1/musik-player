import { defineStore } from 'pinia'
import { supabase } from '@/services/supabase'

export const usePlaylistStore = defineStore('playlist', {
  state: () => ({
    playlists: [],
    loading: false
  }),

  actions: {
    async fetchPlaylists(userId) {
      try {
        this.loading = true

        const { data, error } =
          await supabase
            .from('playlists')
            .select('*')
            .eq('user_id', userId)

        if (error) throw error

        this.playlists = data
      } catch (error) {
        console.error(error.message)
      } finally {
        this.loading = false
      }
    },

    async createPlaylist(name, userId) {
      const { data, error } =
        await supabase
          .from('playlists')
          .insert([
            {
              name,
              user_id: userId
            }
          ])
          .select()

      if (error) throw error

      this.playlists.push(data[0])
    },

    async deletePlaylist(id) {
      const { error } =
        await supabase
          .from('playlists')
          .delete()
          .eq('id', id)

      if (error) throw error

      this.playlists =
        this.playlists.filter(
          playlist => playlist.id !== id
        )
    },

    async addSongToPlaylist(
      playlistId,
      musicId
    ) {
      const { error } =
        await supabase
          .from('playlist_songs')
          .insert([
            {
              playlist_id: playlistId,
              music_id: musicId
            }
          ])

      if (error) throw error
    },

    async removeSongFromPlaylist(
      playlistId,
      musicId
    ) {
      const { error } =
        await supabase
          .from('playlist_songs')
          .delete()
          .eq('playlist_id', playlistId)
          .eq('music_id', musicId)

      if (error) throw error
    }
  }
})