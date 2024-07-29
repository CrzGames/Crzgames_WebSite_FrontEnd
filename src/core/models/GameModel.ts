import BaseModel from '@/core/models/BaseModel'
import type GameCategoryModel from '@/core/models/GameCategoryModel'
import type GamePlatformModel from '@/core/models/GamePlatformModel'
import type GameBinaryModel from '@/core/models/GameBinaryModel'
import type FileModel from '@/core/models/FileModel'
import type GameVersionModel from '@/core/models/GameVersionModel'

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
  trailer_files_id: number | null
  trailerFile: FileModel
  picture_files_id: number | null
  pictureFile: FileModel
  logo_files_id: number | null
  logoFile: FileModel
  gameCategory: GameCategoryModel[]
  gamePlatform: GamePlatformModel[]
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
  trailer_files_id: number | null
  trailerFile: FileModel
  picture_files_id: number | null
  pictureFile: FileModel
  logo_files_id: number | null
  logoFile: FileModel
  gameCategory: GameCategoryModel[]
  gamePlatform: GamePlatformModel[]
  gameBinary: GameBinaryModel[]
  gameVersions: GameVersionModel[]
  upcoming_game: boolean
  new_game: boolean

  constructor(game: iNewGame) {
    super(game.created_at, game.updated_at)
    this.id = game.id
    this.title = game.title
    this.description = game.description
    this.trailer_files_id = game.trailer_files_id
    this.trailerFile = game.trailerFile
    this.picture_files_id = game.picture_files_id
    this.pictureFile = game.pictureFile
    this.logo_files_id = game.logo_files_id
    this.logoFile = game.logoFile
    this.gameCategory = game.gameCategory
    this.gamePlatform = game.gamePlatform
    this.gameBinary = game.gameBinary
    this.gameVersions = game.gameVersions
    this.upcoming_game = Boolean(game.upcoming_game)
    this.new_game = Boolean(game.new_game)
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
