<template>
  <!-- Formulaire d'un game changelog -->
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="submit">
    <div class="ml-6 mt-6 flex w-[95%] flex-col gap-4">
      <!-- Selecteur avec la liste des jeux -->
      <CrzSelectGames
        class="w-1/2"
        :games="games"
        :idGame="gameChangeLog?.games_id"
        @update:selectedGame="
          gameChangeLog ? $emit('update:gameChangeLog', { ...gameChangeLog, games_id: $event.id }) : null
        "
      />

      <!-- Input pour la version -->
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

      <!-- Wysiwyg pour le contenu -->
      <label class="font-medium text-white" for="description">
        Content
        <span class="ml-1 text-red-400">*</span>
      </label>

      <!-- Wysiwyg editor -->
      <WysiwygEditor
        v-if="gameChangeLog"
        label="Description"
        id="description"
        required
        :value="localContent"
        @input="handleContentUpdate"
      />

      <!-- Bouton de validation -->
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
import { onMounted, ref, watch } from 'vue'
import GameModel from '@/core/models/GameModel'
import { useGameStore } from '@/stores/game.store'
import { debounce } from 'lodash'

/* TYPES */
/**
 * Type d'un game changelog
 * @type {object} tGameChangeLog
 * @property {number} id - Id du changelog
 * @property {number} games_id - Id du jeu
 * @property {string} version - Version du changelog
 * @property {string} content - Contenu du changelog
 */
type tGameChangeLog = {
  id?: number
  games_id: number
  version: string
  content: string
}

/**
 * Props du composant
 * @type {object} Props
 * @property {boolean} buttonLoading - Etat du bouton de validation
 * @property {tGameChangeLog} gameChangeLog - Changelog du jeu
 */
type Props = {
  buttonLoading: boolean
  gameChangeLog: tGameChangeLog
}

/* PROPS */
const props: Props = defineProps({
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
/**
 * Liste des jeux disponibles pour le selecteur du changelog
 * @type {Ref<GameModel[]>} games
 */
const games: Ref<GameModel[]> = ref([])

/**
 * Contenu local du changelog
 * @type {Ref<string>} localContent
 */
const localContent: Ref<string> = ref(props.gameChangeLog.content || '')

/* STORE */
const gameStore: any = useGameStore()

/* EMIT */
const emit: any = defineEmits<{
  'update:gameChangeLog': [changeLog: tGameChangeLog]
  submit: []
}>()

/* HOOKS - LIFECYCLE */
/**
 * hook mounted
 * @return {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  games.value = await gameStore.getAllGames()
  if (props.gameChangeLog && !props.gameChangeLog.games_id) {
    emit('update:gameChangeLog', { ...props.gameChangeLog, games_id: games.value[0].id })
  }
})

/* METHODS */
/**
 * Met à jour le contenu du changelog
 * @param {string} newContent - Nouveau contenu
 * @return {void}
 */
const handleContentUpdate: (newContent: string) => void = debounce((newContent: string): void => {
  localContent.value = newContent
  if (props.gameChangeLog) {
    emit('update:gameChangeLog', { ...props.gameChangeLog, content: newContent })
  }
}, 500) // Débounce de 500ms

/**
 * Soumet le formulaire
 * @return {void}
 */
const submit: () => void = (): void => {
  emit('submit')
}

/* WATCH */
/**
 * Watcher sur le contenu du changelog pour le mettre à jour localement
 * @param {string} newContent - Nouveau contenu
 * @return {void}
 */
watch(
  () => props.gameChangeLog.content,
  (newContent: string): void => {
    localContent.value = newContent || ''
  },
)
</script>
