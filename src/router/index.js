import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/employees',
    name: 'employees',
    component: () => import('@/views/Employees.vue')
  },
  {
    path: '/documents',
    name: 'documents',
    component: () => import('@/views/Documents.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
