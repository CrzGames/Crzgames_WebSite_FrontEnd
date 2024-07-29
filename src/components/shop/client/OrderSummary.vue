<template>
  <div class="mx-auto w-full max-w-2xl rounded-3xl bg-gray-900 p-6 shadow-lg">
    <h2 class="mb-4 text-2xl font-bold text-yellow-500">Order Summary</h2>
    <ul>
      <li
        v-for="item in enhancedCartItems"
        :key="item.product.id + (item.gameServer?.id.toString() || '')"
        class="mb-4 border-b border-gray-700 pb-4"
      >
        <div class="flex items-center">
          <img :src="item.product.imageFile?.url" alt="Product Image" class="mr-4 h-20 w-20 rounded-lg object-cover" />
          <div>
            <div class="text-lg font-bold text-white">{{ item.product.name }}</div>
            <div v-if="item.gameServer" class="text-sm text-gray-300">
              Server: <span class="text-yellow-500">{{ item.gameServer.name }}</span>
            </div>
            <div class="text-sm text-gray-300">
              Quantity:
              <input
                type="number"
                min="1"
                v-model.number="item.quantity"
                @input="validateQuantity(item)"
                class="w-14 rounded bg-gray-800 p-1 text-center text-white"
              />
            </div>
            <div class="text-sm text-gray-300">
              Price:
              <span v-if="item.discount > 0" class="text-red-500 line-through"
                >{{ item.originalPrice.toFixed(2) }} {{ currencySymbol }}</span
              >
              <span v-if="item.discount > 0" class="ml-2 text-yellow-500"
                >{{ item.discountedPrice.toFixed(2) }} {{ currencySymbol }}</span
              >
              <span v-else class="text-yellow-500">{{ item.originalPrice.toFixed(2) }} {{ currencySymbol }}</span>
            </div>
          </div>
          <CrzButton class="ml-auto" @click="removeFromCart(item.product.id, item?.gameServer?.id)">
            <CrzIcon name="trash" :width="20" :height="20" mode="stroke" />
          </CrzButton>
        </div>
      </li>
    </ul>
    <div class="text-right text-lg text-white">Total Amount: {{ totalAmount.toFixed(2) }} {{ currencySymbol }}</div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted, defineEmits } from 'vue'
import { useCartStore } from '@/stores/cart.store'
import { useAuthStore } from '@/stores/auth.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { ExchangeRatesAPIService } from '@/core/services/ExchangeRatesAPIService'
import type { CartItem } from '@/core/types/CartItem'
import type ProductDiscountModel from '@/core/models/ProductDiscountModel'
import router from '@/router'
import type { Ref, ComputedRef } from 'vue'

/* TYPES */
type EnhancedCartItem = CartItem & {
  discount: number
  originalPrice: number
  discountedPrice: number
}

/* EMITS */
const emit = defineEmits(['cart-updated'])

/* STORES */
const cartStore = useCartStore()
const authStore = useAuthStore()

/* REFS */
const currencySymbol: Ref<string> = ref('€')
const exchangeRate: Ref<number> = ref(1)

/* COMPUTED */
const enhancedCartItems: ComputedRef<EnhancedCartItem[]> = computed(() =>
  cartStore.cartItems.map((cartItem: CartItem): EnhancedCartItem => {
    const discountRate: number = findDiscount(cartItem.product.productDiscounts, authStore.user?.currency_code)
    const originalPrice: number = cartItem.product.price * exchangeRate.value
    const discountedPrice: number = originalPrice * (1 - discountRate / 100)
    return { ...cartItem, discount: discountRate, originalPrice, discountedPrice } as EnhancedCartItem
  }),
)

const totalAmount: ComputedRef<number> = computed(() =>
  enhancedCartItems.value.reduce((total, item) => total + item.discountedPrice * item.quantity, 0),
)

/* METHODS */
const findDiscount = (
  productDiscounts: ProductDiscountModel[] | undefined,
  currencyCode: string | undefined,
): number => {
  if (!currencyCode || !productDiscounts) return 0

  const productDiscount: ProductDiscountModel | undefined = productDiscounts.find(
    (productDiscount: ProductDiscountModel) => productDiscount.currency.toLowerCase() === currencyCode.toLowerCase(),
  )

  return productDiscount ? productDiscount.discount_percent : 0
}

const updateCurrencyAndRate: () => Promise<void> = async (): Promise<void> => {
  if (authStore.user?.currency_code && authStore.user.currency_code.toLowerCase() !== 'eur') {
    exchangeRate.value = await ExchangeRatesAPIService.convertCurrency('EUR', authStore.user.currency_code, 1)
    currencySymbol.value = authStore.user.currency_code
  }
}

const updateQuantity = (productId: number, quantity: number, serverId?: number): void => {
  cartStore.updateQuantity(productId, quantity, serverId)
  emitCartUpdated()
}

const removeFromCart = (productId: number, serverId?: number): void => {
  cartStore.removeFromCart(productId, serverId)
  emitCartUpdated()

  // Checker dans le store si il n'y as plus du tout de produit rediriger vers la page shop
  if (cartStore.cartItemCount === 0) {
    router.push({ name: 'shop' })
  }
}

const validateQuantity = (item: EnhancedCartItem): void => {
  if (item.quantity < 1) {
    item.quantity = 1
  }
  updateQuantity(item.product.id, item.quantity, item.gameServer?.id)
}

const emitCartUpdated = (): void => {
  // Émet un événement pour notifier le parent de la mise à jour du panier
  emit('cart-updated')
}

/* HOOKS */
onMounted(async (): Promise<void> => {
  if (!authStore.user) {
    await authStore.fetchUser()
  }
  await updateCurrencyAndRate()
})
</script>
