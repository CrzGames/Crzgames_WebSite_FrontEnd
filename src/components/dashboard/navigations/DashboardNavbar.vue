<template>
  <div
    class="sticky inset-x-0 top-0 z-50 flex h-[72px] items-center border-y border-gray-700 bg-gray-900 px-4 sm:px-6 md:px-8 lg:hidden"
  >
    <MenuButton :open="false" @click="emit('update:open')" />
  </div>
</template>

<script lang="ts" setup>
import MenuButton from '@/components/buttons/MenuButton.vue'

const emit = defineEmits(['update:open'])
</script>
