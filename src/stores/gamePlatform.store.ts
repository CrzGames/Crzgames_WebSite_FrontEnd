import type GamePlatformModel from '@/core/models/GamePlatformModel'
import { defineStore } from 'pinia'
import { useAppStore } from '@/stores/app.store'
import GamePlatformService from '../core/services/GamePlatformService'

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
        const gamePlatforms: GamePlatformModel[] = await GamePlatformService.getAllGamePlatforms()
        this.setGamePlatforms(gamePlatforms)
        return gamePlatforms
      })
    },
  },
})
