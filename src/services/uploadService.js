import { supabase } from './supabase'

export const uploadService = {

  async uploadMusic(file) {

    const fileName =
      `${Date.now()}-${file.name}`

    const { error } =
      await supabase.storage
        .from('music-files')
        .upload(
          fileName,
          file
        )

    if (error) throw error

    const {
      data: { publicUrl }
    } = supabase.storage
      .from('music-files')
      .getPublicUrl(fileName)

    return publicUrl
  },

  async uploadCover(file) {

    const fileName =
      `${Date.now()}-${file.name}`

    const { error } =
      await supabase.storage
        .from('cover-images')
        .upload(
          fileName,
          file
        )

    if (error) throw error

    const {
      data: { publicUrl }
    } = supabase.storage
      .from('cover-images')
      .getPublicUrl(fileName)

    return publicUrl
  }
}