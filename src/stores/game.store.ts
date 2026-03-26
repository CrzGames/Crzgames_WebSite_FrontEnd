import { defineStore } from 'pinia'
import type {
  iGameCommand,
  iGameConfigurationCommand,
  iGameMediaCommand,
  iUpdateGameCommand,
} from '@/core/services/GameService'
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
        const normalizedGame: iGameCommand = {
          ...game,
          gameMedias: game.gameMedias.filter((media): boolean => {
            return media.pathFilename.trim().length > 0 && media.bucketName.trim().length > 0
          }),
        }

        await GameService.createGame(normalizedGame)
        notify.success('Game created successfully')
      })
    },

    async updateGame(game: iUpdateGameCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        const normalizedGame: iUpdateGameCommand = {
          ...game,
          gameMedias: game.gameMedias.filter((media): boolean => {
            return media.pathFilename.trim().length > 0 && media.bucketName.trim().length > 0
          }),
        }

        await GameService.updateGame(normalizedGame)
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
        gameMode?: string
        pegiRating?: string
        releaseDate?: string | null
        publisher?: string
        developer?: string
        upcomingGame?: boolean | null
        newGame?: boolean | null
      }

      const defaultConfiguration: iGameConfigurationCommand = {
        cpuIntel: '',
        cpuAmd: '',
        gpuNvidia: '',
        gpuAmd: '',
        ram: '',
        storage: '',
        os: '',
        internet: null,
        additionalNotes: null,
      }

      const minimalConfiguration: iGameConfigurationCommand = {
        cpuIntel: game.gameConfigurationMinimal?.cpuIntel ?? defaultConfiguration.cpuIntel,
        cpuAmd: game.gameConfigurationMinimal?.cpuAmd ?? defaultConfiguration.cpuAmd,
        gpuNvidia: game.gameConfigurationMinimal?.gpuNvidia ?? defaultConfiguration.gpuNvidia,
        gpuAmd: game.gameConfigurationMinimal?.gpuAmd ?? defaultConfiguration.gpuAmd,
        ram: game.gameConfigurationMinimal?.ram ?? defaultConfiguration.ram,
        storage: game.gameConfigurationMinimal?.storage ?? defaultConfiguration.storage,
        os: game.gameConfigurationMinimal?.os ?? defaultConfiguration.os,
        internet: game.gameConfigurationMinimal?.internet ?? defaultConfiguration.internet,
        additionalNotes: game.gameConfigurationMinimal?.additionalNotes ?? defaultConfiguration.additionalNotes,
      }

      const recommendedConfiguration: iGameConfigurationCommand = {
        cpuIntel: game.gameConfigurationRecommended?.cpuIntel ?? defaultConfiguration.cpuIntel,
        cpuAmd: game.gameConfigurationRecommended?.cpuAmd ?? defaultConfiguration.cpuAmd,
        gpuNvidia: game.gameConfigurationRecommended?.gpuNvidia ?? defaultConfiguration.gpuNvidia,
        gpuAmd: game.gameConfigurationRecommended?.gpuAmd ?? defaultConfiguration.gpuAmd,
        ram: game.gameConfigurationRecommended?.ram ?? defaultConfiguration.ram,
        storage: game.gameConfigurationRecommended?.storage ?? defaultConfiguration.storage,
        os: game.gameConfigurationRecommended?.os ?? defaultConfiguration.os,
        internet: game.gameConfigurationRecommended?.internet ?? defaultConfiguration.internet,
        additionalNotes: game.gameConfigurationRecommended?.additionalNotes ?? defaultConfiguration.additionalNotes,
      }

      const gameMedias: iGameMediaCommand[] = game.gameMedias
        .filter((media) => Boolean(media.file?.pathfilename && media.file?.bucket?.name))
        .map((media): iGameMediaCommand => {
          const pathFilename: string = media.file?.pathfilename ?? ''
          const bucketName: string = media.file?.bucket?.name ?? ''

          return {
            pathFilename,
            bucketName,
            type: media.type as iGameMediaCommand['type'],
          } as iGameMediaCommand
        })

      const rawReleaseDate: string | null = gameWithCamelCase.releaseDate ?? game.release_date ?? null
      const normalizedReleaseDate: string | null = rawReleaseDate ? rawReleaseDate.slice(0, 10) : null

      return {
        id: game.id,
        title: game.title,
        gameMode: (gameWithCamelCase.gameMode ?? game.game_mode ?? 'both') as iGameCommand['gameMode'],
        publisher: gameWithCamelCase.publisher ?? game.publisher ?? '',
        developer: gameWithCamelCase.developer ?? game.developer ?? '',
        pegiRating: (gameWithCamelCase.pegiRating ?? game.pegi_rating ?? 'PEGI 3') as iGameCommand['pegiRating'],
        releaseDate: normalizedReleaseDate,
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
        languageIds: game.languages.map((language) => language.id),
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
        gameConfigurationsMinimal: minimalConfiguration,
        gameConfigurationsRecommended: recommendedConfiguration,
        gameMedias,
      }
    },
  },
  getters: {
    games: (state): GameModel[] => state._games,
  },
})
