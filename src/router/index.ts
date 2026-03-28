import {
  createRouter,
  createWebHistory,
  NavigationGuardNext,
  RouteLocationNormalized,
  Router,
  RouteRecordName,
  RouteRecordRaw,
} from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store'

/* Layouts */
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import BlankLayout from '@/layouts/BlankLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

/* Auth Views */
import LoginView from '@/views/auth/LoginView.vue'
import SignupView from '@/views/auth/SignupView.vue'
import AccountValidateView from '@/views/auth/AccountValidateView.vue'
import ForgotPasswordView from '@/views/auth/ForgotPasswordView.vue'
import ResetPasswordView from '@/views/auth/ResetPasswordView.vue'
import ModifyEmailView from '@/views/auth/ModifyEmailView.vue'
import ResetEmailView from '@/views/auth/ResetEmailView.vue'
import LogoutView from '@/views/auth/LogoutView.vue'

/* Support Views */
import SupportView from '@/views/support/SupportView.vue'
import SupportNewView from '@/views/support/SupportNewView.vue'
import TicketView from '@/views/support/TicketView.vue'

/* Other Views */
import AndroidPrivacyPolicyView from '@/views/android/AndroidPrivacyPolicyView.vue'
import AccountView from '@/views/user/AccountView.vue'
import NewsView from '@/views/news/NewsView.vue'
import NewsGameView from '@/views/news/NewsGameView.vue'
import NewsChangeLogView from '@/views/news/NewsChangeLogView.vue'
import GameDetailsView from '@/views/games/GameDetailsView.vue'
import TermsOfSalesView from '@/views/cgv-cgu/TermsOfSalesView.vue'
import TermsOfServiceView from '@/views/cgv-cgu/TermsOfServiceView.vue'
import CheckoutView from '@/views/shop/CheckoutView.vue'
import ShopView from '@/views/shop/ShopView.vue'
import PaymentOrdersView from '@/views/user/PaymentOrdersView.vue'
import AfterPaymentIntentSucceeded from '@/views/shop/AfterPaymentIntentSucceeded.vue'
import IndexView from '@/views/IndexView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import MaintenanceWebSiteView from '@/views/MaintenanceWebSiteView.vue'
import DownloadLauncherView from '@/views/download-launcher/DownloadLauncherView.vue'
import BackendUnavailableView from '@/views/BackendUnavailableView.vue'

/* Dashboard Views */
import DashboardView from '@/views/dashboard/DashboardView.vue'
import DashBoardSupportView from '@/views/dashboard/Support/DashBoardSupportView.vue'
import DashBoardGameManagerView from '@/views/dashboard/GameManager/DashBoardHomeGameManagerView.vue'
import DashBoardGameView from '@/views/dashboard/GameManager/DashBoardUpdateGameView.vue'
import DashBoardChangeLogsManagerView from '@/views/dashboard/ChangeLogsManager/DashBoardChangeLogsManagerView.vue'
import DashBoardTicketView from '@/views/dashboard/Support/DashBoardTicketView.vue'
import DashBoardUserManagerView from '@/views/dashboard/UserManager/DashBoardUserManagerView.vue'
import DashboardCarrouselManagerView from '@/views/dashboard/CarrouselManager/DashboardCarrouselManagerView.vue'
import DashboardGameVersionManagerView from '@/views/dashboard/GameVersionManager/DashboardGameVersionManagerView.vue'
import DashboardCloudStorageS3ManagerView from '@/views/dashboard/CloudStorageS3Manager/DashboardCloudStorageS3ManagerView.vue'
import DashBoardCreateGameView from '@/views/dashboard/GameManager/DashBoardCreateGameView.vue'
import DashBoardChangeLogCreateView from '@/views/dashboard/ChangeLogsManager/DashBoardChangeLogCreateView.vue'
import DashboardShopManagerView from '../views/dashboard/ShopManager/DashboardShopManagerView.vue'
import DashboardMailManagerView from '../views/dashboard/MailManager/DashboardMailManagerView.vue'
import DashboardShopUpdateProductView from '../views/dashboard/ShopManager/Update/DashboardShopUpdateProductView.vue'
import DashboardShopCreateProductView from '../views/dashboard/ShopManager/Create/DashboardShopCreateProductView.vue'
import DashboardShopCreateProductDiscountView from '../views/dashboard/ShopManager/Create/DashboardShopCreateProductDiscountView.vue'
import DashboardShopCreateProductGameServerView from '../views/dashboard/ShopManager/Create/DashboardShopCreateProductGameServerView.vue'
import DashboardShopCreateGameServerView from '../views/dashboard/ShopManager/Create/DashboardShopCreateGameServerView.vue'
import DashBoardChangeLogUpdateView from '@/views/dashboard/ChangeLogsManager/DashBoardChangeLogUpdateView.vue'
import DashboardGameVersionCreateView from '@/views/dashboard/GameVersionManager/DashboardGameVersionCreateView.vue'
import { MaintenanceWebSiteResponse, MaintenanceWebSiteService } from '@/core/services/MaintenanceWebSiteService'
import DashboardMaintenanceWebSiteView from '@/views/dashboard/MaintenanceWebSite/DashboardMaintenanceWebSiteView.vue'
import UserModel from '@/core/models/UserModel'

type RouteName = {
  [key: string]: string[]
}

const isBackendUnavailableError: (error: unknown) => boolean = (error: unknown): boolean => {
  if (!axios.isAxiosError(error)) {
    return false
  }

  const statusCode: number | undefined = error.response?.status
  return statusCode === undefined || statusCode >= 500
}

// Middleware for maintenance mode
const maintenanceMiddleware = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): Promise<void> => {
  try {
    await useAuthStore().fetchUser()
    const response: MaintenanceWebSiteResponse = await MaintenanceWebSiteService.isMaintenance()
    if (response.is_maintenance && !useAuthStore().user?.isSupport) {
      next({ name: 'maintenance' })
      return
    }

    next()
  } catch (error: unknown) {
    if (isBackendUnavailableError(error)) {
      next({ name: 'backend-unavailable' })
      return
    }

    next()
  }
}

const isNotMaintenanceMiddleware = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): Promise<void> => {
  try {
    await useAuthStore().fetchUser()
    const response: MaintenanceWebSiteResponse = await MaintenanceWebSiteService.isMaintenance()
    if (!response.is_maintenance && !useAuthStore().user?.isSupport) {
      next({ name: 'home' })
      return
    }

    next()
  } catch (error: unknown) {
    if (isBackendUnavailableError(error)) {
      next({ name: 'backend-unavailable' })
      return
    }

    next()
  }
}

// Middleware for authenticated routes
const requireAuthMiddleware = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): Promise<void> => {
  await useAuthStore().fetchUser()
  if (useAuthStore().isConnected) {
    next()
  } else {
    next({ name: 'login' })
  }
}

// Middleware for support routes
const roleBasedAccessMiddleware = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): Promise<void> => {
  await useAuthStore().fetchUser()
  const user: UserModel | undefined = useAuthStore().user

  if (!user) {
    next({ name: 'login' })
    return
  }

  // Accès complet si l'utilisateur est un administrateur
  if (user.isAdmin) {
    next()
    return
  }

  // Redirection vers la page d'accueil si l'utilisateur n'est pas du support
  if (!user.isSupport) {
    next({ name: 'home' })
    return
  }

  // Définition des rôles autorisés pour chaque route
  // Cela est basé sur les 'route-name' définis dans le fichier de configuration des routes
  const routesAccess: RouteName = {
    'dashboard/home': ['MODERATOR', 'STAFF'],
    'dashboard/support': ['MODERATOR', 'STAFF'],
    'dashboard/support-ticket': ['MODERATOR', 'STAFF'],
    'dashboard/cloud-storage-s3': ['STAFF'],
    'dashboard/carrousel-manager': ['STAFF'],
  }

  const routeName: RouteRecordName | null | undefined = to.name

  // Vérification des autorisations en fonction du rôle de l'utilisateur
  if (
    routeName &&
    routesAccess[routeName.toString()] &&
    ((routesAccess[routeName.toString()].includes('MODERATOR') && user.isModerator) ||
      (routesAccess[routeName.toString()].includes('STAFF') && user.isStaff))
  ) {
    next()
  } else {
    next({ name: 'dashboard/home' })
  }
}

const routes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/',
    component: DefaultLayout,
    beforeEnter: maintenanceMiddleware,
    children: [
      {
        path: '',
        name: 'home',
        component: IndexView,
      },
      {
        path: 'terms-of-sales',
        name: 'terms-of-sales',
        component: TermsOfSalesView,
      },
      {
        path: 'terms-of-service',
        name: 'terms-of-service',
        component: TermsOfServiceView,
      },
      {
        path: 'news',
        name: 'news',
        component: NewsView,
      },
      {
        path: 'news/:gameTitle',
        name: 'newsGame',
        component: NewsGameView,
      },
      {
        path: 'news/:gameTitle/:gameId',
        name: 'newsChangeLog',
        component: NewsChangeLogView,
      },
      {
        path: 'game/:gameTitle',
        name: 'gameDetails',
        component: GameDetailsView,
      },
      {
        path: 'download-launcher',
        name: 'download-launcher',
        component: DownloadLauncherView,
      },
      {
        path: 'account',
        name: 'account',
        component: AccountView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'shop',
        name: 'shop',
        component: ShopView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'shop/checkout/',
        name: 'shop-checkout',
        component: CheckoutView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'payment-orders',
        name: 'payment-orders',
        component: PaymentOrdersView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'shop/checkout/payment-confirm',
        name: 'shop-checkout-payment-confirm',
        component: AfterPaymentIntentSucceeded,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'support',
        name: 'support',
        component: SupportView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'support/new',
        name: 'support-new',
        component: SupportNewView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'support/ticket/:id',
        name: 'support-ticket',
        component: TicketView,
        beforeEnter: requireAuthMiddleware,
      },
      {
        path: 'android/privacy-policy',
        name: 'android-privacy-policy',
        component: AndroidPrivacyPolicyView,
      },
      {
        path: 'account-validate',
        name: 'account-validate',
        component: AccountValidateView,
      },
    ],
  },
  {
    path: '/',
    component: AuthLayout,
    beforeEnter: maintenanceMiddleware,
    children: [
      {
        path: 'login',
        name: 'login',
        component: LoginView,
      },
      {
        path: 'signup',
        name: 'signup',
        component: SignupView,
      },
      {
        path: 'forgot-password',
        name: 'forgot-password',
        component: ForgotPasswordView,
      },
      {
        path: 'reset-password',
        name: 'reset-password',
        component: ResetPasswordView,
      },
      {
        path: 'modify-email',
        name: 'modify-email',
        component: ModifyEmailView,
      },
      {
        path: 'reset-email',
        name: 'reset-email',
        component: ResetEmailView,
      },
    ],
  },
  {
    path: '/',
    component: BlankLayout,
    beforeEnter: maintenanceMiddleware,
    children: [
      {
        path: 'account-validate',
        name: 'account-validate',
        component: AccountValidateView,
      },
      {
        path: 'logout',
        name: 'logout',
        component: LogoutView,
        beforeEnter: requireAuthMiddleware,
      },
    ],
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    beforeEnter: roleBasedAccessMiddleware,
    children: [
      {
        path: '',
        name: 'dashboard/home',
        component: DashboardView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager',
        name: 'dashboard/shop-manager',
        component: DashboardShopManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'mail-manager',
        name: 'dashboard/mail-manager',
        component: DashboardMailManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'game-version-manager',
        name: 'dashboard/game-version-manager',
        component: DashboardGameVersionManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'game-version-manager/create',
        name: 'dashboard/game-version-manager/create',
        component: DashboardGameVersionCreateView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'support',
        name: 'dashboard/support',
        component: DashBoardSupportView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'support/ticket/:id',
        name: 'dashboard/support-ticket',
        component: DashBoardTicketView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'user-manager',
        name: 'dashboard/user-manager',
        component: DashBoardUserManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'game-manager',
        name: 'dashboard/game-manager',
        component: DashBoardGameManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'game-manager/game/:id',
        name: 'dashboard/game-manager-game',
        component: DashBoardGameView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'game-manager/create-game',
        name: 'dashboard/game-manager-create',
        component: DashBoardCreateGameView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'changelogs-manager',
        name: 'dashboard/changelogs-manager',
        component: DashBoardChangeLogsManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'changelogs-manager/new',
        name: 'dashboard/changelogs-manager-new',
        component: DashBoardChangeLogCreateView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'changelogs-manager/:id',
        name: 'dashboard/changelog',
        component: DashBoardChangeLogUpdateView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'cloud-storage-s3',
        name: 'dashboard/cloud-storage-s3',
        component: DashboardCloudStorageS3ManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'carrousel-manager',
        name: 'dashboard/carrousel-manager',
        component: DashboardCarrouselManagerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager/edit-product/:productId',
        name: 'dashboard/shop-manager/edit/product',
        component: DashboardShopUpdateProductView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager/create/product',
        name: 'dashboard/shop-manager/create/product',
        component: DashboardShopCreateProductView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager/create/product-discount',
        name: 'dashboard/shop-manager/create/product-discount',
        component: DashboardShopCreateProductDiscountView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager/create/product-gameserver',
        name: 'dashboard/shop-manager/create/product-gameserver',
        component: DashboardShopCreateProductGameServerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'shop-manager/create/gameserver',
        name: 'dashboard/shop-manager/create/gameserver',
        component: DashboardShopCreateGameServerView,
        beforeEnter: roleBasedAccessMiddleware,
      },
      {
        path: 'maintenance-websites',
        name: 'dashboard/maintenance-websites',
        component: DashboardMaintenanceWebSiteView,
        beforeEnter: roleBasedAccessMiddleware,
      },
    ],
  },
  {
    path: '/backend-unavailable',
    name: 'backend-unavailable',
    component: BackendUnavailableView,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notfound',
    component: NotFoundView,
  },
  {
    path: '/maintenance',
    name: 'maintenance',
    component: MaintenanceWebSiteView,
    beforeEnter: isNotMaintenanceMiddleware,
  },
]

const router: Router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
