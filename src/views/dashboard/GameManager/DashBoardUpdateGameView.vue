<template>
  <div v-if="game">
    <!-- Aperçu de la vidéo du jeu (trailer) -->
    <video-background v-if="game.trailerFile" :video="game.trailerFile" />

    <!-- Boutton permettant de supprimer le jeu -->
    <div class="flex items-center justify-end px-6 py-4">
      <CrzButton @click="openDeleteConfirmDeleteModal" variant="red">
        <span class="flex items-center justify-center gap-3">
          <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
          <span>Delete</span>
        </span>
      </CrzButton>
    </div>

    <!-- Container qui contient le formulaire pour mettre à jour le jeu -->
    <div v-if="!loading">
      <div class="grid grid-cols-1 gap-6 px-6 py-8 2xl:grid-cols-2">
        <div class="flex flex-col items-center gap-4">
          <!-- Titre de la page -->
          <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Game Infos</h1>

          <!-- Formulaire de mise à jour du jeu -->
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

        <!-- Aperçu du jeu en cours d'édition -->
        <div class="flex flex-col items-center gap-4">
          <!-- Titre pour l'aperçu du jeu -->
          <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Preview</h1>

          <!-- Si le jeu est en cours d'édition, afficher la carte de jeu avec les informations fournies -->
          <CrzGameCard
            v-if="editingGame && game"
            visualGroupClass="bg-zinc-100 rounded-md  xs:h-[400px]"
            :pictureFileUrl="pictureFileUrl"
            :trailerFileUrl="trailerFileUrl"
            :logoFileUrl="logoFileUrl"
            :gameCategory="game.gameCategory"
            :gamePlatform="game.gamePlatform"
            :title="editingGame.title"
            :upcomingGame="editingGame.upcomingGame"
            :newGame="editingGame.newGame"
          />
        </div>
      </div>

      <!-- Tableau des binaires du jeu -->
      <GameBinariesTable
        v-if="game"
        :game="game"
        key="gameBinaryTable"
        :buckets="buckets"
        :gamePlatforms="gamePlatforms"
        @refresh="refreshGame(game.id)"
      />
    </div>

    <!-- Modal de confirmation de suppression -->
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
import type { ComputedRef, Ref } from 'vue'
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
/**
 * Instance de la route actuelle
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/**
 * Instance du routeur pour la navigation
 * @type {Router}
 */
const router: Router = useRouter()

/* REFS */
/**
 * Référence pour le chargement de la page, indiquant si la page est en cours de chargement
 * false => la page n'est pas en cours de chargement, true => la page est en cours de chargement
 * @type {Ref<boolean>}
 * @default true
 */
const loading: Ref<boolean> = ref(true)

/**
 * Référence pour le jeu en cours d'édition, contenant les informations du jeu à modifier
 * @type {Ref<iUpdateGameCommand>}
 */
const editingGame: Ref<iUpdateGameCommand | null> = ref(null)

/**
 * Référence pour le jeu, contenant les informations du jeu à modifier
 * @type {Ref<GameModel>}
 */
const game: Ref<GameModel | null> = ref(null)

/**
 * Référence pour le bouton de chargement du formulaire, indiquant si le formulaire est en cours de soumission
 * false => le formulaire n'est pas en cours de soumission, true => le formulaire est en cours de soumission
 * @type {Ref<boolean>}
 * @default false
 */
const formButtonLoad: Ref<boolean> = ref(false)

/**
 * Référence pour les buckets S3 disponibles, utilisés pour le stockage des fichiers de jeu
 * @type {Ref<BucketModel[]>}
 */
const buckets: Ref<BucketModel[]> = ref([])

/**
 * Référence pour les catégories de jeux disponibles, utilisées pour la modification du jeu
 * @type {Ref<GameCategoryModel[]>}
 */
const gamePlatforms: Ref<GamePlatformModel[]> = ref([])

/**
 * Référence pour le modal de confirmation de suppression du jeu
 * @type {Ref<boolean>}
 * @default false
 */
const showDeleteModal: Ref<boolean> = ref(false)

/* COMPUTED REFS */
/**
 * Référence pour l'URL du fichier image du jeu
 * @type {ComputedRef<string>}
 * @description Utilisé pour l'aperçu du jeu
 */
const pictureFileUrl: ComputedRef<string> = computed((): string => {
  const picturePathFilename: string = editingGame.value?.picturePathFilename ?? ''
  const pictureBucketName: string = editingGame.value?.pictureBucketName ?? ''
  return getS3FileUrl(picturePathFilename, pictureBucketName)
})

/**
 * Référence pour l'URL du fichier vidéo du jeu
 * @type {ComputedRef<string>}
 * @description Utilisé pour l'aperçu de la vidéo du jeu
 */
const trailerFileUrl: ComputedRef<string> = computed((): string => {
  const trailerPathFilename: string = editingGame.value?.trailerPathFilename ?? ''
  const trailerBucketName: string = editingGame.value?.trailerBucketName ?? ''
  return getS3FileUrl(trailerPathFilename, trailerBucketName)
})

const logoFileUrl: ComputedRef<string> = computed((): string => {
  const logoPathFilename: string = editingGame.value?.logoPathFilename ?? ''
  const logoBucketName: string = editingGame.value?.logoBucketName ?? ''
  return getS3FileUrl(logoPathFilename, logoBucketName)
})

/* HOOKS */
/**
 * Montée du composant
 * @returns {Promise<void>}
 */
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
/**
 * Ouvre le modal de confirmation de suppression du jeu
 * @returns {void}
 */
const openDeleteConfirmDeleteModal: () => void = (): void => {
  showDeleteModal.value = true
}

/**
 * Supprime le jeu
 * @returns {Promise<void>}
 */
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

/**
 * Rafraîchit les données du jeu en cours d'édition
 * @param {number} gameId - L'id du jeu à rafraîchir
 * @returns {Promise<void>}
 */
const refreshGame: (gameId: number) => Promise<void> = async (gameId: number): Promise<void> => {
  const gameById = await gameStore.getGameById(gameId)
  if (gameById) {
    editingGame.value = gameStore.convertToUpdateGameCommand(gameById)
    game.value = gameById
  }
}

/**
 * Met à jour les données du jeu en cours d'édition
 * @param {iGameCommand} updatedGameData - Les nouvelles données du jeu
 * @returns {void}
 */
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

/**
 * Met à jour le jeu en cours d'édition
 * @returns {Promise<void>}
 */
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
