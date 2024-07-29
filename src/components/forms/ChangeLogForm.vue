<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="submit">
    <div class="ml-6 mt-6 flex w-[95%] flex-col gap-4">
      <CrzSelectGames
        class="w-1/2"
        :games="games"
        :idGame="gameChangeLog?.games_id"
        @update:selectedGame="
          gameChangeLog ? $emit('update:gameChangeLog', { ...gameChangeLog, games_id: $event.id }) : null
        "
      />

      <CrzInput
        v-if="gameChangeLog"
        class="w-1/3"
        label="Version"
        id="version"
        rules="required"
        :value="gameChangeLog.version"
        placeholder="1.0.0 is correct (v1.0.0 is not correct)"
        @update:value="gameChangeLog ? $emit('update:gameChangeLog', { ...gameChangeLog, version: $event }) : null"
      />

      <label class="font-medium text-white" for="description">
        Content
        <span class="ml-1 text-red-400">*</span>
      </label>

      <WysiwygEditor
        v-if="gameChangeLog"
        label="Description"
        id="description"
        required
        :value="gameChangeLog.content"
        @input="gameChangeLog ? $emit('update:gameChangeLog', { ...gameChangeLog, content: $event }) : null"
      />
      <CrzButton class="mt-2" :disabled="!meta.valid" :load="props.buttonLoading" type="submit">
        {{ props.buttonLoading ? 'Loading...' : 'Validate' }}
      </CrzButton>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import { Form } from 'vee-validate'
import WysiwygEditor from '@/components/ui/WysiwygEditor.vue'
import CrzSelectGames from '@/components/inputs/SelectGame.vue'
import type { PropType, Ref } from 'vue'
import { onMounted, ref } from 'vue'
import GameModel from '@/core/models/GameModel'
import { useGameStore } from '@/stores/game.store'

type tGameChangeLog = {
  id?: number
  games_id: number
  version: string
  content: string
}

/* PROPS */
const props = defineProps({
  buttonLoading: {
    type: Boolean,
    default: false,
  },
  gameChangeLog: {
    type: Object as PropType<tGameChangeLog>,
    required: true,
  },
})

/* REFS */
const games: Ref<GameModel[]> = ref([])

/* STORE */
const gameStore = useGameStore()

/* EMIT */
const emit = defineEmits<{
  'update:gameChangeLog': [changeLog: tGameChangeLog]
  submit: []
}>()

/* LIFECYCLE */
onMounted(async (): Promise<void> => {
  games.value = await gameStore.getAllGames()
  if (props.gameChangeLog && !props.gameChangeLog.games_id) {
    emit('update:gameChangeLog', { ...props.gameChangeLog, games_id: games.value[0].id })
  }
})

/* METHODS */
const submit = () => {
  emit('submit')
}
</script>
