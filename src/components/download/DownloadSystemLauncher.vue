<template>
  <div class="border-t"></div>
  <div class="m-5 flex flex-col items-center justify-between sm:flex-row">
    <div class="flex flex-col items-center gap-8 p-4 sm:flex-row">
      <CrzIcon
        :name="props.icon"
        mode="fill"
        :width="64"
        :height="64"
        view-box="0 0 512 512"
        color="rgba(255, 255, 255, 0.5)"
      />
      <div>
        <h1 class="text-xl font-semibold text-white">{{ props.title }}</h1>
        <p class="text-white">{{ props.subtitle }}</p>
        <select v-model="selectedType" class="custom-select">
          <option v-for="type in props.typeFile" :key="type">{{ type }}</option>
        </select>
      </div>
    </div>
    <a :href="computedUrl" target="_blank">
      <CrzButton class="w-full">
        <span class="flex w-full items-center gap-2">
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

const props = defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  nameFile: { type: String, required: true },
  typeFile: { type: Array as () => string[], required: true },
})

/**
 * URL de l'API de téléchargement du launcher
 * @type {string}
 */
const urlAPIDownloadLauncher: string = import.meta.env.VITE_API_BASE_URL + '/launcher/download/'

/**
 * Type de fichier sélectionné
 * @type {Ref<string>}
 */
const selectedType: Ref<string> = ref('')

/**
 * onMounted hook
 */
onMounted((): void => {
  if (props.typeFile.length > 0) {
    selectedType.value = props.typeFile[0]
  }
})

/**
 * URL de téléchargement calculée
 * @type {ComputedRef<string>}
 */
const computedUrl: ComputedRef<string> = computed(() => {
  // Construction de l'URL complète en ajoutant le nom du fichier et l'extension sélectionnée
  return `${urlAPIDownloadLauncher}${props.nameFile}${selectedType.value}`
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
