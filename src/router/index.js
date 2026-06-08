import {  createRouter,  createWebHistory} from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const routes = [

  {
    path: '/',
    component: () =>
      import('@/layouts/DefaultLayout.vue'),

    meta: {
      requiresAuth: true
    },

    children: [

      {
        path: '',
        name: 'home',
        component: () =>
          import( '@/views/HomeView.vue')
      },

      {
        path: 'search',
        name: 'search',
        component: () =>
          import(  '@/views/SearchView.vue')
      },

      {
        path: 'explore',
        name: 'explore',
        component: () =>
          import('@/views/ExploreView.vue')
      },

      {
        path: 'library',
        name: 'library',
        component: () =>
          import('@/views/LibraryView.vue')
      },

      {
        path: 'playlist/:id',
        name: 'playlist',
        component: () =>
          import('@/views/PlaylistView.vue')
      },

      {
        path: 'album/:id',
        name: 'album',
        component: () =>
          import('@/views/AlbumView.vue')
      },

      {
        path: 'profile',
        name: 'profile',
        component: () =>
          import( '@/views/ProfileView.vue')
      },

      {
        path: 'upload',
        name: 'upload',
        component: () =>
          import('@/views/UploadView.vue')
      }

    ]
  },

  {
    path: '/',
    component: () =>
      import('@/layouts/AuthLayout.vue'),

    children: [

      {
        path: '/login',
        name: 'login',
        component: () =>
          import('@/views/LoginView.vue')
      },

      {
        path: '/register',
        name: 'register',
        component: () =>
          import('@/views/RegisterView.vue')
      }

    ]
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () =>
      import('@/views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(
  async ( to, from, next ) => {

    const authStore = useAuthStore()

    if (!authStore.user) {
      await authStore.getCurrentUser()
    }

    if (
      to.meta.requiresAuth &&
      !authStore.user
    ) {
      next('/login')
      return
    }

    if (
      (
        to.path === '/login' ||
        to.path === '/register'
      ) &&
      authStore.user
    ) {
      next('/')
      return
    }

    next()
  }
)

export default router