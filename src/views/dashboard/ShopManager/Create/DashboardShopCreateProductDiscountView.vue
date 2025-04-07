<template>
  <div class="mx-auto max-w-4xl p-5">
    <!-- Titre de la page -->
    <h2 class="mb-6 text-center text-2xl font-bold">Create New Product Discount</h2>

    <!-- Formulaire de création d'un produit de réduction -->
    <form @submit.prevent="handleSubmit">
      <!-- Label + Champ de saisie pour choisir le produit qui sera en réduction -->
      <label class="mb-4">
        <span class="text-white">Select Product *</span>
        <select
          v-model="productDiscountData.products_id"
          required
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="product in products" :value="product.id" :key="product.id">
            {{ product.name }}
          </option>
        </select>
      </label>

      <!-- Permet de faire un espace entre le select et le input -->
      <div class="mt-4"></div>

      <!-- Label + Champ de saisie pour le pourcentage de réduction pour le produit -->
      <label class="mb-4">
        <span class="text-white">Select Currency *</span>
        <select
          v-model="productDiscountData.currency"
          required
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="currency in productDiscountCurrencyOptions" :value="currency" :key="currency">
            {{ currency }}
          </option>
        </select>
      </label>

      <!-- Input pour le pourcentage de réduction -->
      <CrzInput
        label="Discount Percent (%)"
        :value="productDiscountData.discount_percent"
        id="product-discount-percent"
        rules="required"
        type="number"
        @update:value="updateProductDiscountPercent($event)"
        class="mb-4 mt-4"
      />

      <!-- Bouton de soumission du formulaire -->
      <CrzButton type="submit" class="mt-4">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2 text-center">Create a Product Discount</span>
      </CrzButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { ProductService } from '@/core/services/ProductService'
import type { Ref } from 'vue'
import { notify } from '@/plugins/notyf'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { ProductDiscountCommand, ProductDiscountService } from '@/core/services/ProductDiscountService'
import ProductModel from '@/core/models/ProductModel'
import { CurrencyCodeResponse, ExchangeRatesAPIService } from '@/core/services/ExchangeRatesAPIService'

/* REFS */
/**
 * Sert à stocker les données d'un produit de réduction en course de création
 * @type {Ref<ProductDiscountCommand>}
 */
const productDiscountData: Ref<ProductDiscountCommand> = ref({
  products_id: 0,
  currency: '',
  discount_percent: 0,
})

/**
 * Sert à stocker les données de tous les produits disponibles dans la base de données
 * @type {Ref<ProductModel[]>}
 */
const products: Ref<ProductModel[]> = ref([])

/**
 * Sert à stocker les données de toutes les devises disponibles dans la base de données
 * @type {Ref<string[]>}
 */
const productDiscountCurrencyOptions: Ref<string[]> = ref([])

/* HOOK */
/**
 * hook onMounted qui s'exécute lorsque le composant est monté
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  // Get all products
  products.value = await ProductService.getAllProducts()

  // Get all currency codes
  const currencyCodes: CurrencyCodeResponse = await ExchangeRatesAPIService.getAllCurrency()
  productDiscountCurrencyOptions.value = Object.keys(currencyCodes.symbols)
})

/* METHOD */
/**
 * Fonction pour gérer la soumission du formulaire de création d'un produit de réduction
 * @returns {Promise<void>}
 */
const handleSubmit: () => Promise<void> = async (): Promise<void> => {
  try {
    await ProductDiscountService.createProductDiscount(productDiscountData.value)
    notify.success('Product Discount created successfully')
  } catch (error) {
    console.error('Error creating product discount:', error)
    notify.error('Error creating product')
  }
}

/**
 * Fonction pour mettre à jour le produit lors de la saisie
 * @param {number} value - La valeur de la réduction pour le produit
 * @returns {void}
 */
const updateProductDiscountPercent: (value: number) => void = (value: number): void => {
  productDiscountData.value.discount_percent = value
}
</script>
