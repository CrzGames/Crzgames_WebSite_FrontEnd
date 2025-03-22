<template>
  <div class="pb-16 lg:max-w-[calc(100vw-256px)]">
    <CrzSwiper :carousels="carouselsStore.carouselItems" />

    <div class="flex w-full items-center justify-end px-3 pt-10 md:px-5">
      <CrzButton :disabled="saveButtonIsDisabled" @click="saveCarousels">
        <span class="flex items-center gap-2">
          <CrzIcon name="save" mode="stroke" />
          <span>Save Carousels</span>
        </span>
      </CrzButton>
    </div>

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
const bucketsStore = useBucketStore()
const carouselsStore = useGameCarouselStore()

/* REFS */
const defaultBucketName: Ref<string> = ref('')
const editingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])
const creatingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])
const randomId: Ref<number> = ref(-1)

/* COMPUTED */
const hasOneCarouselWithNoImage: ComputedRef<boolean> = computed(() => {
  return carouselsStore.carouselFormCommands.some((carousel) => {
    return carousel.imagePathFilename === ''
  })
})

const saveButtonIsDisabled: ComputedRef<boolean> = computed(() => {
  return carouselsStore.carouselFormCommands.length === 0 || hasOneCarouselWithNoImage.value
})

/* MOUNTED */
onMounted(async () => {
  await bucketsStore.getAllBuckets()
  await carouselsStore.getAllCarousels()
  defaultBucketName.value = bucketsStore.buckets[0]?.name ?? ''
})

/* METHODS */
const addCarousel = () => {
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

const updateCarousel = (carousel: iGameCarouselFormCommand, index: number) => {
  if (carousel.id < 0) {
    // Handling creation scenario locally
    const actualIndex = creatingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      creatingGameCarousels.value[actualIndex] = { ...creatingGameCarousels.value[actualIndex], ...carousel }
    } else {
      creatingGameCarousels.value.push(carousel)
    }
  } else {
    // Handling update scenario locally
    const actualIndex = editingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      editingGameCarousels.value[actualIndex] = { ...editingGameCarousels.value[actualIndex], ...carousel }
    } else {
      editingGameCarousels.value.push(carousel)
    }
  }
  carouselsStore.updateLocalCarousel(carousel, index)
}

const createCarousels = async () => {
  if (creatingGameCarousels.value.length === 0) return
  const creatingPromises = creatingGameCarousels.value.map((carousel) => {
    carouselsStore.addLocalCarousel(carousel)
    return carouselsStore.createCarousel(carousel)
  })
  await Promise.all(creatingPromises)
}

const updateCarousels = async () => {
  if (editingGameCarousels.value.length === 0) return
  const updatingPromises = editingGameCarousels.value.map((carousel) =>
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
  await Promise.all(updatingPromises)
}

const deleteCarousel = async (carousel: iGameCarouselFormCommand, index: number): Promise<void> => {
  carouselsStore.removeLocalCarousel(index)
  if (carousel.id >= 0) {
    // Assurez-vous que l'ID est valide avant d'envoyer une requête de suppression
    await carouselsStore.deleteCarousel(carousel.id)
  }
}

const saveCarousels = async () => {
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
