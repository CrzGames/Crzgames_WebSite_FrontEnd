<template>
  <CrzTable
    :searchTerms="searchTerms"
    @update:searchTerms="searchTerms = $event"
    :items="filteredGameChangeLogs"
    :fields="fields"
  >
    <template #id="{ item }">
      <CrzLink :link="{ name: gameChangeLogRoute, params: { id: item.id } }"> #{{ item.id }} </CrzLink>
    </template>

    <template #createdAt="{ item }">
      {{ dateToStr(getGameChangeLogCreatedAt(item as GameChangeLogModel)) }}
    </template>

    <template #actions="{ item }">
      <CrzButton @click="openDeleteConfirmDeleteModal(item.id)" variant="red" title="Delete" size="sm">
        <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
      </CrzButton>
    </template>
  </CrzTable>

  <CrzConfirmModal
    :show="showDeleteModal"
    @update:show="showDeleteModal = $event"
    @cancel="showDeleteModal = false"
    @ok="deleteGameChangeLog"
    title="Delete game change log ?"
    message="Are you sure you want to delete this game change log ?"
  />
</template>

<script lang="ts" setup>
import type { PropType, Ref } from 'vue'
import { dateToStr } from '@/core/utils/dateUtils'
import { computed, onMounted, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzLink from '@/components/common/core/CrzLink.vue'
import type GameChangeLogModel from '@/core/models/GameChangeLogModel'
import CrzTable from '@/components/common/core/CrzTable.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'

/* PROPS */
const props = defineProps({
  gameChangeLogs: {
    type: Array as PropType<GameChangeLogModel[]>,
    required: true,
  },
  load: {
    type: Boolean,
    default: false,
  },
})

/* COMPUTED */
const gameChangeLogRoute = computed(() => {
  const userIsSupport = useAuthStore().user?.isSupport
  if (userIsSupport) {
    return 'dashboard/changelog'
  } else {
    return 'dashboard'
  }
})

/* REFS */
const gameChangeLogIdToDelete: Ref<number | null> = ref(null)
const searchTerms = ref('')
const showDeleteModal = ref(false)
const filteredGameChangeLogs: Ref<GameChangeLogModel[]> = ref([])

/* LIFECYCLE */
onMounted(() => {
  if (props.gameChangeLogs) {
    filteredGameChangeLogs.value = props.gameChangeLogs
  }
})

/* WATCHERS */
watch(
  () => searchTerms.value,
  () => {
    if (props.gameChangeLogs) {
      filteredGameChangeLogs.value = props.gameChangeLogs.filter((gameChangeLog) => {
        return (
          gameChangeLog.game.title.toLowerCase().includes(searchTerms.value.toLowerCase()) ||
          gameChangeLog.version.toLowerCase().includes(searchTerms.value.toLowerCase())
        )
      })
    }
  },
)

watch(
  () => props.gameChangeLogs,
  () => {
    if (props.gameChangeLogs) {
      filteredGameChangeLogs.value = props.gameChangeLogs
    }
  },
  { deep: true },
)

/* METHODS */
const openDeleteConfirmDeleteModal = (id: number) => {
  gameChangeLogIdToDelete.value = id
  showDeleteModal.value = true
}

const deleteGameChangeLog = async () => {
  const gameChangeLogId = gameChangeLogIdToDelete.value
  if (gameChangeLogId) {
    await useGameChangeLogStore().deleteChangeLog(gameChangeLogId)
    gameChangeLogIdToDelete.value = null
    showDeleteModal.value = false
  }
}

const getGameChangeLogCreatedAt = (gameChangeLog: GameChangeLogModel): string => {
  const gameChangeLogWithCamelCase = gameChangeLog as GameChangeLogModel & { createdAt?: string }
  return gameChangeLogWithCamelCase.createdAt ?? gameChangeLog.created_at ?? ''
}

/* DATAS */
const fields = [
  {
    key: 'id',
    label: 'Log Number',
  },
  {
    key: 'game.title',
    label: 'Game Title',
  },
  {
    key: 'version',
    label: 'Version',
  },
  {
    key: 'createdAt',
    label: 'Date Created',
    formatValue: (value: string) => {
      return dateToStr(value)
    },
  },
  {
    key: 'actions',
    label: 'Actions',
  },
]
</script>
