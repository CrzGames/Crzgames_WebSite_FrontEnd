<template>
  <div class="grid w-full max-w-md grid-cols-[auto,1fr] items-center" :title="props.title">
    <div style="height: fit-content" class="flex h-full items-center rounded-l-md bg-amber-400 p-2">
      <CrzIcon name="search" mode="stroke" color="#141724" />
    </div>
    <input
      ref="searchInput"
      type="search"
      @input="emitValue($event)"
      :value="props.value"
      class="relative flex h-10 w-full items-center justify-center rounded-md rounded-l-none border-2 border-transparent bg-zinc-900 pl-3 text-white outline-none placeholder:text-zinc-600 focus:border-amber-400"
      :placeholder="props.placeholder"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/*PROPS*/
const props = defineProps({
  title: { type: String, default: null },
  value: { type: String, default: '' },
  placeholder: { type: String, default: 'Rechercher (Ctrl + E)' },
})

/*EMIT*/
const emit = defineEmits(['update:value'])

/*METHODS*/
const emitValue = (event: Event) => {
  emit('update:value', (event.target as HTMLInputElement).value)
}
/*FOCUS ON CTRL+E*/
const searchInput = ref<HTMLInputElement | null>(null)

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.ctrlKey && event.key.toLowerCase() === 'e') {
    event.preventDefault()
    if (searchInput.value) {
      searchInput.value.focus()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>
