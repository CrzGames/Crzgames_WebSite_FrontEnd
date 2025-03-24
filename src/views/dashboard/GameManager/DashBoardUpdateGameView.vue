<template>
  <div v-if="game">
    <video-background v-if="game.trailerFile" :video="game.trailerFile" />
    <div class="flex items-center justify-end px-6 py-4">
      <CrzButton @click="openDeleteConfirmDeleteModal" variant="red">
        <span class="flex items-center justify-center gap-3">
          <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
          <span>Delete</span>
        </span>
      </CrzButton>
    </div>

    <div v-if="!loading">
      <div class="grid grid-cols-1 gap-6 px-6 py-8 2xl:grid-cols-2">
        <div class="flex flex-col items-center gap-4">
          <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Game Infos</h1>
          <GameForm
            v-if="editingGame"
            :game="editingGame"
            :gameCategory="game.gameCategory"
            :gamePlatform="game.gamePlatform"
            :buckets="buckets"
            :load="formButtonLoad"
            buttonLabel="Update"
            @submit="updateGame"
            @update:game="onUpdateGameData"
            @update:gameCategory="game.gameCategory = $event"
            @update:gamePlatform="game.gamePlatform = $event"
          />
        </div>

        <div class="flex flex-col items-center gap-4">
          <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Preview</h1>
          <CrzGameCard
            v-if="editingGame && game"
            visualGroupClass="bg-zinc-100 rounded-md  xs:h-[400px]"
            :pictureFileUrl="pictureFileUrl"
            :trailerFileUrl="trailerFileUrl"
            :logoFileUrl="logoFileUrl"
            :gameCategory="game.gameCategory"
            :gamePlatform="game.gamePlatform"
            :title="editingGame.title"
          />
        </div>
      </div>

      <GameBinariesTable
        v-if="game"
        :game="game"
        key="gameBinaryTable"
        :buckets="buckets"
        :gamePlatforms="gamePlatforms"
        @refresh="refreshGame(game.id)"
      />
    </div>

    <CrzConfirmModal
      :show="showDeleteModal"
      @update:show="showDeleteModal = $event"
      @cancel="showDeleteModal = false"
      @ok="deleteGame"
      title="Delete game ?"
      message="Are you sure you want to delete this game ?"
    />
  </div>
</template>
<script lang="ts" setup>
import { useGameStore } from '@/stores/game.store'
import { computed, onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { RouteLocationNormalizedLoaded, Router, useRoute, useRouter } from 'vue-router'
import VideoBackground from '@/components/video/VideoBackground.vue'
import GameBinariesTable from '@/components/tables/GameBinariesTable.vue'
import GameForm from '@/components/forms/GameForm.vue'
import { notify } from '@/plugins/notyf'
import type { iUpdateGameCommand } from '@/core/services/GameService'
import GameModel from '@/core/models/GameModel'
import BucketModel from '@/core/models/BucketModel'
import { useBucketStore } from '@/stores/bucket.store'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import { useGamePlatformStore } from '@/stores/gamePlatform.store'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import { getS3FileUrl } from '@/core/utils/s3Utils'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import type { iGameCommand } from '@/core/services/GameService'
import { setMeta } from '@/plugins/crz-seo'

/* SEO */
setMeta({
  title: `Dashboard Game Manager`,
})

/* STORE */
const gameStore: any = useGameStore()
const bucketStore: any = useBucketStore()
const gamePlatformStore: any = useGamePlatformStore()

/* ROUTER - ROUTE */
const route: RouteLocationNormalizedLoaded = useRoute()
const router: Router = useRouter()

/* REFS */
const loading: Ref<boolean> = ref(true)
const editingGame: Ref<iUpdateGameCommand | null> = ref(null)
const game: Ref<GameModel | null> = ref(null)
const formButtonLoad: Ref<boolean> = ref(false)
const buckets: Ref<BucketModel[]> = ref([])
const gamePlatforms: Ref<GamePlatformModel[]> = ref([])
const showDeleteModal: Ref<boolean> = ref(false)

/* COMPUTED REFS */
const pictureFileUrl = computed(() => {
  const picturePathFilename = editingGame.value?.picturePathFilename ?? ''
  const pictureBucketName = editingGame.value?.pictureBucketName ?? ''
  return getS3FileUrl(picturePathFilename, pictureBucketName)
})

const trailerFileUrl = computed(() => {
  const trailerPathFilename = editingGame.value?.trailerPathFilename ?? ''
  const trailerBucketName = editingGame.value?.trailerBucketName ?? ''
  return getS3FileUrl(trailerPathFilename, trailerBucketName)
})

const logoFileUrl = computed(() => {
  const logoPathFilename = editingGame.value?.logoPathFilename ?? ''
  const logoBucketName = editingGame.value?.logoBucketName ?? ''
  return getS3FileUrl(logoPathFilename, logoBucketName)
})

/* HOOKS */
onMounted(async (): Promise<void> => {
  loading.value = true
  if (route.params.id) {
    await refreshGame(Number(route.params.id))
  }
  await bucketStore.getAllBuckets()
  buckets.value = bucketStore.buckets
  await gamePlatformStore.getAllGamePlatforms()
  gamePlatforms.value = gamePlatformStore._gamePlatforms
  loading.value = false
})

/* METHODS */
const openDeleteConfirmDeleteModal: () => void = (): void => {
  showDeleteModal.value = true
}

const deleteGame: () => Promise<void> = async (): Promise<void> => {
  const _game = game.value
  if (_game) {
    try {
      await gameStore.deleteGame(_game.id)
      await router.push({ name: 'dashboard/game-manager' })
    } catch {
      notify.error('Error deleting game')
    }
    showDeleteModal.value = false
  }
}
const refreshGame: (gameId: number) => Promise<void> = async (gameId: number): Promise<void> => {
  const gameById = await gameStore.getGameById(gameId)
  if (gameById) {
    editingGame.value = gameStore.convertToUpdateGameCommand(gameById)
    game.value = gameById
  }
}
const onUpdateGameData: (updatedGameData: iGameCommand) => void = (updatedGameData: iGameCommand): void => {
  const _editingGame = editingGame.value
  if (_editingGame) {
    editingGame.value = {
      ...updatedGameData,
      id: _editingGame.id,
      trailerFilesId: _editingGame.trailerFilesId,
      logoFilesId: _editingGame.logoFilesId,
      pictureFileId: _editingGame.pictureFileId,
    }
  }
}
const updateGame: () => Promise<void> = async (): Promise<void> => {
  formButtonLoad.value = true
  const _game = editingGame.value
  try {
    if (_game) {
      await useGameStore().updateGame(_game)
    }
    formButtonLoad.value = false
  } catch {
    notify.error('Error updating game')
    formButtonLoad.value = false
  }
}
</script>
