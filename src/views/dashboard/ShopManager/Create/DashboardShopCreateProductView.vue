<template>
  <div class="mx-auto max-w-4xl p-5">
    <h2 class="mb-6 text-center text-2xl font-bold">Create New Product</h2>
    <form @submit.prevent="handleSubmit">
      <CrzInput
        label="Product Name"
        :value="productData.name"
        id="product-name"
        rules="required"
        @update:value="updateProductName($event)"
        class="mb-4"
      />

      <textarea
        v-model="productData.description"
        class="mb-4 mt-1 w-full rounded-lg border px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring"
        rows="4"
        placeholder="Description"
        required
      ></textarea>

      <CrzInput
        label="Price (€)"
        :value="productData.price"
        id="product-price"
        rules="required"
        type="number"
        @update:value="updateProductPrice($event)"
        class="mb-4"
      />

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

      <CrzInput
        class="mb-4 mt-4"
        label="Path Filename"
        :value="productData.pathFilename"
        id="product-path-filename"
        rules="required"
        @update:value="updateProductPathfilename($event)"
      />

      <CrzSelectGames
        class="mb-4"
        label="Select Game"
        :games="games"
        :id-game="productData.games_id"
        @update:selectedGame="updateSelectedGame($event)"
        required
      />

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
const productData: Ref<ProductCommand> = ref({
  name: '',
  description: '',
  games_id: 0,
  price: 0,
  bucket_name: '',
  pathFilename: '',
  product_categories_id: 0,
})
const games: Ref<GameModel[]> = ref([])
const productCategories: Ref<ProductCategoryModel[]> = ref([])
const buckets: Ref<BucketModel[]> = ref([])

/* HOOK */
onMounted(async (): Promise<void> => {
  buckets.value = await BucketService.getAllBuckets()
  games.value = await GameService.getAllGames()
  productCategories.value = await ProductCategoryService.getAllProductCategories()
})

/* METHOD */
const handleSubmit: () => Promise<void> = async (): Promise<void> => {
  try {
    await ProductService.createProduct(productData.value)
    notify.success('Product created successfully')
  } catch (error) {
    console.error('Error creating product:', error)
    notify.error('Error creating product')
  }
}

const updateSelectedGame: (game: GameModel) => void = (game: GameModel): void => {
  productData.value.games_id = game.id
}

const updateProductName: (productName: string) => void = (productName: string): void => {
  productData.value.name = productName
}

const updateProductPrice: (productPrice: number) => void = (productPrice: number): void => {
  productData.value.price = productPrice
}

const updateProductPathfilename: (pathFilename: string) => void = (pathFilename: string): void => {
  productData.value.pathFilename = pathFilename
}
</script>
