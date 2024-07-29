import GameModel from '@/core/models/GameModel'
import GameLibraryService from '@/core/services/GameLibraryService'
import type { iGameLibraryCommand } from '@/core/services/GameLibraryService'
import GameLibraryModel from '@/core/models/GameLibraryModel'
import GameLoader from '@/core/loaders/GameLoader'

export default class GameLibraryLoader {
  static createMany(gamesLibraries: GameLibraryModel[]): GameLibraryModel[] {
    return gamesLibraries.map((gameLibrary: GameLibraryModel) => this.create(gameLibrary))
  }

  static create(gameLibrary: GameLibraryModel): GameLibraryModel {
    return new GameLibraryModel(gameLibrary)
  }

  static async getAllUsersGamesLibrariesByUserId(userId: number, title?: string): Promise<GameModel[]> {
    const games: GameModel[] = await GameLibraryService.getAllUsersGamesLibrariesByUserId(userId, title)
    return GameLoader.createMany(games)
  }

  static async addGameToUserLibrary(gameLibraryCommand: iGameLibraryCommand): Promise<GameLibraryModel> {
    const gameLibrary: GameLibraryModel = await GameLibraryService.addGameToUserLibrary(gameLibraryCommand)
    return this.create(gameLibrary)
  }
}
