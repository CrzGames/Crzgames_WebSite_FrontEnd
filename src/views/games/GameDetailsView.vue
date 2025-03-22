<template>
  <div v-if="game" class="relative">
    <!-- La vidéo du trailer du jeu -->
    <video-background v-if="game.trailerFile" :video="game.trailerFile" :key="game.trailerFile.url" />

    <!-- Section de détails du jeu -->
    <section class="py-16">
      <!-- Titre du jeu -->
      <h1 class="mb-6 text-center font-serif text-4xl font-semibold leading-tight drop-shadow-2xl md:text-5xl">
        {{ game.title }}
      </h1>

      <!-- La liste des plateformes disponibles pour le jeu (PC, PS4, PS5, Xbox, etc.) -->
      <CrzPlatformsIcons :platforms="game.gamePlatform" class="mb-24 mt-12 justify-center" />

      <!-- La game card du jeu + description du jeu -->
      <div class="mt-14 flex flex-wrap items-start justify-center gap-16 px-3">
        <!-- La game card du jeu -->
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

        <!-- La description du jeu -->
        <div class="w-full max-w-2xl">
          <div class="rounded bg-gray-900 p-4">
            <p v-html="game.description" />
          </div>
        </div>
      </div>
    </section>

    <!-- Section de téléchargement du launcher -->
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

/* ROUTER */
/**
 * L'instance de la route actuelle
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/* REFS */
/**
 * Le jeu actuellement affiché
 * @type {Ref<GameModel | null>}
 */
const game: Ref<GameModel | null> = ref(null)

/* STORE */
const gameStore: any = useGameStore()

/* METHODS */
/**
 * Permet de scroller en haut de la page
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
    // Permet de scroller en haut de la page à chaque changement de jeu si l'utilisateur est déjà en bas de la page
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
