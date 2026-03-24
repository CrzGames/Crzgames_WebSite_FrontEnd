<template>
  <!-- Component pour l'en-tête des informations du ticket -->
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <!-- Numéro du ticket -->
    <div class="mb-5 flex items-center justify-between border-b border-gray-700 pb-5">
      <div>
        <h2 class="text-2xl font-semibold text-gray-200">Ticket #{{ props.ticket?.id }}</h2>
      </div>
    </div>

    <!-- Informations sur le ticket -->
    <div class="grid gap-3 border-b border-gray-700 pb-5 md:grid-cols-2">
      <div>
        <div class="grid space-y-3">
          <!-- Informations sur le créateur du ticket -->
          <dl class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Created by:</dt>
            <dd>
              <CrzLink external-link :link="`mailto:${props.ticket?.user?.email}`">
                {{ props.ticket?.user?.email }}
              </CrzLink>
            </dd>
          </dl>

          <!-- Informations sur le sujet du ticket -->
          <dl class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Subject:</dt>
            <dd class="font-medium text-gray-200">{{ props.ticket?.subject }}</dd>
          </dl>

          <!-- Informations sur la catégorie du ticket -->
          <dl class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Category:</dt>
            <dd class="font-medium text-gray-200">
              {{ props.ticket ? ticketStore.ticketCategoryById(getTicketCategoryId(props.ticket))?.name : '' }}
            </dd>
          </dl>
        </div>
      </div>

      <div>
        <div class="grid space-y-3">
          <!-- Informations sur le statut du ticket -->
          <dl class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Status:</dt>
            <dd class="grid gap-1 font-medium text-gray-200">
              <TicketStatusBadge
                v-if="props.ticket && ticketStore.ticketStatusById(getTicketStatusId(props.ticket))?.name"
                :status="props.ticket ? ticketStore.ticketStatusById(getTicketStatusId(props.ticket))?.name : ''"
              />
              {{ props.ticket ? ticketStore.ticketStatusById(getTicketStatusId(props.ticket))?.description : '' }}
            </dd>
          </dl>

          <!-- Informations sur la priorité du ticket (ouvert, fermé, etc.) -->
          <dl v-if="useAuthStore().user?.isSupport" class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Change ticket status:</dt>
            <dd class="grid gap-1 font-medium text-gray-200">
              <select v-model="selectedStatus" @change="updateTicketStatus(selectedStatus)">
                <option v-for="(status, _name) in TicketStatus" :key="status" :value="status">{{ status }}</option>
              </select>
            </dd>
          </dl>

          <!-- Informations sur la date de création du ticket -->
          <dl class="grid gap-x-3 text-sm sm:flex">
            <dt class="min-w-[150px] max-w-[200px] text-zinc-300">Creation Date:</dt>
            <dd class="font-medium text-gray-200">
              {{ props.ticket ? dateToStr(getTicketCreatedAt(props.ticket)) : '' }}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { dateToStr } from '@/core/utils/dateUtils'
import TicketStatusBadge from '@/components/support/TicketStatusBadge.vue'
import TicketModel from '@/core/models/TicketModel'
import CrzLink from '@/components/common/core/CrzLink.vue'
import { PropType, ref, watch } from 'vue'
import TicketService from '@/core/services/TicketService'
import { TicketStatus } from '@/core/enums/TicketStatus'
import type { Ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { notify } from '@/plugins/notyf'
import { useTicketStore } from '@/stores/ticket.store'

/* STORE */
const ticketStore: any = useTicketStore()

/* TYPES */
/**
 * Props du composant SupportTicketInfosHeader
 * @type {object} Props
 * @property {TicketModel | null} ticket - Le ticket à afficher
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

/* DATA */
/**
 * Status actuellement sélectionné pour le ticket
 * @type {Ref<string>}
 */
const selectedStatus: Ref<string> = ref('')

const getTicketStatusId: (ticket: TicketModel) => number = (ticket: TicketModel): number => {
  const ticketWithCamelCase = ticket as TicketModel & { ticketStatusesId?: number }
  return ticketWithCamelCase.ticketStatusesId ?? ticket.ticket_statuses_id ?? 0
}

const getTicketCategoryId: (ticket: TicketModel) => number = (ticket: TicketModel): number => {
  const ticketWithCamelCase = ticket as TicketModel & { ticketCategoriesId?: number }
  return ticketWithCamelCase.ticketCategoriesId ?? ticket.ticket_categories_id ?? 0
}

const getTicketCreatedAt: (ticket: TicketModel) => string = (ticket: TicketModel): string => {
  const ticketWithCamelCase = ticket as TicketModel & { createdAt?: string }
  return ticketWithCamelCase.createdAt ?? ticket.created_at ?? ''
}

const getTicketStatusName: (ticket: TicketModel) => string | undefined = (ticket: TicketModel): string | undefined => {
  return ticketStore.ticketStatusById(getTicketStatusId(ticket))?.name
}

/* WATCHERS */
/**
 * Watcher sur le status du ticket, pour mettre à jour le status sélectionné
 * @param {string | undefined} newStatus
 * @returns {void}
 */
watch(
  () => (props.ticket ? getTicketStatusName(props.ticket) : undefined),
  (newStatus: string | undefined): void => {
    if (newStatus) {
      selectedStatus.value = newStatus
    }
  },
  { immediate: true },
)

/* METHODS */
/**
 * Met à jour le status du ticket, seulement utilisé par les agents de support
 * sur le dashboard de support
 * @param {string} ticketStatusName
 * @returns {Promise<void>}
 */
const updateTicketStatus: (ticketStatusName: string) => Promise<void> = async (
  ticketStatusName: string,
): Promise<void> => {
  if (!props.ticket) return
  try {
    const ticketUpdated: TicketModel = await TicketService.updateTicketByIdForStatus(props.ticket?.id, ticketStatusName)
    const statusId: number = getTicketStatusId(ticketUpdated)
    props.ticket.ticket_statuses_id = statusId
    ;(props.ticket as TicketModel & { ticketStatusesId?: number }).ticketStatusesId = statusId
    notify.success('Ticket status updated successfully')
  } catch (error: any) {
    console.error(error)
  }
}
</script>
