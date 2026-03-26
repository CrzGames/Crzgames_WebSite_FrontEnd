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
    <SupportTicketChat v-if="ticket" :ticket="ticket" @update:ticket="loadTicket" />
  </div>
</template>

<script lang="ts" setup>
import { useTicketStore } from '@/stores/ticket.store'
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type TicketModel from '@/core/models/TicketModel'
import SupportTicketInfosHeader from '@/components/support/SupportTicketInfosHeader.vue'
import SupportTicketChat from '@/components/support/SupportTicketChat.vue'
import { setMeta } from '@/plugins/crz-seo'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import router from '@/router'

/* STORES */
const ticketStore: any = useTicketStore()

/* ROUTE */
/**
 * Récupère l'instance de la route
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/* PARAMS ROUTE */
/**
 * Récupère l'id du ticket
 * @type {number}
 */
const ticketId: number = Number(route.params.id)

/* REFS */
/**
 * Le ticket à afficher de l'utilisateur
 * @type {Ref<TicketModel | null>}
 */
const ticket: Ref<TicketModel | null> = ref(null)

/* SEO */
setMeta({
  title: `Support Ticket #${ticketId}`,
})

/* HOOKS - CYCLE */
/**
 * Hook mounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  /**
   * Récupére la liste des catégories des tickets et des statuts des tickets
   */
  await ticketStore.getTicketCategoriesAndStatuses()

  /**
   * Charge le ticket
   */
  await loadTicket()
})

/* METHODS */
/**
 * Retourne à la page précédente
 * @returns {void}
 */
const goBack: () => void = (): void => {
  router.go(-1)
}

/**
 * Charge le ticket
 * @returns {Promise<void>}
 */
const loadTicket: () => Promise<void> = async (): Promise<void> => {
  if (ticketId) {
    ticket.value = await useTicketStore().fetchTicketById(ticketId)
  }
}
</script>
