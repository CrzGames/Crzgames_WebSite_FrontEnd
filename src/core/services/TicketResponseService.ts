import BaseApiService from '@/core/services/BaseApiService'
import TicketResponseModel from '@/core/models/TicketResponseModel'
import type { TicketResponseCommand } from '@/core/models/TicketResponseModel'

export default class TicketResponseService extends BaseApiService {
  static async getByTicketId(ticketId: number): Promise<TicketResponseModel[]> {
    return await this.get(`/ticket-response/${ticketId}`)
  }

  static async createTicketResponse(ticketResponse: TicketResponseCommand): Promise<void> {
    await this.post('/ticket-response', ticketResponse)
  }
}
