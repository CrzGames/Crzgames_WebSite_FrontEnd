import BaseModel from '@/core/models/BaseModel'
import GameServerModel from '@/core/models/GameServerModel'
import ProductCategoryModel from '@/core/models/ProductCategoryModel'
import ProductDiscountModel from '@/core/models/ProductDiscountModel'
import FileModel from '@/core/models/FileModel'
import GameModel from '@/core/models/GameModel'

interface iProduct {
  id: number
  name: string
  description: string
  price: number
  product_categories_id: number | null
  image_files_id: number
  games_id: number | null
  createdAt: string
  updatedAt: string
  game: GameModel
  imageFile?: FileModel
  gameServers?: GameServerModel[]
  productCategory?: ProductCategoryModel
  productDiscounts?: ProductDiscountModel[]
}

export default class ProductModel extends BaseModel {
  id: number
  name: string
  description: string
  price: number
  product_categories_id: number | null
  image_files_id: number
  games_id: number | null
  game?: GameModel
  imageFile?: FileModel
  gameServers?: GameServerModel[]
  productCategory?: ProductCategoryModel
  productDiscounts?: ProductDiscountModel[]

  constructor(product: iProduct) {
    super(product.createdAt, product.updatedAt)
    this.id = product.id
    this.name = product.name
    this.description = product.description
    this.price = product.price
    this.product_categories_id = product.product_categories_id
    this.image_files_id = product.image_files_id
    this.games_id = product.games_id
    this.game = product.game
    this.imageFile = product.imageFile
    this.gameServers = product.gameServers
    this.productCategory = product.productCategory
    this.productDiscounts = product.productDiscounts
  }
}
