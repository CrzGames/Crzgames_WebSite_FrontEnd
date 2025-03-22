<template>
  <div
    id="application-sidebar"
    :class="{ '-translate-x-full': !props.open }"
    class="scrollbar-y fixed bottom-0 left-0 top-0 z-[60] flex w-full transform flex-col overflow-y-auto border-r border-gray-700 bg-gray-900 pb-2 pt-7 font-serif transition-all duration-300 sm:w-64 lg:bottom-0 lg:right-auto lg:translate-x-0"
  >
    <!-- Header, qui contient le logo et le bouton de fermeture -->
    <header class="flex items-center justify-between">
      <!-- Bouton de fermeture -->
      <button
        class="absolute right-3 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-gray-700 hover:bg-gray-600 sm:hidden"
        @click="emit('update:open', false)"
      >
        <CrzIcon name="x" />
      </button>

      <!-- Logo -->
      <div class="px-3">
        <CrzLogo to="/dashboard" large />
      </div>
    </header>

    <!-- Navigation -->
    <nav class="flex w-full flex-1 flex-col flex-wrap justify-between px-3 py-6">
      <!-- Liens -->
      <ul class="grid gap-1.5">
        <li v-for="link in links" :key="link.name" class="inline">
          <RouterLink
            @click="emit('update:open', false)"
            :to="link.to"
            :class="isActive(link.to) ? 'bg-amber-400 text-zinc-900' : 'hover:bg-gray-700'"
            class="flex items-center gap-x-3.5 rounded-md px-2.5 py-2 text-sm"
          >
            {{ link.name }}
          </RouterLink>
        </li>
      </ul>

      <!-- Boutton de retour au site (côté client) -->
      <ul class="grid gap-1.5">
        <li class="inline">
          <RouterLink
            @click="emit('update:open', false)"
            to="/"
            class="flex items-center gap-x-3.5 rounded-md px-2.5 py-2 text-sm hover:bg-gray-700"
          >
            <CrzIcon name="chevron-left" mode="stroke" />
            Back to website
          </RouterLink>
        </li>
      </ul>
    </nav>
  </div>

  <!-- Overlay, qui permet de fermer le menu -->
  <div
    v-if="props.open"
    class="duration hs-overlay-backdrop fixed inset-0 z-50 bg-gray-900 bg-opacity-80 transition lg:hidden"
    @click="emit('update:open', false)"
  />
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router'
import CrzLogo from '@/components/common/ui/CrzLogo.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/* TYPES */
/**
 * @type {object} Link
 * @property {string} name - Le nom du lien
 * @property {string} to - La route du lien
 * @property {string} [icon] - L'icône du lien
 */
type Link = {
  name: string
  to: string
  icon?: string
}

/**
 * @type {object} Props
 * @property {boolean} open - L'etat du menu (ouvert ou fermé)
 */
type Props = {
  open: boolean
}

/* DATA */
/**
 * La route du dashboard
 * @type {string}
 */
const dashboardRoute: string = '/dashboard'

/**
 * Les liens de la navigation
 * @type {Link[]} links
 */
const links: Link[] = [
  {
    name: 'Support',
    to: `${dashboardRoute}/support`,
  },
  {
    name: 'Shop Manager',
    to: `${dashboardRoute}/shop-manager`,
  },
  {
    name: 'User Manager',
    icon: 'pie-chart',
    to: `${dashboardRoute}/user-manager`,
  },
  {
    name: 'Game Manager',
    to: `${dashboardRoute}/game-manager`,
  },
  {
    name: 'Game Version Manager',
    to: `${dashboardRoute}/game-version-manager`,
  },
  {
    name: 'Carrousel Manager',
    to: `${dashboardRoute}/carrousel-manager`,
  },
  {
    name: 'ChangeLogs Manager',
    to: `${dashboardRoute}/changelogs-manager`,
  },
  {
    name: 'Cloud Storage S3 Manager',
    to: `${dashboardRoute}/cloud-storage-s3`,
  },
  {
    name: 'Mail Manager',
    to: `${dashboardRoute}/mail-manager`,
  },
  {
    name: 'Maintenance WebSite',
    to: `${dashboardRoute}/maintenance-websites`,
  },
]

/* PROPS */
const props: Props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
})

/* EMIT */
const emit: any = defineEmits(['update:open'])

/* METHODS */
/**
 * Permet de savoir si une route est active
 * @param {string} to - La route à vérifier
 * @returns {boolean} - True si la route est active, sinon false
 */
const isActive: (to: string) => boolean = (to: string): boolean => {
  if (to === dashboardRoute) {
    return useRoute().path === to
  }

  return useRoute().path.includes(to)
}
</script>
