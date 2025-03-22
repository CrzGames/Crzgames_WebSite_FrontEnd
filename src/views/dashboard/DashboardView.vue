<template>
  <!-- REDIRECT TO DASHBOARD SUPPORT -->
  <div></div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'
import { onMounted } from 'vue'

/* ROUTER */
/**
 * L'instance du router
 * @type {Router}
 */
const router: Router = useRouter()

/* HOOKS */
/**
 * Redirige l'utilisateur vers la page de support du dashboard
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await router.push({
    name: 'dashboard/support',
  })
})
</script>
