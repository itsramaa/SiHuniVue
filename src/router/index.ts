import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import DashboardLayout from '@/layout/DashboardLayout.vue'
import AuthLayout from '@/layout/AuthLayout.vue'
import DashboardView from '@/views/dashboard/DashboardView.vue'

// Merchant
import MerchantList from '@/views/dashboard/merchant/MerchantList.vue'
import DetailMerchant from '@/views/dashboard/merchant/DetailMerchant.vue'
import AddMerchant from '@/views/dashboard/merchant/AddMerchant.vue'
import EditMerchant from '@/views/dashboard/merchant/EditMerchant.vue'

// Tenant
import TenantList from '@/views/dashboard/tenant/TenantList.vue'
import DetailTenant from '@/views/dashboard/tenant/DetailTenant.vue'
import AddTenant from '@/views/dashboard/tenant/AddTenant.vue'
import EditTenant from '@/views/dashboard/tenant/EditTenant.vue'

// Property
import PropertyList from '@/views/dashboard/property/PropertyList.vue'
import DetailProperty from '@/views/dashboard/property/DetailProperty.vue'
import AddProperty from '@/views/dashboard/property/AddProperty.vue'
import EditProperty from '@/views/dashboard/property/EditProperty.vue'

// Room
import RoomList from '@/views/dashboard/room/RoomList.vue'
import DetailRoom from '@/views/dashboard/room/DetailRoom.vue'
import AddRoom from '@/views/dashboard/room/AddRoom.vue'
import EditRoom from '@/views/dashboard/room/EditRoom.vue'

// Contract
import ContractList from '@/views/dashboard/contract/ContractList.vue'
import DetailContract from '@/views/dashboard/contract/DetailContract.vue'
import AddContract from '@/views/dashboard/contract/AddContract.vue'
import EditContract from '@/views/dashboard/contract/EditContract.vue'

// Invoice
import InvoiceList from '@/views/dashboard/invoice/InvoiceList.vue'
import DetailInvoice from '@/views/dashboard/invoice/DetailInvoice.vue'
import AddInvoice from '@/views/dashboard/invoice/AddInvoice.vue'
import EditInvoice from '@/views/dashboard/invoice/EditInvoice.vue'

// Payment
import PaymentList from '@/views/dashboard/payment/PaymentList.vue'
import DetailPayment from '@/views/dashboard/payment/DetailPayment.vue'
import AddPayment from '@/views/dashboard/payment/AddPayment.vue'
import EditPayment from '@/views/dashboard/payment/EditPayment.vue'

// Settings
import AccountSettings from '@/views/dashboard/settings/AccountSettings.vue'
import BillingSettings from '@/views/dashboard/settings/BillingSettings.vue'
import NotificationSettings from '@/views/dashboard/settings/NotificationSettings.vue'
import SecuritySettingsView from '@/views/dashboard/settings/SecuritySettingsView.vue'

// Reports
import ReportsView from '@/views/dashboard/reports/ReportsView.vue'
import ReportGeneratorView from '@/views/dashboard/reports/ReportGeneratorView.vue'
import ScheduledReportsView from '@/views/dashboard/reports/ScheduledReportsView.vue'

// Analytics
import AnalyticsView from '@/views/dashboard/analytics/AnalyticsView.vue'

// Activity Log
import ActivityLogView from '@/views/dashboard/activity-log/ActivityLogView.vue'

// Settings
import PreferencesSettingsView from '@/views/dashboard/settings/PreferencesSettingsView.vue'

// Public Pages
import PricingView from '@/views/PricingView.vue'
import BlogView from '@/views/BlogView.vue'
import DocumentationView from '@/views/DocumentationView.vue'

// Auth
import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'
import ForgotPasswordView from '@/views/auth/ForgotPasswordView.vue'
import ResetPasswordView from '@/views/auth/ResetPasswordView.vue'
import VerifyEmailView from '@/views/auth/VerifyEmailView.vue'

// Error Pages
import NotFoundView from '@/views/errors/NotFoundView.vue'
import ForbiddenView from '@/views/errors/ForbiddenView.vue'
import ServerErrorView from '@/views/errors/ServerErrorView.vue'

// Public Pages
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import PrivacyView from '@/views/PrivacyView.vue'
import TermsView from '@/views/TermsView.vue'
import FAQView from '@/views/FAQView.vue'
import ContactView from '@/views/ContactView.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyView,
  },
  {
    path: '/terms',
    name: 'terms',
    component: TermsView,
  },
  {
    path: '/faq',
    name: 'faq',
    component: FAQView,
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: PricingView,
  },
  {
    path: '/blog',
    name: 'blog',
    component: BlogView,
  },
  {
    path: '/docs',
    name: 'docs',
    component: DocumentationView,
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        name: 'auth.login',
        component: Login,
      },
      {
        path: 'register',
        name: 'auth.register',
        component: Register,
      },
      {
        path: 'forgot-password',
        name: 'auth.forgot-password',
        component: ForgotPasswordView,
      },
      {
        path: 'reset-password',
        name: 'auth.reset-password',
        component: ResetPasswordView,
      },
      {
        path: 'verify-email',
        name: 'auth.verify-email',
        component: VerifyEmailView,
      },
    ],
    // redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    children: [
      {
        path: '',
        name: 'dashboard',
        component: DashboardView,
      },
      // Merchant Routes
      {
        path: 'merchants',
        name: 'dashboard.merchants.list',
        component: MerchantList,
      },
      {
        path: 'merchants/add',
        name: 'dashboard.merchants.add',
        component: AddMerchant,
      },
      {
        path: 'merchants/:id',
        name: 'dashboard.merchants.detail',
        component: DetailMerchant,
      },
      {
        path: 'merchants/edit/:id',
        name: 'dashboard.merchants.edit',
        component: EditMerchant,
      },
      // Tenant Routes
      {
        path: 'tenant',
        name: 'dashboard.tenant.list',
        component: TenantList,
      },
      {
        path: 'tenant/add',
        name: 'dashboard.tenant.add',
        component: AddTenant,
      },
      {
        path: 'tenant/:id',
        name: 'dashboard.tenant.detail',
        component: DetailTenant,
      },
      {
        path: 'tenant/edit/:id',
        name: 'dashboard.tenant.edit',
        component: EditTenant,
      },
      // Property Routes
      {
        path: 'property',
        name: 'dashboard.property.list',
        component: PropertyList,
      },
      {
        path: 'property/add',
        name: 'dashboard.property.add',
        component: AddProperty,
      },
      {
        path: 'property/:id',
        name: 'dashboard.property.detail',
        component: DetailProperty,
      },
      {
        path: 'property/edit/:id',
        name: 'dashboard.property.edit',
        component: EditProperty,
      },
      // Room Routes
      {
        path: 'room',
        name: 'dashboard.room.list',
        component: RoomList,
      },
      {
        path: 'room/add',
        name: 'dashboard.room.add',
        component: AddRoom,
      },
      {
        path: 'room/:id',
        name: 'dashboard.room.detail',
        component: DetailRoom,
      },
      {
        path: 'room/edit/:id',
        name: 'dashboard.room.edit',
        component: EditRoom,
      },
      // Contract Routes
      {
        path: 'contract',
        name: 'dashboard.contract.list',
        component: ContractList,
      },
      {
        path: 'contract/add',
        name: 'dashboard.contract.add',
        component: AddContract,
      },
      {
        path: 'contract/:id',
        name: 'dashboard.contract.detail',
        component: DetailContract,
      },
      {
        path: 'contract/edit/:id',
        name: 'dashboard.contract.edit',
        component: EditContract,
      },
      // Invoice Routes
      {
        path: 'invoice',
        name: 'dashboard.invoice.list',
        component: InvoiceList,
      },
      {
        path: 'invoice/add',
        name: 'dashboard.invoice.add',
        component: AddInvoice,
      },
      {
        path: 'invoice/:id',
        name: 'dashboard.invoice.detail',
        component: DetailInvoice,
      },
      {
        path: 'invoice/edit/:id',
        name: 'dashboard.invoice.edit',
        component: EditInvoice,
      },
      // Payment Routes
      {
        path: 'payment',
        name: 'dashboard.payment.list',
        component: PaymentList,
      },
      {
        path: 'payment/add',
        name: 'dashboard.payment.add',
        component: AddPayment,
      },
      {
        path: 'payment/:id',
        name: 'dashboard.payment.detail',
        component: DetailPayment,
      },
      {
        path: 'payment/edit/:id',
        name: 'dashboard.payment.edit',
        component: EditPayment,
      },
      // Settings Routes
      {
        path: 'settings/account',
        name: 'dashboard.settings.account',
        component: AccountSettings,
      },
      {
        path: 'settings/billing',
        name: 'dashboard.settings.billing',
        component: BillingSettings,
      },
      {
        path: 'settings/notifications',
        name: 'dashboard.settings.notifications',
        component: NotificationSettings,
      },
      {
        path: 'settings/security',
        name: 'dashboard.settings.security',
        component: SecuritySettingsView,
      },
      // Reports Route
      {
        path: 'reports',
        name: 'dashboard.reports',
        component: ReportsView,
      },
      {
        path: 'reports/generate',
        name: 'dashboard.reports.generate',
        component: ReportGeneratorView,
      },
      {
        path: 'reports/scheduled',
        name: 'dashboard.reports.scheduled',
        component: ScheduledReportsView,
      },
      // Analytics Route
      {
        path: 'analytics',
        name: 'dashboard.analytics',
        component: AnalyticsView,
      },
      // Activity Log Route
      {
        path: 'activity-log',
        name: 'dashboard.activity-log',
        component: ActivityLogView,
      },
      // Settings Routes
      {
        path: 'settings/preferences',
        name: 'dashboard.settings.preferences',
        component: PreferencesSettingsView,
      },
      {
        path: 'settings/team',
        name: 'dashboard.settings.team',
        component: () => import('@/views/dashboard/settings/TeamManagementView.vue'),
      },
      {
        path: 'settings/email-notifications',
        name: 'dashboard.settings.email-notifications',
        component: () => import('@/views/dashboard/settings/EmailNotificationsView.vue'),
      },
      {
        path: 'settings/payment-gateways',
        name: 'dashboard.settings.payment-gateways',
        component: () => import('@/views/dashboard/settings/PaymentGatewaySettingsView.vue'),
      },
      // Backup Route
      {
        path: 'backup',
        name: 'dashboard.backup',
        component: () => import('@/views/dashboard/backup/BackupView.vue'),
      },
      // Notifications Route
      {
        path: 'notifications',
        name: 'dashboard.notifications',
        component: () => import('@/views/dashboard/notifications/NotificationsView.vue'),
      },
    ],
  },
  // Error Pages
  {
    path: '/404',
    name: '404',
    component: NotFoundView,
  },
  {
    path: '/403',
    name: '403',
    component: ForbiddenView,
  },
  {
    path: '/500',
    name: '500',
    component: ServerErrorView,
  },
  // Catch-all route for 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

// Route guards for authentication
router.beforeEach(async (to, from, next) => {
  const { useAuthStore } = await import('@/stores/AuthStore')
  const { useAuth } = await import('@/composables/useAuth')
  const authStore = useAuthStore()
  const { isAuthenticated } = useAuth()

  // Public routes that don't require authentication
  const publicRoutes = ['home', 'about', 'privacy', 'terms', 'faq', 'contact', 'pricing', 'auth.login', 'auth.register', 'auth.forgot-password', 'auth.reset-password', 'auth.verify-email', '404', '403', '500']
  const isPublicRoute = publicRoutes.includes(to.name as string)

  // If route requires authentication and user is not authenticated
  if (!isPublicRoute && !isAuthenticated.value) {
    // Store the intended route for redirect after login
    authStore.setIntendedRoute(to.fullPath)
    next({ name: 'auth.login' })
    return
  }

      // If user is authenticated and trying to access auth pages (except forgot/reset password), redirect to dashboard
      if (isAuthenticated.value && (to.name === 'auth.login' || to.name === 'auth.register')) {
        const intendedRoute = authStore.intendedRoute || '/dashboard'
        authStore.clearIntendedRoute()
        next(intendedRoute)
        return
      }
      
      // Handle 403 errors - check if route requires specific permissions
      // This is a placeholder - implement actual permission checking based on your needs
      if (to.meta?.requiresRole && to.meta?.hasPermission === false) {
        next({ name: '403' })
        return
      }

  next()
})

// Navigation guards for error handling
router.onError((error) => {
  console.error('Router error:', error)
})

export default router
