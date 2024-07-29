<template>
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
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'

/* SEO */
setMeta({
  title: 'Games news and update',
})

/*STORE*/
const gameStore = useGameStore()

/* HOOKS */
/**
 * Fetch all games
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await gameStore.getAllGames()
})
</script>
