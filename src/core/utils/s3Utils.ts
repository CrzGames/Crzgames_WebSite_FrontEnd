import BaseApiService from '@/core/services/BaseApiService'

/**
 * Génère une URL pour accéder à un fichier S3.
 * @param {string} path - Le chemin du fichier dans le bucket S3.
 * @param {string} bucketName - Le nom du bucket S3.
 * @returns {string} L'URL complète pour accéder au fichier S3.
 */
export const getS3FileUrl = (path: string, bucketName: string) => {
  return `${BaseApiService.bucketS3ApiUrl}/${bucketName}/${path}`
}
