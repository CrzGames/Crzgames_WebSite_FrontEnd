<template>
  <Form @submit="handleSubmitCreateGameVersion" class="flex flex-col gap-6">
    <div class="ml-6 mt-6 flex w-[95%] flex-col gap-4">
      <CrzSelectGames
        label="Select Game"
        :games="games"
        :id-game="gameVersionData.gameId"
        @update:selectedGame="updateSelectedGame($event)"
      />

      <CrzInput
        label="Version"
        :value="gameVersionData.version"
        id="version"
        rules="required"
        placeholder="Enter version exemple : 1.0.1"
        @update:value="updateGameVersionForVersion($event)"
      />

      <CrzToggle label="Is Available Download" v-model="gameVersionData.is_available" />

      <CrzButton type="submit" :loading="buttonLoading">
        {{ buttonLoading ? 'Creating...' : 'Create Version' }}
      </CrzButton>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { type Router, useRouter } from 'vue-router'
import { Form } from 'vee-validate'
import { type GameVersionCommand, GameVersionService } from '@/core/services/GameVersionService'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzSelectGames from '@/components/inputs/SelectGame.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { useGameStore } from '@/stores/game.store'
import type GameModel from '@/core/models/GameModel'
import CrzToggle from '@/components/inputs/CrzToggle.vue'
import { notify } from '@/plugins/notyf'

const router: Router = useRouter()

/* REFS */
const buttonLoading: Ref<boolean> = ref(false)
const games: Ref<GameModel[]> = ref([])
const gameVersionData = ref({
  gameId: 0,
  version: '',
  is_available: false,
})

/* HOOK */
onMounted(async (): Promise<void> => {
  games.value = await useGameStore().getAllGames()
})

/* METHOD */
const handleSubmitCreateGameVersion = async () => {
  if (!gameVersionData.value.gameId && !gameVersionData.value.version && !gameVersionData.value.is_available) {
    return
  }

  buttonLoading.value = true

  try {
    const gameVersionCommand: GameVersionCommand = {
      version: gameVersionData.value.version,
      is_available: gameVersionData.value.is_available,
    }
    await GameVersionService.createGameVersion(gameVersionData.value.gameId, gameVersionCommand)
    notify.success('Game version created successfully')
    await router.push('/dashboard/game-version-manager')
  } catch (error) {
    console.error('Failed to create game version:', error)
    notify.error('Failed to create game version')
  } finally {
    buttonLoading.value = false
  }
}

const updateSelectedGame = (game: GameModel): void => {
  gameVersionData.value.gameId = game.id
}

const updateGameVersionForVersion = (version: string): void => {
  gameVersionData.value.version = version
}
</script>
