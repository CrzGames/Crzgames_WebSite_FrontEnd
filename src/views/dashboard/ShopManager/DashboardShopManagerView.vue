<template>
  <div class="container relative mx-auto px-4 py-6">
    <!-- Page Title -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Shop CrzGames</h1>

    <!-- Buttons Section -->
    <div
      class="grid grid-cols-1 gap-4 rounded-lg bg-gray-800 p-4 shadow sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 lg:gap-8"
    >
      <div>
        <CrzButton to="/dashboard/shop-manager/create/product">
          <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
          <span class="ml-2 text-center">Create a Product</span>
        </CrzButton>
      </div>
      <div>
        <CrzButton to="/dashboard/shop-manager/create/product-discount">
          <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
          <span class="ml-2 text-center">Create a Product Discount</span>
        </CrzButton>
      </div>
      <div>
        <CrzButton to="/dashboard/shop-manager/create/product-gameserver">
          <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
          <span class="ml-2 text-center">Create a Product GameServer</span>
        </CrzButton>
      </div>
      <div>
        <CrzButton to="/dashboard/shop-manager/create/gameserver">
          <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
          <span class="ml-2 text-center">Create a GameServer</span>
        </CrzButton>
      </div>
    </div>

    <!-- Search and Filter Section -->
    <div
      class="flex flex-col space-y-4 rounded-lg bg-gray-800 p-4 shadow sm:flex-row sm:items-center sm:space-x-2 sm:space-y-0 lg:space-x-4"
    >
      <!-- Search bar -->
      <CrzSearchBar
        :value="searchQuery"
        @update:value="searchQuery = $event"
        placeholder="Search by name, game or description..."
        class="flex-grow"
      />

      <!-- Filter by category and game -->
      <div class="flex flex-wrap items-center justify-center space-x-0 sm:justify-start sm:space-x-2 lg:space-x-2">
        <select v-model="filterCategory" class="mt-2 w-full rounded bg-gray-700 p-2 text-white sm:mt-0 sm:w-auto">
          <option value="">All products</option>
          <option :value="ProductCategoryEnum.GAME">Games</option>
          <option :value="ProductCategoryEnum.INGAME">Items in the game</option>
        </select>
        <select v-model="selectedGame" class="mt-2 w-full rounded bg-gray-700 p-2 text-white sm:mt-0 sm:w-auto">
          <option value="">All games</option>
          <option v-for="game in uniqueGames" :key="game.id" :value="game.id">{{ game.title }}</option>
        </select>
      </div>
    </div>

    <!-- Products Section -->
    <ProductCardsSection
      class="mt-4"
      :products="filteredProducts"
      :showAddToCartButton="false"
      :showQuantityInput="false"
      :showProductCategory="true"
      :showDiscounts="true"
      :showButtonModify="true"
      :showButtonDelete="true"
    />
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
import { ProductService } from '@/core/services/ProductService'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'

/* REFS */
/**
 * Requête de recherche pour filtrer les produits par rapport à l'input de recherche
 * et pour filtrer les produits par rapport à la catégorie et au jeu sélectionné
 * @type {Ref<string>}
 */
const searchQuery: Ref<string> = ref('')

/**
 * Catégorie de produit sélectionnée pour le filtre
 * @type {Ref<string>}
 */
const filterCategory: Ref<string> = ref('')

/**
 * Jeu sélectionné pour le filtre
 * @type {Ref<string>}
 */
const selectedGame: Ref<string> = ref('')

/***
 * Liste des produits récupérés depuis le service
 * @type {Ref<ProductModel[]>}
 */
const products: Ref<ProductModel[]> = ref([])

/* COMPUTED REFS */
/**
 * Filtre les produits en fonction de la requête de recherche, de la catégorie et du jeu sélectionné
 * @returns {ComputedRef<ProductModel[]>}
 */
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

/**
 * Récupère une liste unique de jeux pour le filtre de sélection
 * @returns {ComputedRef<GameModel[]>}
 */
const uniqueGames: ComputedRef<GameModel[]> = computed(() => {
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
 * @returns Promise<void>
 */
onMounted(async (): Promise<void> => {
  products.value = await ProductService.getAllProducts()
})
</script>
