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

router.beforeEach(async (to, from, next) => {

  const token = localStorage.getItem('token');

  const publicRoutes = [
    '/login',
    '/oauth-success'
  ];

  // Ruta pública
  if (publicRoutes.includes(to.path)) {
    return next();
  }

  // Sin token
  if (!token) {
    return next('/login');
  }

  try {

    const res = await fetch(
      'https://localhost:3001/auth/me',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // Token inválido o usuario inactivo
    if (!res.ok) {

      localStorage.removeItem('token');

      return next('/login');
    }

    next();

  } catch {

    localStorage.removeItem('token');

    next('/login');
  }
});

export default router