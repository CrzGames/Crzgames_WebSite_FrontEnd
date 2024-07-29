<template>
  <div class="max-w-sm overflow-hidden rounded-3xl border border-gray-800 bg-gray-900 text-white shadow-xl">
    <!-- Product image -->
    <img :src="product.imageFile?.url" alt="Product Image" class="h-48 w-full object-cover" />

    <!-- Product details -->
    <div class="px-6 py-4">
      <!-- Product name -->
      <div class="mb-2 text-3xl font-bold text-yellow-500">{{ product.name }}</div>

      <!-- Game title -->
      <div v-if="product.game" class="mb-2 text-xl font-bold text-gray-100">{{ product.game.title }}</div>

      <!-- Description -->
      <p class="text-base text-gray-300" v-if="!showFullDescription && showDescription">
        {{ truncatedDescription }}
      </p>
      <p class="text-base text-gray-300" v-if="showFullDescription && showDescription">
        {{ product.description }}
      </p>
      <button v-if="needsTruncation && showDescription" @click="toggleDescription" class="mt-2 text-sm text-yellow-500">
        {{ showFullDescription ? 'Read Less' : 'Read More' }}
      </button>

      <!-- Price -->
      <p class="mt-2 text-sm text-gray-100">
        Price:
        <span v-if="discount" class="text-red-500 line-through">
          {{ originalPrice.toFixed(2) }} {{ currencySymbol }}
        </span>
        <span v-if="discount" class="ml-2 text-yellow-500">
          {{ priceAfterDiscount.toFixed(2) }} {{ currencySymbol }}
        </span>
        <span v-else class="text-yellow-500">{{ originalPrice.toFixed(2) }} {{ currencySymbol }}</span>
      </p>

      <!-- Product category -->
      <p v-if="showProductCategory && product.productCategory" class="text-sm text-gray-400">
        Category: {{ product.productCategory.name }}
      </p>

      <!-- Server selector if the product has game servers -->
      <div v-if="product.gameServers && product.gameServers.length > 0" class="mt-2">
        <label for="gameServer" class="text-sm font-medium text-gray-200">Choose a Server:</label>
        <select
          v-model="selectedGameServer"
          id="gameServer"
          class="ml-2 mt-1 h-10 rounded bg-gray-700 px-2 py-2 text-base text-white"
        >
          <option v-for="server in product.gameServers" :key="server.id" :value="server">
            {{ server.name }}
          </option>
        </select>
      </div>

      <!-- Discounts -->
      <div v-if="showDiscounts" class="px-6 pb-2 pt-4">
        <span
          v-for="discount in product.productDiscounts"
          :key="discount.id"
          class="mb-2 mr-2 inline-block rounded-full bg-yellow-500 px-3 py-1 text-sm font-semibold text-gray-900"
        >
          {{ discount.currency }} : {{ discount.discount_percent }}%
        </span>
      </div>

      <!-- Quantity input -->
      <div v-if="showQuantityInput" class="mt-2 flex items-center">
        <label for="quantity" class="mr-3 text-sm font-medium text-gray-200">Quantity:</label>
        <input
          type="number"
          id="quantity"
          v-model="quantity"
          class="w-16 rounded-md border border-gray-600 bg-gray-800 pl-2 pr-2 text-center text-white focus:border-indigo-500 focus:outline-none"
          min="1"
        />
      </div>

      <!-- Add to cart button -->
      <div v-if="showAddToCartButton" class="mt-6 flex justify-center">
        <CrzButton @click="addToCart">
          <span class="flex items-center gap-2">
            <CrzIcon name="cart-plus" :width="20" :height="20" mode="fill" />
            Added to cart
          </span>
        </CrzButton>
      </div>

      <!-- Modify button -->
      <div v-if="showButtonModify" class="mt-6 flex justify-center">
        <!-- Conditional display of the modify button -->
        <CrzButton :to="`/dashboard/shop-manager/edit-product/${product.id}`">
          <span class="flex items-center gap-2">
            <CrzIcon name="edit" :width="20" :height="20" mode="stroke" />
            Modify
          </span>
        </CrzButton>
      </div>

      <!-- Modify button -->
      <div v-if="showButtonDelete" class="mt-6 flex justify-center">
        <!-- Conditional display of the modify button -->
        <CrzButton @click="deleteProduct">
          <span class="flex items-center gap-2">
            <CrzIcon name="trash" :width="20" :height="20" mode="stroke" />
            Delete
          </span>
        </CrzButton>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import { computed, defineProps, onMounted, ref, watch } from 'vue'
import ProductModel from '@/core/models/ProductModel'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { useCartStore } from '@/stores/cart.store'
import { CartItem } from '@/core/types/CartItem'
import { notify } from '@/plugins/notyf'
import GameServerModel from '@/core/models/GameServerModel'
import { useAuthStore } from '@/stores/auth.store'
import { ExchangeRatesAPIService } from '@/core/services/ExchangeRatesAPIService'
import { ProductService } from '@/core/services/ProductService'

/* STORES */
const cartStore = useCartStore()
const authStore = useAuthStore()

/* PROPS */
const props = defineProps({
  product: {
    type: Object as PropType<ProductModel>,
    required: true,
  },
  showAddToCartButton: {
    type: Boolean,
    default: true,
  },
  showQuantityInput: {
    type: Boolean,
    default: true,
  },
  showDiscounts: {
    type: Boolean,
    default: false,
  },
  showProductCategory: {
    type: Boolean,
    default: false,
  },
  showDescription: {
    type: Boolean,
    default: true,
  },
  showButtonModify: {
    type: Boolean,
    default: false,
  },
  showButtonDelete: {
    type: Boolean,
    default: false,
  },
})

/* REFS */
const showFullDescription: Ref<boolean> = ref(false)
const quantity: Ref<number> = ref(1)
const selectedGameServer: Ref<GameServerModel | null> = ref(null)
const exchangeRate: Ref<number> = ref(1) // Default exchange rate is 1
const currencySymbol: Ref<string> = ref('€') // Default currency symbol

/* COMPUTED */
const discount: ComputedRef<number> = computed(() => {
  const userCurrency: string = authStore.user?.currency_code?.toLowerCase() ?? 'eur'

  return (
    props.product.productDiscounts?.find((discount) => discount.currency.toLowerCase() === userCurrency)
      ?.discount_percent || 0
  )
})

const originalPrice: ComputedRef<number> = computed(() => {
  return props.product.price * exchangeRate.value
})

const priceAfterDiscount: ComputedRef<number> = computed(() => {
  return originalPrice.value * (1 - discount.value / 100)
})

const truncatedDescription: ComputedRef<string> = computed(() => {
  return props.product.description.length > 100
    ? props.product.description.substring(0, 100) + '...'
    : props.product.description
})

const needsTruncation: ComputedRef<boolean> = computed(() => {
  return props.product.description.length > 100
})

/* WATCHERS */
// Watch for changes on gameServers and set the first one as default
watch(
  () => props.product.gameServers,
  (newServers: GameServerModel[] | undefined, oldServers: GameServerModel[] | undefined) => {
    if (newServers && newServers.length > 0 && !selectedGameServer.value) {
      selectedGameServer.value = newServers[0]
    }
  },
  { immediate: true },
)

/* METHODS */
const toggleDescription: () => void = (): void => {
  showFullDescription.value = !showFullDescription.value
}

const addToCart: () => void = (): void => {
  const cartItem: CartItem = {
    product: props.product,
    quantity: quantity.value <= 0 ? 1 : quantity.value,
    gameServer: selectedGameServer.value,
  }
  cartStore.addToCart(cartItem)
  notify.success('Product added to cart')
}

const convertCurrencyIfNeeded: () => Promise<void> = async (): Promise<void> => {
  const userCurrency: string = authStore.user?.currency_code ?? 'EUR'
  if (userCurrency.toLowerCase() !== 'eur') {
    exchangeRate.value = await ExchangeRatesAPIService.convertCurrency('EUR', userCurrency, 1)
    currencySymbol.value = userCurrency
  }
}

const deleteProduct: () => Promise<void> = async (): Promise<void> => {
  await ProductService.deleteProduct(props.product.id)
}

/* HOOKS */
onMounted(async (): Promise<void> => {
  // Load user if not already loaded
  if (!authStore.user) {
    await authStore.fetchUser()
  }
  await convertCurrencyIfNeeded()
})
</script>
