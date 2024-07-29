import BucketModel from '@/core/models/BucketModel'
import BucketService from '@/core/services/BucketService'

export default class BucketLoader {
  static create(bucket: BucketModel): BucketModel {
    return new BucketModel(bucket)
  }

  static createMany(buckets: BucketModel[]): BucketModel[] {
    return buckets.map((bucket: BucketModel) => this.create(bucket))
  }
  static async getAll(): Promise<BucketModel[]> {
    const buckets = await BucketService.getAllBuckets()
    return this.createMany(buckets)
  }
}
