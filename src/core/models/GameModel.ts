import BaseModel from '@/core/models/BaseModel'
import type GameCategoryModel from '@/core/models/GameCategoryModel'
import type GamePlatformModel from '@/core/models/GamePlatformModel'
import type GameBinaryModel from '@/core/models/GameBinaryModel'
import type FileModel from '@/core/models/FileModel'
import type GameVersionModel from '@/core/models/GameVersionModel'
import type LanguageModel from '@/core/models/LanguageModel'

export type GameConfigurationModel = {
  id: number
  type: 'minimal' | 'recommended' | string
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

export type GameMediaModel = {
  id: number
  type: 'screenshot' | 'trailer' | 'gameplay' | string
  file: FileModel | null
}

const PCPlatforms: string[] = [
  'windows',
  'linux',
  'ubuntu',
  'steam',
  'macOS',
  'microsoft-store',
  'Microsoft Store',
  'apple',
  'html5',
  'html',
]
const ConsolePlatforms: string[] = [
  'playstation',
  'playstation 5',
  'playstation 4',
  'PlayStation®5',
  'PlayStation®4',
  'xbox',
  'Xbox Series X|S',
  'Xbox One',
  'Xbox Series X',
  'Xbox Series S',
  'Xbox One X',
  'Xbox One S',
  'nintendo-switch',
  'Nintendo Switch',
]
const MobilePlatforms: string[] = ['android', 'ios']

interface iNewGame {
  id: number
  title: string
  description: string
  publisher?: string
  developer?: string
  game_mode?: string
  gameMode?: string
  pegi_rating?: string
  pegiRating?: string
  release_date?: string | null
  releaseDate?: string | null
  trailer_files_id: number | null
  trailerFile: FileModel
  picture_files_id: number | null
  pictureFile: FileModel
  logo_files_id: number | null
  logoFile: FileModel
  gameConfigurationMinimal?: Record<string, any> | null
  gameConfigurationRecommended?: Record<string, any> | null
  gameMedias?: Record<string, any>[]
  game_medias?: Record<string, any>[]
  gameCategory: GameCategoryModel[]
  gamePlatform: GamePlatformModel[]
  languages?: LanguageModel[]
  gameBinary: GameBinaryModel[]
  gameVersions: GameVersionModel[]
  upcoming_game: boolean
  new_game: boolean
  created_at: string
  updated_at: string
}

export default class GameModel extends BaseModel {
  id: number
  title: string
  description: string
  publisher: string
  developer: string
  game_mode: string
  pegi_rating: string
  release_date: string | null
  trailer_files_id: number | null
  trailerFile: FileModel
  picture_files_id: number | null
  pictureFile: FileModel
  logo_files_id: number | null
  logoFile: FileModel
  gameConfigurationMinimal: GameConfigurationModel | null
  gameConfigurationRecommended: GameConfigurationModel | null
  gameMedias: GameMediaModel[]
  gameCategory: GameCategoryModel[]
  gamePlatform: GamePlatformModel[]
  languages: LanguageModel[]
  gameBinary: GameBinaryModel[]
  gameVersions: GameVersionModel[]
  upcoming_game: boolean
  new_game: boolean

  constructor(game: iNewGame) {
    super(game.created_at, game.updated_at)
    const gameWithCamelCase = game as iNewGame & {
      trailerFilesId?: number | null
      pictureFilesId?: number | null
      logoFilesId?: number | null
      upcomingGame?: boolean
      newGame?: boolean
    }

    this.id = game.id
    this.title = game.title
    this.description = game.description
    this.publisher = game.publisher ?? ''
    this.developer = game.developer ?? ''
    this.game_mode = game.game_mode ?? game.gameMode ?? 'both'
    this.pegi_rating = game.pegi_rating ?? game.pegiRating ?? 'PEGI 3'
    this.release_date = game.release_date ?? game.releaseDate ?? null
    this.trailer_files_id = game.trailer_files_id ?? gameWithCamelCase.trailerFilesId ?? null
    this.trailerFile = game.trailerFile
    this.picture_files_id = game.picture_files_id ?? gameWithCamelCase.pictureFilesId ?? null
    this.pictureFile = game.pictureFile
    this.logo_files_id = game.logo_files_id ?? gameWithCamelCase.logoFilesId ?? null
    this.logoFile = game.logoFile
    this.gameConfigurationMinimal = this.normalizeConfiguration(game.gameConfigurationMinimal)
    this.gameConfigurationRecommended = this.normalizeConfiguration(game.gameConfigurationRecommended)
    this.gameMedias = this.normalizeMedias(game.gameMedias ?? game.game_medias ?? [])
    this.gameCategory = game.gameCategory
    this.gamePlatform = game.gamePlatform
    this.languages = game.languages ?? []
    this.gameBinary = game.gameBinary
    this.gameVersions = game.gameVersions
    this.upcoming_game = Boolean(game.upcoming_game ?? gameWithCamelCase.upcomingGame)
    this.new_game = Boolean(game.new_game ?? gameWithCamelCase.newGame)
  }

  private normalizeConfiguration(configuration?: Record<string, any> | null): GameConfigurationModel | null {
    if (!configuration) {
      return null
    }

    return {
      id: Number(configuration.id ?? 0),
      type: configuration.type ?? 'minimal',
      cpuIntel: configuration.cpuIntel ?? configuration.cpu_intel ?? '',
      cpuAmd: configuration.cpuAmd ?? configuration.cpu_amd ?? '',
      gpuNvidia: configuration.gpuNvidia ?? configuration.gpu_nvidia ?? '',
      gpuAmd: configuration.gpuAmd ?? configuration.gpu_amd ?? '',
      ram: configuration.ram ?? '',
      storage: configuration.storage ?? '',
      os: configuration.os ?? '',
      internet:
        configuration.internet === undefined || configuration.internet === null
          ? null
          : Boolean(configuration.internet),
      additionalNotes: configuration.additionalNotes ?? configuration.additional_notes ?? null,
    } as GameConfigurationModel
  }

  private normalizeMedias(medias: Record<string, any>[]): GameMediaModel[] {
    return medias.map((media: Record<string, any>): GameMediaModel => {
      return {
        id: Number(media.id ?? 0),
        type: media.type ?? 'screenshot',
        file: media.file ?? null,
      } as GameMediaModel
    })
  }

  get isPC(): boolean {
    return this.gamePlatform.some((platform) =>
      PCPlatforms.map((p) => p.toLowerCase()).includes(platform.name.toLowerCase()),
    )
  }

  get isConsole(): boolean {
    return this.gamePlatform.some((platform) =>
      ConsolePlatforms.map((p) => p.toLowerCase()).includes(platform.name.toLowerCase()),
    )
  }

  get isMobile(): boolean {
    return this.gamePlatform.some((platform) =>
      MobilePlatforms.map((p) => p.toLowerCase()).includes(platform.name.toLowerCase()),
    )
  }
}
