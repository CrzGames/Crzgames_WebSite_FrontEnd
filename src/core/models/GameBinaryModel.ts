import BaseModel from '@/core/models/BaseModel'
import GamePlatformModel from '@/core/models/GamePlatformModel'
import type FileModel from '@/core/models/FileModel'

export default class GameBinaryModel extends BaseModel {
  id: number
  game_platforms_id: number
  gamePlatform: GamePlatformModel
  files_id: number | null
  file: FileModel

  constructor(game: GameBinaryModel) {
    super(game.created_at, game.updated_at)
    this.id = game.id
    this.game_platforms_id = game.game_platforms_id
    this.gamePlatform = game.gamePlatform
    this.files_id = game.files_id
    this.file = game.file
  }
}
