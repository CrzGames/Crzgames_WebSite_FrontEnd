import BaseModel from '@/core/models/BaseModel'
import ProductModel from '@/core/models/ProductModel'

interface iProductDiscount {
  id: number
  products_id: number
  currency: string
  discount_percent: number
  createdAt: string
  updatedAt: string
  product?: ProductModel
}

export default class ProductDiscountModel extends BaseModel {
  id: number
  products_id: number
  currency: string
  discount_percent: number
  product?: ProductModel

  constructor(productDiscount: iProductDiscount) {
    super(productDiscount.createdAt, productDiscount.updatedAt)
    this.id = productDiscount.id
    this.products_id = productDiscount.products_id
    this.currency = productDiscount.currency
    this.discount_percent = productDiscount.discount_percent
    this.product = productDiscount.product
  }
}
