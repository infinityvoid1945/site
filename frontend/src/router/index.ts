import { createRouter, createWebHistory } from 'vue-router'
import { nextTick } from 'vue'
import { getAdminToken, getUserToken } from '@/utils/auth'
import PublicLayout from '@/layouts/PublicLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import UserLayout from '@/layouts/UserLayout.vue'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Shop from '@/pages/Shop.vue'
import ProductDetail from '@/pages/ProductDetail.vue'
import Cart from '@/pages/Cart.vue'
import Checkout from '@/pages/Checkout.vue'
import Donate from '@/pages/Donate.vue'
import AdminLogin from '@/admin/Login.vue'
import AdminDashboard from '@/admin/Dashboard.vue'
import AdminContent from '@/admin/Content.vue'
import AdminCategories from '@/admin/Categories.vue'
import AdminProducts from '@/admin/Products.vue'
import AdminOrders from '@/admin/Orders.vue'
import AdminMedia from '@/admin/Media.vue'
import AdminSettings from '@/admin/Settings.vue'
import AdminPassword from '@/admin/Password.vue'
import AdminUsers from '@/admin/Users.vue'
import UserLogin from '@/user/Login.vue'
import UserRegister from '@/user/Register.vue'
import UserDashboard from '@/user/Dashboard.vue'
import UserOrders from '@/user/Orders.vue'
import UserProfile from '@/user/Profile.vue'
import UserProducts from '@/user/Products.vue'
import NotFound from '@/pages/NotFound.vue'
import { bootstrapTranslate } from '@/utils/translate'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: [
        { path: '', name: 'home', component: Home },
        { path: 'about', name: 'about', component: About },
        { path: 'shop', name: 'shop', component: Shop },
        { path: 'shop/:id', name: 'product-detail', component: ProductDetail },
        { path: 'cart', name: 'cart', component: Cart, meta: { requiresUserAuth: true } },
        { path: 'checkout', name: 'checkout', component: Checkout, meta: { requiresUserAuth: true } },
        { path: 'donate', name: 'donate', component: Donate },
        { path: 'order', redirect: '/account/orders' },
      ],
    },
    {
      path: '/account/login',
      name: 'user-login',
      component: UserLogin,
    },
    {
      path: '/account/register',
      name: 'user-register',
      component: UserRegister,
    },
    {
      path: '/account',
      component: UserLayout,
      meta: { requiresUserAuth: true },
      children: [
        { path: '', redirect: '/account/dashboard' },
        { path: 'dashboard', name: 'user-dashboard', component: UserDashboard },
        { path: 'orders', name: 'user-orders', component: UserOrders },
        { path: 'products', name: 'user-products', component: UserProducts },
        { path: 'profile', name: 'user-profile', component: UserProfile },
      ],
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: AdminLogin,
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', redirect: '/admin/dashboard' },
        { path: 'dashboard', name: 'admin-dashboard', component: AdminDashboard },
        { path: 'content', name: 'admin-content', component: AdminContent },
        { path: 'categories', name: 'admin-categories', component: AdminCategories },
        { path: 'products', name: 'admin-products', component: AdminProducts },
        { path: 'orders', name: 'admin-orders', component: AdminOrders },
        { path: 'users', name: 'admin-users', component: AdminUsers },
        { path: 'media', name: 'admin-media', component: AdminMedia },
        { path: 'settings', name: 'admin-settings', component: AdminSettings },
        { path: 'password', name: 'admin-password', component: AdminPassword },
      ],
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !getAdminToken()) {
    return { name: 'admin-login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresUserAuth && !getUserToken()) {
    return { name: 'user-login', query: { redirect: to.fullPath } }
  }
  return true
})

router.afterEach(() => {
  nextTick(() => {
    bootstrapTranslate()
  })
})

export default router
