<template>
  <div>
    <!-- Section comportant la liste des jeux -->
    <GamesCardsSection
      :games="gameStore.games"
      title="Liste des jeux"
      padding="px-0"
      routeName="dashboard/game-manager-game"
    />

    <!-- Message affiché lorsque la liste des jeux est vide -->
    <p v-if="gameStore.games.length === 0" class="text-center text-base font-semibold text-gray-400 md:text-xl">
      There are no games available with this search, at the moment.
    </p>
  </div>
</template>

<script lang="ts" setup>
import { useGameStore } from '@/stores/game.store'
import GamesCardsSection from '@/components/sections/GamesCardsSection.vue'
import { onMounted } from 'vue'

/* STORE */
const gameStore: any = useGameStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  await gameStore.getAllGames()
})
</script>
