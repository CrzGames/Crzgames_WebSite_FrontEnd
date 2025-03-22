<template>
  <!-- Formulaire du code PIN -->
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
import type { Ref } from 'vue'

/* TYPES */
/**
 * Props du composant.
 * @type {object} Props
 * @property {number} length - Longueur du code PIN.
 */
type Props = {
  length: number
}

/* PROPS */
const props: Props = defineProps({
  length: { type: Number, default: 6 },
})

/* EMITS */
const emit: any = defineEmits<{
  confirm: [code: string]
}>()

/* REFS */
/**
 * Code PIN.
 * @type {Ref<string[]>}
 */
const code: Ref<string[] | null> = ref([])

/**
 * Formulaire du code PIN.
 * @type {Ref<any>}
 */
const pinForm: Ref<any> = ref()

/* METHODS */
/**
 * Gère l'événement de collage (presse-papiers, copier-coller).
 * @param {ClipboardEvent} event - Événement de collage.
 * @returns {void}
 */
const handlePaste: (event: ClipboardEvent) => void = (event: ClipboardEvent): void => {
  // Récupère les données dans le presse-papiers de l'utilisateur.
  const pastedData: string = event.clipboardData?.getData('text/plain')

  // Si des données ont été collées.
  if (pastedData) {
    // Récupère les données collées et les limite à la longueur du code PIN.
    const pasteDataArray = pastedData.split('').slice(0, props.length)
    pasteDataArray.forEach((val, index) => {
      setCode(val, index)
    })
  }
}

/**
 * Envoie un événement pour confirmer le code PIN.
 * @returns {void}
 */
const handleConfirm: () => void = (): void => {
  emit('confirm', code.value.join(''))
}

/**
 * Supprime un caractère du code PIN.
 * @param {KeyboardEvent} val - Événement du clavier.
 * @param {number} index - Index du caractère à supprimer.
 * @returns {void}
 */
const deleteCode: (val: KeyboardEvent, index: number) => void = (val: KeyboardEvent, index: number): void => {
  // Si la touche pressée est la touche "Retour arrière" et que l'index est supérieur à 0.
  if (val.key === 'Backspace' && index > 0) {
    if (code.value[index]) {
      code.value[index] = null
    } else {
      code.value[index - 1] = null
      pinForm.value.children[index - 1].focus()
    }
  }
}

/**
 * Met à jour un caractère du code PIN.
 * @param {string} val - Valeur du caractère.
 * @param {number} index - Index du caractère à mettre à jour.
 * @returns {void}
 */
const setCode: (val: string, index: number) => void = (val: string, index: number): void => {
  code.value[index] = val
  if (index < props.length - 1) {
    pinForm.value.children[index + 1].focus()
  } else {
    handleConfirm()
  }
}
</script>

<style lang="scss" scoped>
.pin-container {
  display: grid;
  grid-gap: 8px;
  grid-template-columns: repeat(6, 1fr);
  width: 100%;
}
</style>
