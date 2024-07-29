import BaseModel from '@/core/models/BaseModel'
import ProductModel from '@/core/models/ProductModel'

interface iProductCategory {
  id: number
  name: string
  createdAt: string
  updatedAt: string
  products?: ProductModel[]
}

export default class ProductCategoryModel extends BaseModel {
  id: number
  name: string
  products?: ProductModel[]

  constructor(productCategory: iProductCategory) {
    super(productCategory.createdAt, productCategory.updatedAt)
    this.id = productCategory.id
    this.name = productCategory.name
    this.products = productCategory.products
  }
}
