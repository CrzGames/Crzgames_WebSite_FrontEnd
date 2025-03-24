<template>
  <div class="min-h-screen px-4 pt-10 sm:px-6 md:px-8">
    <header class="mb-5 flex w-full flex-wrap items-center justify-between gap-4 border-b border-gray-700 pb-4">
      <!-- Barre de recherche -->
      <CrzSearchBar :value="searchTerm" @update:value="searchTerm = $event" />

      <!-- Bouton pour créer un jeu -->
      <CrzButton @click="goToCreateGame">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create a game</span>
      </CrzButton>
    </header>

    <!-- Liste des jeux -->
    <GameManagerTable />
  </div>
</template>

<script lang="ts" setup>
import GameManagerTable from '@/components/tables/GameManagerTable.vue'
import { ref, watch } from 'vue'
import { useGameStore } from '@/stores/game.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzSearchBar from '@/components/common/inputs/CrzSearchBar.vue'
import { setMeta } from '@/plugins/crz-seo'
import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'
import type { Ref } from 'vue'

/* SEO */
setMeta({
  title: `Dashboard Game Manager`,
})

/* ROUTER */
/**
 * Instance du router
 * @type {Router}
 */
const router: Router = useRouter()

/* STORE */
const gameStore: any = useGameStore()

/* REFS */
/**
 * La valeur de la recherche de jeu par titre depuis la barre de recherche
 * @type {Ref<string>}
 */
const searchTerm: Ref<string> = ref('')

/* WATCHERS */
/**
 * Watcher pour la recherche de jeu par titre depuis la barre de recherche
 * @param {string} newValue
 * @returns {Promise<void>}
 */
watch(searchTerm, async (newValue: string): Promise<void> => {
  await gameStore.getAllGames(newValue)
})

/* METHODS */
/**
 * Aller à la page de création de jeu
 * @returns {Promise<void>}
 */
const goToCreateGame: () => Promise<void> = async (): Promise<void> => {
  await router.push({ name: 'dashboard/game-manager-create' })
}
</script>
