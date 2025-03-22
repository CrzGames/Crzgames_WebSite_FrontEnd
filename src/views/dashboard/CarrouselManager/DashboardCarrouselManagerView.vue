<template>
  <div class="pb-16 lg:max-w-[calc(100vw-256px)]">
    <!-- Carrousels de CrzGames -->
    <CrzSwiper :carousels="carouselsStore.carouselItems" />

    <!-- Bouton de sauvegarde des carrousels -->
    <div class="flex w-full items-center justify-end px-3 pt-10 md:px-5">
      <CrzButton :disabled="saveButtonIsDisabled" @click="saveCarousels">
        <span class="flex items-center gap-2">
          <CrzIcon name="save" mode="stroke" />
          <span>Save Carousels</span>
        </span>
      </CrzButton>
    </div>

    <!-- Formulaires de carrousels -->
    <div class="grid grid-cols-1 gap-4 px-3 pt-10 md:px-5 2xl:grid-cols-2">
      <CarrouselForm
        v-for="(carousel, index) in carouselsStore.carouselFormCommands"
        :key="`carousel-${index}`"
        :buckets="bucketsStore.buckets"
        :carousel="carousel"
        :disabledDeleteButton="carouselsStore.carouselFormCommands.length === 1"
        @update:carousel="updateCarousel($event, index)"
        @delete:carousel="deleteCarousel($event, index)"
      />
    </div>

    <!-- Bouton d'ajout de carrousel -->
    <CrzButton class="mx-auto my-4" @click="addCarousel">
      <span class="flex items-center gap-2">
        <CrzIcon name="plus" />
        <span>Add carousel</span>
      </span>
    </CrzButton>
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import { computed, onMounted, ref } from 'vue'
import { useBucketStore } from '@/stores/bucket.store'
import { useGameCarouselStore } from '@/stores/gameCarouselStore'
import type { iGameCarouselFormCommand } from '@/stores/gameCarouselStore'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzSwiper from '@/components/common/ui/CrzSwiper.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { Ref, ComputedRef } from 'vue'
import CarrouselForm from '@/components/forms/CarrouselForm.vue'
import { notify } from '@/plugins/notyf'

/* SEO */
setMeta({
  title: `Dashboard Carrousel Manager`,
})

/* STORE */
const bucketsStore: any = useBucketStore()
const carouselsStore: any = useGameCarouselStore()

/* REFS */
/**
 * Nom du bucket sélectionné par défaut
 * @type {Ref<string>}
 */
const defaultBucketName: Ref<string> = ref('')

/**
 * Carrousels en cours d'édition (non sauvegardés)
 * @type {Ref<iGameCarouselFormCommand[]>}
 */
const editingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])

/**
 * Carrousels en cours de création (non sauvegardés)
 * @type {Ref<iGameCarouselFormCommand[]>}
 */
const creatingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])

/**
 * ID aléatoire pour les nouveaux carrousels
 * @type {Ref<number>}
 */
const randomId: Ref<number> = ref(-1)

/* COMPUTED REFS */
/**
 * Vérifie si au moins un carrousel n'a pas d'image
 * @type {ComputedRef<boolean>}
 */
const hasOneCarouselWithNoImage: ComputedRef<boolean> = computed(() => {
  return carouselsStore.carouselFormCommands.some((carousel: iGameCarouselFormCommand): boolean => {
    return carousel.imagePathFilename === ''
  })
})

/**
 * Vérifie si le bouton de sauvegarde est désactivé
 * par rapport a si les carrousels sont vides ou s'il y a au moins un carrousel sans image
 * @type {ComputedRef<boolean>}
 */
const saveButtonIsDisabled: ComputedRef<boolean> = computed((): boolean => {
  return carouselsStore.carouselFormCommands.length === 0 || hasOneCarouselWithNoImage.value
})

/* HOOKS */
/**
 * onMounted hook
 * @return {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await bucketsStore.getAllBuckets()
  await carouselsStore.getAllCarousels()
  defaultBucketName.value = bucketsStore.buckets[0]?.name ?? ''
})

/* METHODS */
/**
 * Ajoute un carrousel à la liste des carrousels de la ref : creatingGameCarousels
 * @return {void}
 */
const addCarousel: () => void = (): void => {
  const newCarousel: iGameCarouselFormCommand = {
    id: randomId.value,
    title: '',
    content: '',
    imagePathFilename: '',
    imageBucketName: defaultBucketName.value,
    logoPathFilename: '',
    logoBucketName: defaultBucketName.value,
    button_url: '',
    button_content: '',
  }
  creatingGameCarousels.value.push(newCarousel)
  carouselsStore.addLocalCarousel(newCarousel)
  randomId.value -= 1
}

/**
 * Met à jour un carrousel dans la liste des carrousels de la ref : creatingGameCarousels ou : editingGameCarousels
 * @param {iGameCarouselFormCommand} carousel - Le carrousel à mettre à jour
 * @param {number} index - L'index du carrousel dans la liste
 * @return {void}
 */
const updateCarousel: (carousel: iGameCarouselFormCommand, index: number) => void = (carousel: iGameCarouselFormCommand, index: number): void => {
  if (carousel.id < 0) {
    // Si l'ID est négatif, c'est un carrousel en cours de création
    const actualIndex = creatingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      creatingGameCarousels.value[actualIndex] = { ...creatingGameCarousels.value[actualIndex], ...carousel }
    } else {
      creatingGameCarousels.value.push(carousel)
    }
  } else {
    // Si l'ID est positif, c'est un carrousel en cours d'édition
    const actualIndex = editingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      editingGameCarousels.value[actualIndex] = { ...editingGameCarousels.value[actualIndex], ...carousel }
    } else {
      editingGameCarousels.value.push(carousel)
    }
  }

  // Mettre à jour le carrousel dans le store
  carouselsStore.updateLocalCarousel(carousel, index)
}

/**
 * Crée les carrousels en base de données
 * @return {Promise<void>}
 */
const createCarousels: () => Promise<void> = async (): Promise<void> => {
  // Si aucun carrousel n'est en cours de création, on ne fait rien
  if (creatingGameCarousels.value.length === 0) return

  // Créer les carrousels localement et en base de données
  const creatingPromises: iGameCarouselFormCommand[] = creatingGameCarousels.value.map((carousel: iGameCarouselFormCommand): void => {
    carouselsStore.addLocalCarousel(carousel)
    carouselsStore.createCarousel(carousel)
  })

  // Attendre la fin de toutes les requêtes de création
  await Promise.all(creatingPromises)
}

/**
 * Met à jour les carrousels en base de données
 * @return {Promise<void>}
 */
const updateCarousels: () => Promise<void> = async (): Promise<void> => {
  // Si aucun carrousel n'est en cours d'édition, on ne fait rien
  if (editingGameCarousels.value.length === 0) return

  // Mettre à jour les carrousels en base de données
  const updatingPromises: iGameCarouselFormCommand[] = editingGameCarousels.value.map((carousel: iGameCarouselFormCommand): void =>
    carouselsStore.updateCarousel(carousel.id, {
      title: carousel.title,
      content: carousel.content,
      button_url: carousel.button_url,
      button_content: carousel.button_content,
      imagePathFilename: carousel.imagePathFilename,
      imageBucketName: carousel.imageBucketName,
      logoBucketName: carousel.logoBucketName,
      logoPathFilename: carousel.logoPathFilename,
      imageFilesId: carousel.imageFilesId ?? null,
      logoFilesId: carousel.logoFilesId ?? null,
    }),
  )

  // Attendre la fin de toutes les requêtes de mise à jour
  await Promise.all(updatingPromises)
}

/**
 * Supprime un carrousel de la liste des carrousels de la ref : creatingGameCarousels ou : editingGameCarousels
 * @param {iGameCarouselFormCommand} carousel - Le carrousel à supprimer
 * @param {number} index - L'index du carrousel dans la liste
 * @return {Promise<void>}
 */
const deleteCarousel: (carousel: iGameCarouselFormCommand, index: number) => Promise<void> = async (carousel: iGameCarouselFormCommand, index: number): Promise<void> => {
  // Supprimer le carrousel localement
  carouselsStore.removeLocalCarousel(index)

  // Supprimer le carrousel en base de données si l'ID est positif, donc déjà existant
  if (carousel.id >= 0) {
    await carouselsStore.deleteCarousel(carousel.id)
  }
}

/**
 * Sauvegarde les carrousels en base de données et réinitialise les états locaux
 * @return {Promise<void>}
 */
const saveCarousels: () => Promise<void> = async (): Promise<void> => {
  // Créer de nouveaux carrousels
  await createCarousels()

  // Mettre à jour les carrousels existants
  await updateCarousels()

  // Réinitialiser les états locaux
  await carouselsStore.getAllCarousels()

  // Notification de succès
  notify.success('Carousels saved successfully')
}
</script>
