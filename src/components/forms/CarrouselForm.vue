<template>
  <div
    v-if="props.carousel"
    class="flex flex-col gap-3 rounded-md border-2 border-zinc-500 bg-gray-900 p-3 md:grid md:grid-cols-2"
  >
    <!-- Input du titre -->
    <CrzInput
      label="Title"
      type="text"
      :value="props.carousel.title"
      @update:value="carousel ? emit('update:carousel', { ...props.carousel, title: $event }) : null"
    />

    <!-- Input du contenu -->
    <CrzInput
      label="Content"
      type="text"
      :value="props.carousel.content || ''"
      @update:value="carousel ? emit('update:carousel', { ...props.carousel, content: $event }) : null"
    />

    <!-- Le formulaire pour le choix du bucket -->
    <div class="col-span-2 flex flex-col gap-3">
      <BucketForm
        :required="true"
        :buckets="buckets"
        :pathfilename="props.carousel.imagePathFilename"
        :bucketName="props.carousel.imageBucketName"
        @update:pathfilename="$emit('update:carousel', { ...props.carousel, imagePathFilename: $event })"
        @update:bucketName="$emit('update:carousel', { ...props.carousel, imageBucketName: $event })"
        pathLabel="Image path"
      />
    </div>

    <!-- Input de l'url du bouton -->
    <CrzInput
      type="url"
      label="Button Url"
      :value="carousel.button_url"
      @update:value="carousel ? emit('update:carousel', { ...props.carousel, button_url: $event }) : null"
    />

    <!-- Input du contenu du bouton -->
    <CrzInput
      label="Button Content"
      :value="carousel.button_content"
      @update:value="carousel ? emit('update:carousel', { ...props.carousel, button_content: $event }) : null"
    />

    <!-- Section pour supprimer le carousel -->
    <div class="col-span-2 flex items-center justify-end">
      <CrzButton
        v-if="carousel"
        class="mt-4 w-36"
        :disabled="props.disabledDeleteButton"
        variant="red"
        @click="!props.disabledDeleteButton ? emit('delete:carousel', carousel) : null"
      >
        <span class="flex items-center gap-2">
          <CrzIcon :width="20" :height="20" mode="stroke" name="trash" />
          <span>Delete</span>
        </span>
      </CrzButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CrzInput from '@/components/common/core/CrzInput.vue'
import BucketModel from '@/core/models/BucketModel'
import type { PropType } from 'vue'
import BucketForm from '@/components/forms/BucketForm.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { iGameCarouselFormCommand } from '@/stores/gameCarouselStore'

/* TYPES */
/**
 * @type {object} Props
 * @property {BucketModel[]} buckets - Liste des buckets
 * @property {iGameCarouselFormCommand} carousel - Données du carousel
 * @property {boolean} disabledDeleteButton - Etat du bouton de suppression
 */
type Props = {
  buckets: BucketModel[]
  carousel: iGameCarouselFormCommand
  disabledDeleteButton: boolean
}

/* PROPS */
const props: Props = defineProps({
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  carousel: {
    type: Object as PropType<iGameCarouselFormCommand>,
    required: true,
  },
  disabledDeleteButton: {
    type: Boolean,
    default: false,
  },
})

/* EMITS */
const emit: any = defineEmits<{
  'update:carousel': [carousel: iGameCarouselFormCommand]
  'delete:carousel': [carousel: iGameCarouselFormCommand]
}>()
</script>
