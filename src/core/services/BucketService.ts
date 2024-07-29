import BucketModel from '@/core/models/BucketModel'
import BaseApiService from '@/core/services/BaseApiService'

export default class BucketService extends BaseApiService {
  static async getAllBuckets(): Promise<BucketModel[]> {
    return await this.get('/cloud-storage-s3/buckets')
  }
}
