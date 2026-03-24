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

setMeta({
  title: `Dashboard Carrousel Manager`,
})

const bucketsStore: any = useBucketStore()
const carouselsStore: any = useGameCarouselStore()

const defaultBucketName: Ref<string> = ref('')
const editingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])
const creatingGameCarousels: Ref<iGameCarouselFormCommand[]> = ref([])
const randomId: Ref<number> = ref(-1)
const isSaving: Ref<boolean> = ref(false)

const hasOneCarouselWithNoImage: ComputedRef<boolean> = computed(() => {
  return carouselsStore.carouselFormCommands.some((carousel: iGameCarouselFormCommand): boolean => {
    return carousel.imagePathFilename === ''
  })
})

const saveButtonIsDisabled: ComputedRef<boolean> = computed((): boolean => {
  return isSaving.value || carouselsStore.carouselFormCommands.length === 0 || hasOneCarouselWithNoImage.value
})

onMounted(async (): Promise<void> => {
  await bucketsStore.getAllBuckets()
  await carouselsStore.getAllCarousels()
  defaultBucketName.value = bucketsStore.buckets[0]?.name ?? ''
})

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

const updateCarousel: (carousel: iGameCarouselFormCommand, index: number) => void = (
  carousel: iGameCarouselFormCommand,
  index: number,
): void => {
  if (carousel.id < 0) {
    const actualIndex = creatingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      creatingGameCarousels.value[actualIndex] = { ...creatingGameCarousels.value[actualIndex], ...carousel }
    } else {
      creatingGameCarousels.value.push(carousel)
    }
  } else {
    const actualIndex = editingGameCarousels.value.findIndex((c) => c.id === carousel.id)
    if (actualIndex !== -1) {
      editingGameCarousels.value[actualIndex] = { ...editingGameCarousels.value[actualIndex], ...carousel }
    } else {
      editingGameCarousels.value.push(carousel)
    }
  }

  carouselsStore.updateLocalCarousel(carousel, index)
}

const createCarousels: () => Promise<void> = async (): Promise<void> => {
  if (creatingGameCarousels.value.length === 0) return

  const creatingPromises: Promise<void>[] = creatingGameCarousels.value.map(
    (carousel: iGameCarouselFormCommand): Promise<void> =>
      carouselsStore.createCarousel({
        title: carousel.title,
        content: carousel.content,
        button_url: carousel.button_url,
        button_content: carousel.button_content,
        imagePathFilename: carousel.imagePathFilename,
        imageBucketName: carousel.imageBucketName,
        logoPathFilename: carousel.logoPathFilename,
        logoBucketName: carousel.logoBucketName,
      }),
  )

  await Promise.all(creatingPromises)
}

const updateCarousels: () => Promise<void> = async (): Promise<void> => {
  if (editingGameCarousels.value.length === 0) return

  const updatingPromises: Promise<void>[] = editingGameCarousels.value.map(
    (carousel: iGameCarouselFormCommand): Promise<void> =>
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

const deleteCarousel: (carousel: iGameCarouselFormCommand, index: number) => Promise<void> = async (
  carousel: iGameCarouselFormCommand,
  index: number,
): Promise<void> => {
  creatingGameCarousels.value = creatingGameCarousels.value.filter((item) => item.id !== carousel.id)
  editingGameCarousels.value = editingGameCarousels.value.filter((item) => item.id !== carousel.id)

  carouselsStore.removeLocalCarousel(index)

  if (carousel.id >= 0) {
    await carouselsStore.deleteCarousel(carousel.id)
  }
}

const saveCarousels: () => Promise<void> = async (): Promise<void> => {
  if (isSaving.value) return

  isSaving.value = true
  try {
    await createCarousels()
    await updateCarousels()
    await carouselsStore.getAllCarousels()

    creatingGameCarousels.value = []
    editingGameCarousels.value = []

    notify.success('Carousels saved successfully')
  } catch (error) {
    notify.error('Failed to save carousels')
  } finally {
    isSaving.value = false
  }
}
</script>
