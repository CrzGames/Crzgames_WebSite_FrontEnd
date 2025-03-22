<template>
  <div class="relative z-20 my-16 space-y-10 px-3 sm:px-7 xl:px-28">
    <!-- Navigation de retour -->
    <div class="flex items-center gap-x-2 text-sm font-medium">
      <CrzIcon :width="17" :height="17" mode="stroke" name="chevron-left" color="text-gray-400" />
      <CrzLink to="/" class="flex items-center gap-x-2 text-yellow-400 hover:text-yellow-300 transition-colors duration-200">
        <span>Home</span>
      </CrzLink>
      <span class="text-gray-400">/</span>
      <CrzLink to="/news" class="text-yellow-400 hover:text-yellow-300 transition-colors duration-200">
        All news
      </CrzLink>
      <span class="text-gray-400">/</span>
    </div>
    <div class="flex w-full flex-col flex-wrap items-start justify-between gap-6 md:flex-row md:items-center">
      <h1 class="text-center text-2xl font-bold uppercase sm:text-left md:text-3xl">
        {{ title }}
      </h1>
    </div>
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
const route: RouteLocationNormalizedLoaded = useRoute()
const gameTitle: string | string[] = route.params.gameTitle

/* METHODS */
// Fonction pour comparer les versions, suppose la forme 'major.minor.patch'
const compareVersions: (a: string, b: string) => number = (a: string, b: string): number => {
  const partsA: number[] = a.split('.').map(Number)
  const partsB: number[] = b.split('.').map(Number)

  for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
    const diff: number = (partsB[i] || 0) - (partsA[i] || 0)
    if (diff) return diff
  }

  return 0
}

/* COMPUTED */
const sortedChangeLogs: ComputedRef<GameChangeLogModel[]> = computed(() => {
  return [...gameChangeLogStore.gameChangeLogs].sort((a, b) => compareVersions(a.version, b.version))
})

const title: ComputedRef<string> = computed(() => {
  if (gameTitle) {
    return `${gameTitle} news and update`
  }

  return 'Games news and update'
})

/* HOOKS */
onMounted((): void => {
  if (gameTitle) {
    gameChangeLogStore.fetchChangeLogsByGameTitle(gameTitle as string)
  }
})
</script>
