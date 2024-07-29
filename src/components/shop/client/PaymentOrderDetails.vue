<template>
  <div class="mx-auto w-full max-w-4xl rounded-3xl bg-gray-900 px-4 py-6 shadow-lg">
    <h2 class="mb-4 text-2xl font-bold text-yellow-500">Order Products</h2>
    <ul>
      <li v-for="item in props.orderProducts" :key="item.id" class="mb-4 border-b border-gray-700 pb-4">
        <div class="flex items-center">
          <img :src="item.product?.imageFile?.url" alt="Product Image" class="mr-4 h-20 w-20 rounded-lg object-cover" />
          <div>
            <div class="text-lg font-bold text-white">{{ item.product?.name }}</div>
            <div v-if="item.gameServer" class="text-sm text-gray-300">
              Server: <span class="text-yellow-500">{{ item.gameServer.name }}</span>
            </div>
            <div class="text-sm text-gray-300">Quantity: {{ item.quantity }}</div>
            <div class="text-sm text-gray-300">
              Price: <span class="text-yellow-500">{{ item.price.toFixed(2) }} €</span>
              <!-- {{ item.order?.currency }} -->
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import OrderProductModel from '@/core/models/OrderProductModel'

/* PROPS */
const props = defineProps({
  orderProducts: {
    type: Array as PropType<OrderProductModel[]>,
    required: true,
  },
})
</script>
