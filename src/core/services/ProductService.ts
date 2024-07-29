import BaseApiService from '@/core/services/BaseApiService'
import ProductModel from '@/core/models/ProductModel'

export type ProductCommand = {
  name: string
  description: string
  games_id: number
  price: number
  bucket_name: string
  pathFilename: string
  product_categories_id: number
  image_files_id?: number
}

export class ProductService extends BaseApiService {
  static async createProduct(productCommand: ProductCommand): Promise<ProductModel> {
    return await this.post(`/products`, productCommand)
  }

  static async getProductById(id: number): Promise<ProductModel> {
    return await this.get(`/products/${id}`)
  }

  static async getAllProducts(): Promise<ProductModel[]> {
    return await this.get(`/products`)
  }

  static async getProductByName(name: string): Promise<ProductModel> {
    return await this.get(`/products/name/${name}`)
  }

  static async updateProduct(id: number, productCommand: ProductCommand): Promise<ProductModel> {
    return await this.put(`/products/${id}`, productCommand)
  }

  static async deleteProduct(id: number): Promise<void> {
    await this.delete(`/products/${id}`)
  }
}
