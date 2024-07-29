import BaseModel from '@/core/models/BaseModel'
import BucketModel from '@/core/models/BucketModel'

export default class FileModel extends BaseModel {
  id: number
  pathfilename: string
  url: string
  bucket_id: number
  bucket: BucketModel

  constructor(file: FileModel) {
    super(file.created_at, file.updated_at)
    this.id = file.id
    this.pathfilename = file.pathfilename
    this.url = file.url
    this.bucket_id = file.bucket_id
    this.bucket = file.bucket
  }
}
