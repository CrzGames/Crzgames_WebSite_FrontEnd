<template>
  <div v-if="buckets" class="grid grid-cols-1 gap-3 sm:grid-cols-2">
    <!-- Champ de saisie du chemin du fichier -->
    <CrzInput
      class="flex-1"
      :value="props.pathfilename"
      @update:value="$emit('update:pathfilename', $event)"
      :label="pathLabel"
      :id="pathLabel"
      :rules="props.required ? 'required' : undefined"
      placeholder="/path/to/logo.png"
    />

    <!-- Champ de selection du bucket -->
    <SelectBucket
      label="Bucket"
      :required="props.required"
      :buckets="buckets"
      :selectedBucket="bucketName"
      @update:selectedBucket="$emit('update:bucketName', $event)"
    />
  </div>
</template>

<script lang="ts" setup>
import SelectBucket from '@/components/inputs/CloudStorageS3/SelectBucket.vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import BucketModel from '@/core/models/BucketModel'
import type { PropType } from 'vue'

/* TYPES */
/**
 * @type {object} Props
 * @property {BucketModel[]} buckets - Liste des buckets
 * @property {string} pathfilename - Chemin du fichier
 * @property {string} bucketName - Nom du bucket
 * @property {string} pathLabel - Label du champ de saisie du chemin du fichier
 * @property {boolean} required - Champ requis
 */
type Props = {
  buckets: BucketModel[]
  pathfilename: string
  bucketName: string
  pathLabel: string
  required: boolean
}

/* PROPS */
const props: Props = defineProps({
  buckets: {
    type: Array as PropType<BucketModel[]>,
    required: true,
  },
  pathfilename: {
    type: String,
    required: true,
    default: '',
  },
  bucketName: {
    type: String,
    required: true,
    default: '',
  },
  pathLabel: {
    type: String,
    default: 'Path',
  },
  required: {
    type: Boolean,
    default: true,
  },
})
</script>
