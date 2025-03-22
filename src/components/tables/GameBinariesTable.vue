<template>
  <div v-if="props.game">
    <div class="flex items-center justify-end px-4 pt-6 sm:px-6 lg:px-8">
      <CrzButton @click="showModalAddBinary = true">
        <CrzIcon name="plus" />
        <span class="ml-2">Add a binary</span>
      </CrzButton>
    </div>

    <CrzTable
      :searchTerms="searchTerms"
      @update:searchTerms="searchTerms = $event"
      :items="filteredGameBinaries"
      :fields="fields"
    >
      <template #actions="{ item }">
        <div class="flex items-center gap-2">
          <CrzButton @click="openEditModal(item.id)" variant="blue" title="Edit" size="sm">
            <CrzIcon :width="20" :height="20" mode="stroke" name="edit" />
          </CrzButton>
          <CrzButton @click="openDeleteConfirmDeleteModal(item.id)" variant="red" title="Delete" size="sm">
            <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
          </CrzButton>
        </div>
      </template>
    </CrzTable>

    <!--  MODAL CREATE BINARY  -->
    <CrzModal
      title="Add a binary to your game"
      :show="showModalAddBinary"
      :show-left-button="false"
      :show-right-button="false"
      @update:show="showModalAddBinary = $event"
    >
      <GameBinaryForm
        v-if="props.buckets && props.gamePlatforms"
        :gamePlatforms="props.gamePlatforms"
        :buckets="props.buckets"
        :gameBinary="newBinary"
        @update:gameBinary="onUpdateNewBinaryDatas"
        @cancel="showModalAddBinary = false"
        @submit="createBinary"
      />
    </CrzModal>

    <!--  MODAL EDIT BINARY  -->
    <CrzModal
      title="Edit a binary"
      :show="showModalEditBinary"
      :show-left-button="false"
      :show-right-button="false"
      @update:show="showModalEditBinary = $event"
    >
      <GameBinaryForm
        v-if="props.buckets && props.gamePlatforms && editingBinary"
        :gamePlatforms="props.gamePlatforms"
        :buckets="props.buckets"
        :gameBinary="editingBinary"
        @update:gameBinary="onUpdateEditBinaryDatas"
        @cancel="showModalEditBinary = false"
        @submit="updateBinary"
      />
    </CrzModal>

    <CrzConfirmModal
      :show="showDeleteModal"
      @update:show="showDeleteModal = $event"
      @cancel="showDeleteModal = false"
      @ok="deleteGameBinary"
      title="Delete game binary ?"
      message="Are you sure you want to delete this game binary ?"
    />
  </div>
</template>

<script lang="ts" setup>
import type { PropType, ComputedRef, Ref } from 'vue'
import { onMounted, ref, watch } from 'vue'
import CrzModal from '@/components/common/ui/CrzModal.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import GameBinaryForm from '@/components/forms/GameBinaryForm.vue'
import GameModel from '@/core/models/GameModel'
import { computed } from 'vue'
import BucketModel from '@/core/models/BucketModel'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import CrzTable from '@/components/common/core/CrzTable.vue'
import GameBinaryModel from '@/core/models/GameBinaryModel'
import { dateToStr } from '@/core/utils/dateUtils'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import { useGameBinaryStore } from '@/stores/gameBinary.store'
import type {
  iCreateGameBinaryCommand,
  iUpdateGameBinaryCommand,
  iGameBinaryCommand,
} from '@/core/services/GameBinaryService'

/* PROPS */
const props = defineProps({
  game: {
    type: Object as PropType<GameModel>,
    required: true,
  },
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  gamePlatforms: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
})

/* STORE */
const gameBinaryStore = useGameBinaryStore()

/* COMPUTED */
const defaultGamePlatform: ComputedRef<{ value: number; label: string }> = computed(() => {
  const firstPlatform = props.gamePlatforms?.[0]
  if (!firstPlatform) return { value: -1, label: 'No platform' }
  return {
    label: firstPlatform.name,
    value: firstPlatform.id,
  }
})

const defaultBucketName: ComputedRef<string> = computed(() => {
  return props.buckets?.[0]?.name || ''
})

/* REFS */
const newBinary = ref<iGameBinaryCommand>({
  pathfilename: '',
  bucketName: defaultBucketName.value,
  platformId: defaultGamePlatform.value.value,
})
const editingBinary: Ref<iGameBinaryCommand | null> = ref(null)
const filteredGameBinaries: Ref<GameBinaryModel[]> = ref([])
const searchTerms = ref('')
const showDeleteModal = ref(false)
const showModalEditBinary = ref(false)
const gameBinaryIdToDelete: Ref<number | null> = ref(null)
const gameBinaryIdToEdit: Ref<number | null> = ref(null)
const showModalAddBinary = ref(false)

/* LIFECYCLE */
onMounted(() => {
  if (props.game?.gameBinary) {
    filteredGameBinaries.value = props.game.gameBinary
  }
})

/* WATCHERS */
watch(
  () => searchTerms.value,
  () => {
    if (props.game?.gameBinary) {
      filteredGameBinaries.value = props.game.gameBinary.filter((gameBinary) => {
        return (
          gameBinary.gamePlatform.name.toLowerCase().includes(searchTerms.value.toLowerCase()) ||
          gameBinary.file.pathfilename.toLowerCase().includes(searchTerms.value.toLowerCase())
        )
      })
    }
  },
)

watch(
  () => props.game?.gameBinary,
  (newGameBinary) => {
    if (newGameBinary) {
      filteredGameBinaries.value = [...newGameBinary]
    }
  },
  { deep: true },
)

/* EMITS */
const emit = defineEmits<{
  refresh: []
}>()

/* METHODS */
const openDeleteConfirmDeleteModal = (id: number) => {
  gameBinaryIdToDelete.value = id
  showDeleteModal.value = true
}

const openEditModal = (id: number) => {
  const gameBinary = props.game?.gameBinary
  if (gameBinary) {
    const gameBinaryById: GameBinaryModel | undefined = gameBinary.find((binary) => binary.id === id)
    if (gameBinaryById) {
      editingBinary.value = {
        pathfilename: gameBinaryById.file.pathfilename,
        bucketName: gameBinaryById.file.bucket.name,
        platformId: gameBinaryById.gamePlatform.id,
      }
      gameBinaryIdToEdit.value = id
      showModalEditBinary.value = true
    }
  }
}

const deleteGameBinary = async () => {
  const gameBinaryId = gameBinaryIdToDelete.value
  if (gameBinaryId) {
    await gameBinaryStore.deleteBinary(gameBinaryId)
    emit('refresh')
    gameBinaryIdToDelete.value = null
    showDeleteModal.value = false
  }
}

const onUpdateNewBinaryDatas = (binary: iGameBinaryCommand) => {
  newBinary.value = binary
}

const onUpdateEditBinaryDatas = (binary: iGameBinaryCommand) => {
  editingBinary.value = binary
}
const createBinary = async () => {
  try {
    if (props.game) {
      const createBinaryCommand: iCreateGameBinaryCommand = {
        gameId: props.game.id,
        binary: newBinary.value,
      }
      await gameBinaryStore.createBinary(createBinaryCommand)
      newBinary.value = {
        pathfilename: '',
        bucketName: defaultBucketName.value,
        platformId: defaultGamePlatform.value.value,
      }
      emit('refresh')
    }
    showModalAddBinary.value = false
  } catch (error) {
    console.error(error)
  }
}

const updateBinary = async () => {
  try {
    const gameBinaryId = gameBinaryIdToEdit.value
    const binary = editingBinary.value
    if (props.game && gameBinaryId && binary) {
      const updateBinaryCommand: iUpdateGameBinaryCommand = {
        gameId: props.game.id,
        binary,
      }
      await gameBinaryStore.updateBinary(gameBinaryId, updateBinaryCommand)
      emit('refresh')
    }
    showModalEditBinary.value = false
  } catch (error) {
    console.error(error)
  }
}

/* DATAS */
const fields = [
  {
    key: 'id',
    label: 'Binary Number',
  },
  {
    key: 'gamePlatform.name',
    label: 'Platform',
  },
  {
    key: 'file.pathfilename',
    label: 'Folder Path',
  },
  {
    key: 'file.bucket.name',
    label: 'Bucket',
  },
  {
    key: 'created_at',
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
