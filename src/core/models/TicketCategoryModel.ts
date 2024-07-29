import BaseModel from '@/core/models/BaseModel'

export default class TicketCategoryModel extends BaseModel {
  id: number
  name: string

  constructor(ticket: TicketCategoryModel) {
    super(ticket.created_at, ticket.updated_at)
    this.id = ticket.id
    this.name = ticket.name
  }
}
