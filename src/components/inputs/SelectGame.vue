<template>
  <CrzSelect
    label="Game"
    id="games"
    required
    :options="selectOptions"
    :modelValue="selectedGame"
    @update:modelValue="onSelectGame"
  />
</template>

<script lang="ts" setup>
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { PropType } from 'vue'
import { computed } from 'vue'
import GameModel from '@/core/models/GameModel'

/* PROPS */
const props = defineProps({
  games: {
    type: Array as PropType<GameModel[]>,
    default: () => [],
  },
  idGame: { type: Number, default: 0 },
})

/* REFS */
const selectOptions = computed(() => {
  return props.games?.map((cat) => ({ value: cat.id, label: cat.title })) || []
})
const selectedGame = computed(() => {
  const selectedGame: GameModel | undefined = props.games?.find((game: GameModel) => game.id === props.idGame)
  if (selectedGame) {
    return { value: selectedGame.id, label: selectedGame.title }
  }
  return undefined
})

/* EMIT */
const emit = defineEmits<{
  'update:selectedGame': [value: GameModel]
}>()

/* METHODS */
const onSelectGame = (item: { label: string; value: number | string }) => {
  if (props.games) {
    const game: GameModel | undefined = props.games?.find((cat) => cat.id === item.value)

    if (game) {
      emit('update:selectedGame', game)
    }
  }
}
</script>
