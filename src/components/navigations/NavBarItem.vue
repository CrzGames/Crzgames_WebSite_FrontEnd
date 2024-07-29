<template>
  <component
    :is="tag"
    :to="props.to"
    class="flex w-full translate-y-0 transform cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-base font-medium duration-100 hover:bg-[rgba(255,255,255,0.1)] active:translate-y-0.5"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
/* PROPS */
import { computed } from 'vue'

const props = defineProps({
  to: {
    type: String,
    default: null,
  },
})

/*COMPUTED*/
const tag = computed(() => {
  return props.to ? 'router-link' : 'button'
})
</script>
