import { defineStore } from 'pinia'
import type GameCategoryModel from '@/core/models/GameCategoryModel'
import { useAppStore } from '@/stores/app.store'
import GameCategoryLoader from '@/core/loaders/gameCategoryLoader'

export const useGameCategoryStore = defineStore('gameCategoryStore', {
  state: () => ({
    _gameCategories: [] as GameCategoryModel[],
  }),
  actions: {
    setGameCategories(gameCategories: GameCategoryModel[]) {
      this._gameCategories = gameCategories
    },

    async getAllGameCategories(): Promise<GameCategoryModel[]> {
      return await useAppStore().execWithPending(async () => {
        const gameCategories = await GameCategoryLoader.getAll()
        this.setGameCategories(gameCategories)
        return gameCategories
      })
    },
  },
})
