<template>
  <div>
    <!-- Bouton de création d'un changelog -->
    <div class="flex items-center justify-end px-4 pt-6 sm:px-6 lg:px-8">
      <CrzButton to="changelogs-manager/new">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create a change log</span>
      </CrzButton>
    </div>

    <!-- Tableau des changelogs, donc de la liste des changelogs de tous les jeux -->
    <GameChangeLogsTable :game-change-logs="gameChangeLogs.gameChangeLogs" />
  </div>
</template>

<script lang="ts" setup>
import GameChangeLogsTable from '@/components/tables/GameChangeLogsTable.vue'
import { onMounted } from 'vue'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { setMeta } from '@/plugins/crz-seo'

/* META */
setMeta({
  title: 'Dashboard Game Changelogs Manager',
})

/* STORE */
const gameChangeLogs: any = useGameChangeLogStore()

/* HOOK - CYCLE */
/**
 * Récupère tous les GameChangeLogs
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await gameChangeLogs.fetchAllChangeLogs()
})
</script>
