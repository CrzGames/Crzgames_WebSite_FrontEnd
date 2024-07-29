import GameModel from '@/core/models/GameModel'
import GameService from '@/core/services/GameService'
import type { iGameCommand, iUpdateGameCommand } from '@/core/services/GameService'

export default class GameLoader {
  static createMany(games: GameModel[]): GameModel[] {
    return games.map((game: GameModel) => this.create(game))
  }

  static create(game: GameModel): GameModel {
    return new GameModel(game)
  }

  static async getAll(title?: string): Promise<GameModel[]> {
    const games: GameModel[] = await GameService.getAllGames(title)
    return this.createMany(games)
  }

  static async getGameById(id: number): Promise<GameModel> {
    const game: GameModel = await GameService.getGameById(id)

    return this.create(game)
  }

  static async getGameByTitle(title: string): Promise<GameModel> {
    const game: GameModel = await GameService.getGameByTitle(title)

    return this.create(game)
  }

  static async deleteGame(gameId: number): Promise<void> {
    await GameService.deleteGame(gameId)
  }

  static async createGame(game: iGameCommand): Promise<void> {
    await GameService.createGame(game)
  }

  static async updateGame(game: iUpdateGameCommand): Promise<void> {
    await GameService.updateGame(game)
  }

  static async getPlatformByGameId(id: number): Promise<GameModel> {
    const game: GameModel = await GameService.getPlatformsByGameId(id)
    return this.create(game)
  }

  static async getBinariesByGameId(id: number): Promise<GameModel> {
    const game: GameModel = await GameService.getBinariesByGameId(id)
    return this.create(game)
  }

  static async getCategoriesByGameId(id: number): Promise<GameModel> {
    const game: GameModel = await GameService.getCategoriesByGameId(id)
    return this.create(game)
  }
}
