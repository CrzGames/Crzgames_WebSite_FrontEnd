<template>
  <div class="container relative mx-auto px-4 py-6">
    <!-- Page Title -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Shop CrzGames</h1>

    <!-- Search and Filter Section -->
    <div
      class="flex flex-col space-y-4 rounded-lg bg-gray-800 p-4 shadow md:flex-row md:items-center md:space-x-4 md:space-y-0 lg:flex lg:items-center lg:space-x-4"
    >
      <!-- Search bar -->
      <CrzSearchBar
        :value="searchQuery"
        @update:value="searchQuery = $event"
        placeholder="Search by name, game or description..."
        class="w-full flex-grow lg:w-1/2"
      />

      <!-- Filter by category and game -->
      <div
        class="flex w-full flex-wrap items-center justify-center lg:flex lg:w-auto lg:items-center lg:justify-start lg:space-x-4"
      >
        <select v-model="filterCategory" class="w-full rounded bg-gray-700 p-2 text-white lg:w-auto">
          <option value="">All products</option>
          <option :value="ProductCategoryEnum.GAME">Games</option>
          <option :value="ProductCategoryEnum.INGAME">Items in the game</option>
        </select>
        <select v-model="selectedGame" class="w-full rounded bg-gray-700 p-2 text-white lg:ml-4 lg:w-auto">
          <option value="">All games</option>
          <option v-for="game in uniqueGames" :key="game.id" :value="game.id">{{ game.title }}</option>
        </select>
      </div>

      <!-- Cart -->
      <div class="relative flex w-full items-center lg:w-auto lg:justify-end">
        <CrzButton @click="goToCheckoutPage" class="relative w-full lg:w-auto">
          <CrzIcon :width="20" :height="20" mode="fill" name="cart" />
          <span class="ml-2">See cart</span>
          <span
            class="absolute right-[-3px] top-[-3px] flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs text-white"
          >
            {{ cartItemCount }}
          </span>
        </CrzButton>
      </div>
    </div>

    <!-- Products Section -->
    <div v-if="loadingProducts" class="flex h-screen items-center justify-center">
      <CrzSpinner class="mt-4" />
    </div>

    <ProductCardsSection v-if="!loadingProducts" :products="filteredProducts" class="mt-4" />
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import ProductModel from '@/core/models/ProductModel'
import type { Ref, ComputedRef } from 'vue'
import ProductCardsSection from '@/components/shop/client-admin/ProductCardsSection.vue'
import CrzSearchBar from '@/components/common/inputs/CrzSearchBar.vue'
import { ProductCategoryEnum } from '@/core/enums/ProductCategoryEnum'
import GameModel from '@/core/models/GameModel'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { useCartStore } from '@/stores/cart.store'
import { ProductService } from '@/core/services/ProductService'
import { notify } from '@/plugins/notyf'
import router from '@/router'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* STORES */
const cartStore = useCartStore()

/* REFS */
const searchQuery: Ref<string> = ref('')
const filterCategory: Ref<string> = ref('')
const selectedGame: Ref<string> = ref('')
const products: Ref<ProductModel[]> = ref([])
const loadingProducts: Ref<boolean> = ref(true)

/* COMPUTED */
const cartItemCount: ComputedRef<number> = computed(() => cartStore.cartItemCount)

const filteredProducts: ComputedRef<ProductModel[]> = computed(() => {
  return products.value.filter((product: ProductModel): boolean | undefined => {
    const matchesSearchQuery: boolean | undefined =
      !searchQuery.value ||
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (product.game && product.game.title.toLowerCase().includes(searchQuery.value.toLowerCase()))

    const matchesCategory: boolean = !filterCategory.value || product.productCategory?.name === filterCategory.value
    const matchesGame: boolean | undefined =
      !selectedGame.value || (product.game && product.game.id === Number(selectedGame.value))

    return matchesSearchQuery && matchesCategory && matchesGame
  })
})

// Récupère une liste unique de jeux pour le filtre de sélection
const uniqueGames: ComputedRef<GameModel[]> = computed(() => {
  const games: Map<number, GameModel> = new Map()

  products.value.forEach((product: ProductModel): void => {
    if (product.game && !games.has(product.game.id)) {
      games.set(product.game.id, product.game)
    }
  })

  return Array.from(games.values())
})

const goToCheckoutPage: () => void = (): void => {
  if (cartStore.cartItemCount === 0) {
    notify.error('Your cart is empty')
    return
  }
  router.push({ name: 'shop-checkout' })
}

/**
 * On mounted
 * Récupérer les produits
 * @returns Promise<void>
 */
onMounted(async (): Promise<void> => {
  // Récupérer les cart item dans le panier via le store
  cartStore.loadCart()

  // Récupérer les produits
  try {
    products.value = await ProductService.getAllProducts()
  } catch (error) {
    notify.error('An error occurred while fetching products')
  } finally {
    loadingProducts.value = false
  }
})
</script>
