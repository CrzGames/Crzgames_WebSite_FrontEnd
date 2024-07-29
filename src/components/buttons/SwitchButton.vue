<template>
  <div class="grid gap-4">
    <label class="font-medium text-white">{{ props.label }}</label>
    <div class="flex items-center">
      <label class="mr-3 text-sm font-medium text-gray-400">{{ props.leftValue }}</label>
      <input
        type="checkbox"
        :checked="props.value"
        id="hs-basic-with-description"
        class="relative h-7 w-[3.25rem] shrink-0 cursor-pointer appearance-none rounded-full border border-transparent bg-gray-700 before:inline-block before:h-6 before:w-6 before:translate-x-0 before:transform before:rounded-full before:bg-gray-400 before:shadow before:ring-0 before:transition before:duration-200 before:ease-in-out checked:bg-amber-400 checked:before:translate-x-full checked:before:bg-blue-200"
        @change="$emit('update:value', !props.value)"
      />
      <label class="ml-3 text-sm font-medium text-gray-400">{{ props.rightValue }}</label>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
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
