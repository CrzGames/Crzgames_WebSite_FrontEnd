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
    super(gameChangeLog.created_at, gameChangeLog.updated_at)
    this.id = gameChangeLog.id
    this.games_id = gameChangeLog.games_id
    this.game = gameChangeLog.game
    this.version = gameChangeLog.version
    this.release_date = gameChangeLog.release_date
    this.content = gameChangeLog.content
  }
}
