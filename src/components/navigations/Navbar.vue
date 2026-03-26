<template>
  <header :class="isTop ? 'relative' : 'fixed top-0 w-full lg:sticky'" class="z-50">
    <!-- Navbar -->
    <nav
      :class="isTop ? 'sticky top-0 border-b' : 'w-full lg:absolute lg:top-4 lg:w-auto lg:rounded-lg lg:border'"
      class="inset-x-4 z-20 mx-auto my-0 box-border flex flex-row items-center justify-between gap-4 border-b border-zinc-500 bg-blue-700 p-3 backdrop-blur-[20px] transition-all duration-300 ease-in-out md:flex-col lg:h-[72px] lg:flex-row lg:gap-0"
    >
      <!-- Menu Burger pour la navigation mobile / tablette (en dessous de 1024px) -->
      <MenuBurger class="block lg:hidden" :open="openNavigationDrawer" @update:open="openNavigationDrawer = $event" />

      <!-- Logo clickable, permet de revenir à la page d'accueil -->
      <div class="flex flex-1 items-center justify-center">
        <CrzLogo @click="onClickLink" large />
      </div>

      <!-- Les boutons de navigation, tout ce qui est à droite du logo -->
      <div class="hidden w-full flex-wrap items-center justify-between gap-4 lg:flex lg:justify-end">
        <div class="flex items-center gap-4">
          <!-- Boutton menu déroulant pour les jeux -->
          <div @mouseenter="openGamesMenu" @mouseleave="delayedMouseLeave('gamesMenu')" class="relative">
            <!-- Boutton pour les jeux 'Games' -->
            <NavBarItem>
              <span class="flex items-center gap-x-2">
                <span>Games</span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <!-- Menu déroulant pour les jeux -->
            <div
              :class="menus.gamesMenu ? 'animate-fadeIn block' : 'hidden'"
              class="absolute left-0 top-[58px] h-fit w-auto rounded-lg bg-gray-700"
              id="menu-games"
            >
              <div class="max-h-[400px] overflow-y-auto p-3 text-base font-medium">
                <template v-for="game in sortedGames">
                  <NavBarItem v-if="game" :key="game.id" :to="`/game/${game.title}`" @click="onClickLink">
                    {{ game.title }}
                  </NavBarItem>
                </template>
              </div>
            </div>
          </div>

          <!-- Boutton pour les news -->
          <NavBarItem to="/news" @click="onClickLink">
            <span>News</span>
          </NavBarItem>

          <!-- Boutton pour le shop -->
          <NavBarItem v-if="userIsConnected" to="/shop" @click="onClickLink">
            <span>Shop</span>
          </NavBarItem>

          <!-- Boutton pour le dashboard -->
          <NavBarItem v-if="userIsConnected && user?.isSupport" to="/dashboard" @click="onClickLink">
            <span>Dashboard</span>
          </NavBarItem>

          <!-- Boutton menu déroulant pour la page account settings, payment orders, support, logout etc. -->
          <div @mouseenter="openAccountMenu" @mouseleave="delayedMouseLeave('accountMenu')" class="relative">
            <!-- Boutton pour la page Account si non connecté, sinon affiche le nom de l'utilisateur avec l'icône user -->
            <NavBarItem>
              <CrzIcon name="user" mode="stroke" :width="20" :height="20" color="rgba(255, 255, 255, 0.5)" />
              <span class="flex items-center gap-x-2">
                <span>
                  {{ user && userIsConnected ? truncateUsername(user?.username) : 'Account' }}
                </span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <!-- Menu déroulant pour la page Account (Account Settings, Payment Orders, Support, Logout) -->
            <div
              :class="menus.accountMenu ? 'animate-fadeIn block' : 'hidden'"
              class="absolute left-0 top-[60px] h-fit w-auto rounded-lg bg-gray-700"
              id="menu-account"
            >
              <div class="p-3 text-base font-medium">
                <!-- Si l'utilisateur n'est pas connecté, affiche les boutons Login -->
                <NavBarItem v-if="!userIsConnected" to="/login" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Login
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Account Settings -->
                <NavBarItem v-if="userIsConnected" to="/account" @click="onClickLink">
                  <CrzIcon name="settings" mode="stroke" :width="20" :height="20" />
                  Account Settings
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Payment Orders -->
                <NavBarItem v-if="userIsConnected" to="/payment-orders" @click="onClickLink">
                  <CrzIcon name="cart" mode="fill" :width="20" :height="20" />
                  Payment Orders
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche le boutons Support -->
                <NavBarItem v-if="userIsConnected && !user.isSupport" to="/support" @click="onClickLink">
                  <div class="relative-badge">
                    <CrzIcon name="mail" mode="fill" :width="20" :height="20" />
                    <!-- Pastille de notification -->
                    <span v-if="userOpenTicketCount > 0" class="badge">{{ userOpenTicketCount }}</span>
                  </div>
                  Support
                </NavBarItem>

                <!-- Si l'utilisateur n'est pas connecté, affiche les boutons Signup -->
                <NavBarItem v-if="!userIsConnected" to="/signup" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Signup
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Logout -->
                <NavBarItem v-if="userIsConnected" to="/logout" @click="onClickLink">
                  <CrzIcon name="log-out" mode="stroke" :width="20" :height="20" />
                  Log Out
                </NavBarItem>
              </div>
            </div>
          </div>
        </div>

        <!-- Boutton pour aller sur la page de téléchargement du launcher -->
        <CrzButton size="md" to="/download-launcher" @click="onClickLink">
          <span class="flex items-center gap-2">
            <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
            <span>Download Launcher</span>
          </span>
        </CrzButton>
      </div>
    </nav>

    <!-- Overlay pour fermer le menu lorsqu'on clique en dehors -->
    <div
      v-if="openNavigationDrawer"
      class="fixed inset-0 z-40 bg-black opacity-30 lg:hidden"
      @click="openNavigationDrawer = false"
    ></div>

    <!-- Navigation qui s'affiche sur mobile / tablette (en dessous de 1024px) -->
    <div
      :class="[openNavigationDrawer ? 'translate-x-0' : '-translate-x-full', openNavigationDrawer ? 'z-50' : 'z-10']"
      class="fixed top-0 block h-screen w-[510px] max-w-full overflow-y-auto bg-blue-900 backdrop-blur-[20px] transition-transform duration-300 ease-in-out lg:hidden"
    >
      <div class="sticky top-0 z-50 bg-blue-900">
        <nav
          :class="isTop ? 'sticky top-0 border-b' : 'w-full lg:absolute lg:top-4 lg:w-auto lg:rounded-lg lg:border'"
          class="z-20 mx-auto my-0 box-border flex flex-row items-center justify-between gap-4 border-b border-zinc-500 bg-blue-700 p-3 backdrop-blur-[20px] transition-all duration-300 ease-in-out md:flex-col lg:h-[72px] lg:flex-row lg:gap-0"
        >
          <!-- Menu Burger pour la navigation mobile / tablette (en dessous de 1024px) -->
          <MenuBurger
            class="block lg:hidden"
            :open="openNavigationDrawer"
            @update:open="openNavigationDrawer = $event"
          />

          <!-- Logo clickable, permet de revenir à la page d'accueil -->
          <div class="flex flex-1 items-center justify-center">
            <CrzLogo @click="onClickLink" large />
          </div>
        </nav>
      </div>
      <ul class="grid w-full gap-3 px-5 pt-4">
        <li class="select-none transition-all duration-200 ease-in-out">
          <!-- Boutton menu déroulant pour les jeux -->
          <div @click="toggleGamesMenu" class="relative">
            <NavBarItem>
              <span class="flex items-center gap-x-2">
                <span class="text-lg">Games</span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <div
              :class="menus.gamesMenu ? 'animate-fadeIn block' : 'hidden'"
              class="h-fit w-auto rounded-lg"
              id="menu-games"
            >
              <div class="grid max-h-[250px] gap-2 overflow-y-auto pl-5 text-lg font-medium">
                <template v-for="game in sortedGames">
                  <NavBarItem
                    class="text-lg"
                    v-if="game"
                    :key="game.id"
                    :to="`/game/${game.title}`"
                    @click="onClickLink"
                  >
                    {{ game.title }}
                  </NavBarItem>
                </template>
              </div>
            </div>
          </div>
        </li>
        <!-- End de la liste des jeux -->

        <!-- Boutton pour aller sur la page des news -->
        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem to="/news" @click="onClickLink">
            <span class="text-lg">News</span>
          </NavBarItem>
        </li>

        <!-- Boutton pour aller sur la page du shop -->
        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem v-if="userIsConnected" to="/shop" @click="onClickLink">
            <span class="text-lg">Shop</span>
          </NavBarItem>
        </li>

        <!-- Boutton pour aller sur la page du dashboard -->
        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem v-if="userIsConnected && user?.isSupport" to="/dashboard" @click="onClickLink">
            <span class="text-lg">Dashboard</span>
          </NavBarItem>
        </li>

        <!-- Boutton menu déroulant pour la page account settings, payment orders, support, logout etc. -->
        <li class="select-none transition-all duration-200 ease-in-out">
          <!-- Boutton pour la page Account si non connecté, sinon affiche le nom de l'utilisateur avec l'icône user -->
          <div @click="toggleAccountMenu" class="relative">
            <NavBarItem class="mb-2">
              <CrzIcon name="user" mode="stroke" :width="20" :height="20" color="rgba(255, 255, 255, 0.5)" />
              <span class="flex items-center gap-x-2">
                <span class="text-lg">
                  {{ user && userIsConnected ? truncateUsername(user?.username) : 'Account' }}
                </span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <div
              :class="menus.accountMenu ? 'animate-fadeIn block' : 'hidden'"
              class="h-fit w-auto rounded-lg"
              id="menu-account"
            >
              <div class="grid gap-2 pl-5 text-lg font-medium">
                <!-- Si l'utilisateur n'est pas connecté, affiche les boutons Login -->
                <NavBarItem v-if="!userIsConnected" to="/login" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Log In
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Account Settings -->
                <NavBarItem v-if="userIsConnected" to="/account" @click="onClickLink">
                  <CrzIcon name="settings" mode="stroke" :width="20" :height="20" />
                  Account Settings
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Payment Orders -->
                <NavBarItem v-if="userIsConnected" to="/payment-orders" @click="onClickLink">
                  <CrzIcon name="cart" mode="fill" :width="20" :height="20" />
                  Payment Orders
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche le boutons Support -->
                <NavBarItem v-if="userIsConnected && !user.isSupport" to="/support" @click="onClickLink">
                  <div class="relative-badge">
                    <CrzIcon name="mail" mode="fill" :width="20" :height="20" />
                    <!-- Pastille de notification -->
                    <span vif="userOpenTicketCount > 0" class="badge">{{ userOpenTicketCount }}</span>
                  </div>
                  Support
                </NavBarItem>

                <!-- Si l'utilisateur n'est pas connecté, affiche les boutons Signup -->
                <NavBarItem v-if="!userIsConnected" to="/signup" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Signup
                </NavBarItem>

                <!-- Si l'utilisateur est connecté, affiche les boutons Logout -->
                <NavBarItem v-if="userIsConnected" to="/logout" @click="onClickLink">
                  <CrzIcon name="log-out" mode="stroke" :width="20" :height="20" />
                  Log Out
                </NavBarItem>
              </div>
            </div>
          </div>
        </li>

        <!-- Boutton pour aller sur la page de téléchargement du launcher -->
        <li class="ml-2 w-fit select-none transition-all duration-200 ease-in-out">
          <CrzButton size="md" to="/download-launcher" @click="onClickLink">
            <span class="flex items-center gap-2">
              <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
              <span class="text-lg">Download launcher</span>
            </span>
          </CrzButton>
        </li>
      </ul>
    </div>
  </header>
</template>

<script lang="ts" setup>
import CrzLogo from '@/components/common/ui/CrzLogo.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { onMounted, onUnmounted, reactive, ref, watch, computed, ComputedRef } from 'vue'
import type { Ref } from 'vue'
import NavBarItem from '@/components/navigations/NavBarItem.vue'
import MenuBurger from '@/components/buttons/MenuBurger.vue'
import { useAuthStore } from '@/stores/auth.store'
import { useGameStore } from '@/stores/game.store'
import UserModel from '@/core/models/UserModel'
import GameModel from '@/core/models/GameModel'

/* STORE */
const gameStore: any = useGameStore()

/* REACTIVE */
/**
 * Reactive pour gérer l'ouverture/fermeture des menus
 * @type {Record<string, boolean>}
 */
const menus = reactive<Record<string, boolean>>({
  accountMenu: false,
  gamesMenu: false,
})

/* REFS */
/**
 * Ref pour gérer le scroll de la page
 */
const isTop: Ref<boolean> = ref(true)

/**
 * Ref pour gérer l'ouverture/fermeture du menu mobile / tablette (en dessous de 1024px)
 * @type {Ref<boolean>}
 */
const openNavigationDrawer: Ref<boolean> = ref(false)

/**
 * Ref pour gérer l'utilisateur connecté
 * @type {Ref<UserModel | undefined>}
 */
const user: Ref<UserModel | undefined> = ref(useAuthStore().user)

/**
 * Ref pour gérer si l'utilisateur est connecté
 * @type {Ref<boolean>}
 */
const userIsConnected: Ref<boolean> = ref(useAuthStore().isConnected)

/**
 * TODO: A faire via des sockets
 * Ref pour gérer le nombre de ticket ouvert par l'utilisateur
 * @type {Ref<number>}
 */
const userOpenTicketCount: Ref<number> = ref(0)

/**
 * Ref pour suivre si la fenêtre est en mode desktop (largeur >= 1024px)
 * @type {Ref<boolean>}
 */
const isDesktop: Ref<boolean> = ref(window.innerWidth >= 1024)

/* COMPUTED REFS */
/**
 * Computed pour trier les jeux par ordre alphabétique
 * @type {ComputedRef<GameModel[]>}
 */
const sortedGames: ComputedRef<GameModel[]> = computed((): GameModel[] => {
  return [...gameStore.games].sort((a: GameModel, b: GameModel) => a.title.localeCompare(b.title))
})

/* DATA */
/**
 * Variable pour gérer le timeout de la fermeture des menus
 * @type {{ [key: string]: number | undefined }}
 */
let timeoutId: { [key: string]: number | undefined } = {}

/* HOOKS */
/**
 * hook onMounted
 * @return {Promise<void>}
 */
onMounted((): void => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', handleResize)
  handleResize() // Appeler une première fois pour initialiser isDesktop
})

/**
 * hook onUnmounted
 * @return {void}
 */
onUnmounted((): void => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
  document.body.classList.remove('no-scroll')
})

/* METHODS */
/**
 * Méthode pour tronquer le nom d'utilisateur si celui-ci est trop long
 * dans le menu de navigation "Account"
 * @param {string} username - Nom d'utilisateur
 * @return {string}
 */
const truncateUsername: (username: string) => string = (username: string): string => {
  const maxLength: number = 8
  return username.length > maxLength ? username.slice(0, maxLength) + '...' : username
}

/**
 * Méthode pour gérer le click sur un lien
 * Ferme le menu mobile / tablette (en dessous de 1024px), et les menus déroulants
 * @return {void}
 */
const onClickLink: () => void = (): void => {
  openNavigationDrawer.value = false
  menus.gamesMenu = false
  menus.accountMenu = false
}

/**
 * Méthode pour ouvrir le menu des jeux en mode desktop
 * @return {void}
 */
const openGamesMenu: () => void = (): void => {
  menus.accountMenu = false // Ferme le menu Account
  cancelDelayedMouseLeave('accountMenu')
  menus.gamesMenu = true
  cancelDelayedMouseLeave('gamesMenu')
}

/**
 * Méthode pour ouvrir le menu de l'utilisateur en mode desktop
 * @return {void}
 */
const openAccountMenu: () => void = (): void => {
  menus.gamesMenu = false // Ferme le menu Games
  cancelDelayedMouseLeave('gamesMenu')
  menus.accountMenu = true
  cancelDelayedMouseLeave('accountMenu')
}

/**
 * Méthode pour toggle le menu des jeux en mode mobile
 * Ferme le menu Account si nécessaire
 * @return {void}
 */
const toggleGamesMenu: () => void = (): void => {
  if (!menus.gamesMenu) {
    menus.accountMenu = false // Ferme le menu Account avant d'ouvrir Games
  }
  menus.gamesMenu = !menus.gamesMenu
}

/**
 * Méthode pour toggle le menu de l'utilisateur en mode mobile
 * Ferme le menu Games si nécessaire
 * @return {void}
 */
const toggleAccountMenu: () => void = (): void => {
  if (!menus.accountMenu) {
    menus.gamesMenu = false // Ferme le menu Games avant d'ouvrir Account
  }
  menus.accountMenu = !menus.accountMenu
}

/**
 * Méthode pour gérer le mouseleave avec un délai
 * @param {string} menuName - Nom du menu
 * @return {void}
 */
const delayedMouseLeave: (menuName: string) => void = (menuName: string): void => {
  timeoutId[menuName] = window.setTimeout(() => {
    menus[menuName] = false
  }, 200)
}

/**
 * Méthode pour annuler le délai du mouseleave
 * @param {string} menuName - Nom du menu
 * @return {void}
 */
const cancelDelayedMouseLeave: (menuName: string) => void = (menuName: string): void => {
  if (timeoutId[menuName]) {
    window.clearTimeout(timeoutId[menuName])
    timeoutId[menuName] = undefined
  }
}

/**
 * Méthode pour gérer le scroll de la page
 * @return {void}
 */
const handleScroll: () => void = (): void => {
  isTop.value = window.scrollY <= 50
}

/**
 * Méthode pour gérer le redimensionnement de la fenêtre
 * Ferme le menu mobile si la largeur dépasse 1024px (mode desktop)
 * Ne rouvre pas le menu mobile automatiquement lors du retour en mode mobile
 * @return {void}
 */
const handleResize: () => void = (): void => {
  const newIsDesktop = window.innerWidth >= 1024
  if (newIsDesktop !== isDesktop.value) {
    if (newIsDesktop) {
      // Passage en mode desktop : fermer le menu mobile
      openNavigationDrawer.value = false
      // Fermer les menus déroulants si passage en mode desktop
      menus.gamesMenu = false
      menus.accountMenu = false
    }
    // Ne pas rouvrir automatiquement le menu mobile lors du retour en mode mobile
    isDesktop.value = newIsDesktop
  }
}

/* WATCH */
/**
 * Watch pour gérer le scroll de la page lorsque le menu est ouvert/fermé
 * sur mobile / tablette (en dessous de 1024px)
 * Cela permet de désactiver le scroll de la page + de masquer la scrollbar x et y
 * @param {Ref<boolean>} isOpenNavbarMobile - Ouvert ou fermé le menu mobile
 * @return {void}
 */
watch(openNavigationDrawer, (isOpenNavbarMobile: boolean): void => {
  if (isOpenNavbarMobile) {
    document.body.classList.add('no-scroll')
  } else {
    document.body.classList.remove('no-scroll')
  }
})
</script>

<style lang="scss" scoped>
@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: rotateX(-25deg);
  }
  100% {
    opacity: 1;
    transform: rotateX(0deg);
  }
}

.animate-fadeIn {
  animation: 0.25s ease 0s 1 normal none running fadeIn;
}

.relative-badge {
  position: relative;
  display: flex;
  align-items: center;
}

.badge {
  position: absolute;
  top: -3px;
  right: 0;
  background-color: red;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(50%, -50%);
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.1);
  font-size: 10px;
  padding: 0;
}

/* Centrer l'icône (croix + logo) lorsque la largeur de l'écran est <= 510px */
@media (max-width: 510px) {
  nav {
    flex-direction: row; /* Garder en ligne */
    justify-content: center; /* Centrer les éléments */
    gap: 0; /* Réduire l'espace entre les éléments */
  }

  .flex-1 {
    flex: 0 0 auto; /* Ne pas étendre le conteneur du logo */
  }
}

/* Entre 768px et 1024px, ajuster le centrage vertical de l'icône burger */
@media (min-width: 768px) and (max-width: 1023px) {
  nav {
    flex-direction: row; /* Garder en ligne pour éviter le décalage vertical */
    align-items: center; /* Centrer verticalement */
    justify-content: space-between; /* Maintenir l'espacement entre les éléments */
  }
}

/* Ajuster la position et la largeur des menus déroulants en mode desktop */
@media (min-width: 1024px) {
  #menu-games,
  #menu-account {
    top: 58px; /* Positionner le menu en dessous de la navbar */
    left: 0; /* Aligner le menu à gauche du bouton */
    min-width: unset; /* Supprimer la largeur minimale fixe */
    width: max-content; /* Ajuster la largeur au contenu (texte le plus long) */
  }

  #menu-games > div,
  #menu-account > div {
    padding: 0.5rem 0.75rem; /* Réduire le padding pour ajuster la largeur */
  }
}
</style>

<style lang="scss">
/* Désactiver le scroll de la page lorsque le menu mobile / tablette est ouvert */
.no-scroll {
  overflow: hidden;
}
</style>
