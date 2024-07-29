import BaseModel from '@/core/models/BaseModel'
import ProductModel from '@/core/models/ProductModel'
import GameServerModel from '@/core/models/GameServerModel'

interface iProductGameServer {
  id: number
  products_id: number
  game_servers_id: number
  createdAt: string
  updatedAt: string
  product?: ProductModel
  gameServer?: GameServerModel
}

export default class ProductGameServerModel extends BaseModel {
  id: number
  products_id: number
  game_servers_id: number
  product?: ProductModel
  gameServer?: GameServerModel

  constructor(productGameServer: iProductGameServer) {
    super(productGameServer.createdAt, productGameServer.updatedAt)
    this.id = productGameServer.id
    this.products_id = productGameServer.products_id
    this.game_servers_id = productGameServer.game_servers_id
    this.product = productGameServer.product
    this.gameServer = productGameServer.gameServer
  }
}
