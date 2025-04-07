<template>
  <!-- Le badge est un composant qui affiche le statut du ticket avec une couleur spécifique -->
  <CrzBadge :variant="variant">
    {{ status }}
  </CrzBadge>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import CrzBadge from '@/components/common/ui/CrzBadge.vue'
import type { ComputedRef } from 'vue'

/* TYPES */
/**
 * @type {object} Props
 * @property {string} status - Le statut du ticket
 */
type Props = {
  status: string
}

/* PROPS */
const props: Props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

/**
 * variant - Calcule la variante du badge en fonction du statut
 * @type {ComputedRef<"green" | "yellow" | "red" | "blue">}
 */
const variant: ComputedRef<"green" | "yellow" | "red" | "blue"> = computed((): "green" | "yellow" | "red" | "blue" => {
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
