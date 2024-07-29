import { defineStore } from 'pinia'
import type { iGameCommand, iUpdateGameCommand } from '@/core/services/GameService'
import GameModel from '@/core/models/GameModel'
import GameLoader from '@/core/loaders/GameLoader'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'

export const useGameStore = defineStore('gameStore', {
  state: () => ({
    _games: [] as GameModel[],
  }),
  actions: {
    setGames(games: GameModel[]) {
      this._games = games
    },

    async getAllGames(title?: string): Promise<GameModel[]> {
      const games = await GameLoader.getAll(title)
      this.setGames(games)
      return games
    },

    async getGameById(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameLoader.getGameById(id)
      })
    },

    async getGameByTitle(title: string): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameLoader.getGameByTitle(title)
      })
    },

    async deleteGame(gameId: number): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameLoader.deleteGame(gameId)
        notify.success('Game deleted successfully')
      })
    },

    async createGame(game: iGameCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameLoader.createGame(game)
        notify.success('Game created successfully')
      })
    },

    async updateGame(game: iUpdateGameCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameLoader.updateGame(game)
        notify.success('Game updated successfully')
      })
    },

    async createGameBinary(game: GameModel, binary: iGameBinaryCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        const convertedGame = this.convertToUpdateGameCommand(game)
        await this.updateGame({
          ...convertedGame,
          binaries: [...convertedGame.binaries, binary],
        })
      })
    },

    async getPlatformByGameId(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameLoader.getPlatformByGameId(id)
      })
    },

    async getBinariesByGameId(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameLoader.getBinariesByGameId(id)
      })
    },

    async getCategoriesByGameId(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameLoader.getCategoriesByGameId(id)
      })
    },

    convertToUpdateGameCommand(game: GameModel): iUpdateGameCommand {
      return {
        id: game.id,
        title: game.title,
        upcomingGame: game.upcoming_game,
        newGame: game.new_game,
        trailerFilesId: game.trailer_files_id || -1,
        logoFilesId: game.logo_files_id || -1,
        pictureFileId: game.picture_files_id || -1,
        trailerPathFilename: game.trailerFile?.pathfilename || '',
        trailerBucketName: game.trailerFile?.bucket.name || '',
        picturePathFilename: game.pictureFile?.pathfilename || '',
        pictureBucketName: game.pictureFile?.bucket.name || '',
        logoPathFilename: game.logoFile?.pathfilename || '',
        logoBucketName: game.logoFile?.bucket.name || '',
        categoryIds: game.gameCategory.map((category) => category.id),
        platformIds: game.gamePlatform.map((platform) => platform.id),
        binaries: game.gameBinary.map((binary) => {
          return {
            pathfilename: binary.file?.pathfilename || '',
            bucketName: binary.file?.bucket.name || '',
            platformId: binary.game_platforms_id,
          }
        }),
        description: game.description,
      }
    },
  },
  getters: {
    games: (state): GameModel[] => state._games,
  },
})
