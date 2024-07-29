import GameChangeLogService from '@/core/services/GameChangeLogService'
import type { iGameChangeLogCommand, iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import GameChangeLogModel from '@/core/models/GameChangeLogModel'
import GameLoader from '@/core/loaders/GameLoader'

export default class GameChangeLogLoader {
  static createMany(gameChangeLogs: GameChangeLogModel[]): GameChangeLogModel[] {
    return gameChangeLogs.map((gameChangeLog) => this.create(gameChangeLog))
  }

  static create(gameChangeLog: GameChangeLogModel): GameChangeLogModel {
    return new GameChangeLogModel({
      ...gameChangeLog,
      game: GameLoader.create(gameChangeLog.game),
    })
  }

  static async getAll(): Promise<GameChangeLogModel[]> {
    const gameChangeLogs = await GameChangeLogService.getAll()
    return this.createMany(gameChangeLogs)
  }

  static async getById(id: number): Promise<GameChangeLogModel> {
    return await GameChangeLogService.getById(id)
  }

  static async getByGameId(gameId: number): Promise<GameChangeLogModel[]> {
    const gameChangeLogs = await GameChangeLogService.getByGameId(gameId)
    return this.createMany(gameChangeLogs)
  }

  static async getByGameTitle(gameTitle: string): Promise<GameChangeLogModel[]> {
    const gameChangeLogs = await GameChangeLogService.getByGameTitle(gameTitle)
    return this.createMany(gameChangeLogs)
  }

  static async createChangeLog(changeLog: iGameChangeLogCommand): Promise<GameChangeLogModel> {
    return await GameChangeLogService.createChangeLog(changeLog)
  }

  static async updateChangeLog(id: number, changeLog: iUpdateGameChangeLogCommand): Promise<void> {
    await GameChangeLogService.updateChangeLog(id, changeLog)
  }

  static async deleteChangeLog(id: number): Promise<void> {
    await GameChangeLogService.deleteChangeLog(id)
  }
}
