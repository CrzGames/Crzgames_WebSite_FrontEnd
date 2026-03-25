import BaseModel from '@/core/models/BaseModel'
import GameModel from '@/core/models/GameModel'

type iGameVersion = {
  id: number
  version: string
  is_available?: boolean
  isAvailable?: boolean
  createdAt: string
  updatedAt: string
  game: GameModel
}

export default class GameVersionModel extends BaseModel {
  id: number
  version: string
  is_available: boolean
  isAvailable: boolean
  game: GameModel

  constructor(gameVersion: iGameVersion) {
    super(gameVersion.createdAt, gameVersion.updatedAt)
    this.id = gameVersion.id
    this.version = gameVersion.version
    this.isAvailable = gameVersion.isAvailable ?? gameVersion.is_available ?? false
    this.is_available = this.isAvailable
    this.game = new GameModel(gameVersion.game)
  }
}
