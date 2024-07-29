<!-- PaymentOrdersView.vue -->
<template>
  <div class="relative mx-auto max-w-4xl px-4 py-6">
    <!-- Page Title -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Payment Orders</h1>

    <!-- Loading Spinner -->
    <div v-if="loading" class="flex h-96 items-center justify-center">
      <CrzSpinner />
    </div>

    <!-- Orders Table -->
    <CrzTable :items="orders" :fields="fields" v-else>
      <template #id="{ item }">
        {{ item.id }}
      </template>

      <template #status_order="{ item }">
        <span :class="statusClass(item.status_order)">{{ item.status_order }}</span>
      </template>

      <template #created_at="{ item }">
        {{ dateToStr(item.created_at) }}
      </template>

      <template #total_price="{ item }"> {{ item.total_price.toFixed(2) }} €<!--{{ item.currency }} --> </template>

      <template #actions="{ item }">
        <CrzButton @click="openOrderDetails(item.id)">
          <CrzIcon name="eye" :width="20" :height="20" mode="stroke" />
        </CrzButton>
      </template>
    </CrzTable>

    <CrzModal :show="showModal" @update:show="toggleModal">
      <PaymentOrderDetails :orderProducts="orderProductsDetailsCurrent" />
    </CrzModal>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import type { Ref } from 'vue'
import OrderModel from '@/core/models/OrderModel'
import CrzTable from '@/components/common/core/CrzTable.vue'
import { dateToStr } from '@/core/utils/dateUtils'
import { useAuthStore } from '@/stores/auth.store'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { OrderProductService } from '@/core/services/OrderProductService'
import OrderProductModel from '@/core/models/OrderProductModel'
import PaymentOrderDetails from '@/components/shop/client/PaymentOrderDetails.vue'
import CrzModal from '@/components/common/ui/CrzModal.vue'
import { OrderService } from '@/core/services/OrderService'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import { useCartStore } from '@/stores/cart.store'

/* STORES */
const authStore = useAuthStore()

/* TYPES */
type OrderField = {
  key: string
  label: string
}
type OrderStatus = 'Paid' | 'Canceled' | 'Failed'

/* REFS */
const orders: Ref<OrderModel[]> = ref([])
const showModal: Ref<boolean> = ref(false)
const orderProductsDetailsCurrent: Ref<OrderProductModel[]> = ref([])
const loading: Ref<boolean> = ref(true)

/* DATA */
const fields: OrderField[] = [
  { key: 'id', label: 'Order Id' },
  { key: 'status_order', label: 'Status' },
  { key: 'created_at', label: 'Date' },
  { key: 'total_price', label: 'Total' },
  { key: 'actions', label: 'See in details' },
]

/* HOOKS */
onMounted(async (): Promise<void> => {
  loading.value = true

  try {
    const response: OrderModel[] = await OrderService.getAllOrdersByUserId(authStore?.user?.id || 0)
    orders.value = response.map(
      (order: OrderModel): OrderModel => ({
        ...order,
        // @ts-ignore
        total_price: parseFloat(order.total_price),
      }),
    )
  } catch (error) {
    console.error('Error fetching orders:', error)
  } finally {
    loading.value = false
  }
})

/* METHODS */
const statusClass: (status: OrderStatus) => string = (status: OrderStatus): string => {
  switch (status) {
    case 'Paid':
      return 'text-green-500'
    case 'Canceled':
      return 'text-orange-500'
    case 'Failed':
      return 'text-red-500'
    default:
      return ''
  }
}

const openOrderDetails: (orderId: number) => Promise<void> = async (orderId: number): Promise<void> => {
  try {
    const response: OrderProductModel[] = await OrderProductService.getAllProductOrdersByOrderId(orderId)
    orderProductsDetailsCurrent.value = response.map(
      (orderProduct: OrderProductModel): OrderProductModel => ({
        ...orderProduct,
        // @ts-ignore
        price: parseFloat(orderProduct.price),
      }),
    )
    toggleModal(true)
  } catch (error) {
    console.error('Error fetching order details:', error)
  }
}

const toggleModal: (value: boolean) => void = (value: boolean): void => {
  showModal.value = value
}
</script>
