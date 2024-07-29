<template>
  <Form v-if="props.game" v-slot="{ meta }" @submit="handleSubmit">
    <div class="grid gap-4">
      <CrzInput
        class="flex-1"
        :value="props.game.title"
        @update:value="$emit('update:game', { ...props.game, title: $event })"
        label="Title"
        id="title"
        rules="required"
        placeholder="My Game"
      />

      <div class="relative flex flex-col gap-2">
        <label class="font-medium text-white">Categories</label>
        <MultipleSelectGameCategory
          v-if="categories && props.gameCategory"
          :categories="categories"
          :checkedCategories="props.gameCategory"
          class="z-10"
          @update:categories="onUpdateCategories($event)"
        />
      </div>

      <div class="relative flex flex-col gap-2">
        <label class="font-medium text-white">Platforms</label>
        <MultipleSelectGameCategory
          v-if="platforms && props.gamePlatform"
          :categories="platforms"
          :checkedCategories="props.gamePlatform"
          @update:categories="onUpdatePlatforms($event)"
        />
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SwitchButton
          label="New Game:"
          right-value="Yes"
          left-value="No"
          :value="props.game.newGame"
          @update:value="$emit('update:game', { ...props.game, newGame: $event })"
        />

        <SwitchButton
          label="Upcoming Game:"
          right-value="Yes"
          left-value="No"
          :value="props.game.upcomingGame"
          @update:value="$emit('update:game', { ...props.game, upcomingGame: $event })"
        />
      </div>

      <BucketForm
        :required="true"
        :buckets="buckets"
        :pathfilename="props.game.logoPathFilename"
        :bucketName="logoBucketName"
        @update:pathfilename="$emit('update:game', { ...props.game, logoPathFilename: $event })"
        @update:bucketName="$emit('update:game', { ...props.game, logoBucketName: $event })"
        pathLabel="Logo path"
      />

      <BucketForm
        :required="true"
        :buckets="buckets"
        :pathfilename="props.game.picturePathFilename"
        :bucketName="pictureBucketName"
        @update:pathfilename="$emit('update:game', { ...props.game, picturePathFilename: $event })"
        @update:bucketName="$emit('update:game', { ...props.game, pictureBucketName: $event })"
        pathLabel="Picture path"
      />

      <BucketForm
        :required="true"
        :buckets="buckets"
        :pathfilename="props.game.trailerPathFilename"
        :bucketName="trailerBucketName"
        @update:pathfilename="$emit('update:game', { ...props.game, trailerPathFilename: $event })"
        @update:bucketName="$emit('update:game', { ...props.game, trailerBucketName: $event })"
        pathLabel="Trailer path"
      />

      <div class="relative flex flex-col gap-2">
        <label class="font-medium text-white">
          Description
          <span class="ml-1 text-red-400">*</span>
        </label>
        <WysiwygEditor
          :value="props.game.description"
          @input="$emit('update:game', { ...props.game, description: $event })"
        />
      </div>

      <div class="mt-4 grid">
        <CrzButton :disabled="!meta.valid || !props.game.description" :load="props.load">
          {{ props.buttonLabel }}
        </CrzButton>
      </div>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import { Form } from 'vee-validate'
import type { PropType, Ref } from 'vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import MultipleSelectGameCategory from '@/components/inputs/MultipleSelectGameCategory.vue'
import GameCategoryModel from '@/core/models/GameCategoryModel'
import { computed, onMounted, ref } from 'vue'
import { useGameCategoryStore } from '@/stores/gameCategory.store'
import WysiwygEditor from '@/components/ui/WysiwygEditor.vue'
import BucketModel from '@/core/models/BucketModel'
import BucketForm from '@/components/forms/BucketForm.vue'
import SwitchButton from '@/components/buttons/SwitchButton.vue'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import { useGamePlatformStore } from '@/stores/gamePlatform.store'
import type { iGameCommand } from '@/core/services/GameService'

/* PROPS */
const props = defineProps({
  game: {
    type: Object as PropType<iGameCommand>,
    required: true,
  },
  gameCategory: {
    type: Array as PropType<GameCategoryModel[]>,
    required: true,
  },
  gamePlatform: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
  load: {
    type: Boolean,
    default: false,
  },
  buttonLabel: {
    type: String,
    default: 'Confirm',
  },
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
})

/* COMPUTED */
const defaultBucketName = computed(() => {
  return props.buckets?.[0]?.name || ''
})

const pictureBucketName = computed(() => {
  return props.game?.pictureBucketName || defaultBucketName.value
})

const logoBucketName = computed(() => {
  return props.game?.logoBucketName || defaultBucketName.value
})

const trailerBucketName = computed(() => {
  return props.game?.trailerBucketName || defaultBucketName.value
})

/* STORE */
const gameCategoryStore = useGameCategoryStore()
const gamePlatformStore = useGamePlatformStore()

/* REFS */
const categories: Ref<GameCategoryModel[] | null> = ref(null)
const platforms: Ref<GamePlatformModel[] | null> = ref(null)

/* EMIT */
const emit = defineEmits<{
  'update:game': [game: iGameCommand]
  'update:gameCategory': [gameCategory: GameCategoryModel[]]
  'update:gamePlatform': [gamePlatform: GamePlatformModel[]]
  submit: []
}>()

/* METHODS */
const handleSubmit = async (): Promise<void> => {
  emit('submit')
}

const onUpdateCategories = (categories: GameCategoryModel[]): void => {
  emit('update:gameCategory', categories)

  const categoryIds = categories.map((category) => category.id)
  if (props.game) {
    emit('update:game', {
      ...props.game,
      categoryIds,
    })
  }
}

const onUpdatePlatforms = (platforms: GamePlatformModel[]): void => {
  emit('update:gamePlatform', platforms)

  const platformIds = platforms.map((platform) => platform.id)
  if (props.game) {
    emit('update:game', {
      ...props.game,
      platformIds,
    })
  }
}

/* LIFECYCLE */
onMounted(async () => {
  categories.value = await gameCategoryStore.getAllGameCategories()
  platforms.value = await gamePlatformStore.getAllGamePlatforms()
})
</script>
