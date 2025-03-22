<template>
  <div class="relative z-10 flex min-h-screen flex-col px-4 pt-10 sm:px-6 md:px-8">
    <!-- Icon pour retourner à la page précédente -->
    <div class="mb-4 flex items-center">
      <button @click="goBack" class="mr-2 focus:outline-none">
        <svg class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
    </div>

    <!-- Header des informations du ticket -->
    <SupportTicketInfosHeader v-if="!loading" :ticket="ticket" />

    <!-- Chat du ticket (reponses au ticket) -->
    <SupportTicketChat v-if="!loading" :ticket="ticket" @update:ticket="loadTicketAndResponses" />

    <!-- Spinner de chargement -->
    <CrzSpinner v-if="loading" />
  </div>
</template>

<script lang="ts" setup>
import { useTicketStore } from '@/stores/ticket.store'
import { useRoute, useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type TicketModel from '@/core/models/TicketModel'
import { useTicketResponseStore } from '@/stores/ticketResponse.store'
import type TicketResponseModel from '@/core/models/TicketResponseModel'
import SupportTicketInfosHeader from '@/components/support/SupportTicketInfosHeader.vue'
import SupportTicketChat from '@/components/support/SupportTicketChat.vue'
import type { Router, RouteLocationNormalizedLoaded } from 'vue-router'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* STORES */
const ticketStore: any = useTicketStore()

/* ROUTER - ROUTE */
/**
 * Récupère l'instance de la route
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/**
 * Récupère l'instance du router
 * @type {Router}
 */
const router: Router = useRouter()

/* PARAMS ROUTE */
/**
 * Id du ticket
 * @type {number}
 */
const ticketId: number = Number(route.params.id)

/* REFS */
/**
 * Ticket actuel à afficher dans la vue
 * @type {Ref<TicketModel | null>}
 */
const ticket: Ref<TicketModel | null> = ref(null)

/**
 * Réponses du ticket actuel
 * @type {Ref<TicketResponseModel[] | null>}
 */
const ticketResponses: Ref<TicketResponseModel[] | null> = ref(null)

/**
 * Loader le temps de chargement des données
 * @type {Ref<boolean>}
 */
const loading: Ref<boolean> = ref(true)

/* HOOKS */
/**
 * Fetch ticket by id and ticket responses by ticket id
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    await Promise.all([ticketStore.getTicketCategoriesAndStatuses(), loadTicketAndResponses()])
  } catch (error: any) {
    console.error(error)
  } finally {
    loading.value = false
  }
})

/* METHODS */
/**
 * Récupère le ticket et ses réponses associées
 * @returns {Promise<void>}
 */
const loadTicketAndResponses: () => Promise<void> = async (): Promise<void> => {
  if (ticketId) {
    ticket.value = await useTicketStore().fetchTicketById(ticketId)
    ticketResponses.value = await useTicketResponseStore().fetchTicketResponsesByTicketId(ticketId)
  }
}

/**
 * Permet de retourner à la page précédente
 * @returns {void}
 */
const goBack: () => void = (): void => {
  router.go(-1)
}
</script>
