<template>
  <div>
    <!-- Formulaire de création d'un changelog -->
    <ChangeLogForm
      v-if="gameChangeLog"
      :gameChangeLog="gameChangeLog"
      :buttonLoading="buttonLoading"
      @update:gameChangeLog="gameChangeLog = $event"
      @submit="handleSubmitCreateChangeLog"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { iGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { Router, useRouter } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import ChangeLogForm from '@/components/forms/ChangeLogForm.vue'
import { setMeta } from '@/plugins/crz-seo'

/* META */
setMeta({
  title: 'Create Change logs manager',
})

/* HOOKS */
/**
 * Router
 * @type {Router}
 */
const router: Router = useRouter()

/* REFS */
/**
 * Le changelog du jeu à créer, initialisé à partir du formulaire
 * @type {Ref<iGameChangeLogCommand | undefined>}
 */
const gameChangeLog: Ref<iGameChangeLogCommand | undefined> = ref(undefined)

/**
 * Chargement du bouton lors de la soumission du formulaire
 * permet d'éviter les double soumissions
 * @type {Ref<boolean>}
 */
const buttonLoading: Ref<boolean> = ref(false)

/* METHODS */
const handleSubmitCreateChangeLog: () => Promise<void> = async (): Promise<void> => {
  // On affiche le loader sur le bouton de soumission
  buttonLoading.value = true

  // On crée le changelog
  await useGameChangeLogStore().createChangeLog(gameChangeLog.value)

  // On désactive le loader sur le boutton de soumission
  buttonLoading.value = false

  // On redirige vers la liste des changelogs
  await router.push({ name: 'dashboard/changelogs-manager' })
}
</script>
