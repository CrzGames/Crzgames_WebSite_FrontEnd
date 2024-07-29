<template>
  <div class="flex flex-wrap gap-4">
    <div
      v-for="(tab, index) in tabs"
      :key="index"
      class="flex h-fit cursor-pointer items-center justify-center rounded-3xl border-2 border-transparent text-base font-semibold uppercase"
      :class="currentTab === tab ? 'bg-amber-400 text-gray-900' : 'bg-zinc-100 text-white hover:bg-zinc-200'"
      @click="selectTab(tab)"
    >
      <span class="px-6 py-1">{{ tab }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { Ref, PropType } from 'vue'

/* PROPS */
const props = defineProps({
  tabs: {
    type: Array as PropType<Array<string>>,
    required: true,
    default: () => [],
  },
  activeTab: {
    type: String,
    required: false,
  },
})

/* EMITS */
const emit = defineEmits<{
  'update:activeTab': [tab: string]
}>()

/* REFS */
const currentTab: Ref<string | undefined> = ref(props.activeTab || props.tabs?.[0])

const selectTab = (tab: string) => {
  currentTab.value = tab
  emit('update:activeTab', tab)
}
</script>
