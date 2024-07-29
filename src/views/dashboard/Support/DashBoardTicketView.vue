<template>
  <div class="flex min-h-screen flex-col px-4 pt-10 sm:px-6 md:px-8">
    <div class="mb-4 flex items-center">
      <button @click="goBack" class="mr-2 focus:outline-none">
        <svg class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <!-- Rest of your page elements -->
    </div>

    <SupportTicketInfosHeader v-if="ticket" :ticket="ticket" />
    <SupportTicketChat v-if="ticket" :ticket="ticket" @update:ticket="loadTicketAndResponses" />
  </div>
</template>

<script lang="ts" setup>
import { useTicketStore } from '@/stores/ticket.store'
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type TicketModel from '@/core/models/TicketModel'
import { useTicketResponseStore } from '@/stores/ticketResponse.store'
import type TicketResponseModel from '@/core/models/TicketResponseModel'
import SupportTicketInfosHeader from '@/components/support/SupportTicketInfosHeader.vue'
import SupportTicketChat from '@/components/support/SupportTicketChat.vue'
import { setMeta } from '@/plugins/crz-seo'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import router from '@/router'

/* ROUTE */
const route: RouteLocationNormalizedLoaded = useRoute()

/* REFS */
const ticket: Ref<TicketModel | null> = ref(null)
const ticketResponses: Ref<TicketResponseModel[] | null> = ref(null)

/* HOOKS */
onMounted(async (): Promise<void> => {
  await loadTicketAndResponses()
})

/* SEO */
setMeta({
  title: `Support Ticket #${route.params.id}`,
})

/* METHODS */
const goBack: () => void = (): void => {
  router.go(-1)
}

const loadTicketAndResponses: () => Promise<void> = async (): Promise<void> => {
  if (route.params.id) {
    ticket.value = await useTicketStore().fetchTicketById(Number(route.params.id))
    ticketResponses.value = await useTicketResponseStore().fetchTicketResponsesByTicketId(Number(route.params.id))
  }
}
</script>
