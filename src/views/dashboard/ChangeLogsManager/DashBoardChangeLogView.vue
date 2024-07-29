<template>
  <ChangeLogForm
    v-if="gameChangeLog"
    :gameChangeLog="gameChangeLog"
    :buttonLoading="buttonLoading"
    @update:gameChangeLog="gameChangeLog = { ...$event, id: gameChangeLog.id }"
    @submit="handleSubmitEditChangeLog"
  />
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { useRoute, useRouter } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import ChangeLogForm from '@/components/forms/ChangeLogForm.vue'
import { setMeta } from '@/plugins/crz-seo'

/* META */
setMeta({
  title: 'Update Change logs manager',
})

/* HOOKS */
const route = useRoute()
const router = useRouter()

/* REFS */
const gameChangeLog: Ref<iUpdateGameChangeLogCommand | null> = ref(null as iUpdateGameChangeLogCommand | null)
const buttonLoading = ref(false)

/*LIFECYCLE*/
onMounted(async (): Promise<void> => {
  if (route.params.id) {
    await useGameChangeLogStore().fetchChangeLogById(Number(route.params.id))
    const changeLog = useGameChangeLogStore().gameChangeLog
    if (changeLog) {
      gameChangeLog.value = {
        id: changeLog.id,
        games_id: changeLog.games_id,
        version: changeLog.version,
        content: changeLog.content,
      }
    }
  }
})

/* MOUNTED */
const handleSubmitEditChangeLog = async () => {
  buttonLoading.value = true
  const gameChangeLogId = route.params.id

  if (gameChangeLogId && gameChangeLog.value) {
    await useGameChangeLogStore().updateChangeLog(Number(gameChangeLogId), gameChangeLog.value)
  }
  buttonLoading.value = false
  await router.push({ name: 'dashboard/changelogs-manager' })
}
</script>
