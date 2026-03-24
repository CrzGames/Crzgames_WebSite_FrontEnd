<template>
  <div>
    <ChangeLogForm
      v-if="gameChangeLog"
      :gameChangeLog="gameChangeLog"
      :buttonLoading="buttonLoading"
      @update:gameChangeLog="gameChangeLog = { ...$event, id: gameChangeLog.id }"
      @submit="handleSubmitEditChangeLog"
    />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { RouteLocationNormalizedLoaded, useRoute } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import ChangeLogForm from '@/components/forms/ChangeLogForm.vue'
import { setMeta } from '@/plugins/crz-seo'
import { notify } from '@/plugins/notyf'
import GameChangeLogModel from '../../../core/models/GameChangeLogModel'

setMeta({
  title: 'Update Change logs manager',
})

const route: RouteLocationNormalizedLoaded = useRoute()
const gameChangeLogId: number = Number(route.params.id)

const gameChangeLog: Ref<iUpdateGameChangeLogCommand | undefined> = ref(undefined)
const buttonLoading: Ref<boolean> = ref(false)

onMounted(async (): Promise<void> => {
  if (!gameChangeLogId) return

  const gameChangeLogTmp: GameChangeLogModel | null = await useGameChangeLogStore().fetchChangeLogById(gameChangeLogId)

  if (!gameChangeLogTmp) return

  const gameChangeLogWithCamelCase = gameChangeLogTmp as GameChangeLogModel & { gamesId?: number }
  gameChangeLog.value = {
    id: gameChangeLogTmp.id,
    games_id: gameChangeLogTmp.games_id ?? gameChangeLogWithCamelCase.gamesId ?? 0,
    version: gameChangeLogTmp.version,
    content: gameChangeLogTmp.content,
  }
})

const handleSubmitEditChangeLog: () => Promise<void> = async (): Promise<void> => {
  if (!gameChangeLog.value) return

  buttonLoading.value = true
  try {
    await useGameChangeLogStore().updateChangeLog(gameChangeLogId, gameChangeLog.value)
    notify.success('Changelog updated successfully')
  } catch (error: any) {
    notify.error(error?.response?.data?.message || 'Failed to update changelog')
  } finally {
    buttonLoading.value = false
  }
}
</script>
