import { defineStore } from 'pinia'
import { supabase } from '@/services/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false
  }),

  getters: {
    isLoggedIn: (state) => !!state.user
  },

  actions: {
    async getCurrentUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      this.user = user
    },

    async login(email, password) {

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password
    })

  if (error) throw error

  this.user = data.user

  return data
},

   async register(email, password, username) {

  const { data, error } =
    await supabase.auth.signUp({
  email,
  password,
  options: {
    emailRedirectTo: 'http://localhost:5173'
  }
})

  if (error) throw error

  if (data.user) {
    await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        username
      })
  }

  return data
},

    async logout() {
      await supabase.auth.signOut()

      this.user = null
    }
  }
})