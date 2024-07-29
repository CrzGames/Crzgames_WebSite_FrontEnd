<template>
  <div class="relative z-10 flex min-h-screen flex-col px-4 pt-10 sm:px-6 md:px-8">
    <div class="mb-4 flex items-center">
      <button @click="goBack" class="mr-2 focus:outline-none">
        <svg class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <!-- Rest of your page elements -->
    </div>

    <SupportTicketInfosHeader v-if="!loading" :ticket="ticket" />
    <SupportTicketChat v-if="!loading" :ticket="ticket" @update:ticket="loadTicketAndResponses" />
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
import { useAuthStore } from '@/stores/auth.store'
import type { Router, RouteLocationNormalizedLoaded } from 'vue-router'
import { useReferencialStore } from '@/stores/referencial.store'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'

/* STORES */
const referencialStore = useReferencialStore()

/* ROUTER */
const route: RouteLocationNormalizedLoaded = useRoute()
const router: Router = useRouter()

/* REFS */
const ticket: Ref<TicketModel | null> = ref(null)
const ticketResponses: Ref<TicketResponseModel[] | null> = ref(null)
const loading: Ref<boolean> = ref(true)

/* HOOKS */
/**
 * Fetch ticket by id and ticket responses by ticket id
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    await Promise.all([referencialStore.fetchReferencials(), loadTicketAndResponses()])
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const loadTicketAndResponses = async () => {
  if (route.params.id) {
    ticket.value = await useTicketStore().fetchTicketById(Number(route.params.id))
    await checkIfAuthorized()
    ticketResponses.value = await useTicketResponseStore().fetchTicketResponsesByTicketId(Number(route.params.id))
  }
}

/* METHODS */
/**
 * Vérifiez s'il s'agit d'un ticket de l'utilisateur connecté ou s'il est membre du support.
 * @returns {Promise<void>}
 */
const checkIfAuthorized: () => Promise<void> = async (): Promise<void> => {
  const ticketUser = ticket.value?.user
  const connectedUser = useAuthStore().user
  const authorized = ticketUser?.id === connectedUser?.id || connectedUser?.isSupport

  if (!authorized) {
    await router.push({ name: 'support' })
  }
}

const goBack: () => void = (): void => {
  router.go(-1)
}
</script>
