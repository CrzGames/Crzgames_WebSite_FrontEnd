<template>
  <div class="flex flex-wrap items-center gap-4">
    <template v-for="(platforms, iconName) in groupedPlatforms">
      <CrzPlatformIcon
        v-if="platforms && platforms.length > 0"
        :key="iconName"
        :title="platforms.join(', ')"
        :platform="platforms[0]"
      />
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { PropType } from 'vue'
import CrzPlatformIcon from '@/components/common/ui/CrzPlatformIcon.vue'
import { platformsIcons } from '@/components/common/ui/platforms-icons'
import type { tPlatformsIcons } from '@/components/common/ui/platforms-icons'
import GamePlatformModel from '@/core/models/GamePlatformModel'

/*  PROPS */
const props = defineProps({
  platforms: {
    type: Array as PropType<Array<GamePlatformModel>>,
    required: true,
  },
})

// Regroupement des plateformes par icône
const groupedPlatforms = computed(() => {
  const group: Record<string, string[]> = {}
  props.platforms.forEach((platform) => {
    const iconInfo: tPlatformsIcons | undefined = platformsIcons.find((icon: tPlatformsIcons) =>
      icon.platforms.map((p: string) => p.toLowerCase()).includes(platform.name.toLowerCase()),
    )
    if (!iconInfo) return

    if (!group[iconInfo.name]) {
      group[iconInfo.name] = []
    }
    group[iconInfo.name].push(platform.name.toLowerCase())
  })
  return group
})
</script>
