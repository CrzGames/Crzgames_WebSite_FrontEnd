<template>
  <main>
    <!-- Carousel -->
    <CrzSwiper />

    <!-- La liste des jeux -->
    <GamesCardsSection v-if="!isLoadingGames" :games="games" title="List of games" routeName="gameDetails" />

    <!-- Spinner de chargement, si les jeux sont en cours de chargement -->
    <CrzSpinner v-if="isLoadingGames" />

    <!-- Section de téléchargement du launcher -->
    <DownloadLauncherSection />
  </main>
</template>

<script lang="ts" setup>
import CrzSwiper from '@/components/common/ui/CrzSwiper.vue'
import GamesCardsSection from '@/components/sections/GamesCardsSection.vue'
import DownloadLauncherSection from '@/components/sections/DownloadLauncherSection.vue'
import { setMeta } from '@/plugins/crz-seo'
import { useGameStore } from '@/stores/game.store'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import GameModel from '@/core/models/GameModel'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* SEO */
setMeta({
  title: 'Home',
})

/*STORE*/
const gameStore: any = useGameStore()

/* REFS */
/**
 * La liste des jeux à afficher
 * @type {Ref<GameModel[]>}
 */
const games: Ref<GameModel[]> = ref([])

/**
 * Indique si les jeux sont en cours de chargement
 * @type {Ref<boolean>}
 */
const isLoadingGames: Ref<boolean> = ref(true)

/* HOOKS - CYCLE */
/**
 * On mounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    games.value = await gameStore.getAllGames()
  } catch (error: any) {
    console.error(error)
  } finally {
    isLoadingGames.value = false
  }
})
</script>
