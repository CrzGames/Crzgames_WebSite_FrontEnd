import BaseModel from '@/core/models/BaseModel'

export default class GameCategoryModel extends BaseModel {
  id: number
  name: string

  constructor(game: GameCategoryModel) {
    super(game.created_at, game.updated_at)
    this.id = game.id
    this.name = game.name
  }
}
