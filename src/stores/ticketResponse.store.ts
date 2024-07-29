import { defineStore } from 'pinia'
import TicketResponseModel from '@/core/models/TicketResponseModel'
import type { TicketResponseCommand } from '@/core/models/TicketResponseModel'
import TicketResponseLoader from '@/core/loaders/TicketResponseLoader'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'

export const useTicketResponseStore = defineStore('ticketResponseStore', {
  state: () => ({
    ticketResponses: [] as TicketResponseModel[],
  }),
  actions: {
    setTicketResponses(ticketResponses: TicketResponseModel[]) {
      this.ticketResponses = ticketResponses
    },

    async fetchTicketResponsesByTicketId(ticketId: number): Promise<TicketResponseModel[]> {
      return await useAppStore().execWithPending(async () => {
        const ticketResponses = await TicketResponseLoader.getByTicketId(ticketId)
        this.setTicketResponses(ticketResponses)
        return ticketResponses
      })
    },

    async createTicketResponse(ticketResponse: TicketResponseCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        await TicketResponseLoader.createTicketResponse(ticketResponse)
        notify.success('Ticket response created successfully')
      })
    },
  },
  getters: {},
})
