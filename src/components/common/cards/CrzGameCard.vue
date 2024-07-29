<template>
  <component :is="tag" :to="to" class="grid max-w-sm gap-4">
    <div
      class="relative aspect-[3/4] transform cursor-pointer transition-transform duration-300 ease-in-out hover:scale-102"
      :class="[props.visualGroupClass, !props.pictureFileUrl ? 'rounded-md bg-zinc-100' : '']"
      @mouseover="playVideo"
      @mouseout="resetVideo"
    >
      <!-- Étiquette "À VENIR" ou "NOUVEAU" -->
      <span
        v-if="props.upcomingGame && props.showUpcomingGame"
        class="absolute left-2 top-2 rounded bg-yellow-500 px-2 py-1 text-xs font-bold text-white"
      >
        COMING SOON
      </span>
      <span
        v-else-if="props.newGame && props.showNewGame"
        class="absolute left-2 top-2 rounded bg-green-500 px-2 py-1 text-xs font-bold text-white"
      >
        NEW
      </span>

      <img
        class="h-full w-full rounded-md object-cover"
        v-if="props.pictureFileUrl"
        :src="props.pictureFileUrl"
        v-show="!hover"
        :alt="`${props.title} game cover`"
      />
      <video
        v-if="showVideo && props.trailerFileUrl"
        muted
        loop
        ref="gameVideoElement"
        class="h-full w-full rounded-md object-cover"
        v-show="hover"
        :src="props.trailerFileUrl"
      />
      <img
        v-if="props.logoFileUrl"
        class="absolute bottom-2 left-1/2 h-auto -translate-x-1/2 transform"
        :src="props.logoFileUrl"
        :alt="`${props.title} game logo`"
      />
      <CrzSquareIconButton
        v-if="props.showDownloadButton"
        class="absolute right-2 top-2 border border-blue-900"
        tooltip="Download"
        variant="primary"
        iconMode="stroke"
        iconName="download"
        @click="emit('download')"
      />
      <CrzSquareIconButton
        v-if="props.showPlayButton"
        class="absolute right-2 top-2 border border-blue-900"
        tooltip="Play"
        variant="primary"
        iconMode="stroke"
        iconName="play"
        @click="emit('play')"
      />
    </div>
    <div>
      <h3
        v-if="props.title"
        :class="smallText ? 'text-sm sm:text-base' : 'text-base sm:text-xl'"
        class="mb-1.5 font-bold text-white"
      >
        {{ props.title }}
      </h3>
      <p
        v-if="props.showSubTitle"
        :class="smallText ? 'text-xs' : 'text-sm'"
        class="font-bold uppercase text-slate-400"
      >
        <span v-if="!hasSubTitle">
          {{ categoriesStr }}
        </span>
        <slot v-else name="subtitle" />
      </p>
      <div v-if="props.gamePlatform && showPlatforms" class="mt-4 flex flex-wrap items-center gap-4">
        <CrzPlatformsIcons :platforms="props.gamePlatform" />
      </div>
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'
import type { Ref, PropType } from 'vue'
import CrzPlatformsIcons from '@/components/common/ui/CrzPlatformsIcons.vue'
import GameCategoryModel from '@/core/models/GameCategoryModel'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import CrzSquareIconButton from '@/components/common/buttons/CrzSquareIconButton.vue'

/* REFS */
const hover: Ref<boolean> = ref(false)
const gameVideoElement: Ref<HTMLVideoElement | null> = ref(null)

/* PROPS */
const props = defineProps({
  visualGroupClass: {
    type: String,
    required: false,
    default: null,
  },
  pictureFileUrl: {
    type: String,
    required: false,
    default: null,
  },
  smallText: {
    type: Boolean,
    required: false,
    default: false,
  },
  trailerFileUrl: {
    type: String,
    required: false,
    default: null,
  },
  logoFileUrl: {
    type: String,
    required: false,
    default: null,
  },
  gameCategory: {
    type: Array as PropType<GameCategoryModel[]>,
    required: false,
    default: null,
  },
  gamePlatform: {
    type: Array as PropType<GamePlatformModel[]>,
    required: false,
    default: null,
  },
  title: {
    type: String,
    required: false,
    default: null,
  },
  showPlatforms: {
    type: Boolean,
    default: true,
  },
  showVideo: {
    type: Boolean,
    default: true,
  },
  showSubTitle: {
    type: Boolean,
    default: true,
  },
  to: {
    type: [Object, String] as PropType<Object | string>,
    default: null,
  },
  showDownloadButton: {
    type: Boolean,
    default: false,
  },
  showPlayButton: {
    type: Boolean,
    default: false,
  },
  upcomingGame: {
    type: Boolean,
    default: false,
  },
  newGame: {
    type: Boolean,
    default: false,
  },
  showUpcomingGame: {
    type: Boolean,
    default: true,
  },
  showNewGame: {
    type: Boolean,
    default: true,
  },
})

/* EMITS */
const emit = defineEmits<{
  download: []
  play: []
}>()

/* COMPUTED */
const slots = useSlots()

const hasSubTitle = computed(() => {
  return !!slots.subtitle
})

const categoriesStr = computed(() => {
  if (!props.gameCategory) return undefined
  return props.gameCategory.map((category: GameCategoryModel) => category.name).join(' / ')
})

const tag = computed(() => {
  if (props.to) {
    return 'RouterLink'
  }
  return 'div'
})

/* METHODS */
const playVideo = () => {
  if (!props.showVideo) return
  hover.value = true
  const video = gameVideoElement.value

  if (video !== null) {
    video.play()
  }
}

const resetVideo = () => {
  hover.value = false
  const video = gameVideoElement.value
  if (video) {
    video.pause()
    video.currentTime = 0
  }
}
</script>
