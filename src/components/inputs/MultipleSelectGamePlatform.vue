<template>
  <CrzMultiSelect
    v-if="platformsToMultiSelectOptions"
    :items="platformsToMultiSelectOptions"
    :checkedItems="checkedPlatformsToMultiSelectOptions"
    placeholder="Search a platform"
    noResultsMessage="There are no platforms available with this search at the moment."
    @update:items="onUpdatePlatforms"
  />
</template>

<script lang="ts" setup>
import GamePlatformModel from '@/core/models/GamePlatformModel'
import type { PropType, ComputedRef } from 'vue'
import { computed } from 'vue'
import CrzMultiSelect from '@/components/common/inputs/CrzMultiSelect.vue'
import type { MultiSelectOption } from '@/components/common/inputs/CrzMultiSelect.vue'

/* PROPS */
const props = defineProps({
  platforms: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
  checkedPlatforms: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
})

/* COMPUTED */
const platformsToMultiSelectOptions: ComputedRef<MultiSelectOption[] | undefined> = computed(() => {
  return props.platforms?.map((platform) => ({
    label: platform.name,
    value: platform.id,
  }))
})

const checkedPlatformsToMultiSelectOptions: ComputedRef<MultiSelectOption[]> = computed(() => {
  return (
    props.checkedPlatforms?.map((platform) => ({
      label: platform.name,
      value: platform.id,
    })) || []
  )
})

/* EMIT */
const emit = defineEmits<{
  'update:platforms': [platforms: GamePlatformModel[]]
}>()

/* METHODS */
const onUpdatePlatforms = (checkedItems: MultiSelectOption[]) => {
  if (props.platforms) {
    const platforms = props.platforms.filter((platform) => {
      return checkedItems.some((checkedItem) => checkedItem.value === platform.id)
    })
    emit('update:platforms', platforms)
  }
}
</script>
