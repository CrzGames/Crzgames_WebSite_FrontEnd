<template>
  <!-- Formulaire pour ajouter un binaire -->
  <Form v-if="props.gameBinary" v-slot="{ meta }" @submit="submit" class="space-y-6">
    <!-- Affiche le formulaire de bucket -->
    <BucketForm
      :buckets="buckets"
      :pathfilename="props.gameBinary.pathfilename"
      :bucketName="binaryBucketName"
      @update:pathfilename="$emit('update:gameBinary', { ...props.gameBinary, pathfilename: $event })"
      @update:bucketName="$emit('update:gameBinary', { ...props.gameBinary, bucketName: $event })"
      pathLabel="Binary Folder Path"
    />

    <!-- Selecteur de plateforme (windows, linux, mac) -->
    <CrzSelect
      :options="formattedGamePlatforms"
      :modelValue="binaryGamePlatform"
      @update:modelValue="$emit('update:gameBinary', { ...props.gameBinary, platformId: $event.value })"
      label="Platform"
      id="platform"
      :required="true"
    />

    <!-- Boutons de confirmation et d'annulation -->
    <div class="flex items-center justify-end space-x-2">
      <!-- Bouton d'annulation -->
      <button
        @click="$emit('cancel')"
        type="button"
        class="translate-y-0 transform rounded-lg border border-gray-500 bg-gray-700 px-5 py-2.5 text-sm font-medium text-gray-300 duration-100 hover:bg-gray-600 hover:text-white focus:z-10 focus:outline-none active:translate-y-1"
      >
        Cancel
      </button>

      <!-- Bouton de confirmation -->
      <CrzButton :disabled="!meta.valid" :load="props.buttonLoading" type="submit">
        {{ props.buttonLoading ? 'Loading...' : 'Confirm' }}
      </CrzButton>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import type { PropType, ComputedRef } from 'vue'
import BucketModel from '@/core/models/BucketModel'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import { Form } from 'vee-validate'
import CrzButton from '@/components/common/core/CrzButton.vue'
import BucketForm from '@/components/forms/BucketForm.vue'
import { computed } from 'vue'
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'

/* TYPES */
/**
 * @type {object} Props
 * @property {BucketModel[]} buckets - Liste des buckets
 * @property {iGameBinaryCommand} gameBinary - Binary du jeu
 * @property {GamePlatformModel[]} gamePlatforms - Liste des plateformes de jeu
 * @property {boolean} buttonLoading - Etat du bouton de confirmation
 */
type Props = {
  buckets: BucketModel[]
  gameBinary: iGameBinaryCommand
  gamePlatforms: GamePlatformModel[]
  buttonLoading: boolean
}

/**
 * @type {object} FormattedGamePlatform
 * @property {number} value - Identifiant de la plateforme
 * @property {string} label - Nom de la plateforme
 */
type FormattedGamePlatform = {
  value: number
  label: string
}

/**
 * @type {object} BinaryGamePlatform
 * @property {number} value - Identifiant de la plateforme
 * @property {string} label - Nom de la plateforme
 */
type BinaryGamePlatform = {
  value: number
  label: string
}

/* PROPS */
const props: Props = defineProps({
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  gameBinary: {
    type: Object as PropType<iGameBinaryCommand>,
    required: true,
  },
  gamePlatforms: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
  buttonLoading: {
    type: Boolean,
    default: false,
  },
})

/* COMPUTED REFS */
/**
 * Permet de formater les plateformes de jeu pour le selecteur
 * @returns {ComputedRef<FormattedGamePlatform[]>} - Liste des plateformes de jeu formatées
 */
const formattedGamePlatforms: ComputedRef<FormattedGamePlatform[]> = computed((): FormattedGamePlatform[] => {
  // Si la liste des plateformes de jeu est vide, retourne un tableau vide
  if (!props.gamePlatforms) return []

  // Retourne un tableau de plateformes de jeu formatées pour le selecteur
  return props.gamePlatforms.map((gamePlatform): FormattedGamePlatform => {
    return {
      label: gamePlatform.name,
      value: gamePlatform.id,
    } as FormattedGamePlatform
  })
})

/**
 * Permet de récupérer le nom du bucket du binaire du jeu
 * récupère le nom du bucket du binaire du jeu, si non défini, récupère le nom du premier bucket
 * @returns {ComputedRef<string>} - Nom du bucket
 */
const binaryBucketName: ComputedRef<string> = computed((): string => {
  // Récupère le nom du bucket du binaire du jeu
  const bucketName: string = props.gameBinary?.bucketName

  // Si le nom du bucket est défini, le retourne, sinon retourne le nom du premier bucket
  return bucketName || props.buckets?.[0]?.name || ''
})

/**
 * Permet de récupérer la plateforme de jeu du binaire
 * @returns {ComputedRef<BinaryGamePlatform>} - Plateforme de jeu
 */
const binaryGamePlatform: ComputedRef<BinaryGamePlatform> = computed((): BinaryGamePlatform => {
  // Récupère l'identifiant de la plateforme du binaire
  const platformId: number = props.gameBinary?.platformId

  // Si la liste des plateformes de jeu est vide, retourne une plateforme par défaut
  if (!props.gamePlatforms?.length) {
    return {
      value: -1,
      label: 'No platform',
    } as BinaryGamePlatform
  }

  // Récupère la plateforme de jeu du binaire
  const gamePlatform: GamePlatformModel = props.gamePlatforms.find(
    (gamePlatform: GamePlatformModel): boolean => gamePlatform.id === platformId,
  )
  if (!gamePlatform) {
    return {
      label: props.gamePlatforms[0].name,
      value: props.gamePlatforms[0].id,
    } as BinaryGamePlatform
  }

  // Retourne la plateforme de jeu du binaire trouvée et formatée
  return {
    label: gamePlatform.name,
    value: gamePlatform.id,
  } as BinaryGamePlatform
})

/* EMIT */
const emit: any = defineEmits<{
  'update:gameBinary': [gameBinary: iGameBinaryCommand]
  submit: []
  cancel: []
}>()

/* METHODS */
/**
 * Permet de soumettre le formulaire
 * @returns {void}
 */
const submit: () => void = (): void => {
  emit('submit')
}
</script>
