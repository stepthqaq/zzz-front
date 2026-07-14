import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/characters', name: 'characters', component: () => import('@/views/CharactersView.vue') },
  { path: '/factions', name: 'factions', component: () => import('@/views/FactionsView.vue') },
  { path: '/characters/:slug', name: 'character', component: () => import('@/views/CharacterDetailView.vue') },
  { path: '/factions/:slug', name: 'faction', component: () => import('@/views/FactionDetailView.vue') },
  { path: '/news', name: 'news', component: () => import('@/views/NewsView.vue') },
  { path: '/news/:slug', name: 'newsDetail', component: () => import('@/views/NewsDetailView.vue') },
  { path: '/admin/login', name: 'adminLogin', component: () => import('@/views/admin/AdminLogin.vue') },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/admin/AdminDashboard.vue'),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem('admin_token')) {
    return { name: 'adminLogin' };
  }
});

export default router;
