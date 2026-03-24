<template>
  <div class="relative z-20 flex flex-1 flex-col justify-end">
    <!-- Header + Conversation entre le support et le client -->
    <div id="support-ticket-chat" class="mx-auto w-full max-w-5xl py-10 lg:py-14">
      <ul class="space-y-5 overflow-y-auto">
        <!-- Boucle sur les réponses du ticket et affiche chaque message dans une bulle de chat -->
        <li
          v-for="ticketResponse in ticketResponses"
          :key="ticketResponse.id"
          class="flex w-full"
          :class="{
            'justify-end': !isSupportTicketResponse(ticketResponse),
            'justify-start': isSupportTicketResponse(ticketResponse),
          }"
        >
          <div
            class="message-bubble"
            :class="{
              'right-bubble': !isSupportTicketResponse(ticketResponse),
              'left-bubble': isSupportTicketResponse(ticketResponse),
            }"
          >
            <SupportChatBubble
              :user="ticketResponse.user"
              :is-support="isSupportTicketResponse(ticketResponse)"
              :date="getTicketResponseCreatedAt(ticketResponse)"
              :message="ticketResponse.content"
            />
          </div>
        </li>
      </ul>
    </div>

    <!-- Footer -->
    <footer class="z-10 mx-auto w-full max-w-5xl px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-4 lg:px-0">
      <!-- Formulaire d'ajout d'un nouveau message à la conversation du ticket -->
      <form @submit.prevent="createTicketResponse">
        <!-- Input pour écrire un message -->
        <div class="relative">
          <CrzInput v-model:value="responseContent" :rows="4" placeholder="Your message to customer service" />
        </div>

        <!-- Bouton d'envoi du message -->
        <div class="mt-3 flex items-center justify-end">
          <CrzButton :disabled="!isAuthorizedSendResponse" type="submit">Send my response</CrzButton>
        </div>
      </form>
    </footer>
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
import { useTicketStore } from '@/stores/ticket.store'

/* TYPES */
/**
 * @type {object} Props
 * @property {TicketModel | null} ticket - Le ticket à afficher dans le chat
 */
type Props = {
  ticket: TicketModel | null
}

/* PROPS */
const props: Props = defineProps({
  ticket: {
    type: Object as PropType<TicketModel | null>,
    required: true,
  },
})

/* EMIT */
/**
 * emit - Fonction pour émettre des événements
 * @param {string} event - Le nom de l'événement à émettre
 * @param {...any} args - Les arguments à passer à l'événement
 */
const emit: (event: 'update:ticket', ...args: any[]) => void = defineEmits(['update:ticket'])

/* ROUTE */
/**
 * route - Référence à la route actuelle
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/* DATA */
/**
 * ticketId - L'ID du ticket à afficher dans le chat
 * @type {number | undefined}
 */
const ticketId: number | undefined = route.params.id ? parseInt(route.params.id as string) : undefined

/* REFS */
/**
 * ticketResponses - Référence aux réponses du ticket
 * @type {Ref<TicketResponseModel[]>}
 */
const ticketResponses: Ref<TicketResponseModel[]> = ref([])

/**
 * responseContent - Référence au contenu de la réponse
 * @type {Ref<string>}
 */
const responseContent: Ref<string> = ref('')

const ticketStore: any = useTicketStore()

/* COMPUTED REFS */
/**
 * Computed ref pour vérifier si l'utilisateur est autorisé à envoyer une réponse
 * @returns {ComputedRef<boolean>}
 */
const isAuthorizedSendResponse: ComputedRef<boolean> = computed((): boolean => {
  return getTicketStatusName(props.ticket) !== TicketStatus.CLOSE && responseContent.value.trim() !== ''
})

/* HOOKS */
/**
 * hook onMounted - S'exécute lorsque le composant est monté
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await loadTicketResponses()
  await scrollToBottom()
})

/* METHODS */
/**
 * createTicketResponse - Crée une nouvelle réponse au ticket
 * @returns {Promise<void>}
 */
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

const getTicketStatusId: (ticket: TicketModel | null) => number = (ticket: TicketModel | null): number => {
  if (!ticket) return 0
  const ticketWithCamelCase = ticket as TicketModel & { ticketStatusesId?: number }
  return ticketWithCamelCase.ticketStatusesId ?? ticket.ticket_statuses_id ?? 0
}

const getTicketStatusName: (ticket: TicketModel | null) => string | undefined = (
  ticket: TicketModel | null,
): string | undefined => {
  if (!ticket) return undefined

  const ticketWithRelations = ticket as TicketModel & { ticketStatus?: { name?: string } }
  return ticketWithRelations.ticketStatus?.name ?? ticketStore.ticketStatusById(getTicketStatusId(ticket))?.name
}

const isSupportTicketResponse: (ticketResponse: TicketResponseModel) => boolean = (
  ticketResponse: TicketResponseModel,
): boolean => {
  const ticketResponseWithCamelCase = ticketResponse as TicketResponseModel & { isSupport?: boolean }
  return ticketResponseWithCamelCase.isSupport ?? ticketResponseWithCamelCase.is_support ?? false
}

const getTicketResponseCreatedAt: (ticketResponse: TicketResponseModel) => string = (
  ticketResponse: TicketResponseModel,
): string => {
  const ticketResponseWithCamelCase = ticketResponse as TicketResponseModel & { createdAt?: string }
  return ticketResponseWithCamelCase.createdAt ?? ticketResponse.created_at ?? ''
}

/**
 * loadTicketResponses - Charge les réponses du ticket
 * @returns {Promise<void>}
 */
const loadTicketResponses: () => Promise<void> = async (): Promise<void> => {
  if (ticketId) {
    await useTicketResponseStore().fetchTicketResponsesByTicketId(ticketId)
    ticketResponses.value = useTicketResponseStore().ticketResponses
  }
}

/**
 * scrollToBottom - Fait défiler la page vers le bas par rapport au conteneur de la conversation
 * @returns {Promise<void>}
 */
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
