import { defineStore } from 'pinia'
import BucketModel from '@/core/models/BucketModel'
import BucketLoader from '@/core/loaders/BucketLoader'
import { useAppStore } from '@/stores/app.store'

export const useBucketStore = defineStore('bucketStore', {
  state: () => ({
    buckets: [] as BucketModel[],
  }),
  actions: {
    async getAllBuckets(): Promise<BucketModel[]> {
      return await useAppStore().execWithPending(async () => {
        const buckets: BucketModel[] = await BucketLoader.getAll()
        this.buckets = buckets
        return buckets
      })
    },
  },
})
