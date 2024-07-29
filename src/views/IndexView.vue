<template>
  <main class="overflow-x-hidden">
    <CrzSwiper />
    <GamesCardsSection :games="games" title="List of games" routeName="gameDetails" />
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

/* SEO */
setMeta({
  title: 'Home',
})

/*STORE*/
const gameStore = useGameStore()

/* REFS */
const games: Ref<GameModel[]> = ref([])

/* HOOKS */
/**
 * On mounted
 * Get all carousels and games from the store
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    games.value = await gameStore.getAllGames()
  } catch (error: any) {
    console.error(error)
  }
})
</script>
