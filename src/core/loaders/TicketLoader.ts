import TicketModel from '@/core/models/TicketModel'
import type { TicketCommand } from '@/core/models/TicketModel'
import TicketService from '@/core/services/TicketService'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import TicketStatusModel from '@/core/models/TicketStatusModel'

export default class TicketLoader {
  static createMany(tickets: TicketModel[]): TicketModel[] {
    return tickets.map((ticket) => this.create(ticket))
  }

  static create(ticket: TicketModel): TicketModel {
    return new TicketModel(ticket)
  }

  static async getAll(): Promise<TicketModel[]> {
    const tickets = await TicketService.getAll()
    return this.createMany(tickets)
  }

  static async getByUserId(userId: number): Promise<TicketModel[]> {
    const tickets = await TicketService.getByUserId(userId)
    return this.createMany(tickets)
  }

  static async getById(id: number): Promise<TicketModel> {
    const ticket = await TicketService.getById(id)
    return this.create(ticket)
  }

  static async createTicket(ticket: TicketCommand): Promise<TicketModel> {
    return await TicketService.createTicket(ticket)
  }

  static async getTicketCategories(): Promise<TicketCategoryModel[]> {
    const ticketCategories = await TicketService.getTicketCategories()
    return ticketCategories.map((ticketCategory) => new TicketCategoryModel(ticketCategory))
  }

  static async getTicketStatuses(): Promise<TicketStatusModel[]> {
    const ticketStatuses = await TicketService.getTicketStatuses()
    return ticketStatuses.map((ticketStatus) => new TicketStatusModel(ticketStatus))
  }
}
