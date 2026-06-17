import { createRouter, createWebHistory } from 'vue-router'

const routes = [
// { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
// { path: '/portfolio', component: Portfolio, meta: { requiresAuth: true } },
// { path: '/admin', component: Admin, meta: { requiresAuth: true, requiresAdmin: true } }
]

const router = createRouter({
	history: createWebHistory(),
	routes
})

router.beforeEach((to, from, next) => {
	const authStore = useAuthStore()
	if(to.meta.requiresAuth && !authStore.isLoggedIn) {
		next('/login')
	} else {
		if(to.meta.requiresAdmin && authStore.role !== 'admin') {
			next('/portfolio')
		} else {
			next()
		}
	}
})

export default router