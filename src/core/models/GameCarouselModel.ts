import BaseModel from '@/core/models/BaseModel'
import FileModel from '@/core/models/FileModel'

export interface FileSchema {
  extnames: string[]
  size: string
}

export default class GameCarouselModel extends BaseModel {
  id: number
  title: string
  content: string | null
  button_url: string
  button_content: string
  image_files_id: number
  logo_files_id: number
  imageFile: FileModel
  logoFile: FileModel

  constructor(gameCarousel: GameCarouselModel) {
    super(gameCarousel.created_at, gameCarousel.updated_at)
    this.id = gameCarousel.id
    this.title = gameCarousel.title
    this.content = gameCarousel.content
    this.button_url = gameCarousel.button_url
    this.button_content = gameCarousel.button_content
    this.image_files_id = gameCarousel.image_files_id
    this.logo_files_id = gameCarousel.logo_files_id
    this.imageFile = gameCarousel.imageFile
    this.logoFile = gameCarousel.logoFile
  }
}
