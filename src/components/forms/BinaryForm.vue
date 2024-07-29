<template>
  <Form v-if="props.binary" v-slot="{ meta }" @submit="submit" class="space-y-6">
    <BucketForm
      :buckets="buckets"
      :pathfilename="props.binary.pathfilename"
      :bucketName="binaryBucketName"
      @update:pathfilename="$emit('update:binary', { ...props.binary, pathfilename: $event })"
      @update:bucketName="$emit('update:binary', { ...props.binary, bucketName: $event })"
      pathLabel="Binary Folder Path"
    />

    <CrzSelect
      :options="formattedGamePlatforms"
      :modelValue="binaryGamePlatform"
      @update:modelValue="$emit('update:binary', { ...props.binary, platformId: $event.value })"
      label="Platform"
      id="platform"
      :required="true"
    />

    <div class="flex items-center justify-end space-x-2">
      <button
        @click="$emit('cancel')"
        type="button"
        class="translate-y-0 transform rounded-lg border border-gray-500 bg-gray-700 px-5 py-2.5 text-sm font-medium text-gray-300 duration-100 hover:bg-gray-600 hover:text-white focus:z-10 focus:outline-none active:translate-y-1"
      >
        Cancel
      </button>

      <CrzButton :disabled="!meta.valid" :load="props.buttonLoading" type="submit">
        {{ props.buttonLoading ? 'Loading...' : 'Confirm' }}
      </CrzButton>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import type { PropType, ComputedRef } from 'vue'
import BucketModel from '@/core/models/BucketModel'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import { Form } from 'vee-validate'
import CrzButton from '@/components/common/core/CrzButton.vue'
import BucketForm from '@/components/forms/BucketForm.vue'
import { computed } from 'vue'
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'

/* PROPS */
const props = defineProps({
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  binary: {
    type: Object as PropType<iGameBinaryCommand>,
    required: true,
  },
  gamePlatforms: {
    type: Array as PropType<GamePlatformModel[]>,
    required: true,
  },
  buttonLoading: {
    type: Boolean,
    default: false,
  },
})

/* COMPUTED */
const formattedGamePlatforms: ComputedRef<{ value: number; label: string }[]> = computed(() => {
  if (!props.gamePlatforms) return []
  return props.gamePlatforms.map((gamePlatform) => {
    return {
      label: gamePlatform.name,
      value: gamePlatform.id,
    }
  })
})

const binaryBucketName: ComputedRef<string> = computed(() => {
  const bucketName = props.binary?.bucketName
  return bucketName || props.buckets?.[0]?.name || ''
})

const binaryGamePlatform: ComputedRef<{ value: number; label: string }> = computed(() => {
  const platformId = props.binary?.platformId
  if (!props.gamePlatforms?.length) {
    return { value: -1, label: 'No platform' }
  }
  const findBinaryWithId = props.gamePlatforms.find((gamePlatform) => gamePlatform.id === platformId)

  if (!findBinaryWithId) {
    return {
      label: props.gamePlatforms[0].name,
      value: props.gamePlatforms[0].id,
    }
  }
  return {
    label: findBinaryWithId.name,
    value: findBinaryWithId.id,
  }
})

/* EMIT */
const emit = defineEmits<{
  'update:binary': [binary: iGameBinaryCommand]
  submit: []
  cancel: []
}>()

/* METHODS */
const submit = () => {
  emit('submit')
}
</script>
