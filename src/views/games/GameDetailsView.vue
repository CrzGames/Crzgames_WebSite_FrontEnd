<template>
  <div v-if="game" class="relative">
    <video-background v-if="game.trailerFile" :video="game.trailerFile" :key="game.trailerFile.url" />

    <section class="py-16">
      <h1 class="mb-6 text-center font-serif text-4xl font-semibold leading-tight drop-shadow-2xl md:text-5xl">
        {{ game.title }}
      </h1>

      <CrzPlatformsIcons :platforms="game.gamePlatform" class="mb-24 mt-12 justify-center" />

      <div class="mt-14 flex flex-wrap items-start justify-center gap-16 px-3">
        <CrzGameCard
          v-if="game"
          :pictureFileUrl="game.pictureFile.url"
          :logoFileUrl="game.logoFile.url"
          :gameCategory="game.gameCategory"
          :showPlatforms="false"
          :showVideo="false"
          :upcomingGame="game.upcoming_game"
          :newGame="game.new_game"
          class="w-64"
        />

        <div class="w-full max-w-2xl">
          <div class="rounded bg-gray-900 p-4">
            <p v-html="game.description" />
          </div>
        </div>
      </div>
    </section>

    <DownloadLauncherSection />
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import { ref, watch } from 'vue'
import type { Ref } from 'vue'
import { useGameStore } from '@/stores/game.store'
import GameModel from '@/core/models/GameModel'
import { useRoute } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import VideoBackground from '@/components/video/VideoBackground.vue'
import CrzPlatformsIcons from '@/components/common/ui/CrzPlatformsIcons.vue'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import DownloadLauncherSection from '@/components/sections/DownloadLauncherSection.vue'
import CrzBadge from '@/components/common/ui/CrzBadge.vue'

/*HOOKS*/
const route: RouteLocationNormalizedLoaded = useRoute()

/* REFS */
const game: Ref<GameModel | null> = ref(null)

/* STORE */
const gameStore = useGameStore()

/* METHODS */
/**
 * Scroll to top of the page when route changes
 * @returns {void}
 */
const scrollToTop: () => void = (): void => {
  window.scrollTo({ top: 0 })
}

/* WATCHERS */
/**
 * Watch route params and get game by title
 * @returns {Promise<void>}
 */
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
