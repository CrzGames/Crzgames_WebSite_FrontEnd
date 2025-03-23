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
import { computed } from 'vue'
import type { ComputedRef } from 'vue'

/* TYPES */
/**
 * @type {object} Props
 * @property {string} to - La route vers laquelle rediriger
 */
type Props = {
  to?: string | null
}

/* PROPS */
const props: Props = defineProps({
  to: {
    type: String,
    default: null,
  },
})

/* COMPUTED REFS */
const tag: ComputedRef<string> = computed((): string => {
  return props.to ? 'router-link' : 'button'
})
</script>
