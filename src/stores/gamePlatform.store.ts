import type GamePlatformModel from '@/core/models/GamePlatformModel'
import { defineStore } from 'pinia'
import { useAppStore } from '@/stores/app.store'
import GamePlatformLoader from '@/core/loaders/GamePlatformLoader'

export const useGamePlatformStore = defineStore('gamePlatformStore', {
  state: () => ({
    _gamePlatforms: [] as GamePlatformModel[],
  }),
  actions: {
    setGamePlatforms(gamePlatforms: GamePlatformModel[]) {
      this._gamePlatforms = gamePlatforms
    },

    async getAllGamePlatforms(): Promise<GamePlatformModel[]> {
      return await useAppStore().execWithPending(async () => {
        const gamePlatforms: GamePlatformModel[] = await GamePlatformLoader.getAll()
        this.setGamePlatforms(gamePlatforms)
        return gamePlatforms
      })
    },
  },
})
