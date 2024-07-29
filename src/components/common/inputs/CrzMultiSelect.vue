<template>
  <div class="relative" v-clickOutSide="handleClickOutside">
    <!--  INPUT  -->
    <div
      :class="[
        multiSelectIsFocused ? 'focus border-amber-400' : 'border-zinc-500 hover:border-zinc-400',
        itemsMenuIsOpen ? 'rounded-t-md border-b' : 'rounded-md',
      ]"
      class="multiselect relative z-[2] flex w-full flex-wrap items-center border-2 bg-zinc-900 text-white outline-none focus:border-amber-400"
    >
      <div
        v-if="props.checkedItems && props.checkedItems.length > 0"
        class="flex h-full flex-wrap items-center gap-y-2 px-1 py-2"
      >
        <CrzBadge
          v-for="item in props.checkedItems"
          :key="item.value"
          :close="true"
          variant="yellow"
          @close="onUpdateChecked(false, item.value)"
          class="ml-1"
        >
          {{ item.label }}
        </CrzBadge>
      </div>
      <input
        :value="searchTerms"
        @input="onInputSearch"
        @focus="onInputSearchFocus"
        @blur="onInputSearchBlur"
        type="search"
        class="h-12 w-auto flex-1 bg-transparent pl-3 outline-none"
        :placeholder="placeholder"
      />
    </div>

    <!--  MENU  -->
    <div
      :class="itemsMenuIsOpen ? 'block' : 'hidden'"
      class="absolute z-[1] h-fit max-h-64 w-full overflow-y-auto rounded-b-lg border-2 border-t-0 border-zinc-500 bg-zinc-900 px-2 py-2"
    >
      <div class="my-1 grid gap-3">
        <CrzCheckbox
          v-for="item in filteredItems"
          :key="item.value"
          :checked="isChecked(item.value)"
          :id="item.value"
          :label="item.label"
          @update:checked="onUpdateChecked($event, item.value)"
        />
        <p
          v-if="filteredItems && filteredItems.length === 0"
          class="my-4 text-center text-sm font-semibold text-gray-400"
        >
          {{ noResultsMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PropType, Ref } from 'vue'
import CrzCheckbox from '@/components/common/ui/CrzCheckbox.vue'
import { onMounted, ref, watch } from 'vue'
import CrzBadge from '@/components/common/ui/CrzBadge.vue'

export type MultiSelectOption = {
  label: string
  value: number | string
}

/* PROPS */
const props = defineProps({
  items: {
    type: Array as PropType<MultiSelectOption[]>,
    required: true,
  },
  checkedItems: {
    type: Array as PropType<MultiSelectOption[]>,
    required: true,
  },
  placeholder: {
    type: String,
    required: false,
    default: 'Search an item',
  },
  noResultsMessage: {
    type: String,
    required: false,
    default: 'There are no items available with this search at the moment.',
  },
})

/* REFS */
const searchTerms = ref('')
const itemsMenuIsOpen = ref(false)
const multiSelectIsFocused = ref(false)
const filteredItems: Ref<MultiSelectOption[] | undefined> = ref()

/* WATCHERS */
watch(
  () => props.items,
  (newValue) => {
    filteredItems.value = newValue
  },
)

/* LIFECYCLE */
onMounted(() => {
  filteredItems.value = props.items
})

/* EMIT */
const emit = defineEmits<{
  'update:items': [categories: MultiSelectOption[]]
}>()

/* METHODS */
const onInputSearchFocus = () => {
  multiSelectIsFocused.value = true
  itemsMenuIsOpen.value = true
}
const onInputSearchBlur = () => {
  multiSelectIsFocused.value = false
}

const handleClickOutside = () => {
  itemsMenuIsOpen.value = false
  searchTerms.value = ''
  filteredItems.value = props.items
}

const onInputSearch = (event: Event) => {
  const target = event.target as HTMLInputElement
  searchTerms.value = target.value
  const value = target.value.toLowerCase()
  if (props.items) {
    filteredItems.value = props.items.filter(
      (item) => item.label.toLowerCase().includes(value) || item.value.toString().includes(value),
    )
  }
}

const isChecked = (itemValue: number | string): boolean => {
  return props.checkedItems?.some((item) => item.value === itemValue) || false
}

const onUpdateChecked = (checked: boolean, itemValue: number | string) => {
  if (props.checkedItems && props.items) {
    const item = props.items.find((item) => item.value === itemValue)
    if (item) {
      if (checked) {
        emit('update:items', [...props.checkedItems, item])
      } else {
        emit(
          'update:items',
          props.checkedItems.filter((c) => c.value !== itemValue),
        )
      }
    }
  }
}
</script>

<style scoped>
.multiselect:hover:not(.focus) {
  box-shadow: rgba(0, 0, 0, 0.3) 0 0 30px 0;
}
</style>
