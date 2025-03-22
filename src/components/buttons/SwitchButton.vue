<template>
  <div class="grid gap-4">
    <!-- Le label du switch -->
    <label class="font-medium text-white">{{ props.label }}</label>

    <!-- Le switch -->
    <div class="flex items-center">
      <!-- La valeur de gauche -->
      <label class="mr-3 text-sm font-medium text-gray-400">{{ props.leftValue }}</label>

      <!-- Le switch -->
      <input
        type="checkbox"
        :checked="props.value"
        id="hs-basic-with-description"
        class="relative h-7 w-[3.25rem] shrink-0 cursor-pointer appearance-none rounded-full border border-transparent bg-gray-700 before:inline-block before:h-6 before:w-6 before:translate-x-0 before:transform before:rounded-full before:bg-gray-400 before:shadow before:ring-0 before:transition before:duration-200 before:ease-in-out checked:bg-amber-400 checked:before:translate-x-full checked:before:bg-blue-200"
        @change="$emit('update:value', !props.value)"
      />

      <!-- La valeur de droite -->
      <label class="ml-3 text-sm font-medium text-gray-400">{{ props.rightValue }}</label>
    </div>
  </div>
</template>

<script lang="ts" setup>
/* TYPES */
/**
 * @type {object} Props
 * @property {string} label - Le label du switch
 * @property {string} leftValue - La valeur de gauche
 * @property {string} rightValue - La valeur de droite
 * @property {boolean} value - La valeur du switch
 */
type Props = {
  label: string
  leftValue: string
  rightValue: string
  value: boolean
}

/* PROPS */
const props: Props = defineProps({
  label: {
    type: String,
    required: true,
  },
  leftValue: {
    type: String,
    required: true,
  },
  rightValue: {
    type: String,
    required: true,
  },
  value: {
    type: Boolean,
    required: true,
  },
})
</script>
