import BaseApiService from '@/core/services/BaseApiService'
import GameVersionModel from '@/core/models/GameVersionModel'

export type GameVersionCommand = {
  version?: string
  is_available?: boolean
}

export class GameVersionService extends BaseApiService {
  static async getLatestAvailableVersion(gameId: number): Promise<GameVersionModel> {
    return await this.get(`/games/${gameId}/version-latest`)
  }

  static async createGameVersion(gameId: number, gameVersionCommand: GameVersionCommand): Promise<GameVersionModel> {
    return await this.post(`/games/${gameId}/versions`, gameVersionCommand)
  }

  static async getAllGameVersions(): Promise<GameVersionModel[]> {
    return await this.get(`/games/versions`)
  }

  static async getAllGameVersionsById(gameId: number): Promise<GameVersionModel[]> {
    return await this.get(`/games/${gameId}/versions`)
  }

  static async getGameVersion(gameId: number, gameVersionId: number): Promise<GameVersionModel> {
    return await this.get(`/games/${gameId}/versions/${gameVersionId}`)
  }

  static async updateGameVersion(
    gameId: number,
    gameVersionId: number,
    gameVersionCommand: GameVersionCommand,
  ): Promise<GameVersionModel> {
    return await this.put(`/games/${gameId}/versions/${gameVersionId}`, gameVersionCommand)
  }

  static async deleteGameVersion(gameId: number, gameVersionId: number): Promise<void> {
    await this.delete(`/games/${gameId}/versions/${gameVersionId}`)
  }
}
