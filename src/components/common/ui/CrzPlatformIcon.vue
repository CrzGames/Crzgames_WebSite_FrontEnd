<template>
  <CrzIcon
    v-if="currentIcon"
    v-tooltip.bottom.auto="title || platform"
    class="cursor-pointer"
    :viewBox="currentIcon.viewBox"
    :name="currentIcon.name"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { platformsIcons } from '@/components/common/ui/platforms-icons'
import type { tPlatformsIcons } from '@/components/common/ui/platforms-icons'

const props = defineProps({
  platform: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: false,
    default: null,
  },
})

/* REFS */
const currentIcon = computed(() => {
  const platform = props.platform?.toLowerCase()
  if (!platform) return undefined
  const icon = platformsIcons.find((icon: tPlatformsIcons) =>
    icon.platforms.map((p: string) => p.toLowerCase()).includes(platform),
  )
  if (!icon) return undefined
  return icon
})
</script>
