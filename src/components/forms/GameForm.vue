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

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <CrzInput
          :value="props.game.publisher"
          @update:value="$emit('update:game', { ...props.game, publisher: $event })"
          label="Publisher"
          id="publisher"
          rules="required"
          placeholder="Publisher"
        />

        <CrzInput
          :value="props.game.developer"
          @update:value="$emit('update:game', { ...props.game, developer: $event })"
          label="Developer"
          id="developer"
          rules="required"
          placeholder="Developer"
        />
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <CrzSelect
          :options="gameModeOptions"
          :modelValue="selectedGameMode"
          label="Game mode"
          id="game-mode"
          :required="true"
          @update:modelValue="onUpdateGameMode($event.value as iGameCommand['gameMode'])"
        />

        <CrzSelect
          :options="pegiRatingOptions"
          :modelValue="selectedPegiRating"
          label="PEGI rating"
          id="pegi-rating"
          :required="true"
          @update:modelValue="onUpdatePegiRating($event.value as iGameCommand['pegiRating'])"
        />

        <CrzInput
          :value="props.game.releaseDate || ''"
          @update:value="$emit('update:game', { ...props.game, releaseDate: $event || null })"
          label="Release date"
          id="release-date"
          type="date"
        />
      </div>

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

      <div class="relative flex flex-col gap-2">
        <label class="font-medium text-white">Languages</label>
        <CrzMultiSelect
          v-if="languageOptions"
          :items="languageOptions"
          :checkedItems="checkedLanguageOptions"
          placeholder="Search a language"
          noResultsMessage="There are no languages available with this search at the moment."
          @update:items="onUpdateLanguages"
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

      <section v-if="props.showBinaries" class="rounded-lg border border-zinc-700 bg-zinc-900/40 p-4">
        <div class="mb-4 flex items-center justify-between gap-3">
          <h3 class="text-lg font-semibold text-white">Game binaries</h3>
          <button
            type="button"
            class="rounded-md bg-amber-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
            @click="addBinary"
          >
            Add binary
          </button>
        </div>

        <div
          v-if="props.game.binaries.length === 0"
          class="rounded-md border border-zinc-700 p-3 text-sm text-zinc-300"
        >
          No binaries configured. Add at least one binary path and platform.
        </div>

        <div
          v-for="(binary, index) in props.game.binaries"
          :key="`binary-${index}`"
          class="mb-4 rounded-md border border-zinc-700 p-4"
        >
          <div class="mb-4 flex justify-end">
            <button
              type="button"
              class="rounded-md border border-red-500/60 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
              @click="removeBinary(index)"
            >
              Remove
            </button>
          </div>

          <CrzSelect
            class="mb-4"
            :options="platformSelectOptions"
            :modelValue="getBinaryPlatformOption(binary.platformId)"
            label="Binary platform"
            :id="`binary-platform-${index}`"
            :required="true"
            @update:modelValue="updateBinary(index, { platformId: Number($event.value) })"
          />

          <BucketForm
            :required="true"
            :buckets="buckets"
            :pathfilename="binary.pathfilename"
            :bucketName="binary.bucketName || defaultBucketName"
            @update:pathfilename="updateBinary(index, { pathfilename: $event })"
            @update:bucketName="updateBinary(index, { bucketName: $event })"
            pathLabel="Binary folder path"
          />
        </div>
      </section>

      <section class="rounded-lg border border-zinc-700 bg-zinc-900/40 p-4">
        <h3 class="mb-4 text-lg font-semibold text-white">Minimal Configuration</h3>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.cpuIntel"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'cpuIntel', $event)"
            label="CPU Intel"
            id="minimal-cpu-intel"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.cpuAmd"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'cpuAmd', $event)"
            label="CPU AMD"
            id="minimal-cpu-amd"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.gpuNvidia"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'gpuNvidia', $event)"
            label="GPU Nvidia"
            id="minimal-gpu-nvidia"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.gpuAmd"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'gpuAmd', $event)"
            label="GPU AMD"
            id="minimal-gpu-amd"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.ram"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'ram', $event)"
            label="RAM"
            id="minimal-ram"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.storage"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'storage', $event)"
            label="Storage"
            id="minimal-storage"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsMinimal.os"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'os', $event)"
            label="Operating System"
            id="minimal-os"
            rules="required"
          />
          <SwitchButton
            label="Internet:"
            right-value="Required"
            left-value="No"
            :value="Boolean(props.game.gameConfigurationsMinimal.internet)"
            @update:value="updateConfiguration('gameConfigurationsMinimal', 'internet', $event)"
          />
        </div>
        <CrzInput
          class="mt-4"
          :value="props.game.gameConfigurationsMinimal.additionalNotes || ''"
          @update:value="updateConfiguration('gameConfigurationsMinimal', 'additionalNotes', $event || null)"
          label="Additional Notes"
          id="minimal-notes"
        />
      </section>

      <section class="rounded-lg border border-zinc-700 bg-zinc-900/40 p-4">
        <h3 class="mb-4 text-lg font-semibold text-white">Recommended Configuration</h3>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.cpuIntel"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'cpuIntel', $event)"
            label="CPU Intel"
            id="recommended-cpu-intel"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.cpuAmd"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'cpuAmd', $event)"
            label="CPU AMD"
            id="recommended-cpu-amd"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.gpuNvidia"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'gpuNvidia', $event)"
            label="GPU Nvidia"
            id="recommended-gpu-nvidia"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.gpuAmd"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'gpuAmd', $event)"
            label="GPU AMD"
            id="recommended-gpu-amd"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.ram"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'ram', $event)"
            label="RAM"
            id="recommended-ram"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.storage"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'storage', $event)"
            label="Storage"
            id="recommended-storage"
            rules="required"
          />
          <CrzInput
            :value="props.game.gameConfigurationsRecommended.os"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'os', $event)"
            label="Operating System"
            id="recommended-os"
            rules="required"
          />
          <SwitchButton
            label="Internet:"
            right-value="Required"
            left-value="No"
            :value="Boolean(props.game.gameConfigurationsRecommended.internet)"
            @update:value="updateConfiguration('gameConfigurationsRecommended', 'internet', $event)"
          />
        </div>
        <CrzInput
          class="mt-4"
          :value="props.game.gameConfigurationsRecommended.additionalNotes || ''"
          @update:value="updateConfiguration('gameConfigurationsRecommended', 'additionalNotes', $event || null)"
          label="Additional Notes"
          id="recommended-notes"
        />
      </section>

      <section class="rounded-lg border border-zinc-700 bg-zinc-900/40 p-4">
        <div class="mb-4 flex items-center justify-between gap-3">
          <h3 class="text-lg font-semibold text-white">Game medias</h3>
          <button
            type="button"
            class="rounded-md bg-amber-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
            @click="addGameMedia"
          >
            Add media
          </button>
        </div>

        <div
          v-if="props.game.gameMedias.length === 0"
          class="rounded-md border border-zinc-700 p-3 text-sm text-zinc-300"
        >
          No additional media yet. Add screenshots, gameplay videos or trailers.
        </div>

        <div
          v-for="(media, index) in props.game.gameMedias"
          :key="`media-${index}`"
          class="mb-4 rounded-md border border-zinc-700 p-4"
        >
          <div class="mb-4 flex justify-end">
            <button
              type="button"
              class="rounded-md border border-red-500/60 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
              @click="removeGameMedia(index)"
            >
              Remove
            </button>
          </div>

          <CrzSelect
            class="mb-4"
            :options="gameMediaTypeOptions"
            :modelValue="getGameMediaTypeOption(media.type)"
            label="Media type"
            :id="`media-type-${index}`"
            :required="true"
            @update:modelValue="updateGameMedia(index, { type: $event.value as iGameMediaCommand['type'] })"
          />

          <BucketForm
            :required="true"
            :buckets="buckets"
            :pathfilename="media.pathFilename"
            :bucketName="media.bucketName || defaultBucketName"
            @update:pathfilename="updateGameMedia(index, { pathFilename: $event })"
            @update:bucketName="updateGameMedia(index, { bucketName: $event })"
            pathLabel="Media path"
          />
        </div>
      </section>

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
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { SelectOption } from '@/components/common/core/CrzSelect.vue'
import MultipleSelectGameCategory from '@/components/inputs/MultipleSelectGameCategory.vue'
import CrzMultiSelect from '@/components/common/inputs/CrzMultiSelect.vue'
import type { MultiSelectOption } from '@/components/common/inputs/CrzMultiSelect.vue'
import GameCategoryModel from '@/core/models/GameCategoryModel'
import LanguageModel from '@/core/models/LanguageModel'
import { computed, onMounted, ref } from 'vue'
import { useGameCategoryStore } from '@/stores/gameCategory.store'
import { useLanguageStore } from '@/stores/language.store'
import WysiwygEditor from '@/components/ui/WysiwygEditor.vue'
import BucketModel from '@/core/models/BucketModel'
import BucketForm from '@/components/forms/BucketForm.vue'
import SwitchButton from '@/components/buttons/SwitchButton.vue'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import { useGamePlatformStore } from '@/stores/gamePlatform.store'
import type { iGameCommand, iGameConfigurationCommand, iGameMediaCommand } from '@/core/services/GameService'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'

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
  gameLanguage: {
    type: Array as PropType<LanguageModel[]>,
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
  showBinaries: {
    type: Boolean,
    default: false,
  },
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
})

/* CONSTANTS */
const gameModeOptions: SelectOption[] = [
  { label: 'Solo', value: 'solo' },
  { label: 'Multiplayer', value: 'multiplayer' },
  { label: 'Solo & Multiplayer', value: 'both' },
]

const pegiRatingOptions: SelectOption[] = [
  { label: 'PEGI 3', value: 'PEGI 3' },
  { label: 'PEGI 7', value: 'PEGI 7' },
  { label: 'PEGI 12', value: 'PEGI 12' },
  { label: 'PEGI 16', value: 'PEGI 16' },
  { label: 'PEGI 18', value: 'PEGI 18' },
]

const gameMediaTypeOptions: SelectOption[] = [
  { label: 'Screenshot', value: 'screenshot' },
  { label: 'Trailer', value: 'trailer' },
  { label: 'Gameplay', value: 'gameplay' },
]

/* COMPUTED */
const defaultBucketName = computed((): string => {
  return props.buckets?.[0]?.name || ''
})

const pictureBucketName = computed((): string => {
  return props.game?.pictureBucketName || defaultBucketName.value
})

const logoBucketName = computed((): string => {
  return props.game?.logoBucketName || defaultBucketName.value
})

const trailerBucketName = computed((): string => {
  return props.game?.trailerBucketName || defaultBucketName.value
})

const selectedGameMode = computed((): SelectOption => {
  return gameModeOptions.find((option) => option.value === props.game.gameMode) || gameModeOptions[0]
})

const selectedPegiRating = computed((): SelectOption => {
  return pegiRatingOptions.find((option) => option.value === props.game.pegiRating) || pegiRatingOptions[0]
})

const platformSelectOptions = computed((): SelectOption[] => {
  return (
    platforms.value?.map((platform): SelectOption => {
      return {
        label: platform.name,
        value: platform.id,
      }
    }) || []
  )
})

const languageOptions = computed((): MultiSelectOption[] => {
  return (
    languages.value?.map((language): MultiSelectOption => {
      return {
        label: language.name,
        value: language.id,
      }
    }) || []
  )
})

const checkedLanguageOptions = computed((): MultiSelectOption[] => {
  return (
    props.gameLanguage?.map((language): MultiSelectOption => {
      return {
        label: language.name,
        value: language.id,
      }
    }) || []
  )
})

/* STORE */
const gameCategoryStore = useGameCategoryStore()
const gamePlatformStore = useGamePlatformStore()
const languageStore = useLanguageStore()

/* REFS */
const categories: Ref<GameCategoryModel[] | null> = ref(null)
const platforms: Ref<GamePlatformModel[] | null> = ref(null)
const languages: Ref<LanguageModel[] | null> = ref(null)

/* EMIT */
const emit = defineEmits<{
  'update:game': [game: iGameCommand]
  'update:gameCategory': [gameCategory: GameCategoryModel[]]
  'update:gamePlatform': [gamePlatform: GamePlatformModel[]]
  'update:gameLanguage': [gameLanguage: LanguageModel[]]
  submit: []
}>()

/* METHODS */
const handleSubmit = async (): Promise<void> => {
  emit('submit')
}

const onUpdateGameMode = (gameMode: iGameCommand['gameMode']): void => {
  emit('update:game', {
    ...props.game,
    gameMode,
  })
}

const onUpdatePegiRating = (pegiRating: iGameCommand['pegiRating']): void => {
  emit('update:game', {
    ...props.game,
    pegiRating,
  })
}

const onUpdateCategories = (categoriesUpdated: GameCategoryModel[]): void => {
  emit('update:gameCategory', categoriesUpdated)

  const categoryIds: number[] = categoriesUpdated.map((category) => category.id)
  emit('update:game', {
    ...props.game,
    categoryIds,
  })
}

const onUpdatePlatforms = (platformsUpdated: GamePlatformModel[]): void => {
  emit('update:gamePlatform', platformsUpdated)

  const platformIds: number[] = platformsUpdated.map((platform) => platform.id)
  emit('update:game', {
    ...props.game,
    platformIds,
  })
}

const onUpdateLanguages = (checkedItems: MultiSelectOption[]): void => {
  const selectedLanguages: LanguageModel[] =
    languages.value?.filter((language) => checkedItems.some((checkedItem) => checkedItem.value === language.id)) || []

  emit('update:gameLanguage', selectedLanguages)
  emit('update:game', {
    ...props.game,
    languageIds: selectedLanguages.map((language) => language.id),
  })
}

const updateConfiguration = (
  configTarget: 'gameConfigurationsMinimal' | 'gameConfigurationsRecommended',
  field: keyof iGameConfigurationCommand,
  value: string | boolean | null,
): void => {
  emit('update:game', {
    ...props.game,
    [configTarget]: {
      ...props.game[configTarget],
      [field]: value,
    },
  })
}

const addBinary = (): void => {
  const firstPlatformId: number = platformSelectOptions.value?.[0]?.value
    ? Number(platformSelectOptions.value[0].value)
    : -1

  const binaries: iGameBinaryCommand[] = [...props.game.binaries]
  binaries.push({
    pathfilename: '',
    bucketName: defaultBucketName.value,
    platformId: firstPlatformId,
  })

  emit('update:game', {
    ...props.game,
    binaries,
  })
}

const updateBinary = (index: number, patch: Partial<iGameBinaryCommand>): void => {
  const binaries: iGameBinaryCommand[] = [...props.game.binaries]
  if (!binaries[index]) {
    return
  }

  binaries[index] = {
    ...binaries[index],
    ...patch,
  }

  emit('update:game', {
    ...props.game,
    binaries,
  })
}

const removeBinary = (index: number): void => {
  const binaries: iGameBinaryCommand[] = props.game.binaries.filter((_, binaryIndex: number): boolean => {
    return binaryIndex !== index
  })

  emit('update:game', {
    ...props.game,
    binaries,
  })
}

const getBinaryPlatformOption = (platformId: number): SelectOption => {
  return (
    platformSelectOptions.value.find((option) => Number(option.value) === platformId) || {
      label: 'No platform',
      value: -1,
    }
  )
}

const addGameMedia = (): void => {
  const medias: iGameMediaCommand[] = [...props.game.gameMedias]
  medias.push({
    pathFilename: '',
    bucketName: defaultBucketName.value,
    type: 'screenshot',
  })

  emit('update:game', {
    ...props.game,
    gameMedias: medias,
  })
}

const updateGameMedia = (index: number, patch: Partial<iGameMediaCommand>): void => {
  const medias: iGameMediaCommand[] = [...props.game.gameMedias]
  if (!medias[index]) {
    return
  }

  medias[index] = {
    ...medias[index],
    ...patch,
  }

  emit('update:game', {
    ...props.game,
    gameMedias: medias,
  })
}

const removeGameMedia = (index: number): void => {
  const medias: iGameMediaCommand[] = props.game.gameMedias.filter((_, mediaIndex: number): boolean => {
    return mediaIndex !== index
  })

  emit('update:game', {
    ...props.game,
    gameMedias: medias,
  })
}

const getGameMediaTypeOption = (mediaType: iGameMediaCommand['type']): SelectOption => {
  return gameMediaTypeOptions.find((option) => option.value === mediaType) || gameMediaTypeOptions[0]
}

/* LIFECYCLE */
onMounted(async (): Promise<void> => {
  categories.value = await gameCategoryStore.getAllGameCategories()
  platforms.value = await gamePlatformStore.getAllGamePlatforms()
  languages.value = await languageStore.getAllLanguages()
})
</script>
