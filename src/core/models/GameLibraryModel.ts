import BaseModel from '@/core/models/BaseModel'

export default class GameLibraryModel extends BaseModel {
  id: number
  user_id: number
  game_id: number

  constructor(game: GameLibraryModel) {
    super(game.created_at, game.updated_at)
    this.id = game.id
    this.user_id = game.user_id
    this.game_id = game.game_id
  }
}
