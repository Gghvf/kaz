import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Главная',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/contacts',
    name: 'Контакты',
    component: () => import('../views/ContactsView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // всегда прокручивать к началу страницы
    return { top: 0 }
  }
})

export default router
