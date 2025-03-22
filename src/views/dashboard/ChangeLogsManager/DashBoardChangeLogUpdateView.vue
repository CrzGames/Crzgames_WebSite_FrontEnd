<template>
  <div>
    <!-- Le formulaire de modification du changelog du jeu -->
    <ChangeLogForm
      v-if="gameChangeLog"
      :gameChangeLog="gameChangeLog"
      :buttonLoading="buttonLoading"
      @update:gameChangeLog="gameChangeLog = { ...$event, id: gameChangeLog.id }"
      @submit="handleSubmitEditChangeLog"
    />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { RouteLocationNormalizedLoaded, useRoute } from 'vue-router'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import ChangeLogForm from '@/components/forms/ChangeLogForm.vue'
import { setMeta } from '@/plugins/crz-seo'
import { notify } from '@/plugins/notyf'
import GameChangeLogModel from '../../../core/models/GameChangeLogModel'

/* META */
setMeta({
  title: 'Update Change logs manager',
})

/* ROUTER */
const route: RouteLocationNormalizedLoaded = useRoute()

/* PARAMS ROUTE */
/**
 * Récupération de l'id du GameChangeLog dans les paramètres de la route
 * @type {number}
 */
const gameChangeLogId: number = Number(route.params.id)

/* REFS */
/**
 * GameChangeLog à modifier, initialisé à partir de l'id récupéré 
 * dans les paramètres de la route
 * @type {Ref<iUpdateGameChangeLogCommand | undefined>}
 */
const gameChangeLog: Ref<iUpdateGameChangeLogCommand | undefined> = ref(undefined)

/**
 * Chargement du bouton lors de la soumission du formulaire
 * permet d'éviter les double soumissions
 * @type {Ref<boolean>}
 */
const buttonLoading: Ref<boolean> = ref(false)

/* HOOK - CYCLE */
/**
 * onMounted hook
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  if (gameChangeLogId) {
    const gameChangeLogTmp: GameChangeLogModel | null = await useGameChangeLogStore().fetchChangeLogById(gameChangeLogId)
    if (!!gameChangeLogTmp) {
      gameChangeLog.value = {
        id: gameChangeLogTmp.id,
        games_id: gameChangeLogTmp.games_id,
        version: gameChangeLogTmp.version,
        content: gameChangeLogTmp.content,
      }
    }
  }
})

/* METHODS */
const handleSubmitEditChangeLog: () => Promise<void> = async (): Promise<void> => {
  // Active le bouton de chargement le temps de la requête
  buttonLoading.value = true

  // Met à jour le changelog du jeu
  await useGameChangeLogStore().updateChangeLog(gameChangeLogId, gameChangeLog.value)

  // Désactive le bouton de chargement
  buttonLoading.value = false

  // Notification de succès
  notify.success('Changelog updated successfully')
}
</script>
