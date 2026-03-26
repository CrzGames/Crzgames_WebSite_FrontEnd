<template>
  <button
    type="button"
    class="absolute left-2.5 top-3 ml-auto inline-flex items-center rounded-lg bg-transparent p-2 text-sm text-gray-400"
    @click="onClickButton"
  >
    <!-- Afficher l'icône "x" lorsque le menu est ouvert -->
    <CrzIcon v-if="props.open" name="x" />

    <!-- Afficher un effet hamburger lorsque le menu est fermé -->
    <div v-else class="flex h-6 w-6 flex-col justify-center">
      <span class="mb-1.5 h-0.5 w-full rounded-2xl bg-white" />
      <span class="mb-1.5 h-0.5 w-full rounded-2xl bg-white" />
      <span class="h-0.5 w-full rounded-2xl bg-white" />
    </div>
  </button>
</template>

<script lang="ts" setup>
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/* TYPES */
/**
 * @type {object} Props
 * @property {boolean} open - L'état du menu (ouvert ou fermé)
 */
type Props = {
  open: boolean
}

/* PROPS */
const props: Props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

/* EMITS */
const emit: any = defineEmits(['update:open'])

/* METHODS */
const onClickButton: () => void = (): void => {
  emit('update:open', !props.open)
}
</script>
