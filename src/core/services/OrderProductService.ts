import BaseApiService from '@/core/services/BaseApiService'
import OrderProductModel from '@/core/models/OrderProductModel'

export type ProductOrderCommand = {
  orders_id: number
  products_id: number
  quantity: number
  game_servers_id?: number
}

export class OrderProductService extends BaseApiService {
  static async createProductOrder(productOrderCommand: ProductOrderCommand): Promise<OrderProductModel> {
    return await this.post(`/order-products`, productOrderCommand)
  }

  static async updateProductOrder(id: number, productOrderCommand: ProductOrderCommand): Promise<OrderProductModel> {
    return await this.put(`/order-products/${id}`, productOrderCommand)
  }

  static async deleteProductOrder(id: number): Promise<void> {
    await this.delete(`/order-products/${id}`)
  }

  static async getAllProductOrdersByOrderId(orders_id: number): Promise<OrderProductModel[]> {
    return await this.get(`/order-products/order/${orders_id}`)
  }
}
