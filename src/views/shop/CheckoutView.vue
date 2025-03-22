<template>
  <div
    class="container relative mx-auto flex flex-col items-center justify-center space-y-6 px-4 py-6 lg:flex-row lg:space-x-6 lg:space-y-0"
  >
    <!-- Order Summary -->
    <OrderSummary class="w-full max-w-2xl" @cart-updated="handleCartUpdated" />

    <!-- Checkout Card -->
    <div class="w-full max-w-2xl">
      <CheckoutCard :cartItems="cartItems" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import CheckoutCard from '@/components/shop/client/CheckoutCard.vue'
import { onMounted, ref, watch } from 'vue'
import type { Ref } from 'vue'
import { useCartStore } from '@/stores/cart.store'
import type { CartItem } from '@/core/types/CartItem'
import OrderSummary from '@/components/shop/client/OrderSummary.vue'
import router from '@/router'

/* STORES */
const cartStore: any = useCartStore()

/* REFS */
/**
 * La liste des produits dans le panier
 * @type {Ref<CartItem[]>}
 */
const cartItems: Ref<CartItem[]> = ref(cartStore.cartItems)

/* HOOKS */
/**
 * hook onMounted
 * @returns {void}
 */
onMounted((): void => {
  // Récupérer les cart item dans le panier via le store
  cartStore.loadCart()

  // Check si il n'y a pas de produits dans le panier pour rediriger vers la page shop
  if (cartStore.cartItemCount === 0) {
    router.push({ name: 'shop' })
  }
})

/* METHODS */
/**
 * Gère l'événement de mise à jour du panier,
 * pour recharger le panier et refléter les modifications
 */
const handleCartUpdated: () => void = (): void => {
  cartStore.loadCart()
}

/* WATCHERS */
/**
 * Watcher pour mettre à jour la liste des produits dans le panier
 * @param {CartItem[]} newCartItems
 * @returns {void}
 */
watch(
  () => cartStore.cartItems,
  (newCartItems: CartItem[]): void => {
    cartItems.value = newCartItems
  },
  { deep: true },
)
</script>
