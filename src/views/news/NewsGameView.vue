<template>
  <div class="relative z-20 my-16 space-y-10 px-3 sm:px-7 xl:px-28">
    <!-- Navigation de retour -->
    <div class="flex items-center gap-x-2 text-sm font-medium">
      <CrzIcon :width="17" :height="17" mode="stroke" name="chevron-left" color="text-gray-400" />
      <CrzLink
        to="/"
        class="flex items-center gap-x-2 text-yellow-400 transition-colors duration-200 hover:text-yellow-300"
      >
        <span>Home</span>
      </CrzLink>
      <span class="text-gray-400">/</span>
      <CrzLink to="/news" class="text-yellow-400 transition-colors duration-200 hover:text-yellow-300">
        All news
      </CrzLink>
      <span class="text-gray-400">/</span>
    </div>

    <!-- Titre de la page -->
    <div class="flex w-full flex-col flex-wrap items-start justify-between gap-6 md:flex-row md:items-center">
      <h1 class="text-center text-2xl font-bold uppercase sm:text-left md:text-3xl">
        {{ title }}
      </h1>
    </div>

    <!-- Section qui affiche tous les changelogs d'un jeu -->
    <div
      class="grid grid-cols-2 items-start justify-center gap-3 sm:grid sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 4xl:grid-cols-7"
    >
      <template v-for="gameChangeLog in sortedChangeLogs">
        <RouterLink
          v-if="gameChangeLog"
          :key="gameChangeLog.id"
          :to="`/news/${gameChangeLog.game?.title}/${gameChangeLog.id}`"
        >
          <CrzGameCard
            v-if="gameChangeLog.game"
            :pictureFileUrl="gameChangeLog.game.pictureFile.url"
            :logoFileUrl="gameChangeLog.game.logoFile.url"
            :gameCategory="gameChangeLog.game.gameCategory"
            :title="gameChangeLog.game.title"
            :showPlatforms="false"
            :showVideo="false"
          >
            <template #subtitle> {{ gameChangeLog.version }} CHANGELOG </template>
          </CrzGameCard>
        </RouterLink>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import type { ComputedRef } from 'vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import type GameChangeLogModel from '@/core/models/GameChangeLogModel'
import CrzLink from '@/components/common/core/CrzLink.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/* STORES */
const gameChangeLogStore: any = useGameChangeLogStore()

/* ROUTER and ROUTE */
/**
 * Instance de la route actuelle
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/* PARAMS ROUTE */
/**
 * Récupération du titre du jeu dans les paramètres de la route
 * @type {string | string[]}
 */
const gameTitle: string | string[] = route.params.gameTitle

/* COMPUTED REFS */
/**
 * Liste des changelogs du jeu triés par ordre croissant
 * via la fonction compareVersions
 * @type {ComputedRef<GameChangeLogModel[]>}
 */
const sortedChangeLogs: ComputedRef<GameChangeLogModel[]> = computed(() => {
  return [...gameChangeLogStore.gameChangeLogs].sort((a, b) => compareVersions(a.version, b.version))
})

/**
 * Si le titre du jeu est défini via les paramètres de la route
 * alors on affiche le titre du jeu suivi de "news and update"
 * Sinon on affiche "Games news and update"
 * @type {ComputedRef<string>}
 */
const title: ComputedRef<string> = computed(() => {
  if (gameTitle) {
    return `${gameTitle} news and update`
  }

  return 'Games news and update'
})

/* HOOKS */
/**
 * hook onMounted
 * @returns {void}
 */
onMounted((): void => {
  if (gameTitle) {
    gameChangeLogStore.fetchChangeLogsByGameTitle(gameTitle as string)
  }
})

/* METHODS */
/**
 * Permets de comparer les versions des changelogs des jeux
 * pour les trier par ordre croissant (de la plus ancienne à la plus récente)
 * @param {string} a - Version A
 * @param {string} b - Version B
 * @returns {number}
 */
const compareVersions: (a: string, b: string) => number = (a: string, b: string): number => {
  const partsA: number[] = a.split('.').map(Number)
  const partsB: number[] = b.split('.').map(Number)

  for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
    const diff: number = (partsB[i] || 0) - (partsA[i] || 0)
    if (diff) return diff
  }

  return 0
}
</script>
