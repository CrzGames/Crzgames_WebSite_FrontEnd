<template>
  <form ref="pinForm" class="pin-container" @submit.prevent="handleConfirm" @paste.prevent="handlePaste">
    <Pin
      v-for="n in length"
      :key="n"
      :value="code[n - 1]"
      @update:value="setCode($event, n - 1)"
      @keydown="deleteCode($event, n - 1)"
    />
    <input type="submit" hidden />
  </form>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import Pin from '@/components/PinCode/Pin.vue'

/* PROPS */
const props = defineProps({
  length: { type: Number, default: 6 },
})

/* EMITS */
const emit = defineEmits<{
  confirm: [code: string]
}>()

/* REFS */
const code = ref<(string | null)[]>([])
const pinForm = ref()

/* METHODS */
const handlePaste = (event: ClipboardEvent) => {
  const pastedData = event.clipboardData?.getData('text/plain')
  if (pastedData) {
    const pasteDataArray = pastedData.split('').slice(0, props.length)
    pasteDataArray.forEach((val, index) => {
      setCode(val, index)
    })
  }
}
const handleConfirm = () => {
  emit('confirm', code.value.join(''))
}

const deleteCode = (val: KeyboardEvent, index: number) => {
  if (val.key === 'Backspace' && index > 0) {
    if (code.value[index]) {
      code.value[index] = null
    } else {
      code.value[index - 1] = null
      pinForm.value.children[index - 1].focus()
    }
  }
}

const setCode = (val: string, index: number) => {
  code.value[index] = val
  if (index < props.length - 1) {
    pinForm.value.children[index + 1].focus()
  } else {
    handleConfirm()
  }
}
</script>

<style>
.pin-container {
  display: grid;
  grid-gap: 8px;
  grid-template-columns: repeat(6, 1fr);
  width: 100%;
}
</style>
