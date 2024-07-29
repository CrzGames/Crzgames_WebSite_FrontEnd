import GamePlatformModel from '@/core/models/GamePlatformModel'
import GamePlatformService from '@/core/services/GamePlatformService'

export default class GamePlatformLoader {
  static createMany(gamePlatforms: GamePlatformModel[]): GamePlatformModel[] {
    return gamePlatforms.map((gamePlatform) => this.create(gamePlatform))
  }

  static create(gamePlatform: GamePlatformModel): GamePlatformModel {
    return new GamePlatformModel(gamePlatform)
  }

  static async getAll(): Promise<GamePlatformModel[]> {
    const gamePlatforms = await GamePlatformService.getAllGamePlatforms()
    return this.createMany(gamePlatforms)
  }

  // static async getGamePlatformById(id: number): Promise<GamePlatformModel> {
  //   const gamePlatform: GamePlatformModel = await GamePlatformService.getGamePlatformById(id)
  //
  //   return this.create(gamePlatform)
  // }
  //
  // static async getGamesByGamePlatformId(id: number): Promise<GamePlatformModel> {
  //   const gamePlatform: GamePlatformModel = await GamePlatformService.getGamesByGamePlatformId(id)
  //   return this.create(gamePlatform)
  // }
}
