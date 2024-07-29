import { DateTime } from 'luxon'

export type BucketAccess = {
  Grantee: {
    type: string
  }
  Permission: string
}

export default class BucketModel {
  id?: number
  name: string
  visibility?: string
  createdAt: DateTime
  updatedAt: DateTime
  totalObjects?: number
  totalSize?: number
  access?: BucketAccess[] = []

  constructor(bucket: BucketModel) {
    this.createdAt = bucket.createdAt
    this.updatedAt = bucket.updatedAt
    this.name = bucket.name
    this.visibility = bucket.visibility
    this.totalObjects = bucket.totalObjects
    this.totalSize = bucket.totalSize
    this.access = bucket.access || this.access
  }
}
