import BaseModel from '@/core/models/BaseModel'
import type UserModel from '@/core/models/UserModel'

export type TicketResponseCommand = {
  content: string
  userId: number
  ticketId: number
}

export default class TicketResponseModel extends BaseModel {
  id: number
  content: string
  user_id: number
  ticket_id: number
  is_support: boolean
  user: UserModel

  constructor(ticketResponse: TicketResponseModel) {
    super(ticketResponse.created_at, ticketResponse.updated_at)
    this.id = ticketResponse.id
    this.content = ticketResponse.content
    this.user_id = ticketResponse.user_id
    this.ticket_id = ticketResponse.ticket_id
    this.is_support = ticketResponse.is_support
    this.user = ticketResponse.user
  }
}
