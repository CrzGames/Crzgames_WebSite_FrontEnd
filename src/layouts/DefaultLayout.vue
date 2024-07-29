<template>
  <div class="relative flex min-h-screen flex-col bg-gray-800 text-white">
    <Navbar />
    <BlurryBackground />
    <div v-if="useAppStore().pending" class="flex min-h-screen flex-1 items-center justify-center">
      <CrzSpinner />
    </div>

    <div v-show="!useAppStore().pending" class="flex-1">
      <RouterView />
    </div>
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import BlurryBackground from '@/components/ui/BlurryBackground.vue'
import Navbar from '@/components/navigations/Navbar.vue'
import Footer from '@/components/navigations/Footer.vue'
import { useAppStore } from '@/stores/app.store'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import { useGameStore } from '@/stores/game.store'
import { onMounted } from 'vue'

/* STORES */
const gameStore = useGameStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  await gameStore.getAllGames()
})
</script>
