import BaseApiService from '@/core/services/BaseApiService'
import type GamePlatformModel from '@/core/models/GamePlatformModel'

export default class GameCategoryService extends BaseApiService {
  static async getAllGameCategories(): Promise<GamePlatformModel[]> {
    return await this.get('/game-categories')
  }
}
