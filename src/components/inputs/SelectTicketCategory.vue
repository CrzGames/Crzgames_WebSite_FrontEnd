<template>
  <CrzSelect
    label="Category"
    id="categories"
    required
    :options="selectOptions"
    :modelValue="selectedCategory"
    @update:modelValue="onSelectCategory"
  />
</template>

<script lang="ts" setup>
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { SelectOption } from '@/components/common/core/CrzSelect.vue'
import type { PropType } from 'vue'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import { computed } from 'vue'
import type { ComputedRef } from 'vue'

/* PROPS */
const props = defineProps({
  ticketCategories: {
    type: Array as PropType<TicketCategoryModel[]>,
    default: () => [],
  },
})

/* REFS */
const selectOptions: ComputedRef<{ value: number; label: string }[]> = computed(() => {
  return props.ticketCategories?.map((cat) => ({ value: cat.id, label: cat.name })) || []
})
const selectedCategory: ComputedRef<{ value: number; label: string } | undefined> = computed(() => {
  const firstCategory: TicketCategoryModel | undefined = props.ticketCategories?.[0]

  if (firstCategory) {
    return { value: firstCategory.id, label: firstCategory.name }
  }

  return undefined
})

/* EMIT */
const emit = defineEmits<{
  'update:selectedCategory': [value: TicketCategoryModel]
}>()

/* METHODS */
const onSelectCategory: (item: SelectOption) => void = (item: SelectOption): void => {
  if (props.ticketCategories) {
    const category: TicketCategoryModel | undefined = props.ticketCategories?.find((cat) => cat.id === item.value)
    if (category) {
      emit('update:selectedCategory', category)
    }
  }
}
</script>
