<template>
  <CrzButton
    v-if="props.iconName"
    v-tooltip.top.auto="props.tooltip"
    @click="emit('click')"
    :variant="props.variant"
    class="h-8 w-8 px-0 py-0"
    size="sm"
  >
    <CrzIcon
      class="absolute"
      :name="props.iconName"
      :mode="props.iconMode"
      :width="props.iconWidth"
      :height="props.iconHeight"
    />
  </CrzButton>
</template>
<script lang="ts" setup>
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/* PROPS */
const props = defineProps({
  tooltip: {
    type: String,
    required: false,
    default: null,
  },
  variant: {
    type: String,
    required: false,
    default: 'primary',
  },
  iconName: {
    type: String,
    required: true,
  },
  iconMode: {
    type: String,
    required: false,
    default: 'fill',
  },
  iconWidth: {
    type: Number,
    required: false,
    default: 20,
  },
  iconHeight: {
    type: Number,
    required: false,
    default: 20,
  },
})

/* EMITS */
const emit = defineEmits(['click'])
</script>
