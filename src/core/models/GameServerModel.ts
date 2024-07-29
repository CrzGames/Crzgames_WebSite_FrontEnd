import BaseModel from '@/core/models/BaseModel'
import ProductModel from '@/core/models/ProductModel'

interface iGameServer {
  id: number
  name: string
  region: string | null
  createdAt: string
  updatedAt: string
  products?: ProductModel[]
}

export default class GameServerModel extends BaseModel {
  id: number
  name: string
  region: string | null
  products?: ProductModel[]

  constructor(gameServer: iGameServer) {
    super(gameServer.createdAt, gameServer.updatedAt)
    this.id = gameServer.id
    this.name = gameServer.name
    this.region = gameServer.region
    this.products = gameServer.products
  }
}
