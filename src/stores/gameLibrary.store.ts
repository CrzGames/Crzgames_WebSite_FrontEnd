import { defineStore } from 'pinia'
import type { iGameLibraryCommand } from '@/core/services/GameLibraryService'
import GameModel from '@/core/models/GameModel'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import { useAuthStore } from '@/stores/auth.store'
import GameLibraryLoader from '@/core/loaders/GameLibraryLoader'
import router from '@/router'

export const useGameLibraryStore = defineStore('gameLibraryStore', {
  state: () => ({
    _libraryGames: [] as GameModel[],
  }),
  actions: {
    setLibraryGames(games: GameModel[]) {
      this._libraryGames = games
    },

    userHasGame(gameId: number): boolean {
      return this._libraryGames.some((game) => game.id === gameId)
    },

    async getLibraryGames(title?: string): Promise<GameModel[]> {
      const userId = useAuthStore().user?.id
      if (!userId) return []
      const games = await GameLibraryLoader.getAllUsersGamesLibrariesByUserId(userId, title)
      this.setLibraryGames(games)
      return games
    },

    async addGameToUserLibrary(gameId: number): Promise<void> {
      await useAppStore().execWithPending(async () => {
        const userId = useAuthStore().user?.id
        if (!userId) {
          notify.error('You must be logged in to add a game to your library')
          return
        }
        const gameLibraryCommand: iGameLibraryCommand = {
          userId,
          gameId,
        }
        await GameLibraryLoader.addGameToUserLibrary(gameLibraryCommand)
        notify.success('Game added to library successfully')
        await router.push({ name: 'library' })
      })
    },
  },
  getters: {
    libraryGames: (state): GameModel[] => state._libraryGames,
  },
})
