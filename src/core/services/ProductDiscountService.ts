import BaseApiService from '@/core/services/BaseApiService'
import ProductDiscountModel from '@/core/models/ProductDiscountModel'

export type ProductDiscountCommand = {
  products_id: number
  currency: string
  discount_percent: number
}

export class ProductDiscountService extends BaseApiService {
  static async createProductDiscount(discountData: ProductDiscountCommand): Promise<ProductDiscountModel> {
    return await this.post(`/product-discounts`, discountData)
  }

  static async getProductDiscountById(id: number): Promise<ProductDiscountModel> {
    return await this.get(`/product-discounts/${id}`)
  }

  static async getAllProductDiscountsByProductId(productId: number): Promise<ProductDiscountModel[]> {
    return await this.get(`/product-discounts/product/${productId}`)
  }

  static async updateProductDiscount(id: number, discountData: ProductDiscountCommand): Promise<ProductDiscountModel> {
    return await this.put(`/product-discounts/${id}`, discountData)
  }

  static async deleteProductDiscount(id: number): Promise<void> {
    await this.delete(`/product-discounts/${id}`)
  }
}
