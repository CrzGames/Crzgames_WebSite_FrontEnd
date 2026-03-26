<template>
  <!-- Si ce n'est pas le premier élément de la section, on ajoute une bordure en haut -->
  <div v-if="!props.isFirstInSection" class="border-t-4 border-gray-600"></div>

  <!-- Contenu de la section -->
  <div class="m-5 flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-6">
    <div class="flex flex-col items-center gap-4 p-4 sm:flex-row sm:gap-6 sm:p-5">
      <!-- Icon, qui représente le type de fichier -->
      <div class="flex w-16 flex-shrink-0 justify-center sm:w-20">
        <CrzIcon
          :name="props.icon"
          mode="fill"
          :width="64"
          :height="64"
          view-box="0 0 512 512"
          color="rgba(255, 255, 255, 0.5)"
        />
      </div>

      <!-- Titre, sous-titre et sélection du type de fichier via un select -->
      <div class="min-w-0 flex-1 text-center sm:text-left">
        <!-- Titre -->
        <h1 class="mb-1 text-lg font-semibold text-white sm:mb-2 sm:text-xl">{{ props.title }}</h1>

        <!-- Sous-titre -->
        <p class="mb-2 break-words text-sm text-white sm:mb-3 sm:text-base">{{ props.subtitle }}</p>

        <!-- Sélection du type de fichier -->
        <select v-model="selectedType" class="rounded border-none bg-yellow-500 px-2 py-1 text-black hover:opacity-80">
          <option v-for="type in props.typeFile" :key="type">{{ type }}</option>
        </select>
      </div>
    </div>

    <!-- Bouton de téléchargement avec une icône et un texte -->
    <a :href="computedUrl" target="_blank">
      <CrzButton class="mt-2 w-full sm:mt-0 sm:w-auto">
        <span class="flex w-full items-center justify-center gap-2">
          <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
          Download
        </span>
      </CrzButton>
    </a>
  </div>
</template>

<script lang="ts" setup>
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { computed, onMounted, ref } from 'vue'
import type { Ref, ComputedRef } from 'vue'

/* TYPES */
/**
 * @type {object} Props
 * @property {string} icon - L'icône du type de fichier
 * @property {string} title - Le titre du type de fichier
 * @property {string} subtitle - Le sous-titre du type de fichier
 * @property {string} nameFile - Le nom du fichier
 * @property {string[]} typeFile - Les types de fichiers disponibles
 * @property {boolean} [isFirstInSection] - Indique si c'est le premier élément de la section
 */
type Props = {
  icon: string
  title: string
  subtitle: string
  nameFile: string
  typeFile: string[]
  isFirstInSection?: boolean
}

/* PROPS */
const props: Props = defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  nameFile: { type: String, required: true },
  typeFile: { type: Array as () => string[], required: true },
  isFirstInSection: { type: Boolean, default: false }, // Nouvelle prop pour indiquer si c'est le premier élément de la section
})

/* DATA */
/**
 * URL de l'API de téléchargement du launcher
 * @type {string}
 */
const urlAPIDownloadLauncher: string = import.meta.env.VITE_API_BASE_URL + '/launcher/download/'

/* REFS */
/**
 * Type de fichier sélectionné
 * @type {Ref<string>}
 */
const selectedType: Ref<string> = ref('')

/* COMPUTED */
/**
 * Construction de l'URL de téléchargement du launcher en ajoutant
 * le nom du fichier et l'extension sélectionnée
 * @type {ComputedRef<string>}
 */
const computedUrl: ComputedRef<string> = computed((): string => {
  return `${urlAPIDownloadLauncher}${props.nameFile}${selectedType.value}`
})

/* HOOKS - LIFECYCLE */
/**
 * onMounted hook
 * @returns {void}
 */
onMounted((): void => {
  if (props.typeFile.length > 0) {
    selectedType.value = props.typeFile[0]
  }
})
</script>

<style lang="scss" scoped>
.custom-select {
  background-color: rgba(224, 161, 0, 1); /* Couleur de fond dorée */
  color: black; /* Couleur de texte noire */
  border: none; /* Aucune bordure */
  padding: 4px 6px; /* Padding similaire aux boutons pour uniformité */
  border-radius: 4px; /* Coins arrondis */
  outline: none; /* Suppression du contour lors de la sélection */
}

.custom-select:hover {
  opacity: 0.8; /* Effet d'opacité au survol */
}
</style>
