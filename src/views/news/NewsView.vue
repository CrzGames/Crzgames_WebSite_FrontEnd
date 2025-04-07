<template>
  <!-- Section qui affiche les jeux, pour pouvoir cliquer dessus et voir les changelogs de chaque jeu -->
  <GamesCardsSection
    :games="gameStore.games"
    routeName="newsGame"
    title="Games news and update"
    :showPlatforms="false"
    :showVideos="false"
    :showSubTitles="false"
    :showUpcomingGame="false"
    :showNewGame="false"
  />
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import GamesCardsSection from '@/components/sections/GamesCardsSection.vue'
import { useGameStore } from '@/stores/game.store'
import { onMounted } from 'vue'

/* SEO */
setMeta({
  title: 'Games news and update',
})

/* STORE */
const gameStore: any = useGameStore()

/* HOOKS */
/**
 * Fetch all games
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await gameStore.getAllGames()
})
</script>
