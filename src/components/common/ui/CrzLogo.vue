<template>
  <RouterLink :to="props.to" class="flex cursor-pointer items-center gap-2 hover:opacity-80">
    <img :width="props.size" :height="props.size" :src="props.src" :alt="SITE_NAME + ' logo'" />
    <span class="text-lg font-medium text-white" v-if="props.large">{{ SITE_NAME }} </span>
  </RouterLink>
</template>

<script lang="ts" setup>
const SITE_NAME = 'CrzGames'

/*PROPS*/
const props = defineProps({
  size: { type: [Number, String], default: 35 },
  large: { type: Boolean, default: false },
  to: { type: String, default: '/' },
  src: { type: String, default: '/images/logo_fond_transparent_whitout_text.png' },
})
</script>
