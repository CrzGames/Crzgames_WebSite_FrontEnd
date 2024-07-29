<template>
  <main class="h-screen min-h-screen bg-gray-800 text-white">
    <section class="flex h-full flex-col items-center justify-start gap-14 p-4 sm:justify-center">
      <div class="mx-auto grid w-full max-w-sm gap-8">
        <CrzLogo :size="50" class="mb-2 mt-8 justify-center" large />
        <RouterView />
      </div>
    </section>
  </main>
</template>

<script lang="ts" setup>
import CrzLogo from '@/components/common/ui/CrzLogo.vue'
</script>
