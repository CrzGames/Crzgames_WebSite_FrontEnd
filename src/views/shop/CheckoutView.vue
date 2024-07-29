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
const cartStore = useCartStore()

/* REFS */
const cartItems: Ref<CartItem[]> = ref(cartStore.cartItems)

/* METHODS */
const handleCartUpdated = (): void => {
  // Recharge le panier pour refléter les modifications
  cartStore.loadCart()
}

/* HOOKS */
onMounted((): void => {
  // Récupérer les cart item dans le panier via le store
  cartStore.loadCart()

  // Check si il n'y a pas de produits dans le panier pour rediriger vers la page shop
  if (cartStore.cartItemCount === 0) {
    router.push({ name: 'shop' })
  }
})

// Watch for changes in cart items and update the cartItems reference
watch(
  () => cartStore.cartItems,
  (newCartItems: CartItem[]) => {
    cartItems.value = newCartItems
  },
  { deep: true },
)
</script>
