<template>
  <div>
    <div class="flex items-center justify-end px-4 pt-6 sm:px-6 lg:px-8">
      <CrzButton to="changelogs-manager/new">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create a change log</span>
      </CrzButton>
    </div>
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
  title: 'Dashboard Change logs manager',
})

/* STORE */
const gameChangeLogs = useGameChangeLogStore()

/* LIFECYCLE */
onMounted(async (): Promise<void> => {
  await gameChangeLogs.fetchAllChangeLogs()
})
</script>
