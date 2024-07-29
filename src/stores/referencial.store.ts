import { defineStore } from 'pinia'
import { useAppStore } from '@/stores/app.store'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import TicketStatusModel from '@/core/models/TicketStatusModel'
import { useTicketStore } from '@/stores/ticket.store'

export const useReferencialStore = defineStore('referencialStore', {
  state: () => ({
    _ticketCategories: [] as TicketCategoryModel[],
    _ticketStatuses: [] as TicketStatusModel[],
  }),
  actions: {
    setTicketCategories(ticketCategories: TicketCategoryModel[]): void {
      this._ticketCategories = ticketCategories
    },
    setTicketStatuses(ticketStatuses: TicketStatusModel[]): void {
      this._ticketStatuses = ticketStatuses
    },

    async fetchReferencials(): Promise<any> {
      return await useAppStore().execWithPending(async () => {
        const ticketCategories: TicketCategoryModel[] = await useTicketStore().getTicketCategories()
        this.setTicketCategories(ticketCategories)
        const ticketStatuses: TicketStatusModel[] = await useTicketStore().getTicketStatuses()
        this.setTicketStatuses(ticketStatuses)
      })
    },
    findTicketStatusByName(name: string): TicketStatusModel | undefined {
      return this._ticketStatuses.find((status) => status.name === name)
    },
  },
  getters: {
    ticketCategories: (state) => state._ticketCategories,
    ticketStatuses: (state) => state._ticketStatuses,
    ticketCategoryById:
      (state) =>
      (id: number): TicketCategoryModel | undefined =>
        state._ticketCategories.find((category) => category.id === id),
    ticketStatusById:
      (state) =>
      (id: number): TicketStatusModel | undefined =>
        state._ticketStatuses.find((status) => status.id === id),
  },
})
