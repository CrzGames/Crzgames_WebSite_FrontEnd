import BaseApiService from '@/core/services/BaseApiService'
import GameModel from '@/core/models/GameModel'
import GameLibraryModel from '@/core/models/GameLibraryModel'

export interface iGameLibraryCommand {
  userId: number
  gameId: number
}

export default class GameLibraryService extends BaseApiService {
  static async getAllUsersGamesLibrariesByUserId(userId: number, title?: string): Promise<GameModel[]> {
    return await this.get(`/user-game-libraries/${userId}` + (title ? `?title=${title}` : ''))
  }

  static async addGameToUserLibrary(gameLibrary: iGameLibraryCommand): Promise<GameLibraryModel> {
    return await this.post('/user-game-libraries', gameLibrary)
  }
}
