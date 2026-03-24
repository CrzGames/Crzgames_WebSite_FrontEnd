import { defineStore } from 'pinia'
import GameCarouselModel from '@/core/models/GameCarouselModel'
import { useAppStore } from '@/stores/app.store'

import type { iUpdateGameCarouselCommand, iGameCarouselCommand } from '@/core/services/GameCarouselService'
import { getS3FileUrl } from '@/core/utils/s3Utils'
import GameCarouselService from '@/core/services/GameCarouselService'

export type tCarouselItem = {
  imageUrl: string | null
  title?: string | null
  content?: string | null
  button_content?: string | null
  button_url?: string | null
}

export interface iGameCarouselFormCommand {
  id: number
  title: string
  content?: string | null
  button_url: string
  button_content: string
  imagePathFilename: string
  imageBucketName: string
  logoBucketName: string
  logoPathFilename: string
  imageFilesId?: number | null
  logoFilesId?: number | null
}

type tCarouselApiShape = Partial<{
  buttonUrl: string | null
  buttonContent: string | null
  imageFilesId: number | null
  logoFilesId: number | null
}>

const normalizeCarouselToFormCommand: (carousel: GameCarouselModel) => iGameCarouselFormCommand = (
  carousel: GameCarouselModel,
): iGameCarouselFormCommand => {
  const normalizedCarousel: GameCarouselModel & tCarouselApiShape = carousel as GameCarouselModel & tCarouselApiShape

  return {
    id: normalizedCarousel.id,
    title: normalizedCarousel.title,
    content: normalizedCarousel.content,
    button_url: normalizedCarousel.button_url ?? normalizedCarousel.buttonUrl ?? '',
    button_content: normalizedCarousel.button_content ?? normalizedCarousel.buttonContent ?? '',
    imagePathFilename: normalizedCarousel.imageFile?.pathfilename || '',
    imageBucketName: normalizedCarousel.imageFile?.bucket?.name || '',
    logoBucketName: normalizedCarousel.logoFile?.bucket?.name || '',
    logoPathFilename: normalizedCarousel.logoFile?.pathfilename || '',
    imageFilesId: normalizedCarousel.image_files_id ?? normalizedCarousel.imageFilesId ?? null,
    logoFilesId: normalizedCarousel.logo_files_id ?? normalizedCarousel.logoFilesId ?? null,
  }
}

export const useGameCarouselStore = defineStore('gameCarouselStore', {
  state: () => ({
    _carousels: [] as GameCarouselModel[],
    _carouselFormCommands: [] as iGameCarouselFormCommand[],
  }),
  actions: {
    setCarousels(carousels: GameCarouselModel[]) {
      this._carousels = carousels
    },

    setCarouselFormCommands(carouselFormCommands: iGameCarouselFormCommand[]) {
      this._carouselFormCommands = carouselFormCommands
    },

    removeLocalCarousel(index: number) {
      if (index !== -1) {
        this.setCarouselFormCommands([
          ...this._carouselFormCommands.slice(0, index),
          ...this._carouselFormCommands.slice(index + 1),
        ])
      }
    },
    addLocalCarousel(newCarouselCommand: iGameCarouselFormCommand) {
      this.setCarouselFormCommands([...this._carouselFormCommands, newCarouselCommand])
    },
    updateLocalCarousel(updatedCarouselCommand: iGameCarouselFormCommand, index: number) {
      if (index !== -1) {
        this.setCarouselFormCommands([
          ...this._carouselFormCommands.slice(0, index),
          updatedCarouselCommand,
          ...this._carouselFormCommands.slice(index + 1),
        ])
      }
    },

    async getAllCarousels(): Promise<GameCarouselModel[]> {
      return await useAppStore().execWithPending(async () => {
        const carousels = await GameCarouselService.getAllCarousels()
        this.setCarousels(carousels)
        const carouselFormCommands: iGameCarouselFormCommand[] = carousels.map(normalizeCarouselToFormCommand)
        this.setCarouselFormCommands(carouselFormCommands)
        return carousels
      })
    },

    async getCarouselById(id: number): Promise<GameCarouselModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameCarouselService.getCarouselById(id)
      })
    },

    async createCarousel(carousel: iGameCarouselCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameCarouselService.createCarousel(carousel)
      })
    },

    async updateCarousel(id: number, carousel: iUpdateGameCarouselCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameCarouselService.updateCarousel(id, carousel)
      })
    },

    async deleteCarousel(id: number): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameCarouselService.deleteCarousel(id)
      })
    },
  },
  getters: {
    carousels: (state): GameCarouselModel[] => state._carousels,
    carouselFormCommands: (state): iGameCarouselFormCommand[] => state._carouselFormCommands,
    carouselItems(): tCarouselItem[] {
      return this._carouselFormCommands.map((carousel) => {
        return {
          imageUrl: getS3FileUrl(carousel.imagePathFilename, carousel.imageBucketName),
          title: carousel.title,
          content: carousel.content,
          button_content: carousel.button_content,
          button_url: carousel.button_url,
        }
      })
    },
  },
})
