<template>
  <img
    v-if="props.photo"
    :src="props.photo"
    class="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-600"
    :alt="name"
  />
  <span v-else class="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-600">
    <span class="text-sm font-medium leading-none text-white">
      {{ initials }}
    </span>
  </span>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

/* PROPS */
const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  photo: {
    type: String,
    default: '',
  },
})

/* COMPUTED */
const initials = computed(() => {
  if (props.name) {
    const nameParts = props.name.split(' ')
    const initials = nameParts.length >= 2 ? nameParts[0].charAt(0) + nameParts[1].charAt(0) : nameParts[0].charAt(0)
    return initials.toUpperCase()
  }
  return ''
})
</script>
