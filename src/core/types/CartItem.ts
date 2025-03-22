import ProductModel from '@/core/models/ProductModel'
import GameServerModel from '@/core/models/GameServerModel'

/**
 * Le type CartItem représente un élément du panier.
 * @type {object} CartItem
 * @property {ProductModel} product - Le produit
 * @property {number} quantity - La quantité du produit
 * @property {GameServerModel | null} gameServer - Le serveur de jeu associé au produit
 */
export type CartItem = {
  product: ProductModel
  quantity: number
  gameServer?: GameServerModel | null
}
