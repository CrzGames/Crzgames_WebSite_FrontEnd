import BaseApiService from '@/core/services/BaseApiService'

export const getS3FileUrl = (path: string, bucketName: string) => {
  return `${BaseApiService.bucketS3ApiUrl}/${bucketName}/${path}`
}
