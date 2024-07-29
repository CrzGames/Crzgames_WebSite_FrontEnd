import { defineStore } from 'pinia'
import type { CartItem } from '@/core/types/CartItem'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cartItems: [] as CartItem[],
  }),
  actions: {
    addToCart(item: CartItem): void {
      const foundItem: CartItem | undefined = this.cartItems.find(
        (cartItem: CartItem) =>
          cartItem.product.id === item.product.id && cartItem.gameServer?.id === item.gameServer?.id,
      )
      if (foundItem) {
        foundItem.quantity += item.quantity
      } else {
        this.cartItems.push(item)
      }
      this.saveCart()
    },
    updateQuantity(productId: number, quantity: number, serverId?: number): void {
      const foundItem: CartItem | undefined = this.cartItems.find(
        (cartItem: CartItem) => cartItem.product.id === productId && cartItem.gameServer?.id === serverId,
      )
      if (foundItem) {
        foundItem.quantity = quantity
        this.saveCart()
      }
    },
    removeFromCart(productId: number, serverId?: number): void {
      this.cartItems = this.cartItems.filter(
        (cartItem: CartItem) => !(cartItem.product.id === productId && cartItem.gameServer?.id === serverId),
      )
      this.saveCart()
    },
    saveCart(): void {
      localStorage.setItem('cart', JSON.stringify(this.cartItems))
    },
    loadCart(): void {
      const cart: string | null = localStorage.getItem('cart')
      if (cart) {
        this.cartItems = JSON.parse(cart)
      }
    },
    clearCart(): void {
      this.cartItems = []
      this.saveCart()
    },
  },
  getters: {
    cartItemCount: (state) => state.cartItems.reduce((total: number, item) => total + item.quantity, 0),
    cartTotal: (state) =>
      state.cartItems.reduce((total: number, item) => total + item.product.price * item.quantity, 0),
  },
})
