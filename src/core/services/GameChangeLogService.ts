import BaseApiService from '@/core/services/BaseApiService'
import GameChangeLogModel from '@/core/models/GameChangeLogModel'

export interface iGameChangeLogCommand {
  games_id: number
  version: string
  content: string
}

export interface iUpdateGameChangeLogCommand extends iGameChangeLogCommand {
  id: number
}

export default class GameChangeLogService extends BaseApiService {
  static async getAll(): Promise<GameChangeLogModel[]> {
    return await this.get('/game-change-logs')
  }

  static async getById(id: number): Promise<GameChangeLogModel> {
    return await this.get(`/game-change-log/${id}`)
  }

  static async getByGameId(gameId: number): Promise<GameChangeLogModel[]> {
    return await this.get(`/game-change-logs/game/${gameId}`)
  }
  static async getByGameTitle(gameTitle: string): Promise<GameChangeLogModel[]> {
    return await this.get(`/game-change-logs/game-title/${gameTitle}`)
  }

  static async createChangeLog(changeLog: iGameChangeLogCommand): Promise<GameChangeLogModel> {
    return await this.post('/game-change-log', changeLog)
  }

  static async updateChangeLog(id: number, changeLog: iUpdateGameChangeLogCommand): Promise<void> {
    await this.put(`/game-change-log/${id}`, changeLog)
  }

  static async deleteChangeLog(id: number): Promise<void> {
    await this.delete(`/game-change-log/${id}`)
  }
}
