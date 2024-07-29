<template>
  <ChangeLogForm
    v-if="gameChangeLog"
    :gameChangeLog="gameChangeLog"
    :buttonLoading="buttonLoading"
    @update:gameChangeLog="gameChangeLog = $event"
    @submit="handleSubmitCreateChangeLog"
  />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { iGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { useRouter } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import ChangeLogForm from '@/components/forms/ChangeLogForm.vue'
import { setMeta } from '@/plugins/crz-seo'

/* META */
setMeta({
  title: 'Create Change logs manager',
})

/* HOOKS */
const router = useRouter()

/* REFS */
const gameChangeLog: Ref<iGameChangeLogCommand> = ref({
  games_id: 0,
  version: '',
  content: '',
})
const buttonLoading = ref(false)

/* MOUNTED */
const handleSubmitCreateChangeLog = async () => {
  buttonLoading.value = true
  await useGameChangeLogStore().createChangeLog(gameChangeLog.value)
  buttonLoading.value = false
  await router.push({ name: 'dashboard/changelogs-manager' })
}
</script>
