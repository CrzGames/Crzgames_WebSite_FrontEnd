<template>
  <div>
    <!-- Le bouton pour créer une nouvelle version de jeu -->
    <div class="flex items-center justify-end px-4 pt-6 sm:px-6 lg:px-8">
      <CrzButton to="/dashboard/game-version-manager/create">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create a game version</span>
      </CrzButton>
    </div>

    <!-- Loader en attendant le chargement des versions de jeu -->
    <div v-if="loadingGameVersions" class="flex items-center justify-center">
      <CrzSpinner />
    </div>

    <!-- Tableau des versions des jeux -->
    <GameVersionsTable v-if="!loadingGameVersions" :game-versions="gameVersions" @deleted="fetchGameVersions" />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { GameVersionService } from '@/core/services/GameVersionService'
import type GameVersionModel from '@/core/models/GameVersionModel'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import GameVersionsTable from '@/components/tables/GameVersionsTable.vue'
import { setMeta } from '@/plugins/crz-seo'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* SEO */
setMeta({
  title: 'Game Version Manager',
})

/* REFS */
/**
 * Loader pour le chargement des versions de jeu en attendant
 * le chargement des données
 * @type {Ref<boolean>}
 */
const loadingGameVersions: Ref<boolean> = ref(true)

/**
 * Liste des versions des jeux
 * @type {Ref<GameVersionModel[]>}
 */
const gameVersions: Ref<GameVersionModel[]> = ref([])

/* METHODS */
/**
 * Fetch all game versions
 * @returns {Promise<void>}
 */
const fetchGameVersions: () => Promise<void> = async (): Promise<void> => {
  gameVersions.value = await GameVersionService.getAllGameVersions()
  loadingGameVersions.value = false
}

/* HOOKS */
onMounted(async (): Promise<void> => {
  await fetchGameVersions()
})
</script>
