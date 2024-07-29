import BaseApiService from '@/core/services/BaseApiService'
import TicketModel from '@/core/models/TicketModel'
import type { TicketCommand } from '@/core/models/TicketModel'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import type TicketStatusModel from '@/core/models/TicketStatusModel'

export default class TicketService extends BaseApiService {
  static async getAll(): Promise<TicketModel[]> {
    return await this.get('/tickets')
  }

  static async getByUserId(userId: number): Promise<TicketModel[]> {
    return await this.get(`/tickets/${userId}`)
  }

  static async getById(id: number): Promise<TicketModel> {
    return await this.get(`/ticket/${id}`)
  }

  static async createTicket(ticket: TicketCommand): Promise<TicketModel> {
    return await this.post('/ticket', ticket)
  }

  static async getTicketCategories(): Promise<TicketCategoryModel[]> {
    return await this.get('/ticket-categories')
  }

  static async getTicketStatuses(): Promise<TicketStatusModel[]> {
    return await this.get('/ticket-statuses')
  }

  static async updateTicketByIdForStatus(id: number, name: string): Promise<TicketModel> {
    return await this.put(`/tickets/${id}`, { name: name })
  }

  public static async getTicketsCountByStatusOpenForUser(userId: number): Promise<number> {
    return await this.get(`/tickets-open-count/${userId}`)
  }
}
