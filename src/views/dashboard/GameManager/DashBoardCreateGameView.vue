<template>
  <div class="grid grid-cols-1 gap-6 px-6 py-8 2xl:grid-cols-2">
    <div class="flex flex-col items-center gap-4">
      <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Game Infos</h1>
      <GameForm
        v-if="editingGame"
        :game="editingGame"
        :gameCategory="gameCategory"
        :gamePlatform="gamePlatform"
        :buckets="buckets"
        :load="formButtonLoad"
        buttonLabel="Create"
        @submit="createGame"
        @update:game="onUpdateGameData"
        @update:gameCategory="gameCategory = $event"
        @update:gamePlatform="gamePlatform = $event"
      />
    </div>

    <div class="flex flex-col items-center gap-4">
      <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Preview</h1>
      <CrzGameCard
        v-if="editingGame"
        visualGroupClass="bg-zinc-100 rounded-md  xs:h-[400px]"
        :pictureFileUrl="pictureFileUrl"
        :trailerFileUrl="trailerFileUrl"
        :logoFileUrl="logoFileUrl"
        :gameCategory="gameCategory"
        :gamePlatform="gamePlatform"
        :title="editingGame.title"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import GameCategoryModel from '@/core/models/GameCategoryModel'
import { useBucketStore } from '@/stores/bucket.store'
import BucketModel from '@/core/models/BucketModel'
import GameForm from '@/components/forms/GameForm.vue'
import type { iGameCommand } from '@/core/services/GameService'
import { useGameStore } from '@/stores/game.store'
import { notify } from '@/plugins/notyf'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import { getS3FileUrl } from '@/core/utils/s3Utils'
import { useRouter } from 'vue-router'
import { setMeta } from '@/plugins/crz-seo'

/* SEO */
setMeta({
  title: `Dashboard Game Manager`,
})

/* HOOKS */
const router = useRouter()

/* STORE */
const bucketStore = useBucketStore()

/* REFS */
const formButtonLoad: Ref<boolean> = ref(false)
const buckets: Ref<BucketModel[]> = ref([])
const editingGame: Ref<iGameCommand> = ref({
  title: '',
  upcomingGame: false,
  newGame: false,
  description: '',
  trailerPathFilename: '',
  trailerBucketName: '',
  picturePathFilename: '',
  pictureBucketName: '',
  logoPathFilename: '',
  logoBucketName: '',
  categoryIds: [],
  platformIds: [],
  binaries: [],
})

const gameCategory: Ref<GameCategoryModel[]> = ref([])
const gamePlatform: Ref<GamePlatformModel[]> = ref([])

/* COMPUTED */
const pictureFileUrl = computed(() => {
  if (editingGame.value.picturePathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.picturePathFilename, editingGame.value.pictureBucketName)
})

const trailerFileUrl = computed(() => {
  if (editingGame.value.trailerPathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.trailerPathFilename, editingGame.value.trailerBucketName)
})

const logoFileUrl = computed(() => {
  if (editingGame.value.logoPathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.logoPathFilename, editingGame.value.logoBucketName)
})
/* LIFECYCLE */
onMounted(async (): Promise<void> => {
  buckets.value = await bucketStore.getAllBuckets()
  if (buckets.value[0]) {
    editingGame.value.trailerBucketName = buckets.value[0].name
    editingGame.value.pictureBucketName = buckets.value[0].name
    editingGame.value.logoBucketName = buckets.value[0].name
  }
})

/* METHODS */
const onUpdateGameData = (updatedGameData: iGameCommand) => {
  const _editingGame = editingGame.value
  if (_editingGame) {
    editingGame.value = {
      ...updatedGameData,
    }
  }
}
const createGame = async () => {
  formButtonLoad.value = true
  const _game = editingGame.value
  try {
    if (_game) {
      await useGameStore().createGame(_game)
    }
    formButtonLoad.value = false
    await router.push({ name: 'dashboard/game-manager' })
  } catch {
    notify.error('Error creating game')
    formButtonLoad.value = false
  }
}
</script>
