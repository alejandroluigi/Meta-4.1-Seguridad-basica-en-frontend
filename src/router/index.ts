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
    path: '/dashboard',
    component: () => import('../views/Dashboard.vue') // crea uno simple
  },
  {
    path:'/busquedas',
    component: () =>
      import('../views/Busqueda.vue')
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

router.beforeEach(async (to) => {

  const publicRoutes = [
    '/login'
  ];

  // RUTAS PUBLICAS

  if(publicRoutes.includes(to.path)){

    return true;
    //return next();
  }

  try{

    const res = await fetch(

      'https://localhost:3001/auth/me',
      {

        credentials:'include'
      }
    );

    // NO AUTORIZADO

    if(!res.ok){

      //return next('/login');
      return '/login';
    }

    return true;
    //next();

  }catch{

    return '/login';
  }
});

export default router