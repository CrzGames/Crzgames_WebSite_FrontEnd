<template>
  <div class="relative z-20 flex flex-1 flex-col justify-end">
    <div id="support-ticket-chat" class="mx-auto w-full max-w-5xl py-10 lg:py-14">
      <ul class="space-y-5 overflow-y-auto">
        <li
          v-for="ticketResponse in ticketResponses"
          :key="ticketResponse.id"
          class="flex w-full"
          :class="{ 'justify-end': !ticketResponse.is_support, 'justify-start': ticketResponse.is_support }"
        >
          <div
            class="message-bubble"
            :class="{ 'right-bubble': !ticketResponse.is_support, 'left-bubble': ticketResponse.is_support }"
          >
            <SupportChatBubble
              :user="ticketResponse.user"
              :is-support="ticketResponse.is_support"
              :date="ticketResponse.created_at"
              :message="ticketResponse.content"
            />
          </div>
        </li>
      </ul>
    </div>

    <!-- ADD MESSAGE -->
    <footer class="z-10 mx-auto w-full max-w-5xl px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-4 lg:px-0">
      <!-- Input -->
      <form @submit.prevent="createTicketResponse">
        <div class="relative">
          <CrzInput v-model:value="responseContent" :rows="4" placeholder="Your message to customer service" />
        </div>
        <div class="mt-3 flex items-center justify-end">
          <CrzButton :disabled="!isAuthorizedSendResponse" type="submit">Send my response</CrzButton>
        </div>
      </form>
      <!-- End Input -->
    </footer>
    <!-- End Add message -->
  </div>
</template>

<script lang="ts" setup>
import SupportChatBubble from '@/components/support/SupportChatBubble.vue'
import TicketResponseModel from '@/core/models/TicketResponseModel'
import { useTicketResponseStore } from '@/stores/ticketResponse.store'
import { useRoute } from 'vue-router'
import { computed, nextTick, onMounted, type PropType, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import type { Ref, ComputedRef } from 'vue'
import TicketModel from '@/core/models/TicketModel'
import { TicketStatus } from '@/core/enums/TicketStatus'
import TicketService from '@/core/services/TicketService'

/* PROPS */
const props = defineProps({
  ticket: {
    type: Object as PropType<TicketModel | null>,
    required: true,
  },
})

/* EMIT */
const emit = defineEmits(['update:ticket'])

/* Route */
const route: RouteLocationNormalizedLoaded = useRoute()

/* DATA */
const ticketId: number | undefined = route.params.id ? parseInt(route.params.id as string) : undefined

/* REFS */
const ticketResponses: Ref<TicketResponseModel[]> = ref([])
const responseContent: Ref<string> = ref('')

/* COMPUTED REFS */
/**
 * Computed ref to check if sending a response is authorized
 * @returns {ComputedRef<boolean>}
 */
const isAuthorizedSendResponse: ComputedRef<boolean> = computed(() => {
  return props.ticket?.status?.name !== TicketStatus.CLOSE && responseContent.value !== ''
})

/* HOOKS */
onMounted(async (): Promise<void> => {
  await loadTicketResponses()
  await scrollToBottom()
})

/* METHODS */
const createTicketResponse: () => Promise<void> = async (): Promise<void> => {
  const user = useAuthStore().user

  if (ticketId && user) {
    await useTicketResponseStore().createTicketResponse({
      content: responseContent.value,
      userId: user.id,
      ticketId,
    })

    // Si c'est un utilisateur non admin, si il envoie un message, on passe le ticket en statut ouvert
    // parce que il as répondu, si c'est un admin on met en pending en attendant une réponse de l'utilisateur
    if (!user.isSupport) {
      await TicketService.updateTicketByIdForStatus(ticketId, TicketStatus.PENDING)
    } else {
      await TicketService.updateTicketByIdForStatus(ticketId, TicketStatus.OPEN)
    }

    // Reload ticket responses
    await loadTicketResponses()

    // Reset response content
    responseContent.value = ''
    await scrollToBottom()

    // Mettre à jour le ticket
    emit('update:ticket')
  }
}

const loadTicketResponses: () => Promise<void> = async (): Promise<void> => {
  if (ticketId) {
    await useTicketResponseStore().fetchTicketResponsesByTicketId(ticketId)
    ticketResponses.value = useTicketResponseStore().ticketResponses
  }
}

const scrollToBottom: () => Promise<void> = async (): Promise<void> => {
  // Assure que le défilement se fasse jusqu'au bas du conteneur de
  // la conversation des message entre le support et le client
  const chatContainer = document.getElementById('support-ticket-chat')
  if (chatContainer) {
    chatContainer.scrollTop = chatContainer.scrollHeight
  }

  await nextTick(() => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    })
  })
}
</script>

<style lang="scss" scoped>
#support-ticket-chat {
  max-height: 60vh;
  overflow-y: auto;
}

.space-y-5 > li {
  display: flex;
  width: 100%;
  padding: 0 8px; // Ajout d'un padding pour éviter que les bulles ne touchent les bords du chat
}

.message-bubble {
  max-width: calc(80% - 16px); // Calcule une largeur max en déduisant les paddings
  flex-grow: 0; // Empêche la bulle de prendre plus de place que nécessaire
}

.right-bubble {
  margin-left: auto; // Pousse la bulle à droite
  margin-right: 2px; // Garde un petit espace près du scroll
}

.left-bubble {
  margin-right: auto; // Pousse la bulle à gauche
  margin-left: 2px; // Garde un petit espace près du bord gauche
}

@media (max-width: 768px) {
  .message-bubble {
    max-width: 95%;
    min-width: 60%;
  }
}

@media (max-width: 768px) {
  .space-y-5 > li {
    flex-direction: column;
    padding: 4px 8px;
  }
}

footer {
  width: 100%;
  padding: 8px;

  @media (max-width: 768px) {
    padding: 8px;
  }
}
</style>
