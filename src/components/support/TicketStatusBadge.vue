<template>
  <CrzBadge :variant="variant">
    {{ status }}
  </CrzBadge>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import CrzBadge from '@/components/common/ui/CrzBadge.vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const variant = computed(() => {
  switch (props.status) {
    case 'Open':
      return 'green'
    case 'Pending':
      return 'yellow'
    case 'Closed':
      return 'red'
    default:
      return 'blue'
  }
})
</script>
