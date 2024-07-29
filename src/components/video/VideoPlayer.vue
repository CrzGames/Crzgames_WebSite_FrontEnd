<template>
  <div
    class="absolute z-0 flex h-full w-full items-center justify-center overflow-hidden"
    v-show="showVideo"
    v-if="videoSrc"
  >
    <video
      class="pointer-events-none visible absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 transform object-cover"
      ref="videoRef"
      autoplay
      playsinline
      :muted="muted"
      :loop="loop"
      :preload="preload"
    >
      <source :src="video.url" />
    </video>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { PropType, ComputedRef } from 'vue'
import FileModel from '@/core/models/FileModel'

/*PROPS*/
const props = defineProps({
  video: {
    type: Object as PropType<FileModel>,
    required: true,
  },
  muted: {
    type: Boolean,
    default: true,
  },
  loop: {
    type: Boolean,
    default: true,
  },
  preload: {
    type: String,
    default: 'auto',
  },
  transition: {
    type: String,
    default: 'fade',
  },
})

/* REFS */
const showVideo = ref(true)
const videoRef = ref<HTMLVideoElement | null>(null)

/* COMPUTED */
const videoSrc: ComputedRef<string | undefined> = computed(() => props.video?.url)
</script>

<style scoped>
.fade {
  backface-visibility: hidden;
}

.fade-enter-active {
  transition: opacity 1s;
}

.fade-leave-active {
  transition: opacity 1s;
}

.fade-enter {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}
</style>
