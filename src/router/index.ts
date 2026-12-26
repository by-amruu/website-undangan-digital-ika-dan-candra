import { createRouter, createWebHistory } from 'vue-router'
import InvitationView from '@/views/InvitationView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'invitation',
      component: InvitationView,
    },
    {
      path: '/generator',
      name: 'generator',
      component: () => import('@/views/GeneratorView.vue'),
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/AdminModerationView.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
