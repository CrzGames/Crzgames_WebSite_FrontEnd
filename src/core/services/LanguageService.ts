import BaseApiService from '@/core/services/BaseApiService'
import type LanguageModel from '@/core/models/LanguageModel'

export default class LanguageService extends BaseApiService {
  static async getAllLanguages(): Promise<LanguageModel[]> {
    return await this.get('/languages')
  }
}
