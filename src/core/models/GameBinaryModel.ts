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
    const gameWithCamelCase = game as GameBinaryModel & {
      createdAt?: string
      updatedAt?: string
      gamePlatformsId?: number
      filesId?: number | null
    }

    super(game.created_at ?? gameWithCamelCase.createdAt ?? '', game.updated_at ?? gameWithCamelCase.updatedAt ?? '')
    this.id = game.id
    this.game_platforms_id = game.game_platforms_id ?? gameWithCamelCase.gamePlatformsId ?? game.gamePlatform?.id ?? -1
    this.gamePlatform = game.gamePlatform
    this.files_id = game.files_id ?? gameWithCamelCase.filesId ?? game.file?.id ?? null
    this.file = game.file
  }
}
