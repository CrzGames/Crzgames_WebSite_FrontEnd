import BaseApiService from '@/core/services/BaseApiService'
import ProductGameServerModel from '@/core/models/ProductGameServerModel'

export type ProductGameServerCommand = {
  products_id: number
  game_servers_id: number
}

export class ProductGameServerService extends BaseApiService {
  public static async getAllProductGameServers(): Promise<ProductGameServerModel[]> {
    return await this.get('/product-game-servers')
  }

  public static async createProductGameServer(
    productGameServer: ProductGameServerCommand,
  ): Promise<ProductGameServerModel> {
    return await this.post('/product-game-servers', productGameServer)
  }
}
