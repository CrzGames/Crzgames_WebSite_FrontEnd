import BaseApiService from '@/core/services/BaseApiService'
import type GamePlatformModel from '@/core/models/GamePlatformModel'

export default class GamePlatformService extends BaseApiService {
  static async getAllGamePlatforms(): Promise<GamePlatformModel[]> {
    return await this.get('/game-platforms')
  }

  // static async getGamePlatformById(id: number): Promise<GamePlatformModel> {
  //   return await this.get(`/gameplatform/${id}`)
  // }
  //
  // static async getGamesByGamePlatformId(id: number): Promise<GamePlatformModel> {
  //   return await this.get(`/gameplatform/${id}/games`)
  // }
}
