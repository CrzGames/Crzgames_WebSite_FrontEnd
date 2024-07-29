<template>
  <div
    class="absolute left-5 flex h-6 w-6 cursor-pointer flex-col justify-center outline-none duration-200 active:scale-95"
    @click="onClickButton"
  >
    <span
      class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200"
      :class="props.open ? 'translate-y-0 ' : 'translate-y-[400%]'"
    />
    <span class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200" />
    <span
      class="absolute h-0.5 w-full origin-center rounded-2xl bg-white duration-200"
      :class="props.open ? 'translate-y-0 ' : 'translate-y-[-400%]'"
    />
  </div>
</template>

<script lang="ts" setup>
/* PROPS */
const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

/* EMITS */
const emit = defineEmits(['update:open'])

/* METHODS */
const onClickButton = () => {
  emit('update:open', !props.open)
}
</script>
