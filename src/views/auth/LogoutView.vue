<template>
  <!-- Spinner + message de logout en cours -->
  <div class="flex h-full flex-col items-center justify-center gap-8">
    <CrzSpinner />
    <p class="text-base font-medium text-white">Logout in progress...</p>
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import { useAuthStore } from '@/stores/auth.store'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

/* SEO */
setMeta({
  title: 'Logout in progress...',
})

/* STORES */
const authStore: any = useAuthStore()

/* HOOKS */
/**
 * Logout the user and redirect to the home page
 * if the user is not connected
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  if (authStore.isConnected) {
    await authStore.signOut()
  } else {
    await useRouter().push({ name: 'home' })
  }
})
</script>
