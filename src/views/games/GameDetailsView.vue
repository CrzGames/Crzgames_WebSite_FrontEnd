<template>
  <div v-if="game" class="relative">
    <section class="px-3 pb-12 pt-8 sm:px-5 md:px-8 md:pb-16 md:pt-12">
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-6 md:gap-8">
        <header
          class="relative overflow-hidden rounded-2xl border border-zinc-700/70 bg-gradient-to-r from-zinc-900/90 via-zinc-900/75 to-zinc-900/45 shadow-2xl"
        >
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_52%)]"
          />
          <div class="relative p-5 sm:p-6 md:p-8">
            <p class="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Game Details</p>

            <h1 class="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              {{ game.title }}
            </h1>

            <p class="mt-3 max-w-3xl text-sm text-zinc-300 sm:text-base">
              {{ gameOverviewSubtitle }}
            </p>

            <div v-if="gameTags.length > 0" class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="tag in gameTags"
                :key="`tag-${tag}`"
                class="rounded-full border border-zinc-600 bg-zinc-900/70 px-3 py-1 text-xs font-medium tracking-wide text-zinc-200"
              >
                {{ tag }}
              </span>
            </div>

            <CrzPlatformsIcons :platforms="game.gamePlatform" class="mt-5 justify-start" />

            <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <div
                v-for="fact in gameFacts"
                :key="fact.label"
                class="rounded-lg border border-zinc-700 bg-zinc-900/75 p-4"
              >
                <p class="text-xs uppercase tracking-wide text-zinc-400">{{ fact.label }}</p>
                <p class="mt-1 text-sm font-semibold text-white">{{ fact.value }}</p>
              </div>
            </div>
          </div>
        </header>

        <div class="grid grid-cols-1 items-start gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
          <div class="xl:sticky xl:top-24">
            <CrzGameCard
              :pictureFileUrl="game.pictureFile?.url"
              :logoFileUrl="game.logoFile?.url"
              :gameCategory="game.gameCategory"
              :showPlatforms="false"
              :showVideo="false"
              :upcomingGame="upcomingGameValue"
              :newGame="newGameValue"
              class="mx-auto w-full max-w-sm"
            />
          </div>

          <article class="rounded-2xl border border-zinc-700 bg-zinc-900/75 p-5 sm:p-6">
            <h2 class="mb-4 font-serif text-2xl font-semibold text-white">About This Game</h2>
            <div
              class="prose prose-invert prose-headings:text-zinc-100 prose-p:text-zinc-200 max-w-none"
              v-html="game.description"
            />
          </article>
        </div>

        <section
          v-if="game.gameConfigurationMinimal || game.gameConfigurationRecommended"
          class="grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <article
            v-if="game.gameConfigurationMinimal"
            class="rounded-2xl border border-zinc-700 bg-zinc-900/75 p-5 sm:p-6"
          >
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
            class="rounded-2xl border border-zinc-700 bg-zinc-900/75 p-5 sm:p-6"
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

        <section v-if="gameMediaItems.length > 0" class="rounded-2xl border border-zinc-700 bg-zinc-900/75 p-4 sm:p-6">
          <div class="mb-4 flex items-center justify-between gap-3">
            <h3 class="text-xl font-semibold text-white">Media Gallery</h3>
            <span class="rounded-full border border-zinc-600 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300">
              {{ currentMediaPositionLabel }}
            </span>
          </div>

          <div class="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_270px]">
            <div class="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950/85">
              <button type="button" class="block w-full" @click="openMediaLightbox">
                <video
                  v-if="isVideoMedia(selectedMediaUrl)"
                  controls
                  preload="metadata"
                  class="aspect-video w-full bg-black object-contain"
                  :src="selectedMediaUrl"
                />
                <img
                  v-else
                  :src="selectedMediaUrl"
                  :alt="`${game.title} media preview`"
                  class="aspect-video w-full bg-black object-contain"
                />
              </button>

              <div class="flex items-center justify-between border-t border-zinc-700 px-3 py-2">
                <p class="text-xs uppercase tracking-wide text-zinc-300">
                  {{ selectedMediaTypeLabel }}
                </p>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="rounded-md border border-zinc-600 px-2.5 py-1 text-xs text-zinc-200 transition hover:border-zinc-400"
                    @click="showPreviousMedia"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    class="rounded-md border border-zinc-600 px-2.5 py-1 text-xs text-zinc-200 transition hover:border-zinc-400"
                    @click="showNextMedia"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            <div class="rounded-xl border border-zinc-700 bg-zinc-950/85 p-3">
              <p class="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-400">All Media</p>

              <div
                class="flex gap-3 overflow-x-auto pb-1 xl:max-h-[420px] xl:flex-col xl:overflow-y-auto xl:overflow-x-hidden"
              >
                <button
                  v-for="(media, index) in gameMediaItems"
                  :key="`media-thumb-${media.id}`"
                  type="button"
                  class="group shrink-0 text-left xl:w-full"
                  @click="setSelectedMediaIndex(index)"
                >
                  <div
                    :class="
                      index === selectedMediaIndex
                        ? 'border-amber-400 ring-1 ring-amber-400/40'
                        : 'border-zinc-700 group-hover:border-zinc-500'
                    "
                    class="h-20 w-36 overflow-hidden rounded-md border bg-black transition xl:h-24 xl:w-full"
                  >
                    <video
                      v-if="isVideoMedia(media.file?.url)"
                      muted
                      preload="metadata"
                      playsinline
                      class="h-full w-full object-cover"
                      :src="media.file?.url"
                    />
                    <img
                      v-else
                      :src="media.file?.url"
                      :alt="`${game.title} ${media.type}`"
                      class="h-full w-full object-cover"
                    />
                  </div>
                  <p class="mt-1 text-[11px] uppercase tracking-wide text-zinc-300">
                    {{ formatMediaType(media.type) }}
                  </p>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="showMediaLightbox && selectedMediaUrl"
        class="fixed inset-0 z-[80] bg-black/90 p-3 sm:p-5"
        @click.self="closeMediaLightbox"
      >
        <div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-3">
          <div class="flex items-center justify-between gap-3">
            <p class="text-sm text-zinc-300">{{ game.title }} - {{ selectedMediaTypeLabel }}</p>
            <button
              type="button"
              class="rounded-md border border-zinc-600 px-3 py-1 text-xs text-zinc-200 transition hover:border-zinc-400"
              @click="closeMediaLightbox"
            >
              Close
            </button>
          </div>

          <div class="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div
              class="flex min-h-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-700 bg-black"
            >
              <video
                v-if="isVideoMedia(selectedMediaUrl)"
                controls
                autoplay
                preload="metadata"
                class="max-h-full w-full object-contain"
                :src="selectedMediaUrl"
              />
              <img
                v-else
                :src="selectedMediaUrl"
                :alt="`${game.title} media full view`"
                class="max-h-full w-full object-contain"
              />
            </div>

            <div class="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden">
              <button
                v-for="(media, index) in gameMediaItems"
                :key="`media-lightbox-${media.id}`"
                type="button"
                :class="
                  index === selectedMediaIndex
                    ? 'border-amber-400 ring-1 ring-amber-400/40'
                    : 'border-zinc-700 hover:border-zinc-500'
                "
                class="h-20 w-36 shrink-0 overflow-hidden rounded-md border bg-black transition lg:h-20 lg:w-full"
                @click="setSelectedMediaIndex(index)"
              >
                <video
                  v-if="isVideoMedia(media.file?.url)"
                  muted
                  preload="metadata"
                  playsinline
                  class="h-full w-full object-cover"
                  :src="media.file?.url"
                />
                <img
                  v-else
                  :src="media.file?.url"
                  :alt="`${game.title} thumbnail`"
                  class="h-full w-full object-cover"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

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
import CrzPlatformsIcons from '@/components/common/ui/CrzPlatformsIcons.vue'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import DownloadLauncherSection from '@/components/sections/DownloadLauncherSection.vue'
import { dateToStr } from '@/core/utils/dateUtils'

/* ROUTER */
const route: RouteLocationNormalizedLoaded = useRoute()

/* REFS */
const game: Ref<GameModel | null> = ref(null)
const selectedMediaIndex: Ref<number> = ref(0)
const showMediaLightbox: Ref<boolean> = ref(false)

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

const gameOverviewSubtitle: ComputedRef<string> = computed((): string => {
  if (!game.value) {
    return ''
  }
  return `${game.value.developer || 'Unknown studio'} • ${game.value.publisher || 'Unknown publisher'}`
})

const gameTags: ComputedRef<string[]> = computed((): string[] => {
  if (!game.value) {
    return []
  }

  const categories: string[] = game.value.gameCategory.map((category): string => category.name)
  const languages: string[] = game.value.languages.map((language): string => language.name)
  return [...categories, ...languages]
})

const gameMediaItems: ComputedRef<GameMediaModel[]> = computed((): GameMediaModel[] => {
  if (!game.value) {
    return []
  }

  return game.value.gameMedias.filter((media) => Boolean(media.file?.url))
})

const selectedMedia: ComputedRef<GameMediaModel | null> = computed((): GameMediaModel | null => {
  if (gameMediaItems.value.length === 0) {
    return null
  }
  return gameMediaItems.value[selectedMediaIndex.value] ?? gameMediaItems.value[0]
})

const selectedMediaUrl: ComputedRef<string> = computed((): string => {
  return selectedMedia.value?.file?.url ?? ''
})

const selectedMediaTypeLabel: ComputedRef<string> = computed((): string => {
  return selectedMedia.value ? formatMediaType(selectedMedia.value.type) : 'Media'
})

const currentMediaPositionLabel: ComputedRef<string> = computed((): string => {
  if (gameMediaItems.value.length === 0) {
    return '0 / 0'
  }
  return `${selectedMediaIndex.value + 1} / ${gameMediaItems.value.length}`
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

const formatMediaType = (mediaType: string): string => {
  if (!mediaType) {
    return 'Media'
  }
  return mediaType.charAt(0).toUpperCase() + mediaType.slice(1)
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

const setSelectedMediaIndex: (index: number) => void = (index: number): void => {
  if (index < 0 || index >= gameMediaItems.value.length) {
    return
  }
  selectedMediaIndex.value = index
}

const showPreviousMedia: () => void = (): void => {
  if (gameMediaItems.value.length === 0) {
    return
  }
  if (selectedMediaIndex.value === 0) {
    selectedMediaIndex.value = gameMediaItems.value.length - 1
    return
  }
  selectedMediaIndex.value -= 1
}

const showNextMedia: () => void = (): void => {
  if (gameMediaItems.value.length === 0) {
    return
  }
  selectedMediaIndex.value = (selectedMediaIndex.value + 1) % gameMediaItems.value.length
}

const openMediaLightbox: () => void = (): void => {
  if (!selectedMediaUrl.value) {
    return
  }
  showMediaLightbox.value = true
}

const closeMediaLightbox: () => void = (): void => {
  showMediaLightbox.value = false
}

/* WATCHERS */
watch(
  gameMediaItems,
  (medias: GameMediaModel[]): void => {
    if (medias.length === 0) {
      selectedMediaIndex.value = 0
      showMediaLightbox.value = false
      return
    }

    if (selectedMediaIndex.value >= medias.length) {
      selectedMediaIndex.value = 0
    }
  },
  { immediate: true },
)

watch(
  () => route.params.gameTitle,
  async (newGameTitle: string | string[]): Promise<void> => {
    scrollToTop()
    showMediaLightbox.value = false
    selectedMediaIndex.value = 0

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
