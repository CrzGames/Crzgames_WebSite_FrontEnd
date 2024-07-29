<template>
  <CrzMultiSelect
    v-if="categoriesToMultiSelectOptions"
    :items="categoriesToMultiSelectOptions"
    :checkedItems="checkedCategoriesToMultiSelectOptions"
    placeholder="Search a category"
    noResultsMessage="There are no categories available with this search at the moment."
    @update:items="onUpdateCategories"
  />
</template>

<script lang="ts" setup>
import GameCategoryModel from '@/core/models/GameCategoryModel'
import type { PropType, ComputedRef } from 'vue'
import { computed } from 'vue'
import CrzMultiSelect from '@/components/common/inputs/CrzMultiSelect.vue'
import type { MultiSelectOption } from '@/components/common/inputs/CrzMultiSelect.vue'

/* PROPS */
const props = defineProps({
  categories: {
    type: Array as PropType<GameCategoryModel[]>,
    required: true,
  },
  checkedCategories: {
    type: Array as PropType<GameCategoryModel[]>,
    required: true,
  },
})

/* COMPUTED */
const categoriesToMultiSelectOptions: ComputedRef<MultiSelectOption[] | undefined> = computed(() => {
  return props.categories?.map((category) => ({
    label: category.name,
    value: category.id,
  }))
})

const checkedCategoriesToMultiSelectOptions: ComputedRef<MultiSelectOption[]> = computed(() => {
  return (
    props.checkedCategories?.map((category) => ({
      label: category.name,
      value: category.id,
    })) || []
  )
})

/* EMIT */
const emit = defineEmits<{
  'update:categories': [categories: GameCategoryModel[]]
}>()

/* METHODS */
const onUpdateCategories = (checkedItems: MultiSelectOption[]) => {
  if (props.categories) {
    const categories = props.categories.filter((category) => {
      return checkedItems.some((checkedItem) => checkedItem.value === category.id)
    })
    emit('update:categories', categories)
  }
}
</script>
