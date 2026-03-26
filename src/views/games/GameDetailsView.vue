<template>
  <div v-if="game" class="relative">
    <video-background v-if="game.trailerFile" :video="game.trailerFile" :key="game.trailerFile.url" />

    <section class="px-4 py-14 md:px-8">
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <div class="rounded-2xl border border-zinc-700/70 bg-gradient-to-r from-zinc-900/85 via-zinc-900/70 to-zinc-900/40 p-6 shadow-2xl">
          <h1 class="mb-5 font-serif text-3xl font-bold leading-tight text-white md:text-5xl">
            {{ game.title }}
          </h1>

          <CrzPlatformsIcons :platforms="game.gamePlatform" class="mb-7 justify-start" />

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div v-for="fact in gameFacts" :key="fact.label" class="rounded-lg border border-zinc-700 bg-zinc-900/70 p-4">
              <p class="text-xs uppercase tracking-wide text-zinc-400">{{ fact.label }}</p>
              <p class="mt-1 text-sm font-semibold text-white">{{ fact.value }}</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 items-start gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
          <CrzGameCard
            v-if="game"
            :pictureFileUrl="game.pictureFile.url"
            :logoFileUrl="game.logoFile.url"
            :gameCategory="game.gameCategory"
            :showPlatforms="false"
            :showVideo="false"
            :upcomingGame="upcomingGameValue"
            :newGame="newGameValue"
            class="mx-auto w-72 max-w-full"
          />

          <article class="rounded-2xl border border-zinc-700 bg-zinc-900/70 p-6">
            <h2 class="mb-4 font-serif text-2xl font-semibold text-white">About This Game</h2>
            <div class="prose prose-invert max-w-none prose-p:text-zinc-200" v-html="game.description" />
          </article>
        </div>

        <section
          v-if="game.gameConfigurationMinimal || game.gameConfigurationRecommended"
          class="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <article v-if="game.gameConfigurationMinimal" class="rounded-2xl border border-zinc-700 bg-zinc-900/70 p-6">
            <h3 class="mb-4 text-xl font-semibold text-white">Minimal Configuration</h3>
            <div class="grid grid-cols-1 gap-3 text-sm text-zinc-200">
              <p><span class="font-semibold text-zinc-100">OS:</span> {{ game.gameConfigurationMinimal.os }}</p>
              <p>
                <span class="font-semibold text-zinc-100">CPU:</span>
                {{ game.gameConfigurationMinimal.cpuIntel }} / {{ game.gameConfigurationMinimal.cpuAmd }}
              </p>
              <p>
                <span class="font-semibold text-zinc-100">GPU:</span>
                {{ game.gameConfigurationMinimal.gpuNvidia }} / {{ game.gameConfigurationMinimal.gpuAmd }}
              </p>
              <p><span class="font-semibold text-zinc-100">RAM:</span> {{ game.gameConfigurationMinimal.ram }}</p>
              <p>
                <span class="font-semibold text-zinc-100">Storage:</span> {{ game.gameConfigurationMinimal.storage }}
              </p>
              <p>
                <span class="font-semibold text-zinc-100">Internet:</span>
                {{ formatInternetRequirement(game.gameConfigurationMinimal.internet) }}
              </p>
              <p v-if="game.gameConfigurationMinimal.additionalNotes">
                <span class="font-semibold text-zinc-100">Notes:</span>
                {{ game.gameConfigurationMinimal.additionalNotes }}
              </p>
            </div>
          </article>

          <article
            v-if="game.gameConfigurationRecommended"
            class="rounded-2xl border border-zinc-700 bg-zinc-900/70 p-6"
          >
            <h3 class="mb-4 text-xl font-semibold text-white">Recommended Configuration</h3>
            <div class="grid grid-cols-1 gap-3 text-sm text-zinc-200">
              <p><span class="font-semibold text-zinc-100">OS:</span> {{ game.gameConfigurationRecommended.os }}</p>
              <p>
                <span class="font-semibold text-zinc-100">CPU:</span>
                {{ game.gameConfigurationRecommended.cpuIntel }} / {{ game.gameConfigurationRecommended.cpuAmd }}
              </p>
              <p>
                <span class="font-semibold text-zinc-100">GPU:</span>
                {{ game.gameConfigurationRecommended.gpuNvidia }} / {{ game.gameConfigurationRecommended.gpuAmd }}
              </p>
              <p><span class="font-semibold text-zinc-100">RAM:</span> {{ game.gameConfigurationRecommended.ram }}</p>
              <p>
                <span class="font-semibold text-zinc-100">Storage:</span>
                {{ game.gameConfigurationRecommended.storage }}
              </p>
              <p>
                <span class="font-semibold text-zinc-100">Internet:</span>
                {{ formatInternetRequirement(game.gameConfigurationRecommended.internet) }}
              </p>
              <p v-if="game.gameConfigurationRecommended.additionalNotes">
                <span class="font-semibold text-zinc-100">Notes:</span>
                {{ game.gameConfigurationRecommended.additionalNotes }}
              </p>
            </div>
          </article>
        </section>

        <section v-if="gameMediaItems.length > 0" class="rounded-2xl border border-zinc-700 bg-zinc-900/70 p-6">
          <h3 class="mb-5 text-xl font-semibold text-white">Media Gallery</h3>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div
              v-for="media in gameMediaItems"
              :key="`media-${media.id}`"
              class="overflow-hidden rounded-lg border border-zinc-700 bg-zinc-950/80"
            >
              <video
                v-if="isVideoMedia(media.file?.url)"
                controls
                preload="metadata"
                class="h-52 w-full object-cover"
                :src="media.file?.url"
              />
              <img v-else :src="media.file?.url" :alt="`${game.title} ${media.type}`" class="h-52 w-full object-cover" />

              <div class="border-t border-zinc-700 px-3 py-2 text-xs uppercase tracking-wide text-zinc-300">
                {{ media.type }}
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <DownloadLauncherSection />
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import { computed, ref, watch } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import { useGameStore } from '@/stores/game.store'
import GameModel from '@/core/models/GameModel'
import type { GameMediaModel } from '@/core/models/GameModel'
import { useRoute } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import VideoBackground from '@/components/video/VideoBackground.vue'
import CrzPlatformsIcons from '@/components/common/ui/CrzPlatformsIcons.vue'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import DownloadLauncherSection from '@/components/sections/DownloadLauncherSection.vue'
import { dateToStr } from '@/core/utils/dateUtils'

/* ROUTER */
const route: RouteLocationNormalizedLoaded = useRoute()

/* REFS */
const game: Ref<GameModel | null> = ref(null)

/* STORE */
const gameStore: any = useGameStore()

/* COMPUTED */
const gameFacts: ComputedRef<Array<{ label: string; value: string }>> = computed(() => {
  if (!game.value) {
    return []
  }

  const gameWithCamelCase = game.value as GameModel & {
    gameMode?: string
    pegiRating?: string
    releaseDate?: string | null
  }
  const gameModeValue: string = gameWithCamelCase.gameMode ?? game.value.game_mode
  const pegiRatingValue: string = gameWithCamelCase.pegiRating ?? game.value.pegi_rating
  const releaseDateValue: string | null = gameWithCamelCase.releaseDate ?? game.value.release_date

  return [
    { label: 'Publisher', value: game.value.publisher || 'Unknown' },
    { label: 'Developer', value: game.value.developer || 'Unknown' },
    { label: 'Mode', value: formatGameMode(gameModeValue) },
    { label: 'PEGI', value: pegiRatingValue || 'N/A' },
    { label: 'Release Date', value: releaseDateValue ? dateToStr(releaseDateValue) : 'TBA' },
  ]
})

const gameMediaItems: ComputedRef<GameMediaModel[]> = computed((): GameMediaModel[] => {
  if (!game.value) {
    return []
  }

  return game.value.gameMedias.filter((media) => Boolean(media.file?.url))
})

const upcomingGameValue: ComputedRef<boolean> = computed((): boolean => {
  if (!game.value) {
    return false
  }
  const gameWithCamelCase = game.value as GameModel & { upcomingGame?: boolean }
  return Boolean(gameWithCamelCase.upcomingGame ?? game.value.upcoming_game)
})

const newGameValue: ComputedRef<boolean> = computed((): boolean => {
  if (!game.value) {
    return false
  }
  const gameWithCamelCase = game.value as GameModel & { newGame?: boolean }
  return Boolean(gameWithCamelCase.newGame ?? game.value.new_game)
})

/* METHODS */
const scrollToTop: () => void = (): void => {
  window.scrollTo({ top: 0 })
}

const formatGameMode = (gameMode: string): string => {
  switch (gameMode) {
    case 'solo':
      return 'Solo'
    case 'multiplayer':
      return 'Multiplayer'
    case 'both':
      return 'Solo & Multiplayer'
    default:
      return gameMode
  }
}

const formatInternetRequirement = (internet: boolean | null): string => {
  if (internet === null) {
    return 'Not specified'
  }
  return internet ? 'Required' : 'Not required'
}

const isVideoMedia = (url?: string): boolean => {
  if (!url) {
    return false
  }
  const lowercaseUrl: string = url.toLowerCase()
  return (
    lowercaseUrl.endsWith('.mp4') ||
    lowercaseUrl.endsWith('.webm') ||
    lowercaseUrl.endsWith('.mov') ||
    lowercaseUrl.endsWith('.mkv')
  )
}

/* WATCHERS */
watch(
  () => route.params.gameTitle,
  async (newGameTitle: string | string[]): Promise<void> => {
    scrollToTop()

    if (typeof newGameTitle === 'string') {
      setMeta({
        title: `${newGameTitle}`,
      })
      game.value = await gameStore.getGameByTitle(newGameTitle)
    }
  },
  { immediate: true },
)
</script>
