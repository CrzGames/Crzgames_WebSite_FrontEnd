<template>
  <!-- REDIRECT TO DASHBOARD SUPPORT -->
  <div></div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'
import { onMounted } from 'vue'

/* ROUTER */
const router: Router = useRouter()

/* HOOKS */
/**
 * Redirect to the dashboard support page
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await router.push({
    name: 'dashboard/support',
  })
})
</script>
