import ProductModel from '@/core/models/ProductModel'
import GameServerModel from '@/core/models/GameServerModel'

export type CartItem = {
  product: ProductModel
  quantity: number
  gameServer?: GameServerModel | null
}
