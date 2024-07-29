import BaseApiService from '@/core/services/BaseApiService'
import OrderModel from '@/core/models/OrderModel'

export type OrderCommand = {
  users_id: number
  currency: string
  status_order: string
}

export class OrderService extends BaseApiService {
  static async createOrder(orderCommand: OrderCommand): Promise<OrderModel> {
    return await this.post(`/orders`, orderCommand)
  }

  static async updateOrder(id: number, orderCommand: OrderCommand): Promise<OrderModel> {
    return await this.put(`/orders/${id}`, orderCommand)
  }

  static async deleteOrder(id: number): Promise<void> {
    await this.delete(`/orders/${id}`)
  }

  static async getAllOrdersByUserId(users_id: number): Promise<OrderModel[]> {
    return await this.get(`/orders/user/${users_id}`)
  }

  static async getOrderById(id: number): Promise<OrderModel> {
    return await this.get(`/orders/${id}`)
  }
}
