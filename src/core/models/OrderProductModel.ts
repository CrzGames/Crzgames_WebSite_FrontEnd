import BaseModel from '@/core/models/BaseModel'
import ProductModel from '@/core/models/ProductModel'
import OrderModel from '@/core/models/OrderModel'
import GameServerModel from '@/core/models/GameServerModel'

interface iOrderProduct {
  id: number
  orders_id: number
  products_id: number
  game_servers_id: number | null
  quantity: number
  price: number
  createdAt: string
  updatedAt: string
  order?: OrderModel
  product?: ProductModel
  gameServer?: GameServerModel
}

export default class OrderProductModel extends BaseModel {
  id: number
  orders_id: number
  products_id: number
  game_servers_id: number | null
  quantity: number
  price: number
  order?: OrderModel
  product?: ProductModel
  gameServer?: GameServerModel

  constructor(orderProduct: iOrderProduct) {
    super(orderProduct.createdAt, orderProduct.updatedAt)
    this.id = orderProduct.id
    this.orders_id = orderProduct.orders_id
    this.products_id = orderProduct.products_id
    this.game_servers_id = orderProduct.game_servers_id
    this.quantity = orderProduct.quantity
    this.price = orderProduct.price
    this.product = orderProduct.product
    this.order = orderProduct.order
    this.gameServer = orderProduct.gameServer
  }
}
