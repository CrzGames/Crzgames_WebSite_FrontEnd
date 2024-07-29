import BaseApiService from '@/core/services/BaseApiService'
import ProductCategoryModel from '@/core/models/ProductCategoryModel'
export default class ProductCategoryService extends BaseApiService {
  public static async getAllProductCategories(): Promise<ProductCategoryModel[]> {
    return await this.get('/product-categories')
  }
}
