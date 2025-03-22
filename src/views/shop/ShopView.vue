<template>
  <div class="container relative mx-auto px-4 py-6">
    <!-- Titre de la page -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Shop CrzGames</h1>

    <!-- Barre de recherche et filtres -->
    <div
      class="flex flex-col space-y-4 rounded-lg bg-gray-800 p-4 shadow md:flex-row md:items-center md:space-x-4 md:space-y-0 lg:flex lg:items-center lg:space-x-4"
    >
      <!-- Barre de recherche -->
      <CrzSearchBar
        :value="searchQuery"
        @update:value="searchQuery = $event"
        placeholder="Search by name, game or description..."
        class="w-full flex-grow lg:w-1/2"
      />

      <!-- Filtrer par catégorie et jeu -->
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

    <!-- Section des produits + Spinner de chargement -->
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
const cartStore: any = useCartStore()

/* REFS */
/**
 * La valeur de la barre de recherche
 * @type {Ref<string>}
 */
const searchQuery: Ref<string> = ref('')

/**
 * La catégorie de produit qui est actuellement sélectionnée pour le filtre
 * @example 'GAME' | 'INGAME'
 * @type {Ref<string>}
 */
const filterCategory: Ref<string> = ref('')

/**
 * Le jeu qui est actuellement sélectionné pour le filtre
 * @type {Ref<string>}
 */
const selectedGame: Ref<string> = ref('')

/**
 * Liste des produits, donc jeux et items in-game
 * à afficher dans la page
 * @type {Ref<ProductModel[]>}
 */
const products: Ref<ProductModel[]> = ref([])

/**
 * Loader le temps de chargement des produits
 * @type {Ref<boolean>}
 */
const loadingProducts: Ref<boolean> = ref(true)

/* COMPUTED REFS */
/**
 * Nombre d'items dans le panier
 * @type {ComputedRef<number>}
 */
const cartItemCount: ComputedRef<number> = computed(() => cartStore.cartItemCount)

/**
 * Liste des produits filtrés selon la recherche, la catégorie et le jeu sélectionné
 * @type {ComputedRef<ProductModel[]>}
 */
const filteredProducts: ComputedRef<ProductModel[]> = computed((): ProductModel[] => {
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

/**
 * Récupère une liste unique de jeux pour le filtre de sélection
 * @type {ComputedRef<GameModel[]>}
 */
const uniqueGames: ComputedRef<GameModel[]> = computed((): GameModel[] => {
  const games: Map<number, GameModel> = new Map()

  products.value.forEach((product: ProductModel): void => {
    if (product.game && !games.has(product.game.id)) {
      games.set(product.game.id, product.game)
    }
  })

  return Array.from(games.values())
})

/* HOOKS */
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

/* METHODS */
/**
 * Aller à la page de paiement si le panier n'est pas vide
 * Sinon afficher une notification d'erreur en expliquant que le panier est vide
 * @returns {void}
 */
const goToCheckoutPage: () => void = (): void => {
  if (cartStore.cartItemCount === 0) {
    notify.error('Your cart is empty')
    return
  }
  
  router.push({ name: 'shop-checkout' })
}
</script>
