import { defineStore } from 'pinia'
import type { iGameCommand, iUpdateGameCommand } from '@/core/services/GameService'
import GameModel from '@/core/models/GameModel'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'
import GameService from '@/core/services/GameService'

export const useGameStore = defineStore('gameStore', {
  state: () => ({
    _games: [] as GameModel[],
  }),
  actions: {
    setGames(games: GameModel[]) {
      this._games = games
    },

    async getAllGames(title?: string): Promise<GameModel[]> {
      const games = await GameService.getAllGames(title)
      this.setGames(games)
      return games
    },

    async getGameById(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameService.getGameById(id)
      })
    },

    async getGameByTitle(title: string): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameService.getGameByTitle(title)
      })
    },

    async deleteGame(gameId: number): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameService.deleteGame(gameId)
        notify.success('Game deleted successfully')
      })
    },

    async createGame(game: iGameCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameService.createGame(game)
        notify.success('Game created successfully')
      })
    },

    async updateGame(game: iUpdateGameCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await GameService.updateGame(game)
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
        return await GameService.getPlatformByGameId(id)
      })
    },

    async getBinariesByGameId(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameService.getBinariesByGameId(id)
      })
    },

    async getCategoriesByGameId(id: number): Promise<GameModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await GameService.getCategoriesByGameId(id)
      })
    },

    convertToUpdateGameCommand(game: GameModel): iUpdateGameCommand {
      const gameWithCamelCase = game as GameModel & {
        trailerFilesId?: number | null
        logoFilesId?: number | null
        pictureFilesId?: number | null
        upcomingGame?: boolean | null
        newGame?: boolean | null
      }

      return {
        id: game.id,
        title: game.title,
        upcomingGame: gameWithCamelCase.upcomingGame ?? game.upcoming_game,
        newGame: gameWithCamelCase.newGame ?? game.new_game,
        trailerFilesId: game.trailer_files_id ?? gameWithCamelCase.trailerFilesId ?? -1,
        logoFilesId: game.logo_files_id ?? gameWithCamelCase.logoFilesId ?? -1,
        pictureFileId: game.picture_files_id ?? gameWithCamelCase.pictureFilesId ?? -1,
        trailerPathFilename: game.trailerFile?.pathfilename || '',
        trailerBucketName: game.trailerFile?.bucket.name || '',
        picturePathFilename: game.pictureFile?.pathfilename || '',
        pictureBucketName: game.pictureFile?.bucket.name || '',
        logoPathFilename: game.logoFile?.pathfilename || '',
        logoBucketName: game.logoFile?.bucket.name || '',
        categoryIds: game.gameCategory.map((category) => category.id),
        platformIds: game.gamePlatform.map((platform) => platform.id),
        binaries: game.gameBinary.map((binary) => {
          const binaryWithCamelCase = binary as typeof binary & {
            gamePlatformsId?: number | null
          }
          const platformId: number =
            binary.game_platforms_id ?? binaryWithCamelCase.gamePlatformsId ?? binary.gamePlatform?.id ?? -1

          return {
            pathfilename: binary.file?.pathfilename || '',
            bucketName: binary.file?.bucket.name || '',
            platformId,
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
