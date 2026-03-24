<template>
  <div class="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="py-10 lg:pr-10">
      <div v-if="!isLoading" class="space-y-8 lg:space-y-12">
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
          <CrzLink
            v-if="gameChangeLog.game.title"
            :to="`/news/${gameChangeLog.game.title}`"
            class="flex items-center gap-x-2 text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
          >
            <span>{{ gameChangeLog.game.title }} news</span>
          </CrzLink>
          <span class="text-gray-400">/</span>
        </div>

        <!-- Titre principal -->
        <h2 class="text-4xl font-extrabold tracking-tight lg:text-5xl text-white">
          {{ gameChangeLog.game.title }} - ChangeLog
        </h2>

        <!-- Sous-titre avec version et date -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-x-6">
          <div class="flex items-center gap-x-2" v-if="gameChangeLog.version">
            <span class="text-sm font-medium text-gray-400">Version:</span>
            <CrzBadge variant="yellow" size="sm" class="flex items-center justify-center gap-x-1 !leading-none">
              <span>{{ gameChangeLog.version.replace(/^v/, '') }}</span>
            </CrzBadge>
          </div>
          <div class="flex items-center gap-x-2">
            <CrzIcon :width="16" :height="16" mode="stroke" name="calendar" color="text-gray-400" />
            <span class="text-sm font-medium text-gray-400">Release Date:</span>
            <p
              v-if="releaseDateValue"
              class="text-sm font-medium text-gray-300"
            >
              {{ dateToStr(releaseDateValue) }}
            </p>
          </div>
        </div>

        <!-- Contenu du changelog dans une carte -->
        <div class="space-y-4">
          <div class="flex items-center gap-x-2">
            <CrzIcon :width="20" :height="20" name="list" color="#908e97" />
            <h3 class="text-xl font-semibold text-white">Changelog Details</h3>
          </div>
          <div
            v-if="gameChangeLog.content"
            v-html="gameChangeLog.content"
            class="prose prose-invert prose-sm max-w-full max-h-[500px] text-gray-300 leading-relaxed bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg overflow-y-auto overflow-x-auto break-words [&_img]:max-w-full [&_img]:h-auto [&_video]:max-w-full [&_video]:h-auto [&_table]:max-w-full [&_table]:overflow-x-auto [&_pre]:whitespace-pre-wrap [&_pre]:overflow-x-auto"
          />
        </div>
      </div>
      <div v-else class="text-center text-gray-400">Loading...</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CrzLink from '@/components/common/core/CrzLink.vue'
import { useRoute } from 'vue-router'
import { setMeta } from '@/plugins/crz-seo'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import { dateToStr } from '@/core/utils/dateUtils'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { computed, onMounted, ref } from 'vue'
import CrzBadge from '@/components/common/ui/CrzBadge.vue'
import GameChangeLogModel from '@/core/models/GameChangeLogModel'
import type { Ref } from 'vue'

/* STORE */
const gameChangeLogStore: any = useGameChangeLogStore()

/* ROUTE */
/**
 * Récupération de l'instance de la route
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/* PARAMS ROUTE */
/**
 * Récupération de l'id du jeu dans les paramètres de la route
 * @type {number}
 */
const gameId: number = Number(route.params.gameId)

/* REFS */
/**
 * Utilisation d'une référence pour le chargement de la page, le temps de récupérer les données
 * lors de l'appel à l'API pour le changelog du jeu
 * @type {Ref<boolean>}
 */
const isLoading: Ref<boolean> = ref(true)

/**
 * Utilisation d'une référence pour stocker les données du changelog du jeu
 * @type {Ref<GameChangeLogModel | null>}
 */
const gameChangeLog: Ref<GameChangeLogModel | null> = ref(null)

/**
 * Supporte les payloads API camelCase (`releaseDate`)
 * et legacy snake_case (`release_date`).
 */
const releaseDateValue = computed((): string | null => {
  const raw: unknown =
    (gameChangeLog.value as any)?.releaseDate ??
    (gameChangeLog.value as any)?.release_date

  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw
  }

  return null
})

/* HOOKS */
/**
 * onMounted hook
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    gameChangeLog.value = await gameChangeLogStore.fetchChangeLogById(gameId)
    if (gameChangeLog.value) {
      setMeta({
        title: `${gameChangeLog.value.game.title} changelog ${gameChangeLog.value.version}`,
      })
    }
  } catch (error: any) {
    console.error('Error fetching changelog:', error)
  } finally {
    isLoading.value = false
  }
})
</script>
