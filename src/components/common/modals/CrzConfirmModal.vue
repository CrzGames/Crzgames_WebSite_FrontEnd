<template>
  <CrzModal
    v-if="props.show !== undefined"
    :title="props.title"
    :show="props.show"
    @update:show="$emit('update:show', $event)"
    @cancel="$emit('cancel')"
    @ok="onOk"
  >
    <p>
      {{ props.message }}
    </p>
  </CrzModal>
</template>

<script lang="ts" setup>
import CrzModal from '@/components/common/ui/CrzModal.vue'

/* PROPS */
const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: 'Confirm',
  },
  message: {
    type: String,
    default: 'Are you sure?',
  },
})

/* EMITS */
const emit = defineEmits<{
  cancel: []
  ok: []
  'update:show': [value: boolean]
}>()

/* METHODS */
const onOk = () => {
  emit('ok')
}
</script>
