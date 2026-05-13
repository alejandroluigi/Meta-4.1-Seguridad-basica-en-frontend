/**
 * router/index.ts
 *
 * Manual routes for ./src/pages/*.vue
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/oauth-success',
    component: () => import('../views/OAuthSuccess.vue')
  },
  {
    path: '/dashboard',
    component: () => import('../views/Dashboard.vue') // crea uno simple
  },
  {
    path: '/usuarios',
    component: () => import('../views/Usuarios.vue')
  },
  {
    path: '/tareas',
    component: () => import('../views/Tareas.vue')
  },
  {
    path: '/tags',
    component: () => import('../views/Tags.vue')
  },
  {
    path: '/personas',
    component: () => import('../views/Personas.vue')
  }

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  // rutas públicas
  if (to.path === '/login' || to.path === '/oauth-success') {
    return next();
  }

  // si no hay token → login
  if (!token) {
    return next('/login');
  }

  next();
});

export default router