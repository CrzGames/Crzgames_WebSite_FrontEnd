<template>
  <CrzTable
    :items="filteredGameVersions"
    :fields="fields"
    :searchTerms="searchTerms"
    @update:searchTerms="updateSearchTerms"
  >
    <template #id="{ item }">
      {{ item.id }}
    </template>

    <template #game-title="{ item }">
      {{ item.game.title }}
    </template>

    <template #version="{ item }">
      {{ item.version }}
    </template>

    <template #isAvailable="{ item }">
      <CrzToggle
        :model-value="getGameVersionAvailability(item as GameVersionModel)"
        @update:modelValue="updateAvailabilityGameVersion(item as GameVersionModel)"
      />
    </template>

    <template #createdAt="{ item }">
      {{ dateToStr(getGameVersionCreatedAt(item as GameVersionModel)) }}
    </template>

    <template #actions="{ item }">
      <CrzButton @click="openDeleteConfirmDeleteModal(item.game.id, item.id)" variant="red" title="Delete" size="sm">
        <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
      </CrzButton>
    </template>
  </CrzTable>

  <CrzConfirmModal
    :show="showDeleteModal"
    @update:show="updateShowModal"
    @cancel="cancelDelete"
    @ok="deleteGameVersion"
    title="Delete Game Version?"
    message="Are you sure you want to delete this game version?"
  />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import type { PropType, Ref } from 'vue'
import CrzTable from '@/components/common/core/CrzTable.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import type GameVersionModel from '@/core/models/GameVersionModel'
import { GameVersionService } from '@/core/services/GameVersionService'
import { dateToStr } from '@/core/utils/dateUtils'
import { notify } from '@/plugins/notyf'
import CrzToggle from '@/components/inputs/CrzToggle.vue'

/* PROPS */
const props = defineProps({
  gameVersions: {
    type: Array as PropType<GameVersionModel[]>,
    default: () => [],
  },
})

/* REFS */
const filteredGameVersions: Ref<GameVersionModel[]> = ref([...props.gameVersions])
const searchTerms: Ref<string> = ref('')

const showDeleteModal: Ref<boolean> = ref(false)

const gameVersionIdToDelete: Ref<number | null> = ref(null)
const gameIdToDelete: Ref<number | null> = ref(null)

/* FIELDS */
const fields: Array<{ key: string; label: string; formatValue?: (value: string) => string }> = [
  { key: 'id', label: 'GameVersion ID' },
  { key: 'game-title', label: 'Game Title' },
  { key: 'version', label: 'Version' },
  { key: 'isAvailable', label: 'Available Download' },
  { key: 'createdAt', label: 'Date Created' },
  { key: 'actions', label: 'Actions' },
]

/* METHODS */
const updateSearchTerms = (value: string): void => {
  searchTerms.value = value
  filterGameVersionsByGameTitleAndVersion()
}

const getGameVersionAvailability = (gameVersion: GameVersionModel): boolean => {
  const gameVersionWithCamelCase = gameVersion as GameVersionModel & { isAvailable?: boolean }
  return gameVersionWithCamelCase.isAvailable ?? gameVersion.is_available ?? false
}

const getGameVersionCreatedAt = (gameVersion: GameVersionModel): string => {
  const gameVersionWithCamelCase = gameVersion as GameVersionModel & { createdAt?: string }
  return gameVersionWithCamelCase.createdAt ?? gameVersion.created_at ?? ''
}

// Méthode pour filtrer les versions des jeux par titre et version
const filterGameVersionsByGameTitleAndVersion = (): void => {
  if (searchTerms.value) {
    const searchTermLower = searchTerms.value.toLowerCase()
    filteredGameVersions.value = props.gameVersions.filter(
      (gameVersion: GameVersionModel) =>
        gameVersion.game.title.toLowerCase().includes(searchTermLower) ||
        gameVersion.version.toLowerCase().includes(searchTermLower),
    )
  } else {
    // Restaure toutes les données si aucun terme de recherche n'est saisi
    filteredGameVersions.value = [...props.gameVersions]
  }
}

const updateShowModal = (value: boolean): void => {
  showDeleteModal.value = value
}

const cancelDelete = (): void => {
  showDeleteModal.value = false
}

const openDeleteConfirmDeleteModal = (gameId: number, gameVersionId: number): void => {
  // Setting values
  gameVersionIdToDelete.value = gameVersionId
  gameIdToDelete.value = gameId
  showDeleteModal.value = true
}

const deleteGameVersion = async (): Promise<void> => {
  if (gameVersionIdToDelete.value && gameIdToDelete.value) {
    // Deleting game version
    await GameVersionService.deleteGameVersion(gameIdToDelete.value, gameVersionIdToDelete.value)

    // Notifying parent to refresh list
    emit('deleted')

    // Resetting values
    showDeleteModal.value = false
    gameVersionIdToDelete.value = null
    gameIdToDelete.value = null

    // Notifying user
    notify.success('Game version deleted successfully')
  }
}

const updateAvailabilityGameVersion = async (gameVersion: GameVersionModel): Promise<void> => {
  const gameVersionWithCamelCase = gameVersion as GameVersionModel & { isAvailable?: boolean }
  const previousAvailability = getGameVersionAvailability(gameVersion)
  const nextAvailability = !previousAvailability

  try {
    gameVersion.is_available = nextAvailability
    gameVersionWithCamelCase.isAvailable = nextAvailability

    await GameVersionService.updateGameVersion(gameVersion.game.id, gameVersion.id, {
      is_available: nextAvailability,
    })
    notify.success('Availability updated successfully')
  } catch (error) {
    gameVersion.is_available = previousAvailability
    gameVersionWithCamelCase.isAvailable = previousAvailability
    console.error('Failed to update availability:', error)
    notify.error('Failed to update availability')
  }
}

/* WATCHERS */
// Assurez-vous que filteredGameVersions est mis à jour chaque fois que props.gameVersions change
watch(
  () => props.gameVersions,
  () => {
    filterGameVersionsByGameTitleAndVersion()
  },
  { deep: true },
)

/* EMITS */
const emit = defineEmits<{
  (event: 'deleted'): void
}>()
</script>
