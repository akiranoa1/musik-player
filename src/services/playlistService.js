import { supabase } from './supabase'

export const playlistService = {

  async getUserPlaylists(userId) {

    const { data, error } =
      await supabase
        .from('playlists')
        .select('*')
        .eq('user_id', userId)

    if (error) throw error

    return data
  },

  async createPlaylist(
    name,
    userId
  ) {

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

    return data[0]
  },

  async deletePlaylist(id) {

    const { error } =
      await supabase
        .from('playlists')
        .delete()
        .eq('id', id)

    if (error) throw error
  },

  async addSong(
    playlistId,
    musicId
  ) {

    const { data, error } =
      await supabase
        .from('playlist_songs')
        .insert([
          {
            playlist_id: playlistId,
            music_id: musicId
          }
        ])
        .select()

    if (error) throw error

    return data[0]
  },

  async removeSong(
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
  },

  async getPlaylistSongs(
    playlistId
  ) {

    const { data, error } =
      await supabase
        .from('playlist_songs')
        .select(`
          *,
          musics(*)
        `)
        .eq(
          'playlist_id',
          playlistId
        )

    if (error) throw error

    return data
  }
}