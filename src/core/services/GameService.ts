import BaseApiService from '@/core/services/BaseApiService'
import GameModel from '@/core/models/GameModel'
import type { iGameBinaryCommand } from '@/core/services/GameBinaryService'

export type GameMode = 'solo' | 'multiplayer' | 'both'
export type PegiRating = 'PEGI 3' | 'PEGI 7' | 'PEGI 12' | 'PEGI 16' | 'PEGI 18'
export type GameMediaType = 'screenshot' | 'trailer' | 'gameplay'

export interface iGameConfigurationCommand {
  cpuIntel: string
  cpuAmd: string
  gpuNvidia: string
  gpuAmd: string
  ram: string
  storage: string
  os: string
  internet: boolean | null
  additionalNotes: string | null
}

export interface iGameMediaCommand {
  pathFilename: string
  bucketName: string
  type: GameMediaType
}

export interface iGameCommand {
  title: string
  gameMode: GameMode
  publisher: string
  developer: string
  pegiRating: PegiRating
  releaseDate: string | null
  upcomingGame: boolean
  newGame: boolean
  trailerPathFilename: string
  trailerBucketName: string
  picturePathFilename: string
  pictureBucketName: string
  logoPathFilename: string
  logoBucketName: string
  categoryIds: number[]
  platformIds: number[]
  languageIds: number[]
  binaries: iGameBinaryCommand[]
  description: string
  gameConfigurationsMinimal: iGameConfigurationCommand
  gameConfigurationsRecommended: iGameConfigurationCommand
  gameMedias: iGameMediaCommand[]
}

export interface iUpdateGameCommand extends iGameCommand {
  id: number
  trailerFilesId: number
  logoFilesId: number
  pictureFileId: number
}
export default class GameService extends BaseApiService {
  static async getAllGames(title?: string): Promise<GameModel[]> {
    return await this.get('/games' + (title ? `?title=${title}` : ''))
  }

  static async getGameById(id: number): Promise<GameModel> {
    return await this.get(`/game/${id}`)
  }

  static async getGameByTitle(title: string): Promise<GameModel> {
    return await this.get('/game' + (title ? `?title=${title}` : ''))
  }

  static async deleteGame(gameId: number): Promise<void> {
    await this.delete(`/game/${gameId}`)
  }

  static async createGame(game: iGameCommand): Promise<void> {
    await this.post('/game', game)
  }

  static async updateGame(game: iUpdateGameCommand): Promise<void> {
    await this.put(`/game/${game.id}`, game)
  }

  static async getPlatformsByGameId(id: number): Promise<GameModel> {
    return await this.get(`/game/${id}/platforms`)
  }

  static async getBinariesByGameId(id: number): Promise<GameModel> {
    return await this.get(`/game/${id}/binaries`)
  }

  static async getCategoriesByGameId(id: number): Promise<GameModel> {
    return await this.get(`/game/${id}/categories`)
  }
}
