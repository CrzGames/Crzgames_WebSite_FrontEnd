<template>
  <div class="flex items-start justify-center py-10">
    <div class="w-full max-w-7xl p-6">
      <div class="flex flex-wrap justify-center gap-6">
        <ProductCard
          v-for="product in props.products"
          :key="product.id"
          :product="product"
          :showDiscounts="props.showDiscounts"
          :showProductCategory="props.showProductCategory"
          :showAddToCartButton="props.showAddToCartButton"
          :showQuantityInput="props.showQuantityInput"
          :showButtonModify="props.showButtonModify"
          :showButtonDelete="props.showButtonDelete"
          class="min-w-[280px] max-w-[calc(25%-1.5rem)] flex-auto"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import ProductModel from '@/core/models/ProductModel'
import ProductCard from '@/components/shop/client-admin/ProductCard.vue'
import type { PropType } from 'vue'

/* PROPS */
const props = defineProps({
  products: {
    type: Object as PropType<ProductModel[]>,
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
  showGameServers: {
    type: Boolean,
    default: false,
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
</script>
