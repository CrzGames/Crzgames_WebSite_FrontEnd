import BaseModel from '@/core/models/BaseModel'
import type GameModel from '@/core/models/GameModel'

export default class GameChangeLogModel extends BaseModel {
  id: number
  games_id: number
  game: GameModel
  version: string
  release_date: string // ou Date selon la façon dont vous gérez les dates
  content: string

  constructor(gameChangeLog: GameChangeLogModel) {
    const gameChangeLogWithCamelCase = gameChangeLog as GameChangeLogModel & {
      gamesId?: number
      releaseDate?: string
      createdAt?: string
      updatedAt?: string
    }

    super(
      gameChangeLog.created_at ?? gameChangeLogWithCamelCase.createdAt ?? '',
      gameChangeLog.updated_at ?? gameChangeLogWithCamelCase.updatedAt ?? '',
    )
    this.id = gameChangeLog.id
    this.games_id = gameChangeLog.games_id ?? gameChangeLogWithCamelCase.gamesId ?? 0
    this.game = gameChangeLog.game
    this.version = gameChangeLog.version
    this.release_date = gameChangeLog.release_date ?? gameChangeLogWithCamelCase.releaseDate ?? ''
    this.content = gameChangeLog.content
  }
}
