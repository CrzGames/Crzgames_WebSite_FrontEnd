<template>
  <!-- Input du code PIN -->
  <input
    class="pin relative flex h-24 w-full items-center justify-center rounded-md border-2 border-transparent bg-zinc-900 px-2 py-4 text-center text-5xl text-white outline-none placeholder:text-zinc-600 focus:border-amber-400 sm:h-28"
    maxlength="1"
    type="text"
    v-model="pinValue"
    @input="updateValue"
  />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { Ref } from 'vue'

/* REFS */
/**
 * La valeur du code PIN.
 * @type {Ref<string>}
 */
const pinValue: Ref<string> = ref('')

/* EMITS */
const emit: any = defineEmits<{
  'update:value': [pinValue: string]
}>()

/* METHODS */
/**
 * Envoie un événement pour mettre à jour la valeur du code PIN.
 * @returns {void}
 */
const updateValue: () => void = (): void => {
  emit('update:value', pinValue.value)
}
</script>
