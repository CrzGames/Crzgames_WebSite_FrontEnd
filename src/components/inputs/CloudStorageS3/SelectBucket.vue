<template>
  <CrzSelect
    v-if="formattedBuckets"
    :label="props.label"
    :required="props.required"
    :options="formattedBuckets"
    :modelValue="modelValue"
    @update:modelValue="updateSelectedBucket($event)"
    id="bucket"
  />
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import { computed } from 'vue'
import BucketModel from '@/core/models/BucketModel'
/* PROPS */
const props = defineProps({
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  selectedBucket: {
    type: String,
    default: '',
  },
  label: { type: String, default: null },
  required: { type: Boolean, default: false },
})

/* COMPUTED */
const formattedBuckets = computed(() => {
  return props.buckets?.map((bucket) => {
    return {
      label: bucket.name,
      value: bucket.name,
    }
  })
})

const modelValue = computed(() => {
  return {
    label: props.selectedBucket || 'Select a bucket',
    value: props.selectedBucket || '',
  }
})

/* EMIT */
const emit = defineEmits<{
  'update:selectedBucket': [bucketName: string]
}>()

const updateSelectedBucket = (modelValue: { label: string; value: string }) => {
  emit('update:selectedBucket', modelValue.value)
}
</script>
