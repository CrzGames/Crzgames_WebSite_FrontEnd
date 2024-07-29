<template>
  <section v-if="props.video" class="relative block h-screen max-h-[400px] w-full overflow-hidden bg-none">
    <video-player
      ref="player"
      :video="props.video"
      :muted="muted"
      :loop="loop"
      :preload="preload"
      :transition="transition"
    />

    <video-overlay />

    <div class="absolute left-0 top-0 h-full w-full">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import VideoPlayer from '@/components/video/VideoPlayer.vue'
import VideoOverlay from '@/components/video/VideoOverlay.vue'
import FileModel from '@/core/models/FileModel'

/*  PROPS  */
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
</script>
