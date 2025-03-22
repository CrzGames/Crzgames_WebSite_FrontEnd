<template>
  <header :class="isTop ? 'relative' : 'fixed top-0 w-full md:sticky'" class="z-50">
    <nav
      :class="isTop ? 'sticky top-0 border-b' : 'w-full md:absolute md:top-4 md:w-auto md:rounded-lg md:border'"
      class="inset-x-4 z-20 mx-auto my-0 box-border flex flex-row items-center justify-between gap-4 border-b border-zinc-500 bg-blue-700 p-3 backdrop-blur-[20px] transition-all duration-300 ease-in-out md:flex-col lg:h-[72px] lg:flex-row lg:gap-0"
    >
      <MenuButton class="block md:hidden" :open="openNavigationDrawer" @update:open="openNavigationDrawer = $event" />
      <div class="flex flex-1 items-center justify-center">
        <CrzLogo @click="onClickLink" large />
      </div>

      <div class="hidden w-full flex-wrap items-center justify-between gap-4 md:flex lg:justify-end">
        <div class="flex items-center gap-4">
          <!--    GAMES MENU      -->
          <div @mouseenter="openGamesMenu" @mouseleave="delayedMouseLeave('gamesMenu')" class="relative">
            <NavBarItem>
              <span class="flex items-center gap-x-2">
                <span>Games</span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <div
              :class="menus.gamesMenu ? 'animate-fadeIn block' : 'hidden'"
              class="absolute left-[0px] top-[58px] h-fit w-auto min-w-[320px] rounded-lg bg-gray-700 lg:left-[-100px]"
              id="menu-games"
            >
              <div class="p-3 text-base font-medium">
                <template v-for="game in gameStore.games">
                  <NavBarItem v-if="game" :key="game.id" :to="`/game/${game.title}`" @click="onClickLink">
                    {{ game.title }}
                  </NavBarItem>
                </template>
              </div>
            </div>
          </div>
          <NavBarItem to="/news" @click="onClickLink">
            <span>News</span>
          </NavBarItem>
          <NavBarItem v-if="userIsConnected" to="/shop" @click="onClickLink">
            <span>Shop</span>
          </NavBarItem>
          <NavBarItem v-if="userIsConnected && user?.isSupport" to="/dashboard" @click="onClickLink">
            <span>Dashboard</span>
          </NavBarItem>
          <!--  ACCOUNT MENU        -->
          <div @mouseenter="openAccountMenu" @mouseleave="delayedMouseLeave('accountMenu')" class="relative">
            <NavBarItem>
              <CrzIcon name="user" mode="stroke" :width="20" :height="20" color="rgba(255, 255, 255, 0.5)" />
              <span class="flex items-center gap-x-2">
                <span>
                  {{ user && userIsConnected ? truncateUsername(user?.username) : 'Account' }}
                </span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <div
              :class="menus.accountMenu ? 'animate-fadeIn block' : 'hidden'"
              class="absolute left-[-100px] top-[60px] h-fit w-auto min-w-[320px] rounded-lg bg-gray-700"
              id="menu-account"
            >
              <div class="p-3 text-base font-medium">
                <NavBarItem v-if="!userIsConnected" to="/login" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Login
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/account" @click="onClickLink">
                  <CrzIcon name="settings" mode="stroke" :width="20" :height="20" />
                  Account Settings
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/payment-orders" @click="onClickLink">
                  <CrzIcon name="cart" mode="fill" :width="20" :height="20" />
                  Payment Orders
                </NavBarItem>
                <NavBarItem v-if="userIsConnected && !user.isSupport" to="/support" @click="onClickLink">
                  <div class="relative-badge">
                    <CrzIcon name="mail" mode="fill" :width="20" :height="20" />
                    <!-- Pastille de notification -->
                    <span v-if="userOpenTicketCount > 0" class="badge">{{ userOpenTicketCount }}</span>
                  </div>
                  Support
                </NavBarItem>
                <NavBarItem v-if="!userIsConnected" to="/signup" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Signup
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/logout" @click="onClickLink">
                  <CrzIcon name="log-out" mode="stroke" :width="20" :height="20" />
                  Log Out
                </NavBarItem>
              </div>
            </div>
          </div>
        </div>

        <CrzButton size="md" to="/download-launcher" @click="onClickLink">
          <span class="flex items-center gap-2">
            <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
            <span>Download Launcher</span>
          </span>
        </CrzButton>
      </div>
    </nav>

    <!--  MOBILE NAVIGATION DRAWER  -->
    <div
      :class="openNavigationDrawer ? 'translate-x-0' : '-translate-x-full'"
      class="fixed top-0 z-10 block h-screen w-full overflow-y-auto bg-blue-900 backdrop-blur-[20px] transition-transform duration-300 ease-in-out md:hidden"
    >
      <ul class="fixed top-28 grid w-full gap-3 px-5">
        <li class="select-none transition-all duration-200 ease-in-out">
          <!--    GAMES MENU      -->
          <div @click="menus.gamesMenu = !menus.gamesMenu" class="relative">
            <NavBarItem class="mb-2">
              <span class="flex items-center gap-x-2">
                <span>Games</span>
                <CrzIcon name="chevron-down" mode="stroke" :width="18" :height="18" color="rgba(255, 255, 255, 0.5)" />
              </span>
            </NavBarItem>

            <div
              :class="menus.gamesMenu ? 'animate-fadeIn block' : 'hidden'"
              class="h-fit w-auto rounded-lg"
              id="menu-games"
            >
              <div class="grid gap-2 text-base font-medium">
                <template v-for="game in gameStore.games">
                  <NavBarItem v-if="game" :key="game.id" :to="`/game/${game.title}`" @click="onClickLink">
                    {{ game.title }}
                  </NavBarItem>
                </template>
              </div>
            </div>
          </div>
        </li>

        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem to="/news" @click="onClickLink">
            <span>News</span>
          </NavBarItem>
        </li>

        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem v-if="userIsConnected" to="/shop" @click="onClickLink">
            <span>Shop</span>
          </NavBarItem>
        </li>

        <li class="select-none transition-all duration-200 ease-in-out">
          <NavBarItem v-if="userIsConnected && user?.isSupport" to="/dashboard" @click="onClickLink">
            <span>Dashboard</span>
          </NavBarItem>
        </li>

        <li class="select-none transition-all duration-200 ease-in-out">
          <!--  ACCOUNT MENU        -->
          <div @click="menus.accountMenu = !menus.accountMenu" class="relative">
            <NavBarItem class="mb-2">
              <CrzIcon name="user" mode="stroke" :width="20" :height="20" color="rgba(255, 255, 255, 0.5)" />
              <span class="flex items-center gap-x-2">
                <span>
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
              <div class="grid gap-2 text-base font-medium">
                <NavBarItem v-if="!userIsConnected" to="/login" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Log In
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/account" @click="onClickLink">
                  <CrzIcon name="settings" mode="stroke" :width="20" :height="20" />
                  Account Settings
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/payment-orders" @click="onClickLink">
                  <CrzIcon name="cart" mode="fill" :width="20" :height="20" />
                  Payment Orders
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/support" @click="onClickLink">
                  <div class="relative-badge">
                    <CrzIcon name="mail" mode="fill" :width="20" :height="20" />
                    <!-- Pastille de notification -->
                    <span v-if="userOpenTicketCount > 0" class="badge">{{ userOpenTicketCount }}</span>
                  </div>
                  Support
                </NavBarItem>
                <NavBarItem v-if="!userIsConnected" to="/signup" @click="onClickLink">
                  <CrzIcon name="log-in" mode="stroke" :width="20" :height="20" />
                  Signup
                </NavBarItem>
                <NavBarItem v-if="userIsConnected" to="/logout" @click="onClickLink">
                  <CrzIcon name="log-out" mode="stroke" :width="20" :height="20" />
                  Log Out
                </NavBarItem>
              </div>
            </div>
          </div>
        </li>

        <li class="mt-6 select-none transition-all duration-200 ease-in-out">
          <CrzButton size="md" to="/download-launcher" @click="onClickLink">
            <span class="flex items-center gap-2">
              <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
              <span>Download launcher</span>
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
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import type { Ref } from 'vue'
import NavBarItem from '@/components/navigations/NavBarItem.vue'
import MenuButton from '@/components/buttons/MenuButton.vue'
import { useAuthStore } from '@/stores/auth.store'
import { useGameStore } from '@/stores/game.store'
import UserModel from '@/core/models/UserModel'
import TicketService from '@/core/services/TicketService'

/* STORE */
const gameStore = useGameStore()

/*REACTIVE*/
const menus = reactive<Record<string, boolean>>({
  accountMenu: false,
  gamesMenu: false,
})

/*REFS*/
const isTop: Ref<boolean> = ref(true)
const openNavigationDrawer: Ref<boolean> = ref(false)
const user: Ref<UserModel | undefined> = ref(useAuthStore().user)
const userIsConnected: Ref<boolean> = ref(useAuthStore().isConnected)
const userOpenTicketCount: Ref<number> = ref(0)

/*DATAS*/
let timeoutId: { [key: string]: number | undefined } = {}

/*METHODS*/
const truncateUsername: (username: string) => string = (username: string): string => {
  const maxLength: number = 8
  return username.length > maxLength ? username.slice(0, maxLength) + '...' : username
}

const onClickLink = (): void => {
  openNavigationDrawer.value = false
  menus.gamesMenu = false
  menus.accountMenu = false
}
const openGamesMenu = (): void => {
  menus.gamesMenu = true
  cancelDelayedMouseLeave('gamesMenu')
}

const openAccountMenu = (): void => {
  menus.accountMenu = true
  cancelDelayedMouseLeave('accountMenu')
}
const delayedMouseLeave = (menuName: string): void => {
  // Aucune vérification pour nullité nécessaire ici
  timeoutId[menuName] = window.setTimeout(() => {
    menus[menuName] = false
  }, 200)
}

const cancelDelayedMouseLeave = (menuName: string): void => {
  if (timeoutId[menuName]) {
    window.clearTimeout(timeoutId[menuName])
    timeoutId[menuName] = undefined
  }
}
const handleScroll = (): void => {
  isTop.value = window.scrollY <= 50
}

const userFetchOpenTickets: () => Promise<void> = async (): Promise<void> => {
  if (user.value?.id) {
    userOpenTicketCount.value = await TicketService.getTicketsCountByStatusOpenForUser(user.value.id)
  }
}

/* LIFECYCLE */
let intervalId: NodeJS.Timeout
onMounted(async (): Promise<void> => {
  try {
    window.addEventListener('scroll', handleScroll)
    if (user.value?.id) {
      await userFetchOpenTickets()
    }
    intervalId = setInterval(userFetchOpenTickets, 300000) // Refresh every 5 minutes
  } catch (error) {
    console.error('Error in mounted hook:', error)
  }
})

onUnmounted(() => {
  clearInterval(intervalId)
  window.removeEventListener('scroll', handleScroll)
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
  width: 18px; /* Assurez-vous que la largeur est suffisante pour un contenu rond */
  height: 18px; /* Hauteur égale à la largeur pour un cercle parfait */
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(50%, -50%);
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.1);
  font-size: 10px;
  padding: 0; /* Retirez le padding pour maintenir les dimensions correctes */
}
</style>
