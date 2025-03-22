import { defineStore } from 'pinia'
import type GameCategoryModel from '@/core/models/GameCategoryModel'
import { useAppStore } from '@/stores/app.store'
import GameCategoryService from '../core/services/GameCategoryService'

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
        const gameCategories = await GameCategoryService.getAllGameCategories()
        this.setGameCategories(gameCategories)
        return gameCategories
      })
    },
  },
})
