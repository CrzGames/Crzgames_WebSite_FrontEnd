import BaseApiService from '@/core/services/BaseApiService'
import GameCarouselModel from '@/core/models/GameCarouselModel'

export interface iGameCarouselCommand {
  title: string
  content?: string | null
  button_url: string
  button_content: string
  imagePathFilename: string
  imageBucketName: string
  logoBucketName: string
  logoPathFilename: string
}

export interface iUpdateGameCarouselCommand extends iGameCarouselCommand {
  imageFilesId: number | null
  logoFilesId: number | null
}

export default class GameCarouselService extends BaseApiService {
  static async getAllCarousels(): Promise<GameCarouselModel[]> {
    return await this.get('/carousels')
  }

  static async getCarouselById(id: number): Promise<GameCarouselModel> {
    return await this.get(`/carousel/${id}`)
  }

  static async createCarousel(carousel: iGameCarouselCommand): Promise<void> {
    await this.post('/carousel', carousel)
  }

  static async updateCarousel(id: number, carousel: iUpdateGameCarouselCommand): Promise<void> {
    await this.put(`/carousel/${id}`, carousel)
  }

  static async deleteCarousel(id: number): Promise<void> {
    await this.delete(`/carousel/${id}`)
  }
}
