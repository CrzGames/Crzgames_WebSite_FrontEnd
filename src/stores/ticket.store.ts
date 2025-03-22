import { defineStore } from 'pinia'
import type { newTicketCommand } from '@/core/models/TicketModel'
import TicketModel from '@/core/models/TicketModel'
import TicketLoader from '@/core/loaders/TicketLoader'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import { useAuthStore } from '@/stores/auth.store'
import type TicketCategoryModel from '@/core/models/TicketCategoryModel'
import TicketStatusModel from '@/core/models/TicketStatusModel'
import { TicketStatus } from '@/core/enums/TicketStatus'

export const useTicketStore = defineStore('ticketStore', {
  state: () => ({
    _tickets: [] as TicketModel[],
    _ticketCategories: [] as TicketCategoryModel[],
    _ticketStatuses: [] as TicketStatusModel[],
  }),
  actions: {
    setTickets(tickets: TicketModel[]) {
      this._tickets = tickets
    },

    setTicketCategories(ticketCategories: TicketCategoryModel[]): void {
      this._ticketCategories = ticketCategories
    },

    setTicketStatuses(ticketStatuses: TicketStatusModel[]): void {
      this._ticketStatuses = ticketStatuses
    },

    async getTicketCategoriesAndStatuses(): Promise<void> {
      return await useAppStore().execWithPending(async () => {
        const ticketCategories: TicketCategoryModel[] = await this.getTicketCategories()
        this.setTicketCategories(ticketCategories)
        const ticketStatuses: TicketStatusModel[] = await this.getTicketStatuses()
        this.setTicketStatuses(ticketStatuses)
      })
    },

    findTicketStatusByName(name: string): TicketStatusModel | undefined {
      return this._ticketStatuses.find((status) => status.name === name)
    },

    async fetchTickets(): Promise<TicketModel[]> {
      return await useAppStore().execWithPending(async () => {
        const tickets: TicketModel[] = await TicketLoader.getAll()
        this.setTickets(tickets)
        return tickets
      })
    },

    async fetchUserTicket(): Promise<TicketModel[]> {
      const userId = useAuthStore().user?.id
      if (!userId) {
        notify.error('User not found')
        return []
      }
      return await useAppStore().execWithPending(async () => {
        const tickets = await TicketLoader.getByUserId(userId)
        this.setTickets(tickets)
        return tickets
      })
    },

    async fetchTicketById(id: number): Promise<TicketModel | null> {
      return await useAppStore().execWithPending(async () => {
        return await TicketLoader.getById(id)
      })
    },

    async createTicket(ticket: newTicketCommand): Promise<TicketModel> {
      const userId: number | undefined = useAuthStore().user?.id
      if (!userId) {
        notify.error('User not found')
        throw new Error('User not found')
      }
      return await useAppStore().execWithPending(async () => {
        const ticketCommand = {
          ...ticket,
          userId,
          statusId: this.findTicketStatusByName(TicketStatus.PENDING)?.id ?? 0,
        }
        const createdTicket: TicketModel = await TicketLoader.createTicket(ticketCommand)
        notify.success('Ticket created successfully')
        return createdTicket
      })
    },

    async getTicketCategories(): Promise<TicketCategoryModel[]> {
      return await useAppStore().execWithPending(async () => {
        return await TicketLoader.getTicketCategories()
      })
    },

    async getTicketStatuses(): Promise<TicketStatusModel[]> {
      return await useAppStore().execWithPending(async () => {
        return await TicketLoader.getTicketStatuses()
      })
    },
  },
  getters: {
    tickets: (state) => state._tickets,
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