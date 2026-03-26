<template>
  <div class="grid grid-cols-1 gap-6 px-6 py-8 2xl:grid-cols-2">
    <!-- Titre de la page + Formulaire de création de jeu -->
    <div class="flex flex-col items-center gap-4">
      <!-- Titre de la page -->
      <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Game Infos</h1>

      <!-- Formulaire de création de jeu -->
      <GameForm
        v-if="editingGame"
        :game="editingGame"
        :gameCategory="gameCategory"
        :gamePlatform="gamePlatform"
        :gameLanguage="gameLanguage"
        :showBinaries="true"
        :buckets="buckets"
        :load="formButtonLoad"
        buttonLabel="Create"
        @submit="createGame"
        @update:game="onUpdateGameData"
        @update:gameCategory="gameCategory = $event"
        @update:gamePlatform="gamePlatform = $event"
        @update:gameLanguage="gameLanguage = $event"
      />
    </div>

    <!-- Aperçu du jeu -->
    <div class="flex flex-col items-center gap-4">
      <!-- Titre pour l'aperçu du jeu -->
      <h1 class="text-center font-serif text-2xl font-bold sm:text-left md:text-3xl">Preview</h1>

      <!-- Si le jeu est en cours d'édition, afficher la carte de jeu avec les informations fournies -->
      <CrzGameCard
        v-if="editingGame"
        visualGroupClass="bg-zinc-100 rounded-md  xs:h-[400px]"
        :pictureFileUrl="pictureFileUrl"
        :trailerFileUrl="trailerFileUrl"
        :logoFileUrl="logoFileUrl"
        :gameCategory="gameCategory"
        :gamePlatform="gamePlatform"
        :title="editingGame.title"
        :upcomingGame="editingGame.upcomingGame"
        :newGame="editingGame.newGame"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import GameCategoryModel from '@/core/models/GameCategoryModel'
import LanguageModel from '@/core/models/LanguageModel'
import { useBucketStore } from '@/stores/bucket.store'
import BucketModel from '@/core/models/BucketModel'
import GameForm from '@/components/forms/GameForm.vue'
import type { iGameCommand } from '@/core/services/GameService'
import { useGameStore } from '@/stores/game.store'
import { notify } from '@/plugins/notyf'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import { getS3FileUrl } from '@/core/utils/s3Utils'
import { Router, useRouter } from 'vue-router'
import { setMeta } from '@/plugins/crz-seo'

/* SEO */
setMeta({
  title: `Dashboard Game Manager`,
})

/* ROUTER */
/**
 * Instance du routeur pour la navigation
 * @type {Router}
 */
const router: Router = useRouter()

/* STORE */
const bucketStore: any = useBucketStore()

/* REFS */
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
 * Référence pour le jeu en cours d'édition, contenant les informations du jeu à créer ou à modifier
 * @type {Ref<iGameCommand>}
 */
const editingGame: Ref<iGameCommand> = ref({
  title: '',
  gameMode: 'both',
  publisher: '',
  developer: '',
  pegiRating: 'PEGI 12',
  releaseDate: null,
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
  languageIds: [],
  binaries: [],
  gameConfigurationsMinimal: {
    cpuIntel: '',
    cpuAmd: '',
    gpuNvidia: '',
    gpuAmd: '',
    ram: '',
    storage: '',
    os: '',
    internet: null,
    additionalNotes: null,
  },
  gameConfigurationsRecommended: {
    cpuIntel: '',
    cpuAmd: '',
    gpuNvidia: '',
    gpuAmd: '',
    ram: '',
    storage: '',
    os: '',
    internet: null,
    additionalNotes: null,
  },
  gameMedias: [],
})

/**
 * Référence pour les catégories de jeux disponibles, utilisées pour la création ou la modification d'un jeu
 * @type {Ref<GameCategoryModel[]>}
 */
const gameCategory: Ref<GameCategoryModel[]> = ref([])

/**
 * Référence pour les plateformes de jeux disponibles, utilisées pour la création ou la modification d'un jeu
 * @type {Ref<GamePlatformModel[]>}
 */
const gamePlatform: Ref<GamePlatformModel[]> = ref([])

/**
 * Reference pour les langues du jeu.
 * @type {Ref<LanguageModel[]>}
 */
const gameLanguage: Ref<LanguageModel[]> = ref([])

/* COMPUTED REFS */
/**
 * Référence calculée pour l'URL du fichier image du jeu, utilisée pour l'aperçu du jeu
 * @type {ComputedRef<string | undefined>}
 */
const pictureFileUrl: ComputedRef<string | undefined> = computed((): string | undefined => {
  if (editingGame.value.picturePathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.picturePathFilename, editingGame.value.pictureBucketName)
})

/**
 * Référence calculée pour l'URL de la bande-annonce du jeu, utilisée pour l'aperçu du jeu
 * @type {ComputedRef<string | undefined>}
 */
const trailerFileUrl: ComputedRef<string | undefined> = computed((): string | undefined => {
  if (editingGame.value.trailerPathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.trailerPathFilename, editingGame.value.trailerBucketName)
})

/**
 * Référence calculée pour l'URL du logo du jeu, utilisée pour l'aperçu du jeu
 * @type {ComputedRef<string | undefined>}
 */
const logoFileUrl: ComputedRef<string | undefined> = computed((): string | undefined => {
  if (editingGame.value.logoPathFilename === '') {
    return undefined
  }
  return getS3FileUrl(editingGame.value.logoPathFilename, editingGame.value.logoBucketName)
})

/* HOOKS */
/**
 * hook OnMounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  buckets.value = await bucketStore.getAllBuckets()
  if (buckets.value[0]) {
    editingGame.value.trailerBucketName = buckets.value[0].name
    editingGame.value.pictureBucketName = buckets.value[0].name
    editingGame.value.logoBucketName = buckets.value[0].name
  }
})

/* METHODS */
/**
 * Fonction pour mettre à jour les données du jeu en cours d'édition
 * @param {iGameCommand} updatedGameData - Les nouvelles données du jeu
 * @returns {void}
 */
const onUpdateGameData: (updatedGameData: iGameCommand) => void = (updatedGameData: iGameCommand): void => {
  const _editingGame = editingGame.value
  if (_editingGame) {
    editingGame.value = {
      ...updatedGameData,
    }
  }
}

/**
 * Fonction pour créer un nouveau jeu
 * @returns {Promise<void>}
 */
const createGame: () => Promise<void> = async (): Promise<void> => {
  formButtonLoad.value = true
  const _game = editingGame.value

  try {
    if (_game) {
      await useGameStore().createGame(_game)
    }

    // Désactiver le bouton de chargement du formulaire
    formButtonLoad.value = false

    // Redirection vers la page de gestion des jeux
    await router.push({ name: 'dashboard/game-manager' })
  } catch {
    // En cas d'erreur, afficher une notification d'erreur
    notify.error('Error creating game')

    // Désactiver le bouton de chargement du formulaire
    formButtonLoad.value = false
  }
}
</script>
