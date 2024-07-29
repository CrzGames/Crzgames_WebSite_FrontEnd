import GameCarouselService from '@/core/services/GameCarouselService'
import GameCarouselModel from '@/core/models/GameCarouselModel'
import type { iGameCarouselCommand, iUpdateGameCarouselCommand } from '@/core/services/GameCarouselService'

export default class GameCarouselLoader {
  static async getAll(): Promise<GameCarouselModel[]> {
    const carousels = await GameCarouselService.getAllCarousels()
    return carousels.map((carousel: GameCarouselModel) => new GameCarouselModel(carousel))
  }

  static async getById(id: number): Promise<GameCarouselModel> {
    const carousel = await GameCarouselService.getCarouselById(id)
    return new GameCarouselModel(carousel)
  }

  static async createCarousel(carousel: iGameCarouselCommand): Promise<void> {
    await GameCarouselService.createCarousel(carousel)
  }

  static async updateCarousel(id: number, carousel: iUpdateGameCarouselCommand): Promise<void> {
    await GameCarouselService.updateCarousel(id, carousel)
  }

  static async deleteCarousel(id: number): Promise<void> {
    await GameCarouselService.deleteCarousel(id)
  }
}
