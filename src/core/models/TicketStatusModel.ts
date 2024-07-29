import BaseModel from '@/core/models/BaseModel'

export default class TicketStatusModel extends BaseModel {
  id: number
  name: string
  description: string

  constructor(ticket: TicketStatusModel) {
    super(ticket.created_at, ticket.updated_at)
    this.id = ticket.id
    this.name = ticket.name
    this.description = ticket.description
  }
}
