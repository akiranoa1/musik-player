import { supabase } from './supabase'

export const musicService = {

  async getAllMusics() {

    const { data, error } =
      await supabase
        .from('musics')
        .select('*')
        .order('created_at', {
          ascending: false
        })

    if (error) throw error

    return data
  },

  async getMusicById(id) {

    const { data, error } =
      await supabase
        .from('musics')
        .select('*')
        .eq('id', id)
        .single()

    if (error) throw error

    return data
  },

  async createMusic(payload) {

    const { data, error } =
      await supabase
        .from('musics')
        .insert([payload])
        .select()

    if (error) throw error

    return data[0]
  },

  async updateMusic(id, payload) {

    const { data, error } =
      await supabase
        .from('musics')
        .update(payload)
        .eq('id', id)
        .select()

    if (error) throw error

    return data[0]
  },

  async deleteMusic(id) {

    const { error } =
      await supabase
        .from('musics')
        .delete()
        .eq('id', id)

    if (error) throw error
  }
}