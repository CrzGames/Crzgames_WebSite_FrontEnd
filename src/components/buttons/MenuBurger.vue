<template>
  <div
    class="absolute left-5 flex h-6 w-6 cursor-pointer flex-col justify-center outline-none duration-200 active:scale-95"
    @click="onClickButton"
  >
    <!-- Hamburger Icon -->
    <span
      class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200"
      :class="props.open ? 'translate-y-0 ' : 'translate-y-[400%]'"
    />

    <!-- Middle Line -->
    <span class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200" />

    <!-- Bottom Line -->
    <span
      class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200"
      :class="props.open ? 'translate-y-0 ' : 'translate-y-[-400%]'"
    />
  </div>
</template>

<script lang="ts" setup>
/* TYPES */
/**
 * @type {object} Props
 * @property {boolean} open - L'etat du menu (ouvert ou fermé)
 */
type Props = {
  open: boolean
}

/* PROPS */
const props: Props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

/* EMITS */
const emit: any = defineEmits(['update:open'])

/* METHODS */
const onClickButton: () => void = (): void => {
  emit('update:open', !props.open)
}
</script>
