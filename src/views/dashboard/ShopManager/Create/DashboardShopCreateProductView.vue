<template>
  <div class="mx-auto max-w-4xl p-5">
    <!-- Titre de la page -->
    <h2 class="mb-6 text-center text-2xl font-bold">Create New Product</h2>

    <!-- Formulaire de création d'un produit -->
    <form @submit.prevent="handleSubmit">
      <!-- Champ de saisie pour le nom du produit -->
      <CrzInput
        label="Product Name"
        :value="productData.name"
        id="product-name"
        rules="required"
        @update:value="updateProductName($event)"
        class="mb-4"
      />

      <!-- Champ de saisie pour la description du produit -->
      <textarea
        v-model="productData.description"
        class="mb-4 mt-1 w-full rounded-lg border px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring"
        rows="4"
        placeholder="Description"
        required
      ></textarea>

      <!-- Champ de saisie pour le prix du produit -->
      <CrzInput
        label="Price (€)"
        :value="productData.price"
        id="product-price"
        rules="required"
        type="number"
        @update:value="updateProductPrice($event)"
        class="mb-4"
      />

      <!-- Champ de saisie pour choisir le bucket, pour l'image du produit -->
      <label class="mb-4">
        <span class="text-white">Select Bucket *</span>
        <select
          v-model="productData.bucket_name"
          required
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="bucket in buckets" :value="bucket.name" :key="bucket.id">
            {{ bucket.name }}
          </option>
        </select>
      </label>

      <!-- Champ de saisie pour le nom du fichier d'image du produit -->
      <CrzInput
        class="mb-4 mt-4"
        label="Path Filename"
        :value="productData.pathFilename"
        id="product-path-filename"
        rules="required"
        @update:value="updateProductPathfilename($event)"
      />

      <!-- Champ de saisie pour choisir le jeu auquel le produit est associé -->
      <CrzSelectGames
        class="mb-4"
        label="Select Game"
        :games="games"
        :id-game="productData.games_id"
        @update:selectedGame="updateSelectedGame($event)"
        required
      />

      <!-- Champ de saisie pour choisir la catégorie du produit (jeu ou item in game) -->
      <label class="mb-4">
        <span class="text-white">Select Product Category *</span>
        <select
          v-model="productData.product_categories_id"
          required
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="productCategory in productCategories" :value="productCategory.id" :key="productCategory.id">
            {{ productCategory.name }}
          </option>
        </select>
      </label>

      <!-- Bouton de soumission du formulaire -->
      <CrzButton type="submit" class="mt-4">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2 text-center">Create a Product</span>
      </CrzButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { ProductCommand, ProductService } from '@/core/services/ProductService'
import type { Ref } from 'vue'
import GameModel from '@/core/models/GameModel'
import ProductCategoryModel from '@/core/models/ProductCategoryModel'
import { notify } from '@/plugins/notyf'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import BucketModel from '@/core/models/BucketModel'
import BucketService from '@/core/services/BucketService'
import GameService from '@/core/services/GameService'
import ProductCategoryService from '@/core/services/ProductCategoryService'
import CrzSelectGames from '@/components/inputs/SelectGame.vue'

/* REFS */
/**
 * Permet de stocker les données du produit en cours de création
 * @type {Ref<ProductCommand>}
 */
const productData: Ref<ProductCommand> = ref({
  name: '',
  description: '',
  games_id: 0,
  price: 0,
  bucket_name: '',
  pathFilename: '',
  product_categories_id: 0,
})

/**
 * Stocke les données de tous les jeux disponibles
 * @type {Ref<GameModel[]>}
 */
const games: Ref<GameModel[]> = ref([])

/**
 * Stocke les données de toutes les catégories de produits disponibles
 * @type {Ref<ProductCategoryModel[]>}
 */
const productCategories: Ref<ProductCategoryModel[]> = ref([])

/**
 * Stocke les données de tous les buckets disponibles
 * @type {Ref<BucketModel[]>}
 */
const buckets: Ref<BucketModel[]> = ref([])

/* HOOK */
/**
 * Hook OnMounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  buckets.value = await BucketService.getAllBuckets()
  games.value = await GameService.getAllGames()
  productCategories.value = await ProductCategoryService.getAllProductCategories()
})

/* METHOD */
/**
 * Fonction pour gérer la soumission du formulaire de création d'un produit
 * @returns {Promise<void>}
 */
const handleSubmit: () => Promise<void> = async (): Promise<void> => {
  try {
    await ProductService.createProduct(productData.value)
    notify.success('Product created successfully')
  } catch (error) {
    console.error('Error creating product:', error)
    notify.error('Error creating product')
  }
}

/**
 * Fonction pour mettre à jour la sélection du jeu lors de la saisie
 * @param {GameModel} game - Le jeu sélectionné
 * @returns {void}
 */
const updateSelectedGame: (game: GameModel) => void = (game: GameModel): void => {
  productData.value.games_id = game.id
}

/**
 * Fonction pour mettre à jour le nom du produit lors de la saisie
 * @param {string} productName - Le nouveau nom du produit
 * @returns {void}
 */
const updateProductName: (productName: string) => void = (productName: string): void => {
  productData.value.name = productName
}

/**
 * Fonction pour mettre à jour la price du produit lors de la saisie
 * @param {number} productPrice - Le nouveau prix du produit
 * @returns {void}
 */
const updateProductPrice: (productPrice: number) => void = (productPrice: number): void => {
  productData.value.price = productPrice
}

/**
 * Fonction pour mettre à jour le pathFilename du produit lors de la saisie
 * @param {string} pathFilename - Le nouveau nom du fichier d'image du produit
 * @returns {void}
 */
const updateProductPathfilename: (pathFilename: string) => void = (pathFilename: string): void => {
  productData.value.pathFilename = pathFilename
}
</script>
