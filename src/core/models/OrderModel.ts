import BaseModel from './BaseModel'
import UserModel from '@/core/models/UserModel'

interface iOrder {
  id: number
  users_id: number
  currency: string
  status_order: 'Paid' | 'Canceled' | 'Failed'
  total_price: number
  user: UserModel
  createdAt: string
  updatedAt: string
}

export default class OrderModel extends BaseModel {
  id: number
  users_id: number
  currency: string
  status_order: 'Paid' | 'Canceled' | 'Failed'
  total_price: number
  user: UserModel

  constructor(order: iOrder) {
    super(order.createdAt, order.updatedAt)
    this.id = order.id
    this.users_id = order.users_id
    this.currency = order.currency
    this.status_order = order.status_order
    this.total_price = order.total_price
    this.user = order.user
  }
}
