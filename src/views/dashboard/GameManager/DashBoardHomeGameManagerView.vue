<template>
  <div class="min-h-screen px-4 pt-10 sm:px-6 md:px-8">
    <header class="mb-5 flex w-full flex-wrap items-center justify-between gap-4 border-b border-gray-700 pb-4">
      <CrzSearchBar :value="searchTerm" @update:value="searchTerm = $event" />

      <CrzButton @click="goToCreateGame">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create a game</span>
      </CrzButton>
    </header>

    <GameManagerTable v-if="!loading" />
    <CrzSpinner v-if="loading" />
  </div>
</template>

<script lang="ts" setup>
import GameManagerTable from '@/components/tables/GameManagerTable.vue'
import { onMounted, ref, watch } from 'vue'
import { useGameStore } from '@/stores/game.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzSearchBar from '@/components/common/inputs/CrzSearchBar.vue'
import { setMeta } from '@/plugins/crz-seo'
import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'
import type { Ref } from 'vue'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* HOOKS */
const router: Router = useRouter()

/* STORE */
const gameStore = useGameStore()

/* REFS */
const searchTerm: Ref<string> = ref('')
const loading: Ref<boolean> = ref(true)

/* WATCHERS */
watch(searchTerm, async (newValue: string): Promise<void> => {
  await gameStore.getAllGames(newValue)
})

/* HOOKS */
/**
 * Fetch all games
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    await gameStore.getAllGames()
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

/* METHODS */
const goToCreateGame: () => Promise<void> = async (): Promise<void> => {
  await router.push({ name: 'dashboard/game-manager-create' })
}

/* SEO */
setMeta({
  title: `Dashboard Game Manager`,
})
</script>
