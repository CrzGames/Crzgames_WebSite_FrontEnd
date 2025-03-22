import { defineStore } from 'pinia'
import BucketModel from '@/core/models/BucketModel'
import { useAppStore } from '@/stores/app.store'
import BucketService from '../core/services/BucketService'

export const useBucketStore = defineStore('bucketStore', {
  state: () => ({
    buckets: [] as BucketModel[],
  }),
  actions: {
    async getAllBuckets(): Promise<BucketModel[]> {
      return await useAppStore().execWithPending(async () => {
        const buckets: BucketModel[] = await BucketService.getAllBuckets()
        this.buckets = buckets
        return buckets
      })
    },
  },
})
