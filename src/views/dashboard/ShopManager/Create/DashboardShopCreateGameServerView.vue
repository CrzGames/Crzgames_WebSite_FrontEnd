<template>
  <div class="mx-auto max-w-4xl p-5">
    <!-- Titre de la page -->
    <h2 class="mb-6 text-center text-2xl font-bold">Create New Game Server</h2>

    <!-- Formulaire de création d'un serveur de jeu -->
    <form @submit.prevent="handleSubmit">
      <!-- Champ de saisie pour le nom du serveur de jeu -->
      <CrzInput
        label="Name Server"
        :value="gameServerData.name"
        id="game-server-name"
        rules="required"
        @update:value="updateGameServerName($event)"
        class="mb-4"
      />

      <!-- Champ de saisie pour la région du serveur de jeu -->
      <CrzInput
        label="Name Region Server"
        :value="gameServerData.region"
        id="game-server-region"
        rules="required"
        @update:value="updateGameServerRegion($event)"
        class="mb-4"
      />

      <!-- Bouton de soumission du formulaire -->
      <CrzButton type="submit" class="mt-4">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2 text-center">Create a Game Server</span>
      </CrzButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import type { Ref } from 'vue'
import { notify } from '@/plugins/notyf'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { GameServerCommand, GameServerService } from '@/core/services/GameServerService'

/* REFS */
/**
 * Serve à stocker les données d'un serveur de jeu
 * @type {Ref<GameServerCommand>}
 */
const gameServerData: Ref<GameServerCommand> = ref({
  name: '',
  region: '',
})

/* METHOD */
/**
 * Fonction pour gérer la soumission du formulaire de création d'un serveur de jeu
 * @returns {Promise<void>}
 */
const handleSubmit: () => Promise<void> = async (): Promise<void> => {
  try {
    await GameServerService.createGameServer(gameServerData.value)
    notify.success('Game Server created successfully')
  } catch (error) {
    console.error('Error creating game server : ', error)
    notify.error('Error creating game server')
  }
}

/** 
 * Fonction pour mettre à jour le nom du serveur de jeu lors de la saisie
 * @param {string} value - Le nouveau nom du serveur de jeu
 * @returns {void}
 */
const updateGameServerName: (value: string) => void = (value: string): void => {
  gameServerData.value.name = value
}

/**
 * Fonction pour mettre à jour la région du serveur de jeu lors de la saisie
 * @param {string} value - La nouvelle région du serveur de jeu
 * @returns {void}
 */
const updateGameServerRegion: (value: string) => void = (value: string): void => {
  gameServerData.value.region = value
}
</script>
