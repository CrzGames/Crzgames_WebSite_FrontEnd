import GameCategoryModel from '@/core/models/GameCategoryModel'
import GameCategoryService from '@/core/services/GameCategoryService'

export default class GameCategoryLoader {
  static createMany(gameCategories: GameCategoryModel[]): GameCategoryModel[] {
    return gameCategories.map((gameCategory) => this.create(gameCategory))
  }

  static create(gameCategory: GameCategoryModel): GameCategoryModel {
    return new GameCategoryModel(gameCategory)
  }

  static async getAll(): Promise<GameCategoryModel[]> {
    const gameCategories = await GameCategoryService.getAllGameCategories()
    return this.createMany(gameCategories)
  }
}
