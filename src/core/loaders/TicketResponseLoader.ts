import TicketResponseModel from '@/core/models/TicketResponseModel'
import type { TicketResponseCommand } from '@/core/models/TicketResponseModel'
import TicketResponseService from '@/core/services/TicketResponseService'

export default class TicketResponseLoader {
  static createMany(ticketResponses: TicketResponseModel[]): TicketResponseModel[] {
    return ticketResponses.map((ticketResponse) => this.create(ticketResponse))
  }

  static create(ticketResponse: TicketResponseModel): TicketResponseModel {
    return new TicketResponseModel(ticketResponse)
  }

  static async getByTicketId(ticketId: number): Promise<TicketResponseModel[]> {
    const ticketResponses = await TicketResponseService.getByTicketId(ticketId)
    return this.createMany(ticketResponses)
  }

  static async createTicketResponse(ticketResponse: TicketResponseCommand): Promise<void> {
    await TicketResponseService.createTicketResponse(ticketResponse)
  }
}
